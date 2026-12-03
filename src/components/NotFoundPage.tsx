import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundPageProps {
  attemptedPath: string;
  onReturnHome: () => void;
}

export function NotFoundPage({ attemptedPath, onReturnHome }: NotFoundPageProps) {
  return (
    <div className="nx-page-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16 text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-aurora absolute left-1/4 top-1/4 h-80 w-80 rounded-full blur-[110px]"
          style={{ backgroundColor: 'var(--nx-aurora-1)' }}
        />
        <div
          className="animate-aurora absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full blur-[110px]"
          style={{ backgroundColor: 'var(--nx-aurora-2)' }}
        />
      </div>

      <main className="relative z-10 w-full max-w-xl glass-surface rounded-2xl p-8 text-center sm:p-10">
        <div className="nx-icon-box-active mx-auto flex h-12 w-12 items-center justify-center rounded-xl border">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="nx-accent-text mt-5 font-mono text-sm font-semibold tabular-nums">
          404 · Page Not Found
        </p>

        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
          This Pathway Has Not Been Mapped Yet
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
          We could not find a NEXORA destination at{' '}
          <span className="nx-accent-soft font-mono">{attemptedPath}</span>. Return to the main platform to explore
          all six AI domains, interactive examples, the AI quiz, and the Knowledge Hub.
        </p>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onReturnHome}
            className="nx-cta-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold shadow-lg transition-transform duration-150 hover:brightness-110 active:scale-[0.98] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to NEXORA Home</span>
          </button>
        </div>
      </main>
    </div>
  );
}
