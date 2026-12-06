import type { MaskKind, MaskReplacement, MaskingResult } from './types.ts';

interface RawCandidate {
  kind: MaskKind;
  start: number;
  end: number;
  original: string;
}

/**
 * Deterministic, linear-time PII masker executed before any AI API call.
 * Masks: emails, 12-digit ID-like numbers (e.g. Aadhaar-like), phone numbers,
 * bank/card account numbers (9-18 digits), and OTP/PIN-like codes near sensitive keywords.
 */
export function maskSensitiveData(input: string): MaskingResult {
  if (!input) {
    return { maskedText: '', replacements: [], maskedCount: 0, maskedKinds: [] };
  }

  const candidates: RawCandidate[] = [];

  const collect = (regex: RegExp, kind: MaskKind, groupIndex = 0) => {
    regex.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(input)) !== null) {
      const text = match[groupIndex];
      if (!text) continue;
      const start =
        groupIndex === 0
          ? match.index
          : match.index + match[0].indexOf(text);
      const end = start + text.length;
      candidates.push({ kind, start, end, original: text });
    }
  };

  // 1. Email addresses (bounded classes, no nested quantifiers)
  collect(
    /\b[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]{1,63}(?:\.[A-Za-z0-9-]{1,63}){1,4}\b/g,
    'email',
  );

  // 2. 12-digit ID-like numbers (e.g., 1234 5678 9012, 1234-5678-9012, 123456789012)
  collect(/(?<!\d)\d{4}[\s-]?\d{4}[\s-]?\d{4}(?!\d)/g, 'id_number');
  // 2b. Indian PAN-format alphanumeric IDs (5 uppercase letters + 4 digits + 1 uppercase letter)
  collect(/\b[A-Z]{5}\d{4}[A-Z]\b/g, 'id_number');

  // 3. Phone numbers: +91 / international (including multi-dash like +91-987-654-3210) or 10-digit Indian mobile numbers
  {
    const intlPhoneRegex = /(?<!\d)\+\d{1,3}(?:[\s.-]?\d{2,5}){2,4}(?!\d)/g;
    let match: RegExpExecArray | null;
    while ((match = intlPhoneRegex.exec(input)) !== null) {
      const digitCount = match[0].replace(/\D/g, '').length;
      if (digitCount >= 10 && digitCount <= 15) {
        candidates.push({
          kind: 'phone',
          start: match.index,
          end: match.index + match[0].length,
          original: match[0],
        });
      }
    }
  }
  collect(/(?<!\d)[6-9]\d{4}[\s-]?\d{5}(?!\d)/g, 'phone');

  // 4. Bank / card / account numbers (13-18 digits, or 9-18 digits grouped in 4s)
  collect(/(?<!\d)\d{4}[\s-]\d{4}[\s-]\d{4}[\s-]\d{4}(?!\d)/g, 'account');
  collect(/(?<!\d)\d{9,18}(?!\d)/g, 'account');

  // 5. OTP / PIN / CVV codes (4-8 digits appearing right after or right before sensitive keywords, including Indic/Urdu scripts)
  const regionalOtpWords =
    '(?:ओटीपी|पिन|ওটিপি|পিন|অ[\'’]?টিপি|ఓటీపీ|పిన్|ஓடிபி|பின்|ઓટીપી|પિન|او\\s*ٹی\\s*پی|پن|ಒಟಿಪಿ|ಪಿನ್|ଓଟିପି|ପିନ୍|ഒടിപി|പിൻ|ਓਟੀਪੀ|ਪਿੰਨ)';
  collect(
    /\b(?:otp|pin|mpin|cvv|passcode|verification\s+code|security\s+code)\b[^0-9\n.,;!?]{0,20}(\d{4,8})\b/gi,
    'otp_code',
    1,
  );
  collect(
    /(?<![\d-])(\d{4,8})\b[^0-9\n.,;!?]{0,18}\b(?:is\s+your\s+)?(?:otp|pin|mpin|cvv|passcode|verification\s+code|security\s+code)\b/gi,
    'otp_code',
    1,
  );
  collect(
    new RegExp(`${regionalOtpWords}[^0-9\\n.,;!?]{0,20}(\\d{4,8})\\b`, 'gu'),
    'otp_code',
    1,
  );
  collect(
    new RegExp(`(?<![\\d-])(\\d{4,8})\\b[^0-9\\n.,;!?]{0,18}${regionalOtpWords}`, 'gu'),
    'otp_code',
    1,
  );
  // Also catch "code: 948210"
  collect(/\b(?:code)\s*[:=-]\s*(\d{4,8})\b/gi, 'otp_code', 1);

  // Sort by start offset, then by priority order (email -> id_number -> phone -> account -> otp_code), then longer match
  const kindPriority: Record<MaskKind, number> = {
    email: 1,
    id_number: 2,
    phone: 3,
    account: 4,
    otp_code: 5,
  };

  candidates.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    if (kindPriority[a.kind] !== kindPriority[b.kind]) {
      return kindPriority[a.kind] - kindPriority[b.kind];
    }
    return b.end - a.end;
  });

  // Deduplicate overlapping spans greedily
  const accepted: RawCandidate[] = [];
  let cursor = 0;
  for (const cand of candidates) {
    if (cand.start >= cursor) {
      accepted.push(cand);
      cursor = cand.end;
    }
  }

  const counters: Record<MaskKind, number> = {
    email: 0,
    id_number: 0,
    phone: 0,
    account: 0,
    otp_code: 0,
  };

  const labelMap: Record<MaskKind, string> = {
    email: 'EMAIL',
    id_number: 'ID_NUMBER',
    phone: 'PHONE',
    account: 'ACCOUNT',
    otp_code: 'OTP_CODE',
  };

  const replacements: MaskReplacement[] = [];
  const parts: string[] = [];
  let origCursor = 0;
  let maskedCursor = 0;

  for (const item of accepted) {
    if (item.start > origCursor) {
      const unchanged = input.slice(origCursor, item.start);
      parts.push(unchanged);
      maskedCursor += unchanged.length;
    }
    counters[item.kind] += 1;
    const token = `[${labelMap[item.kind]}_${counters[item.kind]}]`;
    parts.push(token);
    replacements.push({
      token,
      kind: item.kind,
      original: item.original,
      originalStart: item.start,
      originalEnd: item.end,
      maskedStart: maskedCursor,
      maskedEnd: maskedCursor + token.length,
    });
    maskedCursor += token.length;
    origCursor = item.end;
  }

  if (origCursor < input.length) {
    parts.push(input.slice(origCursor));
  }

  const maskedKinds = Array.from(new Set(replacements.map((r) => r.kind)));

  return {
    maskedText: parts.join(''),
    replacements,
    maskedCount: replacements.length,
    maskedKinds,
  };
}

