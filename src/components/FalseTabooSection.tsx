import { useState } from 'react';
import { BookOpenCheck, ChevronDown, ChevronUp, MessageSquareQuote } from 'lucide-react';
import { FALSE_TABOO_ENTRIES, type TabooEntryKind } from '../data/falseTaboos';
import type { NexoraTranslations } from '../utils/i18n';

interface FalseTabooSectionProps {
  t: NexoraTranslations;
}

type FilterOption = 'All' | TabooEntryKind;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Questions', 'Social Stigma', 'Assumptions'];

export function FalseTabooSection({ t }: FalseTabooSectionProps) {
  const [selectedKind, setSelectedKind] = useState<FilterOption>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'taboo-assistive-tools': true,
  });

  const filteredEntries =
    selectedKind === 'All'
      ? FALSE_TABOO_ENTRIES
      : FALSE_TABOO_ENTRIES.filter((entry) => entry.kind === selectedKind);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="false-taboo" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="nx-accent-text text-sm font-medium">{t.falseTabooEyebrow}</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {t.falseTabooTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">{t.falseTabooSubtitle}</p>
          </div>

          <div
            role="group"
            aria-label="Filter False Taboo entries"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = selectedKind === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedKind(option)}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'nx-active-tab shadow-sm'
                      : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredEntries.map((item, idx) => {
            const isOpen = Boolean(expandedIds[item.id]);
            const numberLabel = String(idx + 1).padStart(2, '0');

            return (
              <article
                key={item.id}
                className={`rounded-2xl border p-6 transition-all duration-150 ${
                  isOpen ? 'nx-card-active' : 'glass-surface-interactive'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    {numberLabel} · {item.kind} · {item.topicArea}
                  </p>
                  <MessageSquareQuote
                    className="nx-accent-text h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white">
                  {item.tabooStatement}
                </h3>

                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  {item.thoughtfulContext}
                </p>

                <div className="mt-5 border-t border-slate-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(item.id)}
                    aria-expanded={isOpen}
                    className="nx-accent-soft flex min-h-[40px] w-full items-center justify-between gap-2 text-left text-xs font-semibold transition-opacity hover:opacity-85 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpenCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{isOpen ? 'Hide Practical Evidence' : 'Examine Practical Evidence'}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="mt-3 space-y-3 border-t border-slate-800/70 pt-3 text-xs leading-relaxed">
                      <div>
                        <p className="nx-accent-text font-semibold">Practical Evidence</p>
                        <p className="mt-1 text-slate-200">{item.practicalEvidence}</p>
                      </div>
                      <div>
                        <p className="nx-accent-alt font-semibold">Constructive Perspective</p>
                        <p className="mt-1 text-slate-300">{item.constructiveTakeaway}</p>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
