import React from 'react';
import { Ear, Eye, Hand, Check, ArrowRight } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { SenseKey } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface Cms4ScreenProps {
  value: {
    selected: SenseKey[];
    unanswered: boolean;
  };
  onChange: (next: { selected: SenseKey[]; unanswered: boolean }) => void;
  onContinue: () => void;
  onBack: () => void;
  continueLabel?: string;
}

const ScentIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4v9a3 3 0 0 1-3 3H7.5" />
    <path d="M15.5 14.5c1.5 0 2.5 1 2.5 2.2a2.3 2.3 0 0 1-2.3 2.3H14" />
    <path d="M7 6c0-1.5 1-2.5 1-4" />
    <path d="M17 7c0-1.5 1-2.5 1-4" />
  </svg>
);

const TasteIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 10c2.5-2 5.5-3 8-3s5.5 1 8 3" />
    <path d="M6.5 10.5v2.5a5.5 5.5 0 0 0 11 0v-2.5" />
    <path d="M12 10.5v5" />
  </svg>
);

const SENSES: { key: SenseKey; subtitle: string; icon: React.ReactNode }[] = [
  { key: 'Sound', subtitle: 'Voices, music, ambient noise, or quiet.', icon: <Ear className="w-6 h-6" /> },
  { key: 'Scent', subtitle: 'Aromas, fresh air, food, or surroundings.', icon: <ScentIcon /> },
  { key: 'Sight', subtitle: 'Visual scenes, reading, screens, or faces.', icon: <Eye className="w-6 h-6" /> },
  { key: 'Taste', subtitle: 'Flavors from food, drinks, or meals.', icon: <TasteIcon /> },
  { key: 'Touch', subtitle: 'Textures, temperature, movement, or contact.', icon: <Hand className="w-6 h-6" /> },
];

export const Cms4Screen: React.FC<Cms4ScreenProps> = ({
  value,
  onChange,
  onContinue,
  onBack,
  continueLabel,
}) => {
  const { t } = useI18n();
  const toggleSense = (sense: SenseKey) => {
    const exists = value.selected.includes(sense);
    const nextSelected = exists
      ? value.selected.filter((s) => s !== sense)
      : [...value.selected, sense];
    onChange({
      selected: nextSelected,
      unanswered: nextSelected.length === 0 && value.unanswered,
    });
  };

  const markUnanswered = () => {
    onChange({ selected: [], unanswered: true });
  };

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.cms4.title}
          subtitle={t.cms4.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-3 pb-6">
        {SENSES.map((sense) => {
          const active = !value.unanswered && value.selected.includes(sense.key);
          const senseCopy = t.cms4.items[sense.key];
          return (
            <button
              key={sense.key}
              type="button"
              onClick={() => {
                if (value.unanswered) {
                  onChange({ selected: [sense.key], unanswered: false });
                } else {
                  toggleSense(sense.key);
                }
              }}
              className={`w-full p-4 rounded-[16px] border flex items-center justify-between gap-3 text-left transition ${
                active
                  ? 'bg-imme-elevated border-imme-accent shadow-[0_0_16px_rgb(var(--imme-accent)/0.14)]'
                  : 'bg-imme-card border-imme-border'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0 border ${
                    active
                      ? 'bg-imme-accent/15 border-imme-accent/50 text-imme-accent'
                      : 'bg-imme-secondary border-imme-border text-imme-text2'
                  }`}
                >
                  {sense.icon}
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-imme-text">
                    {senseCopy.label}
                  </h3>
                  <p className="text-[12px] text-imme-text2 mt-0.5">{senseCopy.subtitle}</p>
                </div>
              </div>

              <div
                className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                  active ? 'bg-imme-accent border-imme-accent' : 'border-imme-muted'
                }`}
              >
                {active && <Check className="w-3.5 h-3.5 text-imme-on-accent stroke-[3]" />}
              </div>
            </button>
          );
        })}

        {/* Unanswered Option */}
        <button
          type="button"
          onClick={markUnanswered}
          className={`w-full min-h-[48px] px-4 rounded-[12px] border text-[13px] font-medium transition ${
            value.unanswered && value.selected.length === 0
              ? 'bg-imme-elevated border-imme-text2 text-imme-text'
              : 'bg-imme-secondary border-imme-border text-imme-text2'
          }`}
        >
          {t.cms4.leaveUnanswered}
        </button>

        <button
          type="button"
          onClick={onContinue}
          className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition mt-2"
        >
          {continueLabel ?? t.cms4.continueToFace}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
