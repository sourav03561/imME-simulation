import React from 'react';
import { Check, Moon, Sun } from 'lucide-react';
import { DEFAULT_THEME, THEME_OPTIONS } from '../data/themes';
import { ThemeOption } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface ThemeSelectorProps {
  value: ThemeOption | null | undefined;
  onChange: (theme: ThemeOption) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ value, onChange }) => {
  const { t } = useI18n();
  const activeId = value ?? DEFAULT_THEME;

  return (
    <div className="grid grid-cols-2 gap-2.5">
      {THEME_OPTIONS.map((item) => {
        const selected = activeId === item.id;
        const sw = item.swatches;
        const labels = t.common.themes[item.id];
        const modeLabel = t.common.themeMode[item.mode];

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            aria-pressed={selected}
            className={`group relative rounded-[16px] p-2.5 border text-left transition-all active:scale-[0.98] ${
              selected
                ? 'bg-imme-elevated border-imme-accent shadow-[0_0_16px_rgb(var(--imme-accent)/0.2)]'
                : 'bg-imme-secondary border-imme-border hover:border-imme-accent/45'
            }`}
          >
            {/* Mini App UI Preview */}
            <div
              className="relative h-[68px] rounded-[11px] p-2 flex flex-col justify-between overflow-hidden"
              style={{
                backgroundColor: sw.bg,
                border: `1px solid ${sw.border}`,
              }}
            >
              {/* Top mini header + mode icon */}
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-bold tracking-tight leading-none">
                  <span style={{ color: sw.text }}>im</span>
                  <span style={{ color: sw.accent }}>ME</span>
                </span>
                <span
                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-semibold"
                  style={{
                    backgroundColor: sw.secondary,
                    color: sw.text2,
                    border: `1px solid ${sw.border}`,
                  }}
                >
                  {item.mode === 'light' ? (
                    <Sun className="w-2.5 h-2.5" style={{ color: sw.accent }} />
                  ) : (
                    <Moon className="w-2.5 h-2.5" style={{ color: sw.accent }} />
                  )}
                  {modeLabel}
                </span>
              </div>

              {/* Mini card + CTA bar */}
              <div
                className="rounded-[7px] px-2 py-1.5 flex items-center justify-between gap-1.5"
                style={{
                  backgroundColor: sw.card,
                  border: `1px solid ${sw.border}`,
                }}
              >
                <div className="space-y-1 flex-1 min-w-0">
                  <div
                    className="h-1.5 w-10 rounded-full"
                    style={{ backgroundColor: sw.text, opacity: 0.8 }}
                  />
                  <div
                    className="h-1 w-7 rounded-full"
                    style={{ backgroundColor: sw.text2, opacity: 0.55 }}
                  />
                </div>
                <span
                  className="h-3.5 w-7 rounded-[4px] shrink-0"
                  style={{ backgroundColor: sw.accent }}
                />
              </div>

              {/* Active checkmark */}
              {selected && (
                <span className="absolute bottom-1.5 right-1.5 w-4 h-4 rounded-full bg-imme-accent text-imme-on-accent flex items-center justify-center shadow-sm">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
              )}
            </div>

            {/* Theme Label */}
            <div className="mt-2 px-0.5">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[13px] font-semibold text-imme-text truncate leading-tight">
                  {labels.name}
                </span>
              </div>
              <p className="text-[10.5px] text-imme-text2 mt-0.5 leading-snug line-clamp-1">
                {labels.desc}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};
