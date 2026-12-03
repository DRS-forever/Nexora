import { useState } from 'react';
import { Palette, X } from 'lucide-react';
import {
  getThemeDefinition,
  NEXORA_THEMES,
  type NexoraThemeId,
} from '../utils/themes';

interface ThemeBarProps {
  activeThemeId: NexoraThemeId;
  onSelectTheme: (id: NexoraThemeId) => void;
  label?: string;
}

export function HeroThemeBar({ activeThemeId, onSelectTheme, label = 'Theme:' }: ThemeBarProps) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Color Theme Selector">
      <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
        <Palette className="h-3.5 w-3.5 nx-accent-text" aria-hidden="true" />
        <span>{label}</span>
      </span>

      {NEXORA_THEMES.map((theme) => {
        const isActive = theme.id === activeThemeId;
        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => onSelectTheme(theme.id)}
            aria-pressed={isActive}
            className={`inline-flex min-h-[36px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              isActive
                ? 'nx-active-tab shadow-sm'
                : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white'
            }`}
          >
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-full border border-white/25 shrink-0"
              style={{ background: theme.swatchGradient }}
            />
            <span>
              {theme.name}
              {theme.badgeText ? ` (${theme.badgeText})` : ''}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function FloatingThemePicker({ activeThemeId, onSelectTheme }: ThemeBarProps) {
  const [open, setOpen] = useState(false);
  const current = getThemeDefinition(activeThemeId);

  return (
    <div className="relative">
      {open && (
        <div
          role="dialog"
          aria-label="Choose NEXORA Color Theme"
          className="glass-surface absolute bottom-12 left-0 w-64 rounded-2xl p-3 shadow-2xl shadow-black/60"
        >
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span className="text-xs font-semibold text-white">Select Theme</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close theme picker"
              className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-2 max-h-72 space-y-1.5 overflow-y-auto pr-0.5">
            {NEXORA_THEMES.map((theme) => {
              const isActive = theme.id === activeThemeId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => {
                    onSelectTheme(theme.id);
                    setOpen(false);
                  }}
                  aria-pressed={isActive}
                  className={`flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'nx-active-tab'
                      : 'text-slate-200 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-3.5 rounded-full border border-white/30 shrink-0"
                      style={{ background: theme.swatchGradient }}
                    />
                    <span>
                      {theme.name}
                      {theme.badgeText ? ` (${theme.badgeText})` : ''}
                    </span>
                  </span>
                  {isActive && <span className="font-mono text-[10px]">Active</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Change theme (current: ${current.name})`}
        className="nx-floating-btn inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-xs font-semibold shadow-lg backdrop-blur-md transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 rounded-full border border-white/30 shrink-0"
          style={{ background: current.swatchGradient }}
        />
        <span className="max-w-[6.5rem] truncate">{current.name}</span>
      </button>
    </div>
  );
}
