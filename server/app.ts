import express from 'express';
import {
  INPUT_LIMITS,
  SUPPORTED_LANGUAGE_CODES,
  type AnalysisRequest,
  type InputMode,
  type LanguageCode,
} from '../shared/types.ts';
import {
  applyAiGuardrails,
  buildRuleOnlyResponse,
} from '../shared/scoring.ts';
import { maskSensitiveData } from '../shared/masking.ts';
import { getExtraCopy } from '../shared/i18n.ts';
import {
  analyzeWithGemini,
  type AiAnalyzerInput,
  type AiCallResult,
} from './aiAnalyzer.ts';
import { InMemoryRateLimiter } from './rateLimit.ts';

const VALID_MODES = new Set<InputMode>(['message', 'link', 'website', 'email']);
const VALID_LANGUAGES = new Set<LanguageCode>(SUPPORTED_LANGUAGE_CODES);

export type AiAnalyzerFn = (
  input: AiAnalyzerInput,
  timeoutMs?: number,
) => Promise<AiCallResult>;

export type TrustProxySetting = boolean | number | string;

export function resolveTrustProxy(raw?: string): TrustProxySetting {
  const trimmed = raw?.trim();
  if (!trimmed) {
    // Trust only loopback/private/link-local reverse proxies by default:
    // distinguishes real clients behind cloud proxies while ignoring spoofed
    // X-Forwarded-For headers from untrusted direct public sockets.
    return 'loopback, linklocal, uniquelocal';
  }
  const lower = trimmed.toLowerCase();
  if (lower === 'false' || lower === '0') return false;
  if (lower === 'true') return 1;
  if (/^\d+$/.test(trimmed)) return Number(trimmed);
  return trimmed;
}

export interface AppFactoryOptions {
  analyzer?: AiAnalyzerFn;
  rateLimiter?: InMemoryRateLimiter;
  aiTimeoutMs?: number;
  trustProxy?: TrustProxySetting;
}

