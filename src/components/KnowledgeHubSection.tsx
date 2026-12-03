import { useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import {
  filterKnowledgeArticles,
  KNOWLEDGE_CATEGORIES,
  KNOWLEDGE_HUB_ARTICLES,
  type KnowledgeCategory,
} from '../utils/knowledgeHub';

export function KnowledgeHubSection() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<KnowledgeCategory>('All');

  const articles = filterKnowledgeArticles(KNOWLEDGE_HUB_ARTICLES, query, selectedCategory);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
  };

  return (
    <section id="knowledge-hub" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="nx-accent-text text-sm font-medium">Searchable AI Knowledge Hub</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Beginner-Friendly AI Field Guides
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Browse concise, approachable guides covering how AI learns, how models protect privacy, and where human
              judgment leads.
            </p>
          </div>

          <p className="font-mono text-xs text-slate-400 tabular-nums">
            Showing {articles.length} of {KNOWLEDGE_HUB_ARTICLES.length} guides
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="knowledge-hub-search" className="sr-only">
              Search AI Knowledge Hub guides
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="knowledge-hub-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides (e.g. privacy, language, human)..."
              className="min-h-[44px] w-full rounded-xl border border-slate-700/80 bg-slate-900/75 pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-white/50 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear Knowledge Hub search"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter Knowledge Hub by category"
            className="flex flex-wrap gap-2"
          >
            {KNOWLEDGE_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'nx-active-tab'
                      : 'border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid or Empty State */}
        {articles.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.id}
                className="glass-surface-interactive flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <p className="nx-accent-text text-xs font-medium">
                    {article.category} · {article.readingTime}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {article.beginnerSummary}
                  </p>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-4 text-xs leading-relaxed">
                  <div>
                    <p className="nx-accent-soft font-semibold inline-flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Key Takeaway</span>
                    </p>
                    <p className="mt-0.5 text-slate-300">{article.keyTakeaway}</p>
                  </div>
                  <div>
                    <p className="nx-accent-alt font-semibold">Everyday Connection</p>
                    <p className="mt-0.5 text-slate-400">{article.realLifeConnection}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 glass-surface rounded-2xl p-10 text-center">
            <h3 className="font-display text-lg font-semibold text-white">
              No Knowledge Hub guides match “{query}”
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Reset your filters or check the Beginner AI Glossary below for quick definitions.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="nx-cta-btn mt-5 inline-flex min-h-[42px] items-center justify-center rounded-lg px-5 py-2 text-sm font-semibold cursor-pointer"
            >
              Reset Knowledge Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
