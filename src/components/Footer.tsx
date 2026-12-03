import type { NexoraTranslations } from '../utils/i18n';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onPreview404: () => void;
  t: NexoraTranslations;
}

export function Footer({ onNavigateSection, onPreview404, t }: FooterProps) {
  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    onNavigateSection(sectionId);
  };

  return (
    <footer className="nx-footer-bg border-t border-slate-800/80 pt-12 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <p className="font-display text-base font-semibold text-white">{t.footerTagline}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Open educational platform exploring human-centered artificial intelligence across education, healthcare,
              cybersecurity, digital safety, accessibility, daily habits, and resilient human progress.
            </p>
            <p className="nx-accent-soft mt-3 text-xs font-medium">
              Created by Sai Prasad Rath, Reyansh Lenka &amp; Daksh Kumar · Students of KV INS Chilka
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-xs text-slate-400 sm:grid-cols-3"
          >
            <a
              href="#domains"
              onClick={(e) => handleJump(e, 'domains')}
              className="transition-colors hover:text-white"
            >
              AI Domains
            </a>
            <a
              href="#deepfake-detector"
              onClick={(e) => handleJump(e, 'deepfake-detector')}
              className="transition-colors hover:text-white"
            >
              VeriLens AI Detector
            </a>
            <a
              href="#daily-habits"
              onClick={(e) => handleJump(e, 'daily-habits')}
              className="transition-colors hover:text-white"
            >
              Daily Habit Snapshot
            </a>
            <a
              href="#false-taboo"
              onClick={(e) => handleJump(e, 'false-taboo')}
              className="transition-colors hover:text-white"
            >
              False Taboo Zone
            </a>
            <a
              href="#comeback-room"
              onClick={(e) => handleJump(e, 'comeback-room')}
              className="transition-colors hover:text-white"
            >
              The Comeback Room
            </a>
            <a
              href="#daily-life"
              onClick={(e) => handleJump(e, 'daily-life')}
              className="transition-colors hover:text-white"
            >
              Daily Life
            </a>
            <a
              href="#myths-facts"
              onClick={(e) => handleJump(e, 'myths-facts')}
              className="transition-colors hover:text-white"
            >
              Myths vs Facts
            </a>
            <a
              href="#responsible-ai"
              onClick={(e) => handleJump(e, 'responsible-ai')}
              className="transition-colors hover:text-white"
            >
              Responsible AI
            </a>
            <a
              href="#quiz"
              onClick={(e) => handleJump(e, 'quiz')}
              className="transition-colors hover:text-white"
            >
              NEXORA AI Quiz
            </a>
            <a
              href="#knowledge-hub"
              onClick={(e) => handleJump(e, 'knowledge-hub')}
              className="transition-colors hover:text-white"
            >
              Knowledge Hub
            </a>
            <a
              href="#glossary"
              onClick={(e) => handleJump(e, 'glossary')}
              className="transition-colors hover:text-white"
            >
              AI Glossary
            </a>
            <a
              href="#about"
              onClick={(e) => handleJump(e, 'about')}
              className="transition-colors hover:text-white"
            >
              About &amp; Contact
            </a>
            <button
              type="button"
              onClick={onPreview404}
              className="text-left transition-colors hover:text-white cursor-pointer"
            >
              404 Page
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
