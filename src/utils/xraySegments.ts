import type { AiFinding, ManipulationTactic, RuleFinding } from '../../shared/types.ts';

export interface XRaySegment {
  text: string;
  start: number;
  end: number;
  findingIds: string[];
  sources: Array<'rule' | 'ai'>;
  primaryTactic?: ManipulationTactic;
}

interface RawSpan {
  id: string;
  start: number;
  end: number;
  source: 'rule' | 'ai';
  tactic: ManipulationTactic;
}

function mergeSpansToSegments(text: string, spans: RawSpan[]): XRaySegment[] {
  if (!text) return [];

  if (spans.length === 0) {
    return [
      {
        text,
        start: 0,
        end: text.length,
        findingIds: [],
        sources: [],
      },
    ];
  }

  const boundarySet = new Set<number>([0, text.length]);
  for (const s of spans) {
    boundarySet.add(s.start);
    boundarySet.add(s.end);
  }
  const boundaries = Array.from(boundarySet).sort((a, b) => a - b);

  const segments: XRaySegment[] = [];
  for (let i = 0; i < boundaries.length - 1; i += 1) {
    const start = boundaries[i];
    const end = boundaries[i + 1];
    if (end <= start) continue;

    const covering = spans.filter((s) => s.start <= start && s.end >= end);
    const findingIds = covering.map((s) => s.id);
    const sources = Array.from(new Set(covering.map((s) => s.source)));
    segments.push({
      text: text.slice(start, end),
      start,
      end,
      findingIds,
      sources,
      primaryTactic: covering[0]?.tactic,
    });
  }

  return segments;
}

/**
 * Splits raw plain body text into non-overlapping slices for safe React rendering
 * (zero raw HTML / zero dangerouslySetInnerHTML). Overlapping rule and AI spans
 * are merged cleanly by boundary points so every character renders exactly once.
 * Each body index is verified against originalQuote so header indices never leak.
 */
export function buildXRaySegments(
  originalText: string,
  ruleFindings: RuleFinding[],
  aiFindings: AiFinding[],
): XRaySegment[] {
  if (!originalText) return [];

  const spans: RawSpan[] = [];
  for (const rf of ruleFindings) {
    if (
      rf.startIndex >= 0 &&
      rf.endIndex > rf.startIndex &&
      rf.endIndex <= originalText.length &&
      originalText.slice(rf.startIndex, rf.endIndex) === rf.originalQuote
    ) {
      spans.push({
        id: rf.id,
        start: rf.startIndex,
        end: rf.endIndex,
        source: 'rule',
        tactic: rf.tactic,
      });
    }
  }
  for (const af of aiFindings) {
    if (
      af.startIndex >= 0 &&
      af.endIndex > af.startIndex &&
      af.endIndex <= originalText.length &&
      originalText.slice(af.startIndex, af.endIndex) === af.originalQuote
    ) {
      spans.push({
        id: af.id,
        start: af.startIndex,
        end: af.endIndex,
        source: 'ai',
        tactic: af.tactic,
      });
    }
  }

  return mergeSpansToSegments(originalText, spans);
}

export type HeaderFieldKind = 'url' | 'emailSender' | 'emailSubject';

/**
 * Highlights verbatim evidence inside non-body metadata headers (Website URL,
 * Email From, Email Subject) without ever reusing body offsets.
 */
export function buildHeaderXRaySegments(
  headerText: string,
  ruleFindings: RuleFinding[],
  aiFindings: AiFinding[],
  headerKind: HeaderFieldKind = 'url',
): XRaySegment[] {
  if (!headerText) return [];

  const spans: RawSpan[] = [];

  for (const rf of ruleFindings) {
    const quote = rf.originalQuote;
    if (!quote) continue;

    const isRelevantRule =
      rf.startIndex === -1 ||
      (headerKind === 'url' && rf.ruleId.startsWith('url_')) ||
      (headerKind === 'emailSender' &&
        (rf.ruleId === 'email_freemail_impersonation' ||
          rf.ruleId === 'email_display_domain_mismatch' ||
          rf.ruleId.startsWith('url_'))) ||
      (headerKind === 'emailSubject' && rf.ruleId === 'email_urgent_subject');

    if (!isRelevantRule) continue;

    const idx = headerText.indexOf(quote);
    if (idx >= 0) {
      spans.push({
        id: rf.id,
        start: idx,
        end: idx + quote.length,
        source: 'rule',
        tactic: rf.tactic,
      });
    }
  }

  for (const af of aiFindings) {
    const quote = af.originalQuote;
    if (!quote) continue;
    // Always highlight header-targeted AI findings (startIndex === -1), or exact longer quotes present in the header.
    if (af.startIndex !== -1 && quote.length < 6) continue;
    const idx = headerText.indexOf(quote);
    if (idx >= 0) {
      spans.push({
        id: af.id,
        start: idx,
        end: idx + quote.length,
        source: 'ai',
        tactic: af.tactic,
      });
    }
  }

  return mergeSpansToSegments(headerText, spans);
}
