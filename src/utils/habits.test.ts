import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateHabitStreak,
  CORE_DAILY_HABITS,
  createSeededHabitLog,
  formatDateKey,
  getRecentDateKeys,
  toggleHabitForDate,
} from './habits';

test('CORE_DAILY_HABITS contains hydration, mid-day daylight, digital sunset, and breathing reset', () => {
  assert.equal(CORE_DAILY_HABITS.length, 4);
  const titles = CORE_DAILY_HABITS.map((h) => h.title);
  assert.ok(titles.includes('Morning Hydration'));
  assert.ok(titles.includes('15-Minute Mid-Day Break'));
  assert.ok(titles.includes('Digital Sunset'));
  assert.ok(titles.includes('Two-Minute Mindful Breathing Reset'));
});

test('toggleHabitForDate adds and removes habit ids cleanly', () => {
  const dateKey = '2026-11-29';
  const afterAdd = toggleHabitForDate({}, dateKey, 'morning-hydration');
  assert.deepEqual(afterAdd[dateKey], ['morning-hydration']);

  const afterRemove = toggleHabitForDate(afterAdd, dateKey, 'morning-hydration');
  assert.deepEqual(afterRemove[dateKey], []);
});

test('calculateHabitStreak counts consecutive active days and respects seeded baseline', () => {
  const anchor = new Date(2026, 10, 29); // Nov 29, 2026
  const seeded = createSeededHabitLog(anchor);
  // Prior 3 consecutive days active, today not yet logged => streak of 3
  assert.equal(calculateHabitStreak(seeded, anchor, 1), 3);

  const withToday = toggleHabitForDate(seeded, formatDateKey(anchor), 'morning-hydration');
  assert.equal(calculateHabitStreak(withToday, anchor, 1), 4);
});

test('getRecentDateKeys returns chronological 7-day window ending on anchorDate', () => {
  const anchor = new Date(2026, 10, 29);
  const keys = getRecentDateKeys(anchor, 7);
  assert.equal(keys.length, 7);
  assert.equal(keys[0], '2026-11-23');
  assert.equal(keys[6], '2026-11-29');
});
