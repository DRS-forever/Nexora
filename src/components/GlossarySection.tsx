import { useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import {
  AI_GLOSSARY_TERMS,
  filterGlossaryTerms,
  GLOSSARY_CATEGORIES,
  type GlossaryCategory,
} from '../utils/glossary';

export function GlossarySection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GlossaryCategory>('All');
  const [expandedTermIds, setExpandedTermIds] = useState<Record<string, boolean>>({
    'artificial-intelligence': true,
  });

  const filteredTerms = filterGlossaryTerms(AI_GLOSSARY_TERMS, searchQuery, selectedCategory);

  const toggleTerm = (id: string) => {
    setExpandedTermIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <section id="glossary" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="nx-accent-text text-sm font-medium">Beginner AI Glossary</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Clear Language Without the Jargon
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Search or filter key artificial intelligence concepts. Expand any entry to read a plain-language analogy
              and everyday real-world example.
            </p>
          </div>

          <p className="font-mono text-xs text-slate-400 tabular-nums">
            Showing {filteredTerms.length} of {AI_GLOSSARY_TERMS.length} terms
          </p>
        </div>

        {/* Search and Category Controls */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="glossary-search" className="sr-only">
              Search AI glossary terms
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="glossary-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search terms (e.g. neural, privacy, bias)..."
              className="min-h-[44px] w-full rounded-xl border border-slate-700/80 bg-slate-900/75 pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-white/50 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter glossary by category"
          >
            {GLOSSARY_CATEGORIES.map((category) => {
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

        {/* Glossary Cards or Empty State */}
        {filteredTerms.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
            {filteredTerms.map((item) => {
              const isExpanded = Boolean(expandedTermIds[item.id]);
              return (
                <article key={item.id} className="glass-surface rounded-xl p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="nx-accent-text text-xs font-medium">{item.category}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {item.term}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleTerm(item.id)}
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${item.term}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.shortDefinition}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 space-y-2.5 border-t border-slate-800/80 pt-3.5 text-xs leading-relaxed">
                      <div>
                        <p className="nx-accent-soft font-semibold">Plain-Language Analogy</p>
                        <p className="mt-0.5 text-slate-300">{item.plainAnalogy}</p>
                      </div>
                      <div>
                        <p className="nx-accent-alt font-semibold">Everyday Example</p>
                        <p className="mt-0.5 text-slate-300">{item.everydayExample}</p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 glass-surface rounded-2xl p-10 text-center">
            <h3 className="font-display text-lg font-semibold text-white">
              No glossary terms match “{searchQuery}”
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Try searching a broader keyword or resetting your category filter.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="nx-cta-btn mt-5 inline-flex min-h-[42px] items-center justify-center rounded-lg px-5 py-2 text-sm font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
