import React from 'react';
import { Moon, ArrowRight } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { DateTimePicker } from '../components/DateTimePicker';
import { ActivityRecord } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface ActivityTimeScreenProps {
  draft: ActivityRecord;
  onUpdate: (partial: Partial<ActivityRecord>) => void;
  onContinue: () => void;
  onBack: () => void;
}

export const ActivityTimeScreen: React.FC<ActivityTimeScreenProps> = ({
  draft,
  onUpdate,
  onContinue,
  onBack,
}) => {
  const { t } = useI18n();
  const isValid = draft.durationMinutes > 0;

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.timeScreen.title}
          subtitle={t.timeScreen.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-5 pb-6">
        {draft.isSleep && (
          <div className="p-3.5 rounded-[14px] bg-[#9B85CC]/15 border border-[#9B85CC]/45 flex items-start gap-2.5">
            <Moon className="w-4 h-4 text-[#9B85CC] shrink-0 mt-0.5" />
            <p className="text-[12px] text-imme-text leading-relaxed">
              <strong>{t.timeScreen.sleepNoticeTitle}</strong> {t.timeScreen.sleepNoticeBody}
            </p>
          </div>
        )}

        <DateTimePicker
          date={draft.date}
          startTime={draft.startTime}
          endTime={draft.endTime}
          followingDay={draft.followingDay}
          endDate={draft.endDate}
          onChange={(next) => onUpdate(next)}
        />

        <button
          type="button"
          disabled={!isValid}
          onClick={onContinue}
          className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition disabled:opacity-40"
        >
          {draft.isSleep ? t.cms3.reviewSleep : t.common.continue}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
