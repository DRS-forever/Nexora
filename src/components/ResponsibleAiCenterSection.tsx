import { useState } from 'react';
import { CheckCircle2, Eye, Lock, Scale, ShieldAlert, UserCheck } from 'lucide-react';
import { RESPONSIBLE_AI_PILLARS } from '../data/responsibleAi';

const PILLAR_ICONS: Record<string, typeof ShieldAlert> = {
  safety: ShieldAlert,
  privacy: Lock,
  fairness: Scale,
  misinformation: Eye,
  supervision: UserCheck,
};

export function ResponsibleAiCenterSection() {
  const [activePillarId, setActivePillarId] = useState(RESPONSIBLE_AI_PILLARS[0].id);

  const activePillar =
    RESPONSIBLE_AI_PILLARS.find((item) => item.id === activePillarId) ?? RESPONSIBLE_AI_PILLARS[0];
  const ActiveIcon = PILLAR_ICONS[activePillar.id] ?? ShieldAlert;

  return (
    <section id="responsible-ai" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="nx-accent-text text-sm font-medium">NEXORA Governance &amp; Trust Hub</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Responsible AI Center
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Progress in machine intelligence requires deliberate guardrails. Explore the five pillars governing safe,
            private, fair, truthful, and human-supervised AI systems.
          </p>
        </div>

        {/* 5 Pillar Selector Buttons */}
        <div
          role="tablist"
          aria-label="Responsible AI Pillars"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {RESPONSIBLE_AI_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] ?? ShieldAlert;
            const isSelected = pillar.id === activePillar.id;

            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`resp-panel-${pillar.id}`}
                onClick={() => setActivePillarId(pillar.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'nx-active-tab shadow-md'
                    : 'glass-surface text-slate-200 hover:border-slate-500 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{pillar.title.split(' & ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Deep Dive */}
        <div
          id={`resp-panel-${activePillar.id}`}
          role="tabpanel"
          aria-label={activePillar.title}
          className="mt-6 glass-surface rounded-2xl p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="nx-icon-box-active flex h-11 w-11 items-center justify-center rounded-xl border">
                  <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="nx-accent-text text-xs font-medium">Responsible AI Pillar</p>
                  <h3 className="font-display text-2xl font-bold text-white">{activePillar.title}</h3>
                </div>
              </div>

              <p className="mt-4 text-base leading-relaxed text-slate-200">{activePillar.summary}</p>

              <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="nx-accent-alt text-xs font-semibold">Core Safeguard Principle</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {activePillar.corePrinciple}
                </p>
              </div>

              <p className="mt-4 font-mono text-xs text-slate-400">
                Reference Framework: {activePillar.referenceStandard}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-xl border border-slate-800 bg-slate-950/70 p-5 sm:p-6">
              <div>
                <h4 className="font-display text-base font-semibold text-white">
                  What Responsible Teams Enforce
                </h4>
                <ul className="mt-3 space-y-3">
                  {activePillar.builderChecklist.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                      <CheckCircle2 className="nx-accent-text mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-800/80 pt-4">
                <p className="text-xs font-semibold text-emerald-300">Practical Citizen Habit</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{activePillar.citizenTip}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
