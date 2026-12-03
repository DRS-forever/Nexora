import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Droplets,
  Flame,
  MoonStar,
  Play,
  Plus,
  RotateCcw,
  Square,
  Sun,
  Trash2,
  Wind,
} from 'lucide-react';
import {
  calculateHabitStreak,
  CORE_DAILY_HABITS,
  createSeededHabitLog,
  formatDateKey,
  getRecentDateKeys,
  HABITS_STORAGE_KEY,
  toggleHabitForDate,
  type DailyHabitItem,
  type HabitCompletionLog,
} from '../utils/habits';
import type { NexoraTranslations } from '../utils/i18n';

interface DailyHabitSnapshotSectionProps {
  t: NexoraTranslations;
}

const CUSTOM_HABITS_STORAGE_KEY = 'nexora-custom-habits-v1';
const BREATHING_TOTAL_SECONDS = 120;

const HABIT_ICONS: Record<DailyHabitItem['titleKey'], typeof Droplets> = {
  hydration: Droplets,
  daylight: Sun,
  digitalSunset: MoonStar,
  breathing: Wind,
  custom: Check,
};

function getBreathingCue(elapsedSeconds: number): { phase: string; cycleSecond: number } {
  const mod = elapsedSeconds % 14; // 4s inhale + 4s hold + 6s exhale
  if (mod < 4) {
    return { phase: 'Inhale Slowly', cycleSecond: 4 - mod };
  }
  if (mod < 8) {
    return { phase: 'Hold Gently', cycleSecond: 8 - mod };
  }
  return { phase: 'Exhale Calmly', cycleSecond: 14 - mod };
}