/**
 * Maps a character offset in maskedText back to the corresponding character offset
 * in originalText. When mapping a span start, snaps to originalStart if inside a token;
 * when mapping a span end, snaps to originalEnd if inside a token.
 */
export function mapMaskedOffsetToOriginal(
  offset: number,
  replacements: MaskReplacement[],
  boundary: 'start' | 'end',
): number {
  let delta = 0;
  for (const r of replacements) {
    if (offset < r.maskedStart) {
      return offset + delta;
    }
    if (offset >= r.maskedStart && offset <= r.maskedEnd) {
      if (offset === r.maskedStart) return r.originalStart;
      if (offset === r.maskedEnd) return r.originalEnd;
      return boundary === 'start' ? r.originalStart : r.originalEnd;
    }
    delta += (r.originalEnd - r.originalStart) - (r.maskedEnd - r.maskedStart);
  }
  return offset + delta;
}

export function mapMaskedSpanToOriginal(
  originalText: string,
  replacements: MaskReplacement[],
  maskedStart: number,
  maskedEnd: number,
): { startIndex: number; endIndex: number; originalQuote: string } {
  const startIndex = Math.max(
    0,
    Math.min(
      originalText.length,
      mapMaskedOffsetToOriginal(maskedStart, replacements, 'start'),
    ),
  );
  const endIndex = Math.max(
    startIndex,
    Math.min(
      originalText.length,
      mapMaskedOffsetToOriginal(maskedEnd, replacements, 'end'),
    ),
  );
  return {
    startIndex,
    endIndex,
    originalQuote: originalText.slice(startIndex, endIndex),
  };
}

/**
 * Extract only the non-personal domain portion from an email sender string
 * so brand impersonation can be checked without sending personal usernames to AI.
 */
export function extractSenderDomain(emailSender?: string): string | undefined {
  if (!emailSender) return undefined;
  const match = emailSender.match(/@([A-Za-z0-9.-]{2,120})/);
  return match ? match[1].toLowerCase() : undefined;
}
