import React from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { EmotionCard } from '../components/EmotionCard';
import { EMOTION_KEYS } from '../data/constants';
import { EmotionKey, FaceBankEntry } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface Cms5ScreenProps {
  faceBank: Record<EmotionKey, FaceBankEntry>;
  ratings: Record<EmotionKey, number | null>;
  onChange: (next: Record<EmotionKey, number | null>) => void;
  onContinue: () => void;
  onBack: () => void;
  continueLabel?: string;
}

export const Cms5Screen: React.FC<Cms5ScreenProps> = ({
  faceBank,
  ratings,
  onChange,
  onContinue,
  onBack,
  continueLabel,
}) => {
  const { t } = useI18n();
  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.cms5.title}
          subtitle={t.cms5.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-4 pb-6">
        <div className="p-3.5 rounded-[12px] bg-imme-secondary border border-imme-border flex items-start gap-2.5">
          <Info className="w-4 h-4 text-imme-accent shrink-0 mt-0.5" />
          <p className="text-[12px] text-imme-text2 leading-relaxed">
            {t.cms5.infoNote}
          </p>
        </div>

        {EMOTION_KEYS.map((emo) => (
          <EmotionCard
            key={emo}
            entry={faceBank[emo]}
            rating={ratings[emo]}
            onRatingChange={(val) =>
              onChange({
                ...ratings,
                [emo]: val,
              })
            }
            showConfirmControls={false}
          />
        ))}

        <button
          type="button"
          onClick={onContinue}
          className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition"
        >
          {continueLabel ?? t.cms5.continueToSpectrum}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
