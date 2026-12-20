import React, { useState } from 'react';
import { Check, HelpCircle, Sparkles } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { useI18n } from '../i18n/I18nContext';

interface ActivityClarificationScreenProps {
  name?: string;
  description: string;
  question: string;
  options: string[];
  initialRole?: string;
  initialContext?: string;
  onContinue: (role: string, additionalContext: string) => void;
  onChooseManually: () => void;
  onBack: () => void;
}

export const ActivityClarificationScreen: React.FC<ActivityClarificationScreenProps> = ({
  name,
  description,
  question,
  options,
  initialRole = '',
  initialContext = '',
  onContinue,
  onChooseManually,
  onBack,
}) => {
  const { t } = useI18n();
  const [role, setRole] = useState(initialRole);
  const [context, setContext] = useState(initialContext);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = () => {
    if (!role) {
      setError(t.clarification.errSelect);
      return;
    }
    onContinue(role, context.trim());
  };

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.clarification.title}
          subtitle={t.clarification.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-5 pb-6">
        <div className="bg-imme-card border border-imme-border rounded-[16px] p-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-imme-text2">
            {t.clarification.activityLabel}
          </span>
          {name && (
            <p className="text-[16px] font-semibold text-imme-text mt-1 leading-snug">
              {name}
            </p>
          )}
          <p className={`text-[14px] ${name ? 'text-imme-text2 mt-1' : 'text-[16px] font-semibold text-imme-text mt-1'} leading-snug`}>
            {description}
          </p>
        </div>

        <div className="bg-imme-secondary border border-imme-accent/40 rounded-[16px] p-4 space-y-3">
          <div className="flex items-center gap-2 text-imme-accent">
            <Sparkles className="w-4 h-4" />
            <span className="text-[12px] font-semibold uppercase tracking-wider">
              {t.clarification.badge}
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <HelpCircle className="w-5 h-5 text-imme-accent shrink-0 mt-0.5" />
            <h2 className="text-[18px] font-semibold text-imme-text leading-snug">
              {question}
            </h2>
          </div>

          <div className="space-y-2 pt-1">
            {options.map((opt) => {
              const active = role === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setRole(opt);
                    setError(null);
                  }}
                  className={`w-full min-h-[48px] px-4 rounded-[12px] border flex items-center justify-between text-left transition ${
                    active
                      ? 'bg-imme-elevated border-imme-accent text-imme-text'
                      : 'bg-imme-card border-imme-border text-imme-text2 hover:text-imme-text'
                  }`}
                >
                  <span className="text-[14px] font-medium">{opt}</span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      active ? 'bg-imme-accent border-imme-accent' : 'border-imme-muted'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5 text-imme-on-accent stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-[13px] font-medium text-imme-text2 mb-1.5">
            {t.clarification.additionalLabel}
          </label>
          <textarea
            rows={2}
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder={t.clarification.additionalPlaceholder}
            className="w-full p-3.5 rounded-[12px] bg-imme-secondary border border-imme-border text-[14px] text-imme-text placeholder:text-imme-muted focus:outline-none focus:border-imme-accent resize-none"
          />
        </div>

        {error && <p className="text-[12px] text-imme-danger">{error}</p>}

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleContinue}
            className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px]"
          >
            {t.common.continue}
          </button>
          <button
            type="button"
            onClick={onChooseManually}
            className="w-full min-h-[48px] rounded-[12px] bg-imme-card border border-imme-border text-imme-text font-medium text-[14px]"
          >
            {t.clarification.chooseManually}
          </button>
        </div>
      </div>
    </MobileScreenContainer>
  );
};
