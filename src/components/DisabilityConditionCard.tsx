import React from 'react';
import { Brain, HeartPulse, Sparkles, Check } from 'lucide-react';
import { DisabilityCategoryState, DisabilityStatus } from '../types/imme';
import { formatTemplate, useI18n } from '../i18n/I18nContext';
import { getReadableAccent, useTheme } from '../data/themes';

interface DisabilityConditionCardProps {
  categoryKey: 'mind' | 'body' | 'brain';
  title: string;
  subtitle: string;
  accent: string;
  conditionsList: string[];
  state: DisabilityCategoryState;
  onChange: (next: DisabilityCategoryState) => void;
}

export const DisabilityConditionCard: React.FC<DisabilityConditionCardProps> = ({
  categoryKey,
  title,
  subtitle,
  accent,
  conditionsList,
  state,
  onChange,
}) => {
  const { t } = useI18n();
  const { isLight } = useTheme();
  const readableAccent = getReadableAccent(accent, isLight);
  const catI18n = t.disability.categories[categoryKey];
  const Icon =
    categoryKey === 'mind' ? Sparkles : categoryKey === 'body' ? HeartPulse : Brain;

  const setStatus = (status: DisabilityStatus) => {
    onChange({
      ...state,
      status,
      conditions: status === 'yes' ? state.conditions : [],
    });
  };

  const toggleCondition = (cond: string) => {
    const exists = state.conditions.includes(cond);
    const nextConds = exists
      ? state.conditions.filter((c) => c !== cond)
      : [...state.conditions, cond];
    onChange({
      ...state,
      conditions: nextConds,
    });
  };

  const hasOther = state.conditions.includes('Other — self-describe');

  return (
    <div
      className="bg-imme-card rounded-[16px] p-4 border transition"
      style={{
        borderColor: state.status === 'yes' ? `${accent}88` : 'rgb(var(--imme-border))',
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="w-11 h-11 rounded-[12px] flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${accent}20`, border: `1px solid ${accent}45` }}
        >
          <Icon className="w-5 h-5" style={{ color: readableAccent }} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[16px] font-bold tracking-wide" style={{ color: readableAccent }}>
              {catI18n.title || title}
            </h3>
            {state.status === 'yes' && state.conditions.length > 0 && (
              <span
                className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${accent}24`, color: readableAccent }}
              >
                {formatTemplate(t.disability.selectedCount, { n: state.conditions.length })}
              </span>
            )}
          </div>
          <p className="text-[12px] text-imme-text2 mt-0.5 leading-relaxed">
            {catI18n.subtitle || subtitle}
          </p>
        </div>
      </div>

      {/* Yes / No / Prefer not to specify */}
      <div className="grid grid-cols-3 gap-2 mt-4">
        {(
          [
            { id: 'yes', label: t.common.yes },
            { id: 'no', label: t.common.no },
            { id: 'prefer-not', label: t.common.preferNot },
          ] as const
        ).map((opt) => {
          const active = state.status === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setStatus(opt.id)}
              className={`min-h-[44px] px-2 rounded-[12px] text-[13px] font-medium border transition ${
                active
                  ? 'text-imme-on-accent font-semibold'
                  : 'bg-imme-secondary border-imme-border text-imme-text2 hover:text-imme-text'
              }`}
              style={
                active
                  ? { backgroundColor: accent, borderColor: accent }
                  : undefined
              }
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Expandable Condition List when Yes is selected */}
      {state.status === 'yes' && (
        <div className="mt-4 pt-4 border-t border-imme-border/80 space-y-2.5">
          <p className="text-[12px] font-medium text-imme-text2">
            {t.disability.selectAllApply}
          </p>
          {conditionsList.map((cond, idx) => {
            const checked = state.conditions.includes(cond);
            const displayLabel = catI18n.conditions[idx] ?? cond;
            return (
              <button
                key={cond}
                type="button"
                onClick={() => toggleCondition(cond)}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-[12px] border flex items-center gap-3 text-left transition ${
                  checked
                    ? 'bg-imme-elevated text-imme-text'
                    : 'bg-imme-secondary border-imme-border text-imme-text2'
                }`}
                style={checked ? { borderColor: accent } : undefined}
              >
                <div
                  className="w-5 h-5 rounded-[6px] border flex items-center justify-center shrink-0 transition"
                  style={
                    checked
                      ? { backgroundColor: accent, borderColor: accent }
                      : { borderColor: 'rgb(var(--imme-muted))' }
                  }
                >
                  {checked && <Check className="w-3.5 h-3.5 text-imme-on-accent stroke-[3]" />}
                </div>
                <span className="text-[14px] leading-snug">{displayLabel}</span>
              </button>
            );
          })}

          {hasOther && (
            <div className="pt-1">
              <label className="block text-[12px] text-imme-text2 mb-1">
                {t.disability.describeOther}
              </label>
              <input
                type="text"
                value={state.otherText}
                onChange={(e) => onChange({ ...state, otherText: e.target.value })}
                placeholder={t.disability.describeOtherPlaceholder}
                className="w-full h-[46px] px-3.5 rounded-[12px] bg-imme-secondary border border-imme-border text-[14px] text-imme-text placeholder:text-imme-muted focus:outline-none focus:border-imme-accent"
              />
            </div>
          )}

          <div className="pt-1">
            <label className="block text-[12px] text-imme-text2 mb-1">
              {t.disability.personalDesc}
            </label>
            <textarea
              rows={2}
              value={state.personalDescription}
              onChange={(e) =>
                onChange({ ...state, personalDescription: e.target.value })
              }
              placeholder={t.disability.personalDescPlaceholder}
              className="w-full p-3 rounded-[12px] bg-imme-secondary border border-imme-border text-[14px] text-imme-text placeholder:text-imme-muted focus:outline-none focus:border-imme-accent resize-none"
            />
          </div>
        </div>
      )}
    </div>
  );
};
