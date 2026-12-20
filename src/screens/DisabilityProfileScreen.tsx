import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { DisabilityConditionCard } from '../components/DisabilityConditionCard';
import { DISABILITY_CATEGORIES } from '../data/constants';
import { DisabilityProfile } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface DisabilityProfileScreenProps {
  disability: DisabilityProfile;
  onSave: (next: DisabilityProfile) => void;
  onSkip: () => void;
  onBack: () => void;
}

export const DisabilityProfileScreen: React.FC<DisabilityProfileScreenProps> = ({
  disability,
  onSave,
  onSkip,
  onBack,
}) => {
  const { t } = useI18n();
  const [draft, setDraft] = useState<DisabilityProfile>(disability);

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.disability.title}
          subtitle={t.disability.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-4 pb-6">
        <p className="text-[14px] text-imme-text2 leading-relaxed">
          {t.disability.intro}
        </p>

        <div className="p-3.5 rounded-[12px] bg-imme-secondary border border-imme-border flex items-start gap-2.5">
          <Info className="w-4 h-4 text-imme-accent shrink-0 mt-0.5" />
          <p className="text-[12px] text-imme-text2 leading-relaxed">
            {t.disability.infoNote}
          </p>
        </div>

        <DisabilityConditionCard
          categoryKey="mind"
          title={DISABILITY_CATEGORIES.mind.title}
          subtitle={DISABILITY_CATEGORIES.mind.subtitle}
          accent={DISABILITY_CATEGORIES.mind.accent}
          conditionsList={DISABILITY_CATEGORIES.mind.conditions}
          state={draft.mind}
          onChange={(next) => setDraft({ ...draft, mind: next, skipped: false })}
        />

        <DisabilityConditionCard
          categoryKey="body"
          title={DISABILITY_CATEGORIES.body.title}
          subtitle={DISABILITY_CATEGORIES.body.subtitle}
          accent={DISABILITY_CATEGORIES.body.accent}
          conditionsList={DISABILITY_CATEGORIES.body.conditions}
          state={draft.body}
          onChange={(next) => setDraft({ ...draft, body: next, skipped: false })}
        />

        <DisabilityConditionCard
          categoryKey="brain"
          title={DISABILITY_CATEGORIES.brain.title}
          subtitle={DISABILITY_CATEGORIES.brain.subtitle}
          accent={DISABILITY_CATEGORIES.brain.accent}
          conditionsList={DISABILITY_CATEGORIES.brain.conditions}
          state={draft.brain}
          onChange={(next) => setDraft({ ...draft, brain: next, skipped: false })}
        />

        <div className="pt-2 space-y-3">
          <button
            type="button"
            onClick={() => onSave({ ...draft, skipped: false })}
            className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] shadow-[0_0_18px_rgb(var(--imme-accent)/0.25)] active:scale-[0.98] transition"
          >
            {t.disability.saveBtn}
          </button>

          <button
            type="button"
            onClick={onSkip}
            className="w-full min-h-[48px] rounded-[12px] bg-imme-card border border-imme-border text-imme-text2 font-medium text-[14px] hover:text-imme-text transition"
          >
            {t.disability.skipBtn}
          </button>
        </div>
      </div>
    </MobileScreenContainer>
  );
};
