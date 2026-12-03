import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('NEXORA render error caught by ErrorBoundary:', error, info);
  }

  private handleResetAndReload = (): void => {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith('nexora-')) {
          keysToRemove.push(key);
        }
      }
      for (const key of keysToRemove) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Ignore storage access errors
    }
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#04091A] px-6 text-slate-100">
          <div className="max-w-md rounded-2xl border border-cyan-400/25 bg-[#08122E] p-7 text-center shadow-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              NEXORA Recovery
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold text-white">
              Something interrupted the view
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Resetting cached browser preferences will restore NEXORA cleanly.
            </p>
            <button
              type="button"
              onClick={this.handleResetAndReload}
              className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
            >
              Reset &amp; Reload NEXORA
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
