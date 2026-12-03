import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AboutContactSection } from './components/AboutContactSection';
import { AnimatedImpactSection } from './components/AnimatedImpactSection';
import { ComebackRoomSection } from './components/ComebackRoomSection';
import { DailyHabitSnapshotSection } from './components/DailyHabitSnapshotSection';
import { DailyLifeInteractiveSection } from './components/DailyLifeInteractiveSection';
import { DeepfakeDetectorSection } from './components/DeepfakeDetectorSection';
import { DomainsSection } from './components/DomainsSection';
import { FalseTabooSection } from './components/FalseTabooSection';
import { Footer } from './components/Footer';
import { GlossarySection } from './components/GlossarySection';
import { HeroSection } from './components/HeroSection';
import { KnowledgeHubSection } from './components/KnowledgeHubSection';
import { FloatingLanguagePicker } from './components/LanguageSwitcher';
import { MythsFactsSection } from './components/MythsFactsSection';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { QuizSection } from './components/QuizSection';
import { ResponsibleAiCenterSection } from './components/ResponsibleAiCenterSection';
import { FloatingThemePicker } from './components/ThemeSwitcher';
import {
  getLanguageDefinition,
  getTranslations,
  LANGUAGE_STORAGE_KEY,
  resolveInitialLanguageId,
  type NexoraLanguageId,
} from './utils/i18n';
import { getHomeRoute, getNotFoundRoute, isHomePath } from './utils/routing';
import {
  resolveInitialThemeId,
  THEME_STORAGE_KEY,
  type NexoraThemeId,
} from './utils/themes';

const APP_BASE_URL = import.meta.env.BASE_URL;

const OBSERVED_SECTION_IDS = [
  'top',
  'domains',
  'deepfake-detector',
  'daily-habits',
  'false-taboo',
  'comeback-room',
  'daily-life',
  'impact',
  'myths-facts',
  'responsible-ai',
  'quiz',
  'knowledge-hub',
  'glossary',
  'about',
];

export default function App() {
  const [selectedDomainId, setSelectedDomainId] = useState('education');
  const [activeSection, setActiveSection] = useState('top');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const [activeThemeId, setActiveThemeId] = useState<NexoraThemeId>(() => {
    try {
      const saved = typeof window !== 'undefined' ? window.localStorage.getItem(THEME_STORAGE_KEY) : null;
      return resolveInitialThemeId(saved);
    } catch {
      return resolveInitialThemeId(null);
    }
  });

  const [activeLanguageId, setActiveLanguageId] = useState<NexoraLanguageId>(() => {
    try {
      const saved =
        typeof window !== 'undefined' ? window.localStorage.getItem(LANGUAGE_STORAGE_KEY) : null;
      return resolveInitialLanguageId(saved);
    } catch {
      return resolveInitialLanguageId(null);
    }
  });

  const [isInitialLoading, setIsInitialLoading] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const autostart = new URLSearchParams(window.location.search).get('autostart') === '1';
    return !reduced && !autostart;
  });

  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );

  // Sync active theme to <html data-theme="..."> and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeThemeId);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, activeThemeId);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [activeThemeId]);

  // Sync active language & direction (RTL for Arabic) to <html> and localStorage
  useEffect(() => {
    const langDef = getLanguageDefinition(activeLanguageId);
    document.documentElement.lang = langDef.id;
    document.documentElement.dir = langDef.dir;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, activeLanguageId);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [activeLanguageId]);

  // Brief non-blocking initial loading progress animation
  useEffect(() => {
    if (!isInitialLoading) {
      return;
    }
    const timer = window.setTimeout(() => {
      setIsInitialLoading(false);
    }, 520);
    return () => window.clearTimeout(timer);
  }, [isInitialLoading]);

  // Listen to browser back/forward history changes for custom 404 routing
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll-to-top button visibility and active section scroll-spy
  useEffect(() => {
    if (!isHomePath(currentPath, APP_BASE_URL)) {
      return;
    }

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const sections = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (typeof IntersectionObserver === 'undefined' || sections.length === 0) {
      return () => window.removeEventListener('scroll', handleScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.35],
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [currentPath]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const handleReturnHome = () => {
    const homeRoute = getHomeRoute(APP_BASE_URL);
    window.history.pushState({}, '', homeRoute);
    setCurrentPath(homeRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePreview404 = () => {
    const notFoundRoute = getNotFoundRoute(APP_BASE_URL);
    window.history.pushState({}, '', notFoundRoute);
    setCurrentPath(notFoundRoute);
    window.scrollTo({ top: 0 });
  };

  const t = getTranslations(activeLanguageId);

  if (!isHomePath(currentPath, APP_BASE_URL)) {
    return <NotFoundPage attemptedPath={currentPath} onReturnHome={handleReturnHome} />;
  }

  return (
    <div className="nx-page-bg min-h-screen text-slate-100">
      {/* Subtle non-blocking initial load progress shimmer */}
      {isInitialLoading && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5 overflow-hidden bg-slate-900"
        >
          <div className="nx-progress-fill h-full w-full origin-left animate-pulse" />
        </div>
      )}

      <a
        href="#main-content"
        className="nx-cta-btn sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onExploreClick={() => scrollToSection('domains')}
        onNavigateSection={scrollToSection}
        t={t}
      />

      <main id="main-content">
        <HeroSection
          activeThemeId={activeThemeId}
          onSelectTheme={setActiveThemeId}
          activeLanguageId={activeLanguageId}
          onSelectLanguage={setActiveLanguageId}
          t={t}
          onExploreClick={() => scrollToSection('domains')}
          onQuizClick={() => scrollToSection('quiz')}
        />

        <DomainsSection
          selectedDomainId={selectedDomainId}
          onSelectDomain={setSelectedDomainId}
          t={t}
        />

        <DeepfakeDetectorSection t={t} />

        <DailyHabitSnapshotSection t={t} />

        <FalseTabooSection t={t} />

        <ComebackRoomSection t={t} />

        <DailyLifeInteractiveSection />

        <AnimatedImpactSection />

        <MythsFactsSection />

        <ResponsibleAiCenterSection />

        <QuizSection />

        <KnowledgeHubSection />

        <GlossarySection />

        <AboutContactSection />
      </main>

      <Footer onNavigateSection={scrollToSection} onPreview404={handlePreview404} t={t} />

      {/* Bottom-left unified Theme & Language floating controls */}
      <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2">
        <FloatingThemePicker activeThemeId={activeThemeId} onSelectTheme={setActiveThemeId} />
        <FloatingLanguagePicker
          activeLanguageId={activeLanguageId}
          onSelectLanguage={setActiveLanguageId}
        />
      </div>

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="nx-floating-btn fixed bottom-4 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-xl border shadow-lg backdrop-blur-md transition-transform duration-150 hover:scale-105 hover:text-white cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
