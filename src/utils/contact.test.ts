import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactSubmission } from './contact';

test('validateContactSubmission rejects invalid email and short fields', () => {
  const invalid = validateContactSubmission({
    name: 'A',
    email: 'invalid-email',
    topic: '',
    message: 'Hi',
  });

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.topic);
  assert.ok(invalid.errors.message);
});

test('validateContactSubmission accepts complete valid input', () => {
  const valid = validateContactSubmission({
    name: 'Maya Lin',
    email: 'maya.lin@example.org',
    topic: 'Educational Partnership',
    message: 'We would love to use NEXORA materials in our high school seminar.',
  });

  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
