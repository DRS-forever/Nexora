import { useEffect, useState } from 'react';
import { CheckCircle2, Flame, Pause, Play, RotateCcw } from 'lucide-react';
import {
  COMEBACK_GUIDANCE_LIST,
  COMEBACK_STORAGE_KEY,
  formatCountdownMmSs,
  getComebackGuidance,
  type BlockerTypeId,
} from '../utils/comeback';
import type { NexoraTranslations } from '../utils/i18n';

interface ComebackRoomSectionProps {
  t: NexoraTranslations;
}

const TEN_MINUTES_SEC = 10 * 60;
const PROJECT_PRESETS = [
  'Capstone / Research Thesis',
  'First Software Product',
  'Community Initiative',
  'Career Portfolio Rebuild',
];

export function ComebackRoomSection({ t }: ComebackRoomSectionProps) {
  const [selectedBlocker, setSelectedBlocker] = useState<BlockerTypeId>('overwhelmed');
  const [projectName, setProjectName] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(TEN_MINUTES_SEC);
  const [timerRunning, setTimerRunning] = useState(false);
  const [committedToday, setCommittedToday] = useState(false);
  const [comebackCount, setComebackCount] = useState<number>(() => {
    try {
      const saved =
        typeof window !== 'undefined' ? window.localStorage.getItem(COMEBACK_STORAGE_KEY) : null;
      const parsed = saved ? Number.parseInt(saved, 10) : 0;
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    if (!timerRunning) {
      return;
    }
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const guidance = getComebackGuidance(selectedBlocker);

  const handleStayIn = () => {
    setCommittedToday(true);
    setTimerRunning(true);
    setComebackCount((prev) => {
      const next = prev + 1;
      try {
        window.localStorage.setItem(COMEBACK_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage failure
      }
      return next;
    });
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setSecondsLeft(TEN_MINUTES_SEC);
    setCommittedToday(false);
  };

  return (
    <section id="comeback-room" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="nx-accent-text text-sm font-medium">{t.comebackEyebrow}</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {t.comebackTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">{t.comebackSubtitle}</p>
          </div>

          <div className="glass-surface rounded-xl px-4 py-3 text-left sm:text-right">
            <p className="font-mono text-xs text-slate-400">Logged Comeback Restarts</p>
            <p className="nx-accent-text mt-0.5 font-mono text-2xl font-bold tabular-nums">
              {comebackCount}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Panel: Blocker Selector & Project Input */}
          <div className="glass-surface flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
            <div>
              <label
                htmlFor="comeback-project-input"
                className="block text-xs font-semibold text-slate-200"
              >
                Project You Are Refusing to Quit (Optional)
              </label>
              <input
                id="comeback-project-input"
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g., Robotics prototype, thesis chapter, study portal"
                className="mt-2 w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500"
              />

              <div className="mt-3 flex flex-wrap gap-1.5">
                {PROJECT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setProjectName(preset)}
                    className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <p className="mt-6 text-xs font-semibold text-slate-200">
                What Feels Hardest Right Now?
              </p>
              <div
                role="radiogroup"
                aria-label="Current Project Blocker"
                className="mt-2.5 space-y-2"
              >
                {COMEBACK_GUIDANCE_LIST.map((item) => {
                  const active = item.id === selectedBlocker;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedBlocker(item.id)}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'nx-card-active text-white'
                          : 'border-slate-800 bg-slate-950/50 text-slate-300 hover:border-slate-600 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <span className="nx-accent-text font-mono text-[11px]">Selected</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Panel: Grounded Perspective & 10-Minute Focus Restart */}
          <div className="glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="nx-accent-text font-mono text-xs">
                {projectName.trim() ? `Comeback Plan · ${projectName.trim()}` : 'Comeback Plan · Steady Momentum'}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl text-balance">
                {guidance.reframeHeadline}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-200">{guidance.truthStatement}</p>

              <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/65 p-5">
                <p className="nx-accent-soft text-xs font-semibold">Next 10-Minute Micro-Step</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-100">{guidance.microStep}</p>
                <p className="mt-3 border-t border-slate-800/80 pt-2.5 text-xs text-slate-400">
                  {guidance.evidenceNote}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-800/80 pt-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-xs text-slate-400">10-Minute Restart Timer</p>
                  <p className="font-mono text-3xl font-bold text-white tabular-nums">
                    {formatCountdownMmSs(secondsLeft)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((prev) => !prev)}
                    aria-label={timerRunning ? 'Pause restart timer' : 'Start restart timer'}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-slate-500 hover:text-white cursor-pointer"
                  >
                    {timerRunning ? (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Play className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetTimer}
                    aria-label="Reset restart timer"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-slate-500 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStayIn}
                className="nx-cta-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold shadow-md transition-transform duration-150 hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {committedToday ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Committed · Keep Going</span>
                  </>
                ) : (
                  <>
                    <Flame className="h-4 w-4" aria-hidden="true" />
                    <span>Stay In · Start 10-Min Comeback</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
