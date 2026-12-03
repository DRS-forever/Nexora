import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { NexoraLanguageId, NexoraTranslations } from '../utils/i18n';
import type { NexoraThemeId } from '../utils/themes';
import { HeroLanguageSelector } from './LanguageSwitcher';
import { HeroThemeBar } from './ThemeSwitcher';

interface HeroSectionProps {
  activeThemeId: NexoraThemeId;
  onSelectTheme: (id: NexoraThemeId) => void;
  activeLanguageId: NexoraLanguageId;
  onSelectLanguage: (id: NexoraLanguageId) => void;
  t: NexoraTranslations;
  onExploreClick: () => void;
  onQuizClick: () => void;
}

const HERO_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/hero_nexora_intelligence_1795878418100.jpg`;

const TYPING_PHRASES = [
  'Personalized learning for every student.',
  'Proactive cybersecurity & everyday digital safety.',
  'Inclusive tools designed for universal access.',
  'Consistent daily habits & steady project comebacks.',
];

export function HeroSection({
  activeThemeId,
  onSelectTheme,
  activeLanguageId,
  onSelectLanguage,
  t,
  onExploreClick,
  onQuizClick,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(TYPING_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setPhraseIndex(0);
      setCharCount(TYPING_PHRASES[0].length);
      return;
    }

    const activePhrase = TYPING_PHRASES[phraseIndex];
    let delay = isDeleting ? 24 : 42;

    if (!isDeleting && charCount === activePhrase.length) {
      delay = 1900;
    } else if (isDeleting && charCount === 0) {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < activePhrase.length) {
        setCharCount((prev) => prev + 1);
      } else if (!isDeleting && charCount === activePhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, phraseIndex]);

  const typedText = TYPING_PHRASES[phraseIndex].slice(0, charCount);

  return (
    <section
      id="top"
      className="nx-page-bg relative overflow-hidden border-b border-slate-800/60 pt-10 pb-14 sm:pt-16 sm:pb-20"
    >
      {/* Animated Futuristic Neural Mesh & Theme-Aware Aurora Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-aurora absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full blur-[110px]"
          style={{ backgroundColor: 'var(--nx-aurora-1)' }}
        />
        <div
          className="animate-aurora absolute -bottom-28 left-[4%] h-[360px] w-[360px] rounded-full blur-[110px]"
          style={{ backgroundColor: 'var(--nx-aurora-2)' }}
        />
        <svg className="absolute inset-0 h-full w-full opacity-[0.16]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="nexoraGrid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="var(--nx-grid-color)"
                strokeWidth="0.65"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#nexoraGrid)" />
        </svg>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, transparent, color-mix(in srgb, var(--nx-bg) 42%, transparent), var(--nx-bg))',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split Hero Layout */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="nx-accent-text mb-4 text-sm font-medium tracking-wide">
              {t.heroEyebrow}
            </p>

            <h1
              className="font-display font-bold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)', lineHeight: 1.08 }}
            >
              {t.heroTitleLead}{' '}
              <span className="nx-gradient-text">{t.heroTitleHighlight}</span>
            </h1>

            {/* Animated Typing Focus Headline */}
            <div className="nx-accent-soft mt-4 min-h-[28px] flex items-center text-base font-medium sm:text-lg">
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="animate-cursor ml-1 inline-block h-5 w-0.5"
                style={{ backgroundColor: 'var(--nx-accent-strong)' }}
              />
            </div>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {t.heroSubtitle}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              {t.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreClick}
                className="nx-cta-btn inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold shadow-lg transition-transform duration-150 hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.heroExploreBtn}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onQuizClick}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="nx-accent-text h-4 w-4" aria-hidden="true" />
                <span>{t.heroQuizBtn}</span>
              </button>
            </div>

            {/* Interactive Theme & Language Controls */}
            <HeroThemeBar
              activeThemeId={activeThemeId}
              onSelectTheme={onSelectTheme}
              label={t.themeLabel}
            />
            <HeroLanguageSelector
              activeLanguageId={activeLanguageId}
              onSelectLanguage={onSelectLanguage}
              label={t.languageLabel}
            />
          </div>

          {/* Right Column: Animated AI Visual Showcase */}
          <div className="lg:col-span-6 flex">
            <div className="glass-surface relative w-full overflow-hidden rounded-2xl p-2 sm:p-3 shadow-2xl">
              <div className="relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] w-full overflow-hidden rounded-xl bg-[#050C21]">
                {!imageFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Sculptural translucent glass planes illuminated by optical light filaments representing human-centered artificial intelligence"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover animate-float-slow"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-950">
                    <svg viewBox="0 0 320 200" className="h-48 w-72" aria-hidden="true">
                      <circle cx="160" cy="100" r="68" stroke="var(--nx-accent)" strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
                      <circle cx="160" cy="100" r="44" stroke="var(--nx-accent-alt)" strokeOpacity="0.6" strokeWidth="1.5" fill="none" />
                      <path d="M92 100 H228 M160 32 V168" stroke="var(--nx-accent)" strokeOpacity="0.3" strokeWidth="1" />
                    </svg>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, color-mix(in srgb, var(--nx-bg) 88%, transparent), transparent 55%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4">
                  <p className="truncate text-xs font-medium text-slate-200">
                    Human-Centered Intelligence
                  </p>
                  <span className="nx-accent-text shrink-0 font-mono text-xs tabular-nums">
                    9 Core Domains
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Factual Context Strip Below Split */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-surface rounded-xl p-5">
            <p className="nx-accent-text font-mono text-2xl font-semibold tabular-nums">9</p>
            <p className="mt-1 text-sm font-semibold text-white">Everyday Human Domains</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Including Cyber Security, Digital Safety, Accessibility &amp; Inclusion, Education, and Health.
            </p>
          </div>

          <div className="glass-surface rounded-xl p-5">
            <p className="nx-accent-soft font-mono text-2xl font-semibold tabular-nums">15</p>
            <p className="mt-1 text-sm font-semibold text-white">Supported Languages</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              English, 9 Indian regional scripts, Spanish, French, German, Arabic (RTL), and Japanese.
            </p>
          </div>

          <div className="glass-surface rounded-xl p-5">
            <p className="nx-accent-alt font-mono text-2xl font-semibold tabular-nums">193</p>
            <p className="mt-1 text-sm font-semibold text-white">UNESCO Member States</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Adopted the first global Recommendation on AI Ethics in November 2021.
            </p>
          </div>

          <div className="glass-surface rounded-xl p-5">
            <p className="nx-accent-text font-mono text-2xl font-semibold tabular-nums">8</p>
            <p className="mt-1 text-sm font-semibold text-white">Curated Color Themes</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Cyber Blue (Main), Void Purple, Cyber Teal, Golden Hour, Green Lime, Lemon Yellow, and Rainbow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
