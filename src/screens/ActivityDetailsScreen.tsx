import React, { useState } from 'react';
import { ChevronDown, Edit3, Trash2, Moon } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { ConfirmationDialog } from '../components/ConfirmationDialog';
import { FaceDisplay } from '../components/FaceDisplay';
import { DZ_MAP, EMOTION_KEYS, EMOTION_META } from '../data/constants';
import { ActivityRecord, EmotionKey, FaceBankEntry } from '../types/imme';
import { formatDurationLong, formatReadableDate, formatTime12h } from '../utils/timeUtils';
import { useI18n } from '../i18n/I18nContext';

interface ActivityDetailsScreenProps {
  activity: ActivityRecord;
  faceBank: Record<EmotionKey, FaceBankEntry>;
  onEdit: () => void;
  onDelete: () => void;
  onBack: () => void;
}

export const ActivityDetailsScreen: React.FC<ActivityDetailsScreenProps> = ({
  activity,
  faceBank,
  onEdit,
  onDelete,
  onBack,
}) => {
  const { t, language } = useI18n();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    description: true,
    coin: true,
    time: true,
    people: true,
    environment: true,
    cms: true,
  });
  const [confirmDelete, setConfirmDelete] = useState(false);

  const toggle = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const zone = DZ_MAP[activity.developmentalZone];
  const zoneName = t.coin.zones[activity.developmentalZone]?.name ?? zone.name;

  const Section: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({
    id,
    title,
    children,
  }) => (
    <div className="bg-imme-card border border-imme-border rounded-[16px] overflow-hidden">
      <button
        type="button"
        onClick={() => toggle(id)}
        className="w-full p-4 flex items-center justify-between text-left"
      >
        <span className="text-[15px] font-semibold text-imme-text">{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-imme-text2 transition-transform ${
            openSections[id] ? 'rotate-180' : ''
          }`}
        />
      </button>
      {openSections[id] && (
        <div className="px-4 pb-4 pt-1 border-t border-imme-border/60 text-[14px] text-imme-text">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.details.title}
          subtitle={formatReadableDate(activity.date, language)}
          onBack={onBack}
        />
      }
    >
      <div className="pt-4 space-y-3 pb-6">
        {activity.isSleep && (
          <div className="p-3.5 rounded-[14px] bg-[#9B85CC]/15 border border-[#9B85CC]/45 flex items-center gap-2.5 text-[12px] text-imme-text">
            <Moon className="w-4 h-4 text-[#9B85CC] shrink-0" />
            <span>
              {t.details.sleepBanner}
            </span>
          </div>
        )}

        <Section id="description" title={t.details.secDesc}>
          {activity.name && (
            <p className="text-[16px] font-semibold text-imme-text mb-1">
              {activity.name}
            </p>
          )}
          <p className="leading-relaxed text-imme-text2">{activity.description}</p>
          {activity.notes && (
            <p className="text-[12px] text-imme-muted mt-2">
              {t.details.notesPrefix} {activity.notes}
            </p>
          )}
        </Section>

        <Section id="coin" title={t.details.secCoin}>
          <div className="flex items-center gap-3">
            <span
              className="w-9 h-9 rounded-[10px] flex items-center justify-center font-bold text-[#050D12]"
              style={{ backgroundColor: zone.color }}
            >
              {zone.id}
            </span>
            <div>
              <p className="font-semibold">{zoneName}</p>
              {activity.aiExplanation && (
                <p className="text-[12px] text-imme-text2 mt-0.5">
                  {activity.aiExplanation}
                </p>
              )}
            </div>
          </div>
        </Section>

        <Section id="time" title={t.details.secTime}>
          <p>
            {formatReadableDate(activity.date, language)} · {formatTime12h(activity.startTime)} –{' '}
            {formatTime12h(activity.endTime)}
            {activity.followingDay ? ` (${formatReadableDate(activity.endDate, language)})` : ''}
          </p>
          <p className="text-[18px] font-bold text-imme-accent mt-1">
            {formatDurationLong(activity.durationMinutes, language)}
          </p>
        </Section>

        {!activity.isSleep && (
          <>
            <Section id="people" title={t.details.secPeople}>
              {activity.peopleMode === 'with-others' && activity.people.length > 0 ? (
                <div className="space-y-2">
                  {activity.people.map((p) => (
                    <div
                      key={p.id}
                      className="p-2.5 rounded-[12px] bg-imme-secondary border border-imme-border"
                    >
                      <p className="font-semibold">
                        {p.name}{' '}
                        <span className="text-[12px] text-imme-accent font-normal">
                          · {t.people.relationships[p.relationship]}
                        </span>
                      </p>
                      {p.notes && (
                        <p className="text-[12px] text-imme-text2 mt-0.5">{p.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-imme-text2">{t.people.alone}</p>
              )}
            </Section>

            <Section id="environment" title={t.details.secEnv}>
              <p>
                {activity.environment.placeName || t.common.notSpecified}
                {activity.environment.type
                  ? ` · ${t.environment.types[activity.environment.type]}`
                  : ''}
              </p>
              {activity.environment.surroundings && (
                <p className="text-[12px] text-imme-text2 mt-1">
                  {activity.environment.surroundings}
                </p>
              )}
            </Section>

            <Section id="cms" title={t.details.secCms}>
              <div className="space-y-2 text-[13px]">
                <p>
                  <span className="text-imme-text2">{t.review.cms1Label}: </span>
                  {activity.cms1.length
                    ? activity.cms1.map((k) => t.cms1.items[k].label).join(', ')
                    : '—'}
                </p>
                <p>
                  <span className="text-imme-text2">{t.review.cms2Label}: </span>
                  {activity.cms2.touched
                    ? `${t.cms2.items.Childlike.label} ${activity.cms2.childlike}% · ${t.cms2.items.Teenlike.label} ${activity.cms2.teenlike}% · ${t.cms2.items.Adultlike.label} ${activity.cms2.adultlike}%`
                    : '—'}
                </p>
                <p>
                  <span className="text-imme-text2">{t.review.cms3Label}: </span>
                  <span className="text-imme-accent font-semibold">
                    {activity.cms3 ? t.cms3.items[activity.cms3].label : '—'}
                  </span>
                </p>
                <p>
                  <span className="text-imme-text2">{t.review.cms4Label}: </span>
                  {!activity.cms4.unanswered && activity.cms4.selected.length
                    ? activity.cms4.selected.map((k) => t.cms4.items[k].label).join(', ')
                    : t.common.unanswered}
                </p>
                <p>
                  <span className="text-imme-text2">{t.review.cms6Label}: </span>
                  {activity.cms6Spectrum !== null && activity.cms6Spectrum !== undefined
                    ? `mindLESS ${100 - activity.cms6Spectrum}% · MINDfull ${activity.cms6Spectrum}%`
                    : activity.cms6.length
                    ? activity.cms6.join(', ')
                    : '—'}
                </p>

                <div className="grid grid-cols-4 gap-2 pt-2">
                  {EMOTION_KEYS.map((emo) => (
                    <div
                      key={emo}
                      className="rounded-[10px] bg-imme-secondary border border-imme-border p-2 flex flex-col items-center"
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
                        {activity.cms5[emo] !== null ? activity.cms5[emo] : '—'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Section>

            <Section id="contributions" title={t.details.secWeighing}>
              {activity.contributions?.i != null && activity.contributions?.m != null ? (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-[12px] bg-imme-secondary border border-imme-border p-3">
                      <span className="text-[11px] text-imme-text2">
                        {t.details.iWestern}
                      </span>
                      <p className="text-[20px] font-bold text-[#80B9E9] mt-0.5 tabular-nums">
                        {activity.contributions.i}
                        <span className="text-[12px] text-imme-muted font-normal"> / 9</span>
                      </p>
                    </div>
                    <div className="rounded-[12px] bg-imme-secondary border border-imme-border p-3">
                      <span className="text-[11px] text-imme-text2">
                        {t.details.mEastern}
                      </span>
                      <p className="text-[20px] font-bold text-imme-accent mt-0.5 tabular-nums">
                        {activity.contributions.m}
                        <span className="text-[12px] text-imme-muted font-normal"> / 9</span>
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-imme-muted">{t.details.notRatedYet}</p>
              )}
            </Section>
          </>
        )}

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onEdit}
            className="min-h-[50px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[14px] flex items-center justify-center gap-2"
          >
            <Edit3 className="w-4 h-4" />
            {t.details.editBtn}
          </button>
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="min-h-[50px] rounded-[12px] bg-imme-card border border-imme-danger/50 text-imme-danger font-semibold text-[14px] flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            {t.common.delete}
          </button>
        </div>
      </div>

      <ConfirmationDialog
        isOpen={confirmDelete}
        title={t.details.deleteTitle}
        message={t.details.deleteMsg}
        confirmLabel={t.common.delete}
        destructive
        onConfirm={() => {
          setConfirmDelete(false);
          onDelete();
        }}
        onCancel={() => setConfirmDelete(false)}
      />
    </MobileScreenContainer>
  );
};
