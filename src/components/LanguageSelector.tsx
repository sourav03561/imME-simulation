import React from 'react';
import { LANGUAGE_OPTIONS } from '../data/constants';
import { LanguageOption } from '../types/imme';

interface LanguageSelectorProps {
  value: LanguageOption | null;
  onChange: (lang: LanguageOption) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="space-y-2.5">
      {LANGUAGE_OPTIONS.map((opt) => {
        const selected = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={`w-full min-h-[54px] px-4 rounded-[14px] border flex items-center justify-between text-left transition ${
              selected
                ? 'bg-imme-elevated border-imme-accent shadow-[0_0_16px_rgb(var(--imme-accent)/0.18)]'
                : 'bg-imme-secondary border-imme-border hover:border-imme-accent/40'
            }`}
          >
            <div>
              <span className="text-[15px] font-semibold text-imme-text block leading-tight">
                {opt.label}
              </span>
              {opt.nativeLabel !== opt.label && (
                <span className="text-[11px] text-imme-text2 mt-0.5 block">
                  {opt.nativeLabel}
                </span>
              )}
            </div>
            <span
              className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                selected
                  ? 'border-imme-accent bg-imme-accent'
                  : 'border-imme-muted'
              }`}
            >
              {selected && <span className="w-2 h-2 rounded-full bg-imme-bg" />}
            </span>
          </button>
        );
      })}
    </div>
  );
};
