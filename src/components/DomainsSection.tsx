import { useState } from 'react';
import {
  BookOpen,
  Car,
  ChevronDown,
  ChevronUp,
  Cpu,
  Globe,
  HeartPulse,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AI_DOMAINS, type DomainSectionData, type KnowledgeCardItem } from '../data/domains';
import type { NexoraTranslations } from '../utils/i18n';

const DOMAIN_ICONS: Record<string, typeof BookOpen> = {
  education: BookOpen,
  healthcare: HeartPulse,
  'daily-life': Cpu,
  environment: Globe,
  transportation: Car,
  'responsible-ai': ShieldCheck,
  'cyber-security': Lock,
  'digital-safety': ShieldAlert,
  'accessibility-inclusion': Users,
};

interface DomainsSectionProps {
  selectedDomainId: string;
  onSelectDomain: (domainId: string) => void;
  t: NexoraTranslations;
}

export function DomainsSection({ selectedDomainId, onSelectDomain, t }: DomainsSectionProps) {
  const [expandedCardIds, setExpandedCardIds] = useState<Record<string, boolean>>({
    'edu-personalized': true,
  });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeDomain: DomainSectionData =
    AI_DOMAINS.find((d) => d.id === selectedDomainId) ?? AI_DOMAINS[0];

  const toggleCard = (cardId: string) => {
    setExpandedCardIds((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  };

  const renderKnowledgeCard = (card: KnowledgeCardItem, domain: DomainSectionData) => {
    const isExpanded = Boolean(expandedCardIds[card.id]);

    return (
      <article
        key={card.id}
        className="glass-surface-interactive flex flex-col justify-between rounded-xl p-6"
      >
        <div>
          <p className="nx-accent-text text-xs font-medium">
            {domain.index} · {domain.shortName} · {card.focusArea}
          </p>

          <h4 className="mt-2 font-display text-lg font-semibold leading-snug text-white">
            {card.title}
          </h4>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{card.summary}</p>
        </div>

        <div className="mt-5 border-t border-slate-800/80 pt-4">
          <button
            type="button"
            onClick={() => toggleCard(card.id)}
            aria-expanded={isExpanded}
            className="nx-accent-text flex min-h-[40px] w-full items-center justify-between gap-2 text-left text-sm font-medium transition-opacity hover:opacity-85 cursor-pointer"
          >
            <span>{isExpanded ? 'Hide Mechanism & Safeguards' : 'Inspect Mechanism & Safeguards'}</span>
            {isExpanded ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>

          {isExpanded && (
            <div className="mt-3 space-y-3 border-t border-slate-800/60 pt-3 text-xs leading-relaxed">
              <div>
                <p className="font-semibold text-slate-200">How It Works</p>
                <p className="mt-0.5 text-slate-400">{card.howItWorks}</p>
              </div>
              <div>
                <p className="nx-accent-soft font-semibold">Everyday Human Benefit</p>
                <p className="mt-0.5 text-slate-300">{card.humanBenefit}</p>
              </div>
              <div>
                <p className="nx-accent-alt font-semibold">Human Supervision Safeguard</p>
                <p className="mt-0.5 text-slate-300">{card.humanSafeguard}</p>
              </div>
            </div>
          )}
        </div>
      </article>
    );
  };

  const ActiveIcon = DOMAIN_ICONS[activeDomain.id] ?? BookOpen;

  return (
    <section id="domains" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="nx-accent-text text-sm font-medium">{t.domainsEyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            {t.domainsTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            {t.domainsSubtitle}
          </p>
        </div>

        {/* 6-Domain Overview Selector Grid */}
        <div
          role="tablist"
          aria-label="AI Domains"
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {AI_DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id] ?? BookOpen;
            const isSelected = domain.id === activeDomain.id;

            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${domain.id}`}
                onClick={() => onSelectDomain(domain.id)}
                className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'nx-card-active'
                    : 'glass-surface hover:border-slate-600/80'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-slate-400 tabular-nums">
                      {domain.index} · {domain.highlights.join(' · ')}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                      {domain.title}
                    </h3>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      isSelected
                        ? 'nx-icon-box-active'
                        : 'border-slate-700/80 bg-slate-900/70 text-slate-400'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">{domain.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Active Domain Deep-Dive Panel */}
        <div
          id={`panel-${activeDomain.id}`}
          role="tabpanel"
          aria-label={activeDomain.title}
          className="mt-8 glass-surface rounded-2xl p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className={activeDomain.showcaseImage ? 'lg:col-span-7' : 'lg:col-span-12'}>
              <div className="flex items-center gap-3">
                <span className="nx-icon-box-active flex h-10 w-10 items-center justify-center rounded-lg border">
                  <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="nx-accent-text font-mono text-xs tabular-nums">
                    Domain {activeDomain.index} · {activeDomain.highlights.join(' · ')}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {activeDomain.title}
                  </h3>
                </div>
              </div>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
                {activeDomain.description}
              </p>

              <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="nx-accent-text text-xs font-semibold">Verified Context</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {activeDomain.factualContext.statement}
                </p>
                <p className="mt-1.5 font-mono text-xs text-slate-400">
                  Source: {activeDomain.factualContext.source}
                </p>
              </div>
            </div>

            {activeDomain.showcaseImage && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#050C21]">
                  {!failedImages[activeDomain.id] ? (
                    <img
                      src={
                        activeDomain.showcaseImage.startsWith('/')
                          ? `${import.meta.env.BASE_URL}${activeDomain.showcaseImage.slice(1)}`
                          : activeDomain.showcaseImage
                      }
                      alt={activeDomain.showcaseAlt ?? activeDomain.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [activeDomain.id]: true }))
                      }
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] w-full items-center justify-center bg-slate-950 p-6 text-center">
                      <ActiveIcon className="nx-accent-text h-12 w-12 opacity-60" aria-hidden="true" />
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 3 Interactive Knowledge Cards for Selected Domain */}
          <div className="mt-8 grid grid-cols-1 items-start gap-5 md:grid-cols-3">
            {activeDomain.cards.map((card) => renderKnowledgeCard(card, activeDomain))}
          </div>
        </div>
      </div>
    </section>
  );
}