export function DailyHabitSnapshotSection({ t }: DailyHabitSnapshotSectionProps) {
  const anchorDate = useMemo(() => new Date(), []);
  const todayKey = useMemo(() => formatDateKey(anchorDate), [anchorDate]);
  const recentKeys = useMemo(() => getRecentDateKeys(anchorDate, 7), [anchorDate]);

  const [customHabits, setCustomHabits] = useState<DailyHabitItem[]>(() => {
    try {
      const raw =
        typeof window !== 'undefined'
          ? window.localStorage.getItem(CUSTOM_HABITS_STORAGE_KEY)
          : null;
      if (!raw) {
        return [];
      }
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(
        (item): item is DailyHabitItem =>
          item !== null &&
          typeof item === 'object' &&
          typeof (item as DailyHabitItem).id === 'string' &&
          typeof (item as DailyHabitItem).title === 'string',
      );
    } catch {
      return [];
    }
  });

  const [habitLog, setHabitLog] = useState<HabitCompletionLog>(() => {
    try {
      const raw =
        typeof window !== 'undefined' ? window.localStorage.getItem(HABITS_STORAGE_KEY) : null;
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const sanitized: HabitCompletionLog = {};
          for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
            if (Array.isArray(value)) {
              sanitized[key] = value.filter((id): id is string => typeof id === 'string');
            }
          }
          return sanitized;
        }
      }
    } catch {
      // Fall back to deterministic 3-day seeded log
    }
    return createSeededHabitLog(anchorDate);
  });

  const [newHabitTitle, setNewHabitTitle] = useState('');
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathingElapsed, setBreathingElapsed] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(habitLog));
    } catch {
      // Ignore storage failures
    }
  }, [habitLog]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_HABITS_STORAGE_KEY, JSON.stringify(customHabits));
    } catch {
      // Ignore storage failures
    }
  }, [customHabits]);

  useEffect(() => {
    if (!breathingActive) {
      return;
    }
    const timer = window.setInterval(() => {
      setBreathingElapsed((prev) => {
        if (prev + 1 >= BREATHING_TOTAL_SECONDS) {
          setBreathingActive(false);
          setHabitLog((currentLog) => {
            const existing = currentLog[todayKey] ?? [];
            if (existing.includes('mindful-breathing')) {
              return currentLog;
            }
            return toggleHabitForDate(currentLog, todayKey, 'mindful-breathing');
          });
          return BREATHING_TOTAL_SECONDS;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [breathingActive, todayKey]);

  const allHabits = [...CORE_DAILY_HABITS, ...customHabits];
  const completedTodayIds = habitLog[todayKey] ?? [];
  const completedTodayCount = allHabits.filter((h) => completedTodayIds.includes(h.id)).length;
  const activeStreak = calculateHabitStreak(habitLog, anchorDate, 1);

  const getLocalizedHabitTitle = (habit: DailyHabitItem): string => {
    if (habit.titleKey === 'hydration') return t.habitHydration;
    if (habit.titleKey === 'daylight') return t.habitDaylight;
    if (habit.titleKey === 'digitalSunset') return t.habitDigitalSunset;
    if (habit.titleKey === 'breathing') return t.habitBreathing;
    return habit.title;
  };

  const handleToggleHabit = (habitId: string) => {
    setHabitLog((prev) => toggleHabitForDate(prev, todayKey, habitId));
  };

  const handleAddCustomHabit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newHabitTitle.trim();
    if (!cleaned) {
      return;
    }
    const id = `custom-${Date.now()}`;
    setCustomHabits((prev) => [
      ...prev,
      {
        id,
        titleKey: 'custom',
        title: cleaned,
        detail: 'Personal daily consistency commitment.',
        targetLabel: 'Daily',
        isCustom: true,
      },
    ]);
    setNewHabitTitle('');
  };

  const handleRemoveCustomHabit = (habitId: string) => {
    setCustomHabits((prev) => prev.filter((item) => item.id !== habitId));
  };

  const breathingCue = getBreathingCue(breathingElapsed);
  const breathingRemaining = Math.max(0, BREATHING_TOTAL_SECONDS - breathingElapsed);

  return (
    <section id="daily-habits" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="nx-accent-text text-sm font-medium">{t.habitsEyebrow}</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {t.habitsTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">{t.habitsSubtitle}</p>
          </div>

          {/* Live Streak & Today Completion Summary */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="glass-surface flex items-center gap-3 rounded-xl px-4 py-3">
              <span className="nx-icon-box-active flex h-10 w-10 items-center justify-center rounded-lg border">
                <Flame className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-medium text-slate-400">{t.streakLabel}</p>
                <p className="font-mono text-xl font-bold text-white tabular-nums">
                  {activeStreak} {activeStreak === 1 ? 'Day' : 'Days'}
                </p>
              </div>
            </div>

            <div className="glass-surface rounded-xl px-4 py-3">
              <p className="text-[11px] font-medium text-slate-400">{t.completedTodayLabel}</p>
              <p className="nx-accent-text font-mono text-xl font-bold tabular-nums">
                {completedTodayCount} / {allHabits.length}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Today Checklist */}
          <div className="space-y-3 lg:col-span-7">
            {allHabits.map((habit) => {
              const Icon = HABIT_ICONS[habit.titleKey] ?? Check;
              const isDone = completedTodayIds.includes(habit.id);

              return (
                <div
                  key={habit.id}
                  className={`flex items-start justify-between gap-4 rounded-2xl border p-4 sm:p-5 transition-all duration-150 ${
                    isDone ? 'nx-card-active' : 'glass-surface'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggleHabit(habit.id)}
                    aria-pressed={isDone}
                    className="flex flex-1 items-start gap-3.5 text-left cursor-pointer"
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        isDone
                          ? 'nx-active-tab border-transparent'
                          : 'border-slate-600 bg-slate-900/80 text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isDone ? 'nx-accent-text' : 'text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-base font-semibold text-white">
                          {getLocalizedHabitTitle(habit)}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{habit.detail}</p>
                      <p className="nx-accent-soft mt-1.5 font-mono text-[11px] tabular-nums">
                        Target: {habit.targetLabel} · {isDone ? 'Logged Today' : 'Tap to Log'}
                      </p>
                    </div>
                  </button>

                  {habit.isCustom && (
                    <button
                      type="button"
                      onClick={() => handleRemoveCustomHabit(habit.id)}
                      aria-label={`Remove habit ${habit.title}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/70 text-slate-400 hover:border-rose-400/50 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              );
            })}

            {/* Add Custom Habit Form */}
            <form
              onSubmit={handleAddCustomHabit}
              className="glass-surface flex flex-col gap-2.5 rounded-2xl p-4 sm:flex-row sm:items-center"
            >
              <label htmlFor="custom-habit-input" className="sr-only">
                Add a personal daily habit
              </label>
              <input
                id="custom-habit-input"
                type="text"
                value={newHabitTitle}
                onChange={(e) => setNewHabitTitle(e.target.value)}
                placeholder="Add your own good daily habit (e.g., 20-page evening reading)..."
                className="flex-1 rounded-lg border border-slate-700/80 bg-slate-950/75 px-3.5 py-2 text-sm text-white placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="nx-cta-btn inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add Habit</span>
              </button>
            </form>
          </div>

          {/* Right Column: 7-Day Streak Snapshot & 2-Minute Guided Breathing Reset */}
          <div className="space-y-6 lg:col-span-5">
            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-white">
                  7-Day Habit Snapshot
                </h3>
                <span className="font-mono text-xs text-slate-400 tabular-nums">Last 7 Days</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                Daily completions are saved locally in your browser so your streak builds over time.
              </p>

              <div className="mt-5 grid grid-cols-7 gap-2">
                {recentKeys.map((dateKey) => {
                  const dateObj = new Date(`${dateKey}T12:00:00`);
                  const dayShort = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
                  const count = (habitLog[dateKey] ?? []).length;
                  const ratio = Math.min(1, count / Math.max(1, allHabits.length));
                  const isToday = dateKey === todayKey;

                  return (
                    <div
                      key={dateKey}
                      className={`flex flex-col items-center rounded-xl border p-2 ${
                        isToday ? 'nx-card-active' : 'border-slate-800/80 bg-slate-950/50'
                      }`}
                    >
                      <span className="font-mono text-[10px] text-slate-400">{dayShort}</span>
                      <div className="my-2 flex h-14 w-3 items-end overflow-hidden rounded-full bg-slate-800/80">
                        <div
                          className="nx-progress-fill w-full rounded-full transition-all duration-300"
                          style={{ height: `${Math.max(count > 0 ? 22 : 0, Math.round(ratio * 100))}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-white tabular-nums">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2-Minute Mindful Breathing Reset Interactive Widget */}
            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="nx-accent-text text-xs font-semibold">Live Guided Reset</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    2-Minute Mindful Breathing
                  </h3>
                </div>
                <span className="font-mono text-xl font-bold text-white tabular-nums">
                  {String(Math.floor(breathingRemaining / 60)).padStart(2, '0')}:
                  {String(breathingRemaining % 60).padStart(2, '0')}
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-center">
                <p className="nx-accent-soft font-display text-xl font-bold">
                  {breathingElapsed >= BREATHING_TOTAL_SECONDS
                    ? 'Reset Complete'
                    : breathingActive
                      ? breathingCue.phase
                      : 'Ready When You Are'}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
                  {breathingActive
                    ? `${breathingCue.cycleSecond}s · 4s Inhale · 4s Hold · 6s Exhale`
                    : 'Press Start to pace your breath for 120 calm seconds.'}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (breathingElapsed >= BREATHING_TOTAL_SECONDS) {
                      setBreathingElapsed(0);
                    }
                    setBreathingActive((prev) => !prev);
                  }}
                  className="nx-cta-btn inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  {breathingActive ? (
                    <>
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause Reset</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Start 2:00 Breathing Reset</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setBreathingActive(false);
                    setBreathingElapsed(0);
                  }}
                  aria-label="Reset breathing timer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-slate-500 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
