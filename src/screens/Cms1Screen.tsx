import React from 'react';
import { Brain, Sparkles, HeartPulse, Check, ArrowRight, Info } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { BMBKey } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface Cms1ScreenProps {
  selected: BMBKey[];
  onChange: (next: BMBKey[]) => void;
  onContinue: () => void;
  onBack: () => void;
  continueLabel?: string;
}

const ITEMS: {
  key: BMBKey;
  description: string;
  accent: string;
  icon: React.ReactNode;
}[] = [
  {
    key: 'Brain',
    description: 'Cognitive focus, problem solving, memory, coordination, or neurological engagement.',
    accent: '#B6A0E5',
    icon: <Brain className="w-6 h-6" />,
  },
  {
    key: 'Mind',
    description: 'Thoughts, attention, feelings, reflection, or psychological engagement.',
    accent: 'rgb(var(--imme-accent2))',
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    key: 'Body',
    description: 'Physical movement, posture, energy expenditure, or bodily sensation.',
    accent: '#F0C85D',
    icon: <HeartPulse className="w-6 h-6" />,
  },
];

export const Cms1Screen: React.FC<Cms1ScreenProps> = ({
  selected,
  onChange,
  onContinue,
  onBack,
  continueLabel,
}) => {
  const { t } = useI18n();
  const toggle = (key: BMBKey) => {
    if (selected.includes(key)) {
      onChange(selected.filter((item) => item !== key));
    } else {
      onChange([...selected, key]);
    }
  };

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.cms1.title}
          subtitle={t.cms1.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-4 pb-6">
        <div className="p-3.5 rounded-[12px] bg-imme-secondary border border-imme-border flex items-start gap-2.5">
          <Info className="w-4 h-4 text-imme-accent shrink-0 mt-0.5" />
          <p className="text-[12px] text-imme-text2 leading-relaxed">
            {t.cms1.infoNote}
          </p>
        </div>

        <div className="space-y-3">
          {ITEMS.map((item) => {
            const active = selected.includes(item.key);
            const itemCopy = t.cms1.items[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => toggle(item.key)}
                className={`w-full p-4 rounded-[16px] border flex items-start justify-between gap-3 text-left transition ${
                  active ? 'bg-imme-elevated' : 'bg-imme-card border-imme-border'
                }`}
                style={
                  active
                    ? {
                        borderColor: item.accent,
                        boxShadow: `0 0 18px ${item.accent}24`,
                      }
                    : undefined
                }
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className="w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${item.accent}20`,
                      color: item.accent,
                      border: `1px solid ${item.accent}45`,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-[18px] font-semibold text-imme-text">
                      {itemCopy.label}
                    </h3>
                    <p className="text-[13px] text-imme-text2 mt-1 leading-relaxed">
                      {itemCopy.description}
                    </p>
                  </div>
                </div>

                <div
                  className="w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-1"
                  style={
                    active
                      ? { backgroundColor: item.accent, borderColor: item.accent }
                      : { borderColor: 'rgb(var(--imme-muted))' }
                  }
                >
                  {active && <Check className="w-3.5 h-3.5 text-imme-on-accent stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition mt-2"
        >
          {continueLabel ?? t.cms1.continueToSize}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
