import React, { useState } from 'react';
import {
  ChevronRight,
  Edit3,
  Shield,
  RotateCcw,
  LogOut,
  Info,
  Sparkles,
} from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { BottomNavigation } from '../components/BottomNavigation';
import { ProfileAvatar } from '../components/ProfileAvatar';
import { FaceDisplay } from '../components/FaceDisplay';
import { ConfirmationDialog } from '../components/ConfirmationDialog';
import { BottomSheet } from '../components/BottomSheet';
import { ThemeSelector } from '../components/ThemeSelector';
import {
  EMOTION_KEYS,
  EMOTION_META,
  getGenderIdentityLabel,
} from '../data/constants';
import { DEFAULT_THEME, getReadableAccent, getThemeMeta, useTheme } from '../data/themes';
import { ScreenId, ThemeOption, UserProfile } from '../types/imme';
import { calculateAge } from '../utils/timeUtils';
import { formatTemplate, useI18n } from '../i18n/I18nContext';

interface SettingsScreenProps {
  profile: UserProfile;
  onNavigate: (screen: ScreenId) => void;
  onEditLanguage?: () => void;
  onUpdateTheme?: (theme: ThemeOption) => void;
  onLogActivity: () => void;
  onResetDemoData: () => void;
  onResetAllData: () => void;
  onSignOut: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  profile,
  onNavigate,
  onEditLanguage,
  onUpdateTheme,
  onLogActivity,
  onResetDemoData,
  onResetAllData,
  onSignOut,
}) => {
  const { t } = useI18n();
  const { isLight } = useTheme();
  const [confirmAction, setConfirmAction] = useState<'demo' | 'wipe' | null>(null);
  const [themeSheetOpen, setThemeSheetOpen] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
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

  const conditionCount =
    profile.disability.mind.conditions.length +
    profile.disability.body.conditions.length +
    profile.disability.brain.conditions.length;

  return (
    <MobileScreenContainer
      bottomNav={
        <BottomNavigation
          currentScreen="settings"
          onNavigate={onNavigate}
          onLogActivity={onLogActivity}
        />
      }
    >
      <div className="pt-4 space-y-4">
        {/* Profile Header Card */}
        <div className="bg-imme-card border border-imme-border rounded-[18px] p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <ProfileAvatar
              photoDataUrl={profile.photoDataUrl}
              firstName={profile.firstName}
              lastName={profile.lastName}
              size="md"
            />
            <div className="min-w-0">
              <h1 className="text-[17px] font-bold text-imme-text truncate leading-tight">
                {profile.firstName || profile.lastName
                  ? `${profile.firstName} ${profile.lastName}`.trim()
                  : t.settings.personalProfile}
              </h1>
              <p className="text-[12px] text-imme-text2 truncate">
                {profile.email || t.profileReview.noEmail}
                {age !== null ? ` · ${t.profileReview.agePrefix} ${age}` : ''}
              </p>
              {profile.isDemo && (
                <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-imme-accent/15 text-imme-accent">
                  {t.settings.demoProfile}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="min-h-[40px] px-3 rounded-[12px] bg-imme-elevated border border-imme-accent/40 text-[12px] font-semibold text-imme-accent flex items-center gap-1 shrink-0"
          >
            <Edit3 className="w-3.5 h-3.5" />
            {t.common.edit}
          </button>
        </div>

        {statusNotice && (
          <div className="p-3 rounded-[12px] bg-imme-accent/15 border border-imme-accent/40 text-[12px] text-imme-accent">
            {statusNotice}
          </div>
        )}

        {/* Profile Sections */}
        <div className="bg-imme-card border border-imme-border rounded-[16px] divide-y divide-imme-border/70">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-[15px] font-semibold text-imme-text">
                {t.settings.personalInfo}
              </p>
              <p className="text-[12px] text-imme-text2">
                {profile.phone ? `${profile.countryCode} ${profile.phone}` : t.settings.updatePersonal}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-imme-muted" />
          </button>

          <button
            type="button"
            onClick={() => (onEditLanguage ? onEditLanguage() : onNavigate('profile'))}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-[15px] font-semibold text-imme-text">
                {t.settings.language}
              </p>
              <p className="text-[12px] text-imme-text2">
                {profile.language
                  ? t.common.languageNames[profile.language]
                  : t.common.notSelected}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-imme-muted" />
          </button>

          <button
            type="button"
            onClick={() => setThemeSheetOpen(true)}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-[15px] font-semibold text-imme-text">
                {t.settings.appTheme}
              </p>
              <p className="text-[12px] text-imme-text2">
                {t.common.themes[activeThemeId].name} · {t.common.themeMode[activeThemeMeta.mode]}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1">
                <span
                  className="w-3.5 h-3.5 rounded-full border border-imme-border"
                  style={{ backgroundColor: activeThemeMeta.swatches.bg }}
                />
                <span
                  className="w-3.5 h-3.5 rounded-full"
                  style={{ backgroundColor: activeThemeMeta.swatches.accent }}
                />
              </div>
              <ChevronRight className="w-4 h-4 text-imme-muted" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('gender')}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-[15px] font-semibold text-imme-text">
                {t.settings.genderSpectrum}
              </p>
              <p className="text-[12px] text-imme-text2">
                {genderLabel} ·{' '}
                {profile.gender.sliderPosition !== null
                  ? `${profile.gender.sliderPosition}%`
                  : '—'}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-imme-muted" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('disability')}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-[15px] font-semibold text-imme-text">
                {t.settings.disabilityProfile}
              </p>
              <p className="text-[12px] text-imme-text2">
                {profile.disability.skipped
                  ? t.settings.skipped
                  : formatTemplate(t.settings.conditionsCount, { n: conditionCount })}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-imme-muted" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('facebank')}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div className="flex-1 pr-3">
              <p className="text-[15px] font-semibold text-imme-text">
                {t.settings.initialFaceBank}
              </p>
              <div className="flex items-center gap-2 mt-2">
                {EMOTION_KEYS.map((emo) => (
                  <div key={emo} className="flex items-center gap-1">
                    <FaceDisplay
                      emotion={emo}
                      faceType={profile.faceBank[emo].faceType}
                      faceValue={profile.faceBank[emo].faceValue}
                      size="sm"
                    />
                    <span
                      className="text-[11px] font-bold"
                      style={{ color: getReadableAccent(EMOTION_META[emo].color, isLight) }}
                    >
                      {profile.faceBank[emo].initialRating ?? '—'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-imme-muted shrink-0" />
          </button>
        </div>

        {/* Privacy & Simulation Info */}
        <div className="bg-imme-secondary border border-imme-border rounded-[16px] p-4 space-y-2">
          <div className="flex items-center gap-2 text-imme-accent">
            <Shield className="w-4 h-4" />
            <h2 className="text-[14px] font-semibold">{t.settings.privacyTitle}</h2>
          </div>
          <p className="text-[12px] text-imme-text2 leading-relaxed">
            {t.settings.privacyBody}
          </p>
          <div className="flex items-start gap-2 pt-1 text-[11px] text-imme-muted">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>
              {t.settings.privacyAi}
            </span>
          </div>
        </div>

        {/* Demo Data & Simulation Actions */}
        <div className="space-y-2.5 pb-4">
          <button
            type="button"
            onClick={() => setConfirmAction('demo')}
            className="w-full min-h-[48px] px-4 rounded-[12px] bg-imme-card border border-imme-border text-[14px] font-medium text-imme-accent flex items-center justify-center gap-2 hover:border-imme-accent/50"
          >
            <Sparkles className="w-4 h-4" />
            {t.settings.resetDemo}
          </button>

          <button
            type="button"
            onClick={() => setConfirmAction('wipe')}
            className="w-full min-h-[48px] px-4 rounded-[12px] bg-imme-card border border-imme-border text-[14px] font-medium text-imme-danger flex items-center justify-center gap-2 hover:border-imme-danger/50"
          >
            <RotateCcw className="w-4 h-4" />
            {t.settings.resetAll}
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="w-full min-h-[48px] px-4 rounded-[12px] bg-imme-secondary border border-imme-border text-[14px] font-medium text-imme-text2 hover:text-imme-text flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            {t.settings.signOut}
          </button>
        </div>
      </div>

      <ConfirmationDialog
        isOpen={confirmAction === 'demo'}
        title={t.settings.confirmDemoTitle}
        message={t.settings.confirmDemoMsg}
        confirmLabel={t.settings.confirmDemoBtn}
        onConfirm={() => {
          setConfirmAction(null);
          onResetDemoData();
          setStatusNotice(t.settings.demoRestored);
        }}
        onCancel={() => setConfirmAction(null)}
      />

      <ConfirmationDialog
        isOpen={confirmAction === 'wipe'}
        title={t.settings.confirmWipeTitle}
        message={t.settings.confirmWipeMsg}
        confirmLabel={t.settings.confirmWipeBtn}
        destructive
        onConfirm={() => {
          setConfirmAction(null);
          onResetAllData();
        }}
        onCancel={() => setConfirmAction(null)}
      />
      <BottomSheet
        isOpen={themeSheetOpen}
        onClose={() => setThemeSheetOpen(false)}
        title={t.settings.chooseThemeTitle}
      >
        <div className="space-y-3">
          <p className="text-[12px] text-imme-text2">
            {t.settings.chooseThemeSubtitle}
          </p>
          <ThemeSelector
            value={activeThemeId}
            onChange={(themeId) => {
              onUpdateTheme?.(themeId);
            }}
          />
          <button
            type="button"
            onClick={() => setThemeSheetOpen(false)}
            className="w-full min-h-[48px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[14px] mt-1"
          >
            {t.common.confirm}
          </button>
        </div>
      </BottomSheet>
    </MobileScreenContainer>
  );
};
