import { useEffect, useRef, useState } from 'react';
import { Activity, Shield, UserCheck } from 'lucide-react';
import { PIPELINE_SCENARIOS, VERIFIED_MILESTONES } from '../data/milestones';

function AnimatedNumber({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [displayValue, setDisplayValue] = useState<number>(target);
  const hasDecimals = !Number.isInteger(target);

  useEffect(() => {
    if (!active) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    let frameId = 0;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const next = target * eased;
      setDisplayValue(hasDecimals ? Number(next.toFixed(1)) : Math.round(next));
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target, hasDecimals]);

  return (
    <span className="font-mono tabular-nums">
      {hasDecimals ? displayValue.toFixed(1) : displayValue}
      {suffix}
    </span>
  );
}

export function AnimatedImpactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [countersStarted, setCountersStarted] = useState(false);
  const [activeScenarioId, setActiveScenarioId] = useState(PIPELINE_SCENARIOS[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setCountersStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCountersStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const activeScenario =
    PIPELINE_SCENARIOS.find((s) => s.id === activeScenarioId) ?? PIPELINE_SCENARIOS[0];

  const handleScenarioChange = (id: string) => {
    setActiveScenarioId(id);
    setActiveStepIndex(0);
  };

  return (
    <section id="impact" ref={sectionRef} className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="nx-accent-text text-sm font-medium">Verified Global Context &amp; Interactive Flow</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            How Human-Supervised AI Operates in Practice
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Every figure below is anchored to public international benchmarks—never fabricated metrics—paired with an
            interactive diagram showing where human judgment remains essential.
          </p>
        </div>

        {/* Animated Verifiable Milestones Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_MILESTONES.map((item) => (
            <div key={item.id} className="glass-surface rounded-xl p-6">
              <p className="text-3xl font-bold text-white">
                <AnimatedNumber target={item.targetNumber} suffix={item.suffix} active={countersStarted} />
              </p>
              <h3 className="nx-accent-soft mt-2 font-display text-base font-semibold">{item.label}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.context}</p>
              <p className="mt-3 font-mono text-[11px] text-slate-400">Source: {item.source}</p>
            </div>
          ))}
        </div>

        {/* Interactive Human-in-the-Loop Pipeline Visualizer */}
        <div className="mt-10 glass-surface rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Interactive AI Decision &amp; Oversight Flow
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Choose a real-world scenario and step through how signals move from automated analysis to human review.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Pipeline Scenarios">
              {PIPELINE_SCENARIOS.map((scenario) => {
                const isSelected = scenario.id === activeScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => handleScenarioChange(scenario.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'nx-active-tab'
                        : 'border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white'
                    }`}
                  >
                    {scenario.domain}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="nx-accent-text text-sm font-semibold">{activeScenario.title}</p>
              <p className="font-mono text-xs text-slate-400 tabular-nums">
                Step {activeStepIndex + 1} of {activeScenario.steps.length}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4">
              {activeScenario.steps.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                const RoleIcon =
                  step.role === 'Human' ? UserCheck : step.role === 'Safeguard' ? Shield : Activity;

                return (
                  <button
                    key={step.stage}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'nx-card-active'
                        : 'border-slate-800/80 bg-slate-950/50 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="nx-accent-text font-mono text-xs font-medium">{step.role}</span>
                        <RoleIcon
                          className={`h-4 w-4 ${
                            isActive ? 'nx-accent-text animate-signal' : 'text-slate-500'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <h4 className="mt-2 font-display text-base font-semibold text-white">{step.stage}</h4>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">{step.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
