import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMEBACK_GUIDANCE_LIST,
  formatCountdownMmSs,
  getComebackGuidance,
} from './comeback';

test('COMEBACK_GUIDANCE_LIST covers overwhelmed, invisible-progress, setback, and drained', () => {
  assert.equal(COMEBACK_GUIDANCE_LIST.length, 4);
  assert.equal(getComebackGuidance('setback').id, 'setback');
  assert.ok(getComebackGuidance('overwhelmed').microStep.length > 20);
});

test('formatCountdownMmSs formats minutes and seconds with zero padding', () => {
  assert.equal(formatCountdownMmSs(600), '10:00');
  assert.equal(formatCountdownMmSs(125), '02:05');
  assert.equal(formatCountdownMmSs(0), '00:00');
  assert.equal(formatCountdownMmSs(-10), '00:00');
});
