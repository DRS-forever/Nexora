export interface DailyHabitItem {
  id: string;
  titleKey: 'hydration' | 'daylight' | 'digitalSunset' | 'breathing' | 'custom';
  title: string;
  detail: string;
  targetLabel: string;
  isCustom?: boolean;
}

export type HabitCompletionLog = Record<string, string[]>; // dateKey (YYYY-MM-DD) -> array of completed habit IDs

export const HABITS_STORAGE_KEY = 'nexora-daily-habits-v1';

export const CORE_DAILY_HABITS: DailyHabitItem[] = [
  {
    id: 'morning-hydration',
    titleKey: 'hydration',
    title: 'Morning Hydration',
    detail: '500ml water right after waking up to restore overnight hydration before caffeine.',
    targetLabel: '500 ml',
  },
  {
    id: 'midday-daylight',
    titleKey: 'daylight',
    title: '15-Minute Mid-Day Break',
    detail: 'Step outside into natural outdoor daylight away from screens to reset circadian focus.',
    targetLabel: '15 min outdoor',
  },
  {
    id: 'digital-sunset',
    titleKey: 'digitalSunset',
    title: 'Digital Sunset',
    detail: 'Power down bright notifications and feeds 30 minutes before sleep for deeper rest.',
    targetLabel: '30 min pre-sleep',
  },
  {
    id: 'mindful-breathing',
    titleKey: 'breathing',
    title: 'Two-Minute Mindful Breathing Reset',
    detail: 'Slow 4-second inhale and 6-second exhale pacing to settle nervous system tension.',
    targetLabel: '2 min reset',
  },
];

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getRecentDateKeys(anchorDate: Date, daysCount = 7): string[] {
  const keys: string[] = [];
  for (let offset = daysCount - 1; offset >= 0; offset -= 1) {
    const d = new Date(anchorDate.getFullYear(), anchorDate.getMonth(), anchorDate.getDate() - offset);
    keys.push(formatDateKey(d));
  }
  return keys;
}

export function toggleHabitForDate(
  log: HabitCompletionLog,
  dateKey: string,
  habitId: string,
): HabitCompletionLog {
  const current = log[dateKey] ?? [];
  const exists = current.includes(habitId);
  const nextForDate = exists
    ? current.filter((id) => id !== habitId)
    : [...current, habitId];

  return {
    ...log,
    [dateKey]: nextForDate,
  };
}

/**
 * Counts consecutive days ending on todayKey (or yesterday if today is not yet completed)
 * where at least `minCompletedPerDay` habits were logged.
 */
export function calculateHabitStreak(
  log: HabitCompletionLog,
  anchorDate: Date,
  minCompletedPerDay = 1,
): number {
  const todayKey = formatDateKey(anchorDate);
  const todayCount = (log[todayKey] ?? []).length;

  let streak = 0;
  const startOffset = todayCount >= minCompletedPerDay ? 0 : 1;

  for (let offset = startOffset; offset < 365; offset += 1) {
    const d = new Date(anchorDate.getFullYear(), anchorDate.getMonth(), anchorDate.getDate() - offset);
    const key = formatDateKey(d);
    const count = (log[key] ?? []).length;
    if (count >= minCompletedPerDay) {
      streak += 1;
    } else {
      break;
    }
  }

  return streak;
}

export function createSeededHabitLog(anchorDate: Date): HabitCompletionLog {
  const keys = getRecentDateKeys(anchorDate, 7);
  // Seed the prior 3 days thoughtfully so first-time visitors see a realistic streak baseline,
  // while leaving today's check-ins interactive for the user to complete.
  const log: HabitCompletionLog = {};
  if (keys.length >= 4) {
    log[keys[keys.length - 4]] = ['morning-hydration', 'midday-daylight', 'mindful-breathing'];
    log[keys[keys.length - 3]] = ['morning-hydration', 'digital-sunset', 'mindful-breathing'];
    log[keys[keys.length - 2]] = ['morning-hydration', 'midday-daylight', 'digital-sunset', 'mindful-breathing'];
  }
  return log;
}
