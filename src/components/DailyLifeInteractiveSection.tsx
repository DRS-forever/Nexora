import { useState } from 'react';
import { Compass, Eye, Home, Languages, ShieldCheck } from 'lucide-react';
import { DAILY_LIFE_SCENARIOS } from '../data/dailyLife';

const SCENARIO_ICONS: Record<string, typeof Eye> = {
  'accessibility-vision': Eye,
  'smart-commute': Compass,
  'study-productivity': Languages,
  'home-energy': Home,
};

export function DailyLifeInteractiveSection() {
  const [selectedScenarioId, setSelectedScenarioId] = useState(DAILY_LIFE_SCENARIOS[0].id);
  const [viewMode, setViewMode] = useState<'withAi' | 'withoutAi'>('withAi');
  const [selectedSampleId, setSelectedSampleId] = useState(
    DAILY_LIFE_SCENARIOS[0].interactiveSample.options[0].id,
  );

  const scenario =
    DAILY_LIFE_SCENARIOS.find((item) => item.id === selectedScenarioId) ?? DAILY_LIFE_SCENARIOS[0];
  const ScenarioIcon = SCENARIO_ICONS[scenario.id] ?? Eye;

  const activeSampleOption =
    scenario.interactiveSample.options.find((opt) => opt.id === selectedSampleId) ??
    scenario.interactiveSample.options[0];

  const handleScenarioSelect = (id: string) => {
    setSelectedScenarioId(id);
    const nextScenario = DAILY_LIFE_SCENARIOS.find((item) => item.id === id);
    if (nextScenario) {
      setSelectedSampleId(nextScenario.interactiveSample.options[0].id);
    }
  };

  return (
    <section id="daily-life" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="nx-accent-text text-sm font-medium">Interactive AI in Daily Life</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Compare Everyday Routines With &amp; Without AI
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Choose an everyday situation below, toggle between traditional friction and human-centered AI support,
              and preview real-world outputs.
            </p>
          </div>

          <div
            role="group"
            aria-label="Comparison Mode"
            className="inline-flex rounded-xl border border-slate-700/80 bg-slate-900/80 p-1 self-start"
          >
            <button
              type="button"
              onClick={() => setViewMode('withoutAi')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'withoutAi'
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Without AI
            </button>
            <button
              type="button"
              onClick={() => setViewMode('withAi')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'withAi'
                  ? 'nx-active-tab'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              With Human-Centered AI
            </button>
          </div>
        </div>

        {/* Scenario Selector Tabs */}
        <div
          role="tablist"
          aria-label="Daily Life Scenarios"
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {DAILY_LIFE_SCENARIOS.map((item) => {
            const Icon = SCENARIO_ICONS[item.id] ?? Eye;
            const isSelected = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleScenarioSelect(item.id)}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'nx-card-active'
                    : 'glass-surface hover:border-slate-600/80'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                    isSelected
                      ? 'nx-icon-box-active'
                      : 'border-slate-700/80 bg-slate-900/70 text-slate-400'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-display text-sm font-semibold text-white">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage */}
        <div className="mt-6 glass-surface rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Mode Comparison Output */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="nx-accent-text flex items-center gap-2.5 text-xs font-medium">
                  <ScenarioIcon className="h-4 w-4" aria-hidden="true" />
                  <span>{scenario.label}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">{scenario.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{scenario.context}</p>
              </div>

              {viewMode === 'withAi' ? (
                <div className="nx-card-active mt-6 rounded-xl border p-5">
                  <p className="nx-accent-text text-xs font-semibold">With Human-Centered AI</p>
                  <h4 className="mt-1 font-display text-lg font-semibold text-white">
                    {scenario.withAi.heading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">{scenario.withAi.detail}</p>
                  <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-800/80 pt-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold text-emerald-300">Everyday Benefit</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                        {scenario.withAi.benefit}
                      </p>
                    </div>
                    <div>
                      <p className="nx-accent-alt text-xs font-semibold inline-flex items-center gap-1">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>User Control</span>
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                        {scenario.withAi.humanControl}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 rounded-xl border border-slate-700/80 bg-slate-950/70 p-5">
                  <p className="text-xs font-semibold text-amber-300">Without AI Support</p>
                  <h4 className="mt-1 font-display text-lg font-semibold text-white">
                    {scenario.withoutAi.heading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{scenario.withoutAi.detail}</p>
                  <div className="mt-4 border-t border-slate-800/80 pt-3">
                    <p className="text-xs font-semibold text-slate-200">Daily Friction</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      {scenario.withoutAi.frictionPoint}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Interactive Sample Output Tester */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/75 p-5 sm:p-6">
              <div>
                <p className="nx-accent-text text-xs font-semibold">
                  {scenario.interactiveSample.promptLabel}
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  {scenario.interactiveSample.options.map((opt) => {
                    const active = opt.id === activeSampleOption.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedSampleId(opt.id)}
                        className={`min-h-[42px] rounded-lg border px-3.5 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'nx-card-active nx-accent-soft'
                            : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-600 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-slate-800/90 bg-slate-950 p-4" aria-live="polite">
                <p className="font-mono text-[11px] text-slate-400">Example Assistive Output</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-100">
                  {activeSampleOption.output}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
