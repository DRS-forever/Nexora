export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
] as const;

export type AllowedImageMimeType = (typeof ALLOWED_IMAGE_MIME_TYPES)[number];

export const MAX_IMAGE_BYTES = 6 * 1024 * 1024; // 6 MB

export type ForensicVerdict =
  | 'likely-authentic'
  | 'uncertain-inconclusive'
  | 'likely-ai-or-manipulated';

export type ConfidenceBand = 'High' | 'Moderate' | 'Low';

export type SignalCategory = 'authentic-cue' | 'synthetic-cue' | 'neutral';

export interface ForensicSignal {
  area: string;
  finding: string;
  signalType: SignalCategory;
}

export interface ForensicReport {
  verdict: ForensicVerdict;
  confidenceBand: ConfidenceBand;
  summary: string;
  observedSignals: ForensicSignal[];
  verificationSteps: string[];
  limitationNote: string;
}

export interface ValidatedImageRequest {
  mimeType: AllowedImageMimeType;
  data: string;
  contextNote?: string;
}

const BASE64_PATTERN = /^[A-Za-z0-9+/]+={0,2}$/;

export function isAllowedImageMimeType(mimeType: unknown): mimeType is AllowedImageMimeType {
  return (
    typeof mimeType === 'string' &&
    (ALLOWED_IMAGE_MIME_TYPES as readonly string[]).includes(mimeType)
  );
}

export function estimateBase64ByteSize(base64: string): number {
  const clean = base64.replace(/\s+/g, '');
  if (!clean) {
    return 0;
  }
  const padding = clean.endsWith('==') ? 2 : clean.endsWith('=') ? 1 : 0;
  return Math.floor((clean.length * 3) / 4) - padding;
}

export function validateImageAnalysisRequest(
  payload: unknown,
): { ok: true; value: ValidatedImageRequest } | { ok: false; error: string } {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }

  const record = payload as Record<string, unknown>;
  if (!isAllowedImageMimeType(record.mimeType)) {
    return {
      ok: false,
      error: 'Unsupported image format. Please upload a JPEG, PNG, WebP, or GIF image.',
    };
  }

  if (typeof record.data !== 'string') {
    return { ok: false, error: 'Image data is required.' };
  }

  const strippedDataUrl = record.data.includes(',')
    ? record.data.slice(record.data.indexOf(',') + 1)
    : record.data;
  const cleanBase64 = strippedDataUrl.replace(/\s+/g, '');

  if (cleanBase64.length === 0) {
    return { ok: false, error: 'Uploaded image appears empty.' };
  }

  if (cleanBase64.length % 4 !== 0 || !BASE64_PATTERN.test(cleanBase64)) {
    return { ok: false, error: 'Image payload is not valid base64-encoded image data.' };
  }

  const estimatedBytes = estimateBase64ByteSize(cleanBase64);
  if (estimatedBytes <= 0 || estimatedBytes > MAX_IMAGE_BYTES) {
    return {
      ok: false,
      error: 'Image exceeds the 6 MB upload limit. Please choose a smaller image.',
    };
  }

  let contextNote: string | undefined;
  if (typeof record.contextNote === 'string') {
    const trimmedNote = record.contextNote.trim();
    if (trimmedNote.length > 280) {
      return {
        ok: false,
        error: 'Context note must be 280 characters or fewer.',
      };
    }
    if (trimmedNote.length > 0) {
      contextNote = trimmedNote;
    }
  }

  return {
    ok: true,
    value: {
      mimeType: record.mimeType,
      data: cleanBase64,
      contextNote,
    },
  };
}

const VALID_VERDICTS: readonly ForensicVerdict[] = [
  'likely-authentic',
  'uncertain-inconclusive',
  'likely-ai-or-manipulated',
];

const VALID_CONFIDENCE: readonly ConfidenceBand[] = ['High', 'Moderate', 'Low'];

const VALID_SIGNAL_TYPES: readonly SignalCategory[] = [
  'authentic-cue',
  'synthetic-cue',
  'neutral',
];

export function normalizeForensicReport(raw: unknown): ForensicReport | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }

  const obj = raw as Record<string, unknown>;
  const verdict = VALID_VERDICTS.includes(obj.verdict as ForensicVerdict)
    ? (obj.verdict as ForensicVerdict)
    : 'uncertain-inconclusive';

  const confidenceBand = VALID_CONFIDENCE.includes(obj.confidenceBand as ConfidenceBand)
    ? (obj.confidenceBand as ConfidenceBand)
    : 'Moderate';

  const summary = typeof obj.summary === 'string' ? obj.summary.trim() : '';
  if (!summary) {
    return null;
  }

  const observedSignals: ForensicSignal[] = Array.isArray(obj.observedSignals)
    ? obj.observedSignals
        .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
        .map((item) => ({
          area: typeof item.area === 'string' && item.area.trim() ? item.area.trim() : 'Visual Detail',
          finding:
            typeof item.finding === 'string' && item.finding.trim() ? item.finding.trim() : '',
          signalType: VALID_SIGNAL_TYPES.includes(item.signalType as SignalCategory)
            ? (item.signalType as SignalCategory)
            : 'neutral',
        }))
        .filter((item) => item.finding.length > 0)
        .slice(0, 6)
    : [];

  const verificationSteps: string[] = Array.isArray(obj.verificationSteps)
    ? obj.verificationSteps
        .filter((step): step is string => typeof step === 'string' && step.trim().length > 0)
        .map((step) => step.trim())
        .slice(0, 5)
    : [];

  const limitationNote =
    typeof obj.limitationNote === 'string' && obj.limitationNote.trim()
      ? obj.limitationNote.trim()
      : 'Visual inspection highlights observable cues only; always confirm high-stakes images through primary sources and original metadata.';

  return {
    verdict,
    confidenceBand,
    summary,
    observedSignals,
    verificationSteps,
    limitationNote,
  };
}
