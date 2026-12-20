import React, { useState } from 'react';
import { CheckCircle2, Edit3, ArrowRight } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { ProfileAvatar } from '../components/ProfileAvatar';
import { FaceDisplay } from '../components/FaceDisplay';
import { ImmeLogo } from '../components/ImmeLogo';
import {
  DISABILITY_CATEGORIES,
  EMOTION_KEYS,
  EMOTION_META,
  getGenderIdentityLabel,
} from '../data/constants';
import { ScreenId, UserProfile } from '../types/imme';
import { calculateAge } from '../utils/timeUtils';
import { useI18n } from '../i18n/I18nContext';
import { DEFAULT_THEME, getReadableAccent, getThemeMeta, useTheme } from '../data/themes';

interface ProfileReviewScreenProps {
  profile: UserProfile;
  onEditSection: (
    screen: ScreenId,
    profileSection?: 'personal' | 'language' | 'theme'
  ) => void;
  onSaveProfileFinal: () => void;
  onSaveLater: () => void;
  onEnterImme: () => void;
  onBack: () => void;
}

export const ProfileReviewScreen: React.FC<ProfileReviewScreenProps> = ({
  profile,
  onEditSection,
  onSaveProfileFinal,
  onSaveLater,
  onEnterImme,
  onBack,
}) => {
  const { t } = useI18n();
  const { isLight } = useTheme();
  const [savedBanner, setSavedBanner] = useState(false);
  const activeThemeId = profile.theme ?? DEFAULT_THEME;
  const activeThemeMeta = getThemeMeta(activeThemeId);

  const age = calculateAge(profile.dateOfBirth);
  const genderId = profile.gender.confirmedIdentity;
  const genderLabel =
    genderId === 'another-identity' && profile.gender.selfDescription?.trim()
      ? profile.gender.selfDescription.trim()
      : genderId
      ? t.gender.identities[
          genderId === ('non-binary' as never) ? 'nonbinary' : genderId
        ] ?? getGenderIdentityLabel(genderId, profile.gender.selfDescription)
      : t.common.notSpecified;

  const translateCondition = (cat: 'mind' | 'body' | 'brain', cond: string) => {
    const idx = DISABILITY_CATEGORIES[cat].conditions.indexOf(cond);
    return idx >= 0 ? t.disability.categories[cat].conditions[idx] ?? cond : cond;
  };

  const allConditions = [
    ...profile.disability.mind.conditions.map(
      (c) => `${t.disability.categories.mind.title}: ${translateCondition('mind', c)}`
    ),
    ...profile.disability.body.conditions.map(
      (c) => `${t.disability.categories.body.title}: ${translateCondition('body', c)}`
    ),
    ...profile.disability.brain.conditions.map(
      (c) => `${t.disability.categories.brain.title}: ${translateCondition('brain', c)}`
    ),
  ];

  if (savedBanner) {
    return (
      <MobileScreenContainer noPadding>
        <div className="h-full flex flex-col items-center justify-center px-6 text-center">
          <div className="w-20 h-20 rounded-full bg-imme-accent/15 border border-imme-accent flex items-center justify-center mb-6 shadow-[0_0_30px_rgb(var(--imme-accent)/0.3)]">
            <CheckCircle2 className="w-10 h-10 text-imme-accent" />
          </div>
          <ImmeLogo size="md" />
          <h1 className="text-[24px] font-bold text-imme-text mt-6 leading-snug">
            {t.profileReview.savedLine1}
            <br />
            {t.profileReview.savedLine2}
            <br />
            <span className="text-imme-accent">{t.profileReview.savedLine3}</span>
          </h1>
          <p className="text-[14px] text-imme-text2 mt-3 max-w-[270px]">
            {t.profileReview.savedNote}
          </p>
          <button
            type="button"
            onClick={onEnterImme}
            className="mt-8 w-full max-w-[280px] min-h-[54px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[16px] flex items-center justify-center gap-2 shadow-[0_0_24px_rgb(var(--imme-accent)/0.35)] active:scale-[0.98] transition"
          >
            {t.profileReview.enterImme}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </MobileScreenContainer>
    );
  }

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.profileReview.title}
          subtitle={t.profileReview.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-4 pb-6">
        {/* Personal Info Summary */}
        <div className="bg-imme-card border border-imme-border rounded-[16px] p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15px] font-semibold text-imme-text">
              {t.profileReview.personalInfo}
            </h2>
            <button
              type="button"
              onClick={() => onEditSection('profile')}
              className="text-[12px] font-medium text-imme-accent flex items-center gap-1"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {t.common.edit}
            </button>
          </div>
          <div className="flex items-center gap-3.5">
            <ProfileAvatar
              photoDataUrl={profile.photoDataUrl}
              firstName={profile.firstName}
              lastName={profile.lastName}
              size="md"
            />
            <div className="min-w-0 text-[13px] space-y-0.5">
              <p className="text-[16px] font-semibold text-imme-text truncate">
                {profile.firstName || profile.lastName
                  ? `${profile.firstName} ${profile.lastName}`.trim()
                  : t.profileReview.nameNotAdded}
              </p>
              <p className="text-imme-text2 truncate">
                {profile.email || t.profileReview.noEmail}
              </p>
              <p className="text-imme-text2">
                {profile.phone ? `${profile.countryCode} ${profile.phone}` : t.profileReview.noPhone}
                {age !== null ? ` · ${t.profileReview.agePrefix} ${age}` : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Language Summary */}
        <div className="bg-imme-card border border-imme-border rounded-[16px] p-4">
          <div className="flex items-center justify-between mb-1.5">
            <h2 className="text-[15px] font-semibold text-imme-text">
              {t.profileReview.languageTitle}
            </h2>
            <button
              type="button"
              onClick={() => onEditSection('profile', 'language')}
              className="text-[12px] font-medium text-imme-accent flex items-center gap-1"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {t.common.edit}
            </button>
          </div>
          <p className="text-[13px] text-imme-text2">
            {t.profileReview.preferredLanguage}{' '}
            <span className="text-imme-accent font-semibold">
              {profile.language
                ? t.common.languageNames[profile.language]
                : t.common.notSelected}
            </span>
          </p>
        </div>

        {/* Theme Summary */}
        <div className="bg-imme-card border border-imme-border rounded-[16px] p-4">
          <div className="flex items-center justify-between mb-1.5">
            <h2 className="text-[15px] font-semibold text-imme-text">
              {t.profileReview.themeTitle}
            </h2>
            <button
              type="button"
              onClick={() => onEditSection('profile', 'theme')}
              className="text-[12px] font-medium text-imme-accent flex items-center gap-1"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {t.common.edit}
            </button>
          </div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[13px] text-imme-text2">
              {t.profileReview.selectedTheme}{' '}
              <span className="text-imme-accent font-semibold">
                {t.common.themes[activeThemeId].name} · {t.common.themeMode[activeThemeMeta.mode]}
              </span>
            </p>
            <div className="flex items-center gap-1 shrink-0">
              <span
                className="w-3.5 h-3.5 rounded-full border border-imme-border"
                style={{ backgroundColor: activeThemeMeta.swatches.bg }}
              />
              <span
                className="w-3.5 h-3.5 rounded-full"
                style={{ backgroundColor: activeThemeMeta.swatches.accent }}
              />
            </div>
          </div>
        </div>

        {/* Gender Spectrum Summary */}
        <div className="bg-imme-card border border-imme-border rounded-[16px] p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[15px] font-semibold text-imme-text">
              {t.profileReview.genderTitle}
            </h2>
            <button
              type="button"
              onClick={() => onEditSection('gender')}
              className="text-[12px] font-medium text-imme-accent flex items-center gap-1"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {t.common.edit}
            </button>
          </div>
          <p className="text-[13px] text-imme-text2">
            {t.profileReview.selectedIdentity}{' '}
            <span className="text-imme-accent font-semibold">{genderLabel}</span>
          </p>
          <p className="text-[13px] text-imme-text2 mt-1">
            {t.profileReview.strength}{' '}
            <span className="text-imme-text font-semibold">
              {profile.gender.sliderPosition !== null
                ? `${profile.gender.sliderPosition}%`
                : '—'}
            </span>
          </p>
          {profile.gender.selfDescription && (
            <p className="text-[12px] text-imme-muted mt-1">
              {t.profileReview.notePrefix} {profile.gender.selfDescription}
            </p>
          )}
        </div>

        {/* Disability Profile Summary */}
        <div className="bg-imme-card border border-imme-border rounded-[16px] p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[15px] font-semibold text-imme-text">
              {t.profileReview.disabilityTitle}
            </h2>
            <button
              type="button"
              onClick={() => onEditSection('disability')}
              className="text-[12px] font-medium text-imme-accent flex items-center gap-1"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {t.common.edit}
            </button>
          </div>
          {profile.disability.skipped ? (
            <p className="text-[13px] text-imme-muted">{t.profileReview.sectionSkipped}</p>
          ) : allConditions.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 mt-1">
              {allConditions.map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-1 rounded-[10px] bg-imme-secondary border border-imme-border text-[12px] text-imme-text"
                >
                  {c}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-[13px] text-imme-text2">
              {t.profileReview.noConditions}
            </p>
          )}
        </div>

        {/* Face Bank Summary */}
        <div className="bg-imme-card border border-imme-border rounded-[16px] p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[15px] font-semibold text-imme-text">
              {t.profileReview.faceBankTitle}
            </h2>
            <button
              type="button"
              onClick={() => onEditSection('facebank')}
              className="text-[12px] font-medium text-imme-accent flex items-center gap-1"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {t.common.edit}
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {EMOTION_KEYS.map((emo) => {
              const entry = profile.faceBank[emo];
              const meta = EMOTION_META[emo];
              return (
                <div
                  key={emo}
                  className="rounded-[12px] bg-imme-secondary border border-imme-border p-2.5 flex flex-col items-center text-center"
                >
                  <FaceDisplay
                    emotion={emo}
                    faceType={entry.faceType}
                    faceValue={entry.faceValue}
                    size="sm"
                  />
                  <span className="text-[11px] text-imme-text2 mt-1.5">
                    {t.faceBank.emotions[emo]}
                  </span>
                  <span
                    className="text-[15px] font-bold mt-0.5"
                    style={{ color: getReadableAccent(meta.color, isLight) }}
                  >
                    {entry.initialRating !== null ? entry.initialRating : '—'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-2 space-y-3">
          <button
            type="button"
            onClick={() => {
              onSaveProfileFinal();
              setSavedBanner(true);
            }}
            className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition"
          >
            {t.profileReview.saveBtn}
          </button>
          <button
            type="button"
            onClick={onSaveLater}
            className="w-full min-h-[48px] rounded-[12px] bg-imme-card border border-imme-border text-imme-text2 font-medium text-[14px] hover:text-imme-text transition"
          >
            {t.profileReview.saveLater}
          </button>
        </div>
      </div>
    </MobileScreenContainer>
  );
};
