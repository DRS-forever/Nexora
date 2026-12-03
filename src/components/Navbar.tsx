import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { NexoraTranslations } from '../utils/i18n';

interface NavbarProps {
  activeSection: string;
  onExploreClick: () => void;
  onNavigateSection: (sectionId: string) => void;
  t: NexoraTranslations;
}

export function Navbar({ activeSection, onExploreClick, onNavigateSection, t }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'domains', label: t.navDomains, href: '#domains' },
    { id: 'deepfake-detector', label: t.navDetector, href: '#deepfake-detector' },
    { id: 'daily-habits', label: t.navDailyHabits, href: '#daily-habits' },
    { id: 'false-taboo', label: t.navFalseTaboo, href: '#false-taboo' },
    { id: 'knowledge-hub', label: t.navKnowledge, href: '#knowledge-hub' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-slate-800/70 backdrop-blur-xl"
      style={{ backgroundColor: 'color-mix(in srgb, var(--nx-bg) 86%, transparent)' }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-xl font-bold tracking-tight text-white focus-visible:outline-none"
          aria-label="NEXORA Home"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2"
              y="2"
              width="24"
              height="24"
              rx="6"
              stroke="var(--nx-accent-strong)"
              strokeWidth="2"
            />
            <path
              d="M8.5 19.5V8.5L19.5 19.5V8.5"
              stroke="var(--nx-accent)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>NEXORA</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links with active section indicator */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors ${
                  isActive ? 'nx-accent-text' : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`nx-progress-fill absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + responsive menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onExploreClick}
            className="nx-cta-btn hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-transform duration-150 hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navExploreCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-200 transition-colors hover:border-slate-500 hover:text-white md:hidden cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-slate-800/80 px-4 py-4 backdrop-blur-xl md:hidden"
          style={{ backgroundColor: 'color-mix(in srgb, var(--nx-bg) 96%, transparent)' }}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 nx-accent-text'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="font-mono text-xs nx-accent-text">Active</span>}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onExploreClick();
              }}
              className="nx-cta-btn mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold cursor-pointer"
            >
              {t.heroExploreBtn}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
