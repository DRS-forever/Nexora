import { useState } from 'react';
import { Check, Globe, X } from 'lucide-react';
import {
  getLanguageDefinition,
  NEXORA_LANGUAGES,
  type NexoraLanguageId,
} from '../utils/i18n';

interface LanguageSwitcherProps {
  activeLanguageId: NexoraLanguageId;
  onSelectLanguage: (id: NexoraLanguageId) => void;
  label?: string;
}

export function HeroLanguageSelector({
  activeLanguageId,
  onSelectLanguage,
  label = 'Language:',
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const current = getLanguageDefinition(activeLanguageId);

  return (
    <div className="relative mt-3 flex flex-wrap items-center gap-2">
      <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
        <Globe className="h-3.5 w-3.5 nx-accent-text" aria-hidden="true" />
        <span>{label}</span>
      </span>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Select language (current: ${current.englishName})`}
        className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:border-slate-500 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span className="nx-accent-text font-mono text-[11px]">{current.shortCode}</span>
        <span>{current.nativeName}</span>
        {current.nativeName !== current.englishName && (
          <span className="text-slate-400">({current.englishName})</span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose Display Language"
          className="glass-surface absolute left-0 top-11 z-40 w-[min(92vw,34rem)] rounded-2xl p-4 shadow-2xl shadow-black/70"
        >
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
            <span className="text-xs font-semibold text-white">
              Select Language ({NEXORA_LANGUAGES.length} Available)
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close language selector"
              className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NEXORA_LANGUAGES.map((lang) => {
              const isSelected = lang.id === activeLanguageId;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => {
                    onSelectLanguage(lang.id);
                    setOpen(false);
                  }}
                  aria-pressed={isSelected}
                  className={`flex min-h-[40px] items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'nx-active-tab font-semibold'
                      : 'text-slate-200 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <span className="min-w-0 truncate">
                    <span className="block truncate font-semibold">{lang.nativeName}</span>
                    <span
                      className={`block truncate text-[10px] ${
                        isSelected ? 'opacity-80' : 'text-slate-400'
                      }`}
                    >
                      {lang.englishName}
                    </span>
                  </span>
                  {isSelected && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function FloatingLanguagePicker({
  activeLanguageId,
  onSelectLanguage,
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const current = getLanguageDefinition(activeLanguageId);

  return (
    <div className="relative">
      {open && (
        <div
          role="dialog"
          aria-label="Choose NEXORA Language"
          className="glass-surface absolute bottom-12 left-0 w-[min(90vw,22rem)] rounded-2xl p-3 shadow-2xl shadow-black/70"
        >
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span className="text-xs font-semibold text-white">Language ({NEXORA_LANGUAGES.length})</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close language picker"
              className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-2 grid max-h-64 grid-cols-2 gap-1.5 overflow-y-auto pr-0.5">
            {NEXORA_LANGUAGES.map((lang) => {
              const isActive = lang.id === activeLanguageId;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => {
                    onSelectLanguage(lang.id);
                    setOpen(false);
                  }}
                  aria-pressed={isActive}
                  className={`flex min-h-[38px] items-center justify-between gap-1.5 rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                    isActive
                      ? 'nx-active-tab font-semibold'
                      : 'text-slate-200 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <span className="truncate">
                    {lang.nativeName} · {lang.shortCode}
                  </span>
                  {isActive && <Check className="h-3 w-3 shrink-0" aria-hidden="true" />}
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
        aria-label={`Change language (current: ${current.englishName})`}
        className="nx-floating-btn inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold shadow-lg backdrop-blur-md transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="font-mono">{current.shortCode}</span>
      </button>
    </div>
  );
}
