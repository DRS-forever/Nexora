import test from 'node:test';
import assert from 'node:assert/strict';
import {
  estimateBase64ByteSize,
  MAX_IMAGE_BYTES,
  normalizeForensicReport,
  validateImageAnalysisRequest,
} from './imageForensics';

const SAMPLE_TINY_PNG_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

test('validateImageAnalysisRequest accepts valid image payloads and strips data URL prefix', () => {
  const result = validateImageAnalysisRequest({
    mimeType: 'image/png',
    data: `data:image/png;base64,${SAMPLE_TINY_PNG_BASE64}`,
    contextNote: '  Shared on a local news feed  ',
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.value.mimeType, 'image/png');
    assert.equal(result.value.data, SAMPLE_TINY_PNG_BASE64);
    assert.equal(result.value.contextNote, 'Shared on a local news feed');
  }
});

test('validateImageAnalysisRequest rejects unsupported MIME types, invalid base64, and oversized payloads', () => {
  const badMime = validateImageAnalysisRequest({
    mimeType: 'image/svg+xml',
    data: SAMPLE_TINY_PNG_BASE64,
  });
  assert.equal(badMime.ok, false);

  const badBase64 = validateImageAnalysisRequest({
    mimeType: 'image/jpeg',
    data: 'not-valid-base64!!!',
  });
  assert.equal(badBase64.ok, false);

  const oversizedBase64 = 'A'.repeat(Math.ceil(((MAX_IMAGE_BYTES + 1024) * 4) / 3));
  assert.ok(estimateBase64ByteSize(oversizedBase64) > MAX_IMAGE_BYTES);
  const tooLarge = validateImageAnalysisRequest({
    mimeType: 'image/jpeg',
    data: oversizedBase64,
  });
  assert.equal(tooLarge.ok, false);
});

test('normalizeForensicReport validates structured model output and safely defaults optional fields', () => {
  const invalid = normalizeForensicReport({ verdict: 'likely-authentic', summary: '' });
  assert.equal(invalid, null);

  const valid = normalizeForensicReport({
    verdict: 'likely-ai-or-manipulated',
    confidenceBand: 'High',
    summary: 'Asymmetric facial lighting and warped background text suggest synthetic generation.',
    observedSignals: [
      {
        area: 'Background Signage',
        finding: 'Characters distort into unreadable shapes along the storefront.',
        signalType: 'synthetic-cue',
      },
    ],
    verificationSteps: ['Run a reverse image search to check for an original source.'],
  });

  assert.ok(valid);
  assert.equal(valid.verdict, 'likely-ai-or-manipulated');
  assert.equal(valid.confidenceBand, 'High');
  assert.equal(valid.observedSignals.length, 1);
  assert.ok(valid.limitationNote.length > 0);
});
