import React, { useState } from 'react';
import { CheckCircle2, Edit3, Moon, Save, FileText } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { FaceDisplay } from '../components/FaceDisplay';
import { DZ_MAP, EMOTION_KEYS, EMOTION_META } from '../data/constants';
import { ActivityRecord, EmotionKey, FaceBankEntry, ScreenId } from '../types/imme';
import { formatDurationLong, formatReadableDate, formatTime12h } from '../utils/timeUtils';
import { useI18n } from '../i18n/I18nContext';

interface ActivityReviewScreenProps {
  draft: ActivityRecord;
  faceBank: Record<EmotionKey, FaceBankEntry>;
  onUpdateNotes: (notes: string) => void;
  onEditSection: (screen: ScreenId) => void;
  onSaveActivity: () => void;
  onSaveDraft: () => void;
  onDoneNavigate: (screen: ScreenId) => void;
  onBack: () => void;
}

export const ActivityReviewScreen: React.FC<ActivityReviewScreenProps> = ({
  draft,
  faceBank,
  onUpdateNotes,
  onEditSection,
  onSaveActivity,
  onSaveDraft,
  onDoneNavigate,
  onBack,
}) => {
  const { t, language } = useI18n();
  const [savedState, setSavedState] = useState<'saved' | 'draft' | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const zone = DZ_MAP[draft.developmentalZone];
  const zoneName = t.coin.zones[draft.developmentalZone]?.name ?? zone.name;
  const contribI = draft.contributions?.i ?? null;
  const contribM = draft.contributions?.m ?? null;
  const needsContributions = !draft.isSleep && (contribI === null || contribM === null);

  if (savedState) {
    return (
      <MobileScreenContainer noPadding>
        <div className="h-full flex flex-col items-center justify-center px-6 text-center">
          <div className="w-20 h-20 rounded-full bg-[#00E5A0]/15 border border-[#00E5A0] flex items-center justify-center mb-5 shadow-[0_0_30px_rgba(0,229,160,0.3)]">
            <CheckCircle2 className="w-10 h-10 text-[#00E5A0]" />
          </div>
          <h1 className="text-[24px] font-bold text-[#F5F8FA]">
            {savedState === 'saved' ? t.review.recordedTitle : t.review.draftTitle}
          </h1>
          <p className="text-[14px] text-[#94A8AE] mt-2 max-w-[280px]">
            {savedState === 'saved'
              ? t.review.recordedDesc
              : t.review.draftDesc}
          </p>

          <div className="w-full max-w-[280px] space-y-3 mt-7">
            <button
              type="button"
              onClick={() => onDoneNavigate('home')}
              className="w-full min-h-[50px] rounded-[12px] bg-[#00E5A0] text-[#050D12] font-semibold text-[15px]"
            >
              {t.review.returnHome}
            </button>
            <button
              type="button"
              onClick={() => onDoneNavigate('intelligence')}
              className="w-full min-h-[48px] rounded-[12px] bg-[#10252B] border border-[#254047] text-[#F5F8FA] font-medium text-[14px]"
            >
              {t.review.viewIntelligence}
            </button>
          </div>
        </div>
      </MobileScreenContainer>
    );
  }

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.review.headerTitle}
          subtitle={draft.isSleep ? t.review.sleepSub : t.review.completeSub}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-4 pb-6">
        {draft.isSleep && (
          <div className="p-3.5 rounded-[14px] bg-[#9B85CC]/15 border border-[#9B85CC]/45 flex items-center gap-2.5 text-[12px] text-[#F5F8FA]">
            <Moon className="w-4 h-4 text-[#9B85CC] shrink-0" />
            <span>
              {t.review.sleepBanner}
            </span>
          </div>
        )}

        {/* Name & Description */}
        <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[#94A8AE]">
              {t.review.nameDescTitle}
            </span>
            <button
              type="button"
              onClick={() => onEditSection('activity-description')}
              className="text-[12px] font-medium text-[#00E5A0] flex items-center gap-1"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {t.common.edit}
            </button>
          </div>
          {draft.name && (
            <p className="text-[16px] font-semibold text-[#F5F8FA] leading-snug">
              {draft.name}
            </p>
          )}
          <p className="text-[14px] text-[#94A8AE] mt-1 leading-relaxed">
            {draft.description}
          </p>
        </div>

        {/* Developmental Zone */}
        <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[#94A8AE]">
              {t.review.coinTitle}
            </span>
            {!draft.isSleep && (
              <button
                type="button"
                onClick={() => onEditSection('activity-coin')}
                className="text-[12px] font-medium text-[#00E5A0] flex items-center gap-1"
              >
                <Edit3 className="w-3.5 h-3.5" />
                {t.common.edit}
              </button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span
              className="w-9 h-9 rounded-[10px] flex items-center justify-center font-bold text-[#050D12]"
              style={{ backgroundColor: zone.color }}
            >
              {zone.id}
            </span>
            <span className="text-[15px] font-semibold text-[#F5F8FA]">
              {zoneName}
            </span>
          </div>
        </div>

        {/* Time & Duration */}
        <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[#94A8AE]">
              {t.review.timeTitle}
            </span>
            <button
              type="button"
              onClick={() => onEditSection('activity-time')}
              className="text-[12px] font-medium text-[#00E5A0] flex items-center gap-1"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {t.common.edit}
            </button>
          </div>
          <p className="text-[14px] text-[#F5F8FA]">
            {formatReadableDate(draft.date, language)} · {formatTime12h(draft.startTime)} –{' '}
            {formatTime12h(draft.endTime)}
            {draft.followingDay ? ` (${formatReadableDate(draft.endDate, language)})` : ''}
          </p>
          <p className="text-[18px] font-bold text-[#00E5A0] mt-1">
            {formatDurationLong(draft.durationMinutes, language)}
          </p>
        </div>

        {/* Sleep CMS 3 badge OR full non-sleep sections */}
        {draft.isSleep ? (
          <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4 flex items-center justify-between">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#94A8AE]">
                {t.review.cms3TimeCategory}
              </span>
              <p className="text-[16px] font-semibold text-[#9B85CC] mt-1">
                {t.cms3.items.Sleep.label}
              </p>
            </div>
            <Moon className="w-6 h-6 text-[#9B85CC]" />
          </div>
        ) : (
          <>
            {/* People */}
            <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-[#94A8AE]">
                  {t.review.peopleTitle}
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('activity-people')}
                  className="text-[12px] font-medium text-[#00E5A0] flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  {t.common.edit}
                </button>
              </div>
              {draft.peopleMode === 'with-others' && draft.people.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {draft.people.map((p) => (
                    <span
                      key={p.id}
                      className="px-2.5 py-1 rounded-[10px] bg-[#091B20] border border-[#254047] text-[12px] text-[#F5F8FA]"
                    >
                      {p.name} ({t.people.relationships[p.relationship]})
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[14px] text-[#94A8AE]">
                  {draft.peopleMode === 'with-others' ? t.people.withOthers : t.people.alone}
                </p>
              )}
            </div>

            {/* Environment */}
            <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-[#94A8AE]">
                  {t.review.envTitle}
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('activity-environment')}
                  className="text-[12px] font-medium text-[#00E5A0] flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  {t.common.edit}
                </button>
              </div>
              <p className="text-[14px] text-[#F5F8FA]">
                {draft.environment.placeName || t.review.placeNotSpecified}
                {draft.environment.type ? ` · ${t.environment.types[draft.environment.type]}` : ''}
              </p>
              {draft.environment.surroundings && (
                <p className="text-[12px] text-[#94A8AE] mt-1">
                  {draft.environment.surroundings}
                </p>
              )}
            </div>

            {/* CMS Elements Summary */}
            <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-[#94A8AE]">
                  {t.review.elementsTitle}
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('elements-overview')}
                  className="text-[12px] font-medium text-[#00E5A0] flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  {t.common.edit}
                </button>
              </div>

              <div className="space-y-2 text-[13px]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#94A8AE]">{t.review.cms1Label}</span>
                  <span className="text-[#F5F8FA] text-right">
                    {draft.cms1.length > 0
                      ? draft.cms1.map((k) => t.cms1.items[k].label).join(', ')
                      : '—'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#94A8AE]">{t.review.cms2Label}</span>
                  <span className="text-[#F5F8FA] text-right">
                    {draft.cms2.touched
                      ? `${draft.cms2.childlike}% · ${draft.cms2.teenlike}% · ${draft.cms2.adultlike}%`
                      : '—'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#94A8AE]">{t.review.cms3Label}</span>
                  <span className="text-[#00E5A0] font-semibold">
                    {draft.cms3 ? t.cms3.items[draft.cms3].label : '—'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#94A8AE]">{t.review.cms4Label}</span>
                  <span className="text-[#F5F8FA] text-right">
                    {!draft.cms4.unanswered && draft.cms4.selected.length > 0
                      ? draft.cms4.selected.map((k) => t.cms4.items[k].label).join(', ')
                      : t.common.unanswered}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#94A8AE]">{t.review.cms6Label}</span>
                  <span className="text-[#F5F8FA] text-right">
                    {draft.cms6Spectrum !== null && draft.cms6Spectrum !== undefined
                      ? `mindLESS ${100 - draft.cms6Spectrum}% · MINDfull ${draft.cms6Spectrum}%`
                      : draft.cms6.length > 0
                      ? draft.cms6.join(', ')
                      : '—'}
                  </span>
                </div>
              </div>

              {/* CMS 5 Emotional Ratings */}
              <div className="pt-2 border-t border-[#254047]/60">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] text-[#94A8AE]">
                    {t.review.cms5Label}
                  </span>
                  <button
                    type="button"
                    onClick={() => onEditSection('cms-5')}
                    className="text-[11px] text-[#00E5A0]"
                  >
                    {t.common.edit}
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {EMOTION_KEYS.map((emo) => (
                    <div
                      key={emo}
                      className="rounded-[10px] bg-[#091B20] border border-[#254047] p-2 flex flex-col items-center"
                    >
                      <FaceDisplay
                        emotion={emo}
                        faceType={faceBank[emo].faceType}
                        faceValue={faceBank[emo].faceValue}
                        size="sm"
                      />
                      <span
                        className="text-[14px] font-bold mt-1"
                        style={{ color: EMOTION_META[emo].color }}
                      >
                        {draft.cms5[emo] !== null ? draft.cms5[emo] : '—'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Intellectual & Mental Weighing Scale (Final Question) */}
            <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-[#94A8AE]">
                  {t.review.weighingTitle}
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('activity-contributions')}
                  className="text-[12px] font-medium text-[#00E5A0] flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  {needsContributions ? t.review.answerBtn : t.common.edit}
                </button>
              </div>

              {needsContributions ? (
                <button
                  type="button"
                  onClick={() => onEditSection('activity-contributions')}
                  className="w-full p-3 rounded-[12px] bg-[#E78F89]/10 border border-[#E78F89]/40 text-left text-[12px] text-[#E78F89]"
                >
                  {t.review.requiredNotice}
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-[12px] bg-[#091B20] border border-[#254047] p-3">
                    <span className="text-[11px] text-[#94A8AE]">{t.review.iLabel}</span>
                    <p className="text-[22px] font-bold text-[#80B9E9] mt-0.5 tabular-nums">
                      {contribI}
                      <span className="text-[12px] text-[#647C85] font-normal"> / 9</span>
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[#091B20] border border-[#254047] p-3">
                    <span className="text-[11px] text-[#94A8AE]">{t.review.mLabel}</span>
                    <p className="text-[22px] font-bold text-[#00E5A0] mt-0.5 tabular-nums">
                      {contribM}
                      <span className="text-[12px] text-[#647C85] font-normal"> / 9</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* Optional Notes */}
        <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4">
          <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#94A8AE] mb-1.5">
            {t.review.notesTitle}
          </label>
          <textarea
            rows={2}
            value={draft.notes}
            onChange={(e) => onUpdateNotes(e.target.value)}
            placeholder={t.review.notesPlaceholder}
            className="w-full p-3 rounded-[12px] bg-[#091B20] border border-[#254047] text-[14px] text-[#F5F8FA] placeholder:text-[#647C85] focus:outline-none focus:border-[#00E5A0] resize-none"
          />
        </div>

        {/* Save Buttons */}
        {validationError && (
          <div className="p-3 rounded-[12px] bg-[#E78F89]/15 border border-[#E78F89]/50 text-[12px] text-[#E78F89]">
            {validationError}
          </div>
        )}

        <div className="pt-2 space-y-3">
          <button
            type="button"
            onClick={() => {
              if (needsContributions) {
                setValidationError(t.review.validationError);
                return;
              }
              setValidationError(null);
              onSaveActivity();
              setSavedState('saved');
            }}
            className="w-full min-h-[54px] rounded-[12px] bg-[#00E5A0] text-[#050D12] font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,229,160,0.3)] active:scale-[0.98] transition"
          >
            <Save className="w-4 h-4" />
            {t.review.saveActivity}
          </button>

          <button
            type="button"
            onClick={() => {
              onSaveDraft();
              setSavedState('draft');
            }}
            className="w-full min-h-[48px] rounded-[12px] bg-[#10252B] border border-[#254047] text-[#F5F8FA] font-medium text-[14px] flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4 text-[#94A8AE]" />
            {t.review.saveAsDraft}
          </button>
        </div>
      </div>
    </MobileScreenContainer>
  );
};
