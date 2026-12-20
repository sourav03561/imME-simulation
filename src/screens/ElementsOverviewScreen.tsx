import React from 'react';
import {
  Brain,
  Sliders,
  Compass,
  Eye,
  Smile,
  CircleDot,
  ArrowRight,
  Info,
} from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { ExpandableCmsGroup } from '../components/ExpandableCmsGroup';
import { ActivityRecord, EmotionKey, ScreenId } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface ElementsOverviewScreenProps {
  draft: ActivityRecord;
  isGuidedActivityFlow: boolean;
  onOpenGroup: (screen: ScreenId) => void;
  onStartGuidedFlow: () => void;
  onReviewActivity: () => void;
  onBack: () => void;
}

export const ElementsOverviewScreen: React.FC<ElementsOverviewScreenProps> = ({
  draft,
  isGuidedActivityFlow,
  onOpenGroup,
  onStartGuidedFlow,
  onReviewActivity,
  onBack,
}) => {
  const { t } = useI18n();
  const cms1Done = draft.cms1.length > 0;
  const cms2Done = draft.cms2.touched;
  const cms3Done = draft.cms3 !== null;
  const cms4Done = !draft.cms4.unanswered && draft.cms4.selected.length > 0;
  const cms5Done = (['happy', 'sad', 'scared', 'angry'] as EmotionKey[]).some(
    (k) => draft.cms5[k] !== null
  );
  const cms6Done = draft.cms6.length > 0;

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.elements.title}
          subtitle={t.elements.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-4 pb-6">
        {!isGuidedActivityFlow && (
          <div className="p-3.5 rounded-[12px] bg-imme-secondary border border-imme-border flex items-start gap-2.5">
            <Info className="w-4 h-4 text-imme-accent shrink-0 mt-0.5" />
            <p className="text-[12px] text-imme-text2 leading-relaxed">
              {t.elements.exploreNote}
            </p>
          </div>
        )}

        <ExpandableCmsGroup
          code={t.elements.groups.cms1Code}
          title={t.elements.groups.cms1Title}
          elements={[
            t.cms1.items.Brain.label,
            t.cms1.items.Mind.label,
            t.cms1.items.Body.label,
          ]}
          completed={cms1Done}
          summaryText={
            cms1Done
              ? draft.cms1.map((k) => t.cms1.items[k].label).join(', ')
              : t.elements.notSelectedYet
          }
          icon={<Brain className="w-5 h-5" />}
          onOpenEditor={() => onOpenGroup('cms-1')}
          defaultExpanded={!isGuidedActivityFlow}
        />

        <ExpandableCmsGroup
          code={t.elements.groups.cms2Code}
          title={t.elements.groups.cms2Title}
          elements={[
            t.cms2.items.Childlike.label,
            t.cms2.items.Teenlike.label,
            t.cms2.items.Adultlike.label,
          ]}
          completed={cms2Done}
          summaryText={
            cms2Done
              ? `${draft.cms2.childlike}% · ${draft.cms2.teenlike}% · ${draft.cms2.adultlike}%`
              : t.elements.slidersHint
          }
          icon={<Sliders className="w-5 h-5" />}
          onOpenEditor={() => onOpenGroup('cms-2')}
        />

        <ExpandableCmsGroup
          code={t.elements.groups.cms3Code}
          title={t.elements.groups.cms3Title}
          elements={[
            t.cms3.items.Play.label,
            t.cms3.items.Work.label,
            t.cms3.items.Rest.label,
            t.cms3.items.Sleep.label,
          ]}
          completed={cms3Done}
          summaryText={
            draft.cms3
              ? `${t.elements.categoryPrefix} ${t.cms3.items[draft.cms3].label}`
              : t.elements.timeClassification
          }
          icon={<Compass className="w-5 h-5" />}
          onOpenEditor={() => onOpenGroup('cms-3')}
        />

        <ExpandableCmsGroup
          code={t.elements.groups.cms4Code}
          title={t.elements.groups.cms4Title}
          elements={[
            t.cms4.items.Sound.label,
            t.cms4.items.Scent.label,
            t.cms4.items.Sight.label,
            t.cms4.items.Taste.label,
            t.cms4.items.Touch.label,
          ]}
          completed={cms4Done}
          summaryText={
            cms4Done
              ? draft.cms4.selected.map((k) => t.cms4.items[k].label).join(', ')
              : draft.cms4.unanswered
              ? t.common.unanswered
              : t.common.noneSelected
          }
          icon={<Eye className="w-5 h-5" />}
          onOpenEditor={() => onOpenGroup('cms-4')}
        />

        <ExpandableCmsGroup
          code={t.elements.groups.cms5Code}
          title={t.elements.groups.cms5Title}
          elements={[
            t.faceBank.emotions.happy,
            t.faceBank.emotions.sad,
            t.faceBank.emotions.scared,
            t.faceBank.emotions.angry,
          ]}
          completed={cms5Done}
          summaryText={
            cms5Done
              ? `${draft.cms5.happy ?? '—'} · ${draft.cms5.sad ?? '—'} · ${
                  draft.cms5.scared ?? '—'
                } · ${draft.cms5.angry ?? '—'}`
              : t.elements.faceBankHint
          }
          icon={<Smile className="w-5 h-5" />}
          onOpenEditor={() => onOpenGroup('cms-5')}
        />

        <ExpandableCmsGroup
          code={t.elements.groups.cms6Code}
          title={t.elements.groups.cms6Title}
          elements={['mindLESS', 'MINDfull']}
          completed={cms6Done}
          summaryText={
            draft.cms6Spectrum !== null && draft.cms6Spectrum !== undefined
              ? `mindLESS ${100 - draft.cms6Spectrum}% · MINDfull ${draft.cms6Spectrum}%`
              : cms6Done
              ? draft.cms6.join(', ')
              : t.elements.spectrumHint
          }
          icon={<CircleDot className="w-5 h-5" />}
          onOpenEditor={() => onOpenGroup('cms-6')}
        />

        <div className="pt-2 space-y-3">
          <button
            type="button"
            onClick={onStartGuidedFlow}
            className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition"
          >
            {isGuidedActivityFlow ? t.elements.startGuided : t.elements.stepThrough}
            <ArrowRight className="w-4 h-4" />
          </button>

          {isGuidedActivityFlow && (
            <button
              type="button"
              onClick={onReviewActivity}
              className="w-full min-h-[48px] rounded-[12px] bg-imme-card border border-imme-border text-imme-text font-medium text-[14px]"
            >
              {!draft.isSleep &&
              (draft.contributions?.i == null || draft.contributions?.m == null)
                ? t.elements.skipToFinal
                : t.elements.skipToReview}
            </button>
          )}
        </div>
      </div>
    </MobileScreenContainer>
  );
};
