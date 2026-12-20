import React, { useState } from 'react';
import { ChevronDown, CheckCircle2, Circle } from 'lucide-react';
import { formatTemplate, useI18n } from '../i18n/I18nContext';

interface ExpandableCmsGroupProps {
  code: string;
  title: string;
  elements: string[];
  completed: boolean;
  summaryText?: string;
  icon: React.ReactNode;
  onOpenEditor: () => void;
  defaultExpanded?: boolean;
}

export const ExpandableCmsGroup: React.FC<ExpandableCmsGroupProps> = ({
  code,
  title,
  elements,
  completed,
  summaryText,
  icon,
  onOpenEditor,
  defaultExpanded = false,
}) => {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div
      className={`bg-imme-card border rounded-[16px] overflow-hidden transition ${
        completed ? 'border-imme-accent/50' : 'border-imme-border'
      }`}
    >
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 flex items-center justify-between gap-3 text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-[12px] bg-imme-secondary border border-imme-border flex items-center justify-center text-imme-accent shrink-0">
            {icon}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-imme-accent">
                {code}
              </span>
              {completed ? (
                <CheckCircle2 className="w-4 h-4 text-imme-accent" />
              ) : (
                <Circle className="w-4 h-4 text-imme-muted" />
              )}
            </div>
            <h3 className="text-[16px] font-semibold text-imme-text truncate">{title}</h3>
            {summaryText && (
              <p className="text-[12px] text-imme-text2 truncate mt-0.5">{summaryText}</p>
            )}
          </div>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-imme-text2 shrink-0 transition-transform ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-1 border-t border-imme-border/60">
          <div className="flex flex-wrap gap-1.5 my-3">
            {elements.map((el) => (
              <span
                key={el}
                className="px-2.5 py-1 rounded-[10px] bg-imme-secondary border border-imme-border text-[12px] text-imme-text"
              >
                {el}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={onOpenEditor}
            className="w-full min-h-[44px] rounded-[12px] bg-imme-elevated border border-imme-accent/40 text-[14px] font-semibold text-imme-accent hover:bg-imme-accent hover:text-imme-on-accent transition"
          >
            {completed
              ? formatTemplate(t.elements.editCode, { code })
              : formatTemplate(t.elements.completeCode, { code })}
          </button>
        </div>
      )}
    </div>
  );
};
