import { useState } from 'react';
import { CheckCircle2, Eye, RotateCcw, XCircle } from 'lucide-react';
import { AI_MYTHS_VS_FACTS } from '../data/mythsFacts';

export function MythsFactsSection() {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({
    'myth-thinking': true,
  });

  const revealedCount = AI_MYTHS_VS_FACTS.filter((item) => revealedIds[item.id]).length;

  const toggleMyth = (id: string) => {
    setRevealedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const revealAll = () => {
    const next: Record<string, boolean> = {};
    for (const item of AI_MYTHS_VS_FACTS) {
      next[item.id] = true;
    }
    setRevealedIds(next);
  };

  const resetAll = () => {
    setRevealedIds({});
  };

  return (
    <section id="myths-facts" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="nx-accent-text text-sm font-medium">Separating Hype From Engineering Reality</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              AI Myths vs. Verified Facts
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Select any card to flip between common misconceptions and practical, evidence-based reality.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-slate-300 tabular-nums">
              {revealedCount} of {AI_MYTHS_VS_FACTS.length} Facts Revealed
            </span>
            <button
              type="button"
              onClick={revealAll}
              className="nx-accent-soft inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-white/5 px-3.5 py-2 text-xs font-semibold transition-colors hover:border-slate-500 hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reveal All Facts</span>
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Cards</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AI_MYTHS_VS_FACTS.map((item, idx) => {
            const isRevealed = Boolean(revealedIds[item.id]);
            const numLabel = String(idx + 1).padStart(2, '0');

            return (
              <article
                key={item.id}
                className={`rounded-2xl border p-6 transition-all duration-150 ${
                  isRevealed ? 'nx-card-active' : 'glass-surface-interactive'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    {numLabel} · {item.category}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      isRevealed ? 'text-emerald-300' : 'text-amber-300'
                    }`}
                  >
                    {isRevealed ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Verified Fact</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Common Myth</span>
                      </>
                    )}
                  </span>
                </div>

                {!isRevealed ? (
                  <div className="mt-4">
                    <h3 className="font-display text-lg font-semibold leading-snug text-white">
                      “{item.myth}”
                    </h3>
                    <p className="mt-3 text-xs text-slate-400">
                      Does this reflect how real AI systems work?
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    <p className="text-xs text-slate-400 line-through">Myth: {item.myth}</p>
                    <h3 className="nx-accent-soft font-display text-base font-semibold leading-relaxed">
                      {item.fact}
                    </h3>
                    <div className="border-t border-slate-800/80 pt-3">
                      <p className="nx-accent-alt text-xs font-semibold">Why It Matters</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.whyItMatters}</p>
                    </div>
                  </div>
                )}

                <div className="mt-5 border-t border-slate-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => toggleMyth(item.id)}
                    aria-expanded={isRevealed}
                    className="nx-accent-soft flex min-h-[40px] w-full items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs font-semibold transition-colors hover:border-slate-500 hover:bg-slate-800/80 cursor-pointer"
                  >
                    {isRevealed ? 'Show Myth Statement' : 'Reveal Verified Fact'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