export function createApiApp(options: AppFactoryOptions = {}): express.Express {
  const app = express();
  const analyzer = options.analyzer ?? analyzeWithGemini;
  const rateLimiter = options.rateLimiter ?? new InMemoryRateLimiter(20, 60_000);
  const aiTimeoutMs = options.aiTimeoutMs ?? 22_000;
  const trustProxy =
    options.trustProxy !== undefined
      ? options.trustProxy
      : resolveTrustProxy(process.env.TRUST_PROXY);

  app.disable('x-powered-by');
  app.set('trust proxy', trustProxy);
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    next();
  });
  app.use('/api', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/analyze', async (req, res) => {
    // Privacy: never log req.body or pasted content; never persist anything.

    const body = req.body as Record<string, unknown> | null;
    const requestedLang: LanguageCode =
      body &&
      typeof body === 'object' &&
      typeof body.language === 'string' &&
      VALID_LANGUAGES.has(body.language as LanguageCode)
        ? (body.language as LanguageCode)
        : 'en';
    const serverMsg = getExtraCopy(requestedLang).server;

    const clientIp =
      (typeof req.ip === 'string' && req.ip) ||
      req.socket.remoteAddress ||
      'unknown';

    const limitDecision = rateLimiter.check(clientIp);
    if (!limitDecision.allowed) {
      res.setHeader('Retry-After', String(limitDecision.retryAfterSeconds));
      res.status(429).json({
        error: `${serverMsg.rateLimitedPrefix} ${limitDecision.retryAfterSeconds} ${serverMsg.rateLimitedSuffix}`,
      });
      return;
    }

    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: serverMsg.invalidPayload });
      return;
    }

    const mode = body.mode as InputMode;
    const language = (body.language ?? 'en') as LanguageCode;
    const rawContent = typeof body.content === 'string' ? body.content : '';
    const content = rawContent.trim();
    const rawWebsiteUrl =
      typeof body.websiteUrl === 'string' ? body.websiteUrl.trim() : undefined;
    const rawEmailSender =
      typeof body.emailSender === 'string' ? body.emailSender.trim() : undefined;
    const rawEmailSubject =
      typeof body.emailSubject === 'string' ? body.emailSubject.trim() : undefined;

    if (!VALID_MODES.has(mode)) {
      res.status(400).json({ error: serverMsg.invalidMode });
      return;
    }
    if (!VALID_LANGUAGES.has(language)) {
      res.status(400).json({ error: serverMsg.unsupportedLanguage });
      return;
    }
    if (!content && !(mode === 'website' && rawWebsiteUrl)) {
      res.status(400).json({ error: serverMsg.emptyContent });
      return;
    }
    if (content.length > INPUT_LIMITS.maxContentLength) {
      res.status(400).json({ error: serverMsg.contentTooLong });
      return;
    }
    if (rawWebsiteUrl && rawWebsiteUrl.length > INPUT_LIMITS.maxWebsiteUrlLength) {
      res.status(400).json({ error: serverMsg.websiteUrlTooLong });
      return;
    }
    if (rawEmailSender && rawEmailSender.length > INPUT_LIMITS.maxHeaderFieldLength) {
      res.status(400).json({ error: serverMsg.emailSenderTooLong });
      return;
    }
    if (rawEmailSubject && rawEmailSubject.length > INPUT_LIMITS.maxHeaderFieldLength) {
      res.status(400).json({ error: serverMsg.emailSubjectTooLong });
      return;
    }

    const requestPayload: AnalysisRequest = {
      mode,
      language,
      content,
      websiteUrl: mode === 'website' ? rawWebsiteUrl || undefined : undefined,
      emailSender: mode === 'email' ? rawEmailSender || undefined : undefined,
      emailSubject: mode === 'email' ? rawEmailSubject || undefined : undefined,
    };

    try {
      const { response: ruleOnly, masking } = buildRuleOnlyResponse(
        requestPayload,
        'unavailable',
      );

      // Mask sensitive query parameters/PII in websiteUrl and emailSubject before AI review
      const websiteUrlMasking = requestPayload.websiteUrl
        ? maskSensitiveData(requestPayload.websiteUrl)
        : undefined;
      const emailSubjectMasking = requestPayload.emailSubject
        ? maskSensitiveData(requestPayload.emailSubject)
        : undefined;

      // Avoid double-counting when website-only mode sets content === websiteUrl
      const urlMasksCountSeparately =
        Boolean(websiteUrlMasking && websiteUrlMasking.maskedCount > 0) &&
        requestPayload.content !== requestPayload.websiteUrl;
      const extraMaskedCount =
        (urlMasksCountSeparately ? websiteUrlMasking!.maskedCount : 0) +
        (emailSubjectMasking?.maskedCount ?? 0);
      const mergedMaskedKinds = Array.from(
        new Set([
          ...ruleOnly.maskedSummary.maskedKinds,
          ...(urlMasksCountSeparately ? websiteUrlMasking!.maskedKinds : []),
          ...(emailSubjectMasking?.maskedKinds ?? []),
        ]),
      );
      const ruleOnlyWithMergedMasks =
        extraMaskedCount > 0
          ? {
              ...ruleOnly,
              maskedSummary: {
                maskedCount: ruleOnly.maskedSummary.maskedCount + extraMaskedCount,
                maskedKinds: mergedMaskedKinds,
              },
            }
          : ruleOnly;

      let aiResult: AiCallResult;
      try {
        aiResult = await analyzer(
          {
            mode,
            language,
            maskedContent: masking.maskedText,
            websiteUrl: websiteUrlMasking?.maskedText,
            emailSender: requestPayload.emailSender,
            emailSubject: emailSubjectMasking?.maskedText,
            ruleFindings: ruleOnlyWithMergedMasks.explain.ruleFindings,
            baseRuleVerdict: ruleOnlyWithMergedMasks.detect.baseRuleVerdict,
            ruleScore: ruleOnlyWithMergedMasks.detect.ruleScore,
          },
          aiTimeoutMs,
        );
      } catch {
        aiResult = {
          ok: false,
          reason: serverMsg.aiUnexpectedError,
        };
      }

      if (!aiResult.ok || !aiResult.data) {
        res.json({
          ...ruleOnlyWithMergedMasks,
          aiStatus: 'unavailable',
          aiUnavailableReason: aiResult.reason ?? serverMsg.aiUnreachable,
        });
        return;
      }

      const finalResponse = applyAiGuardrails(
        ruleOnlyWithMergedMasks,
        masking,
        aiResult.data,
        websiteUrlMasking,
        emailSubjectMasking,
      );
      res.json(finalResponse);
    } catch {
      res.status(500).json({ error: serverMsg.internalError });
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: getExtraCopy('en').server.endpointNotFound });
  });

  // Safe JSON parse / payload-limit / fallback error handler (never echoes body or stack traces)
  app.use(
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction,
    ) => {
      if (err && typeof err === 'object') {
        const errObj = err as { status?: number; type?: string };
        if (errObj.status === 413 || errObj.type === 'entity.too.large') {
          res.status(413).json({ error: getExtraCopy('en').server.contentTooLong });
          return;
        }
        if (typeof errObj.status === 'number' && errObj.status >= 400 && errObj.status < 500) {
          res.status(400).json({ error: getExtraCopy('en').server.malformedJson });
          return;
        }
      }
      res.status(500).json({ error: getExtraCopy('en').server.internalError });
    },
  );

  return app;
}
