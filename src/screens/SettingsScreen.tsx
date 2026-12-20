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
import {
  EMOTION_KEYS,
  EMOTION_META,
  getGenderIdentityLabel,
} from '../data/constants';
import { ScreenId, UserProfile } from '../types/imme';
import { calculateAge } from '../utils/timeUtils';
import { formatTemplate, useI18n } from '../i18n/I18nContext';

interface SettingsScreenProps {
  profile: UserProfile;
  onNavigate: (screen: ScreenId) => void;
  onEditLanguage?: () => void;
  onLogActivity: () => void;
  onResetDemoData: () => void;
  onResetAllData: () => void;
  onSignOut: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  profile,
  onNavigate,
  onEditLanguage,
  onLogActivity,
  onResetDemoData,
  onResetAllData,
  onSignOut,
}) => {
  const { t } = useI18n();
  const [confirmAction, setConfirmAction] = useState<'demo' | 'wipe' | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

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
        <div className="bg-[#10252B] border border-[#254047] rounded-[18px] p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <ProfileAvatar
              photoDataUrl={profile.photoDataUrl}
              firstName={profile.firstName}
              lastName={profile.lastName}
              size="md"
            />
            <div className="min-w-0">
              <h1 className="text-[17px] font-bold text-[#F5F8FA] truncate leading-tight">
                {profile.firstName || profile.lastName
                  ? `${profile.firstName} ${profile.lastName}`.trim()
                  : t.settings.personalProfile}
              </h1>
              <p className="text-[12px] text-[#94A8AE] truncate">
                {profile.email || t.profileReview.noEmail}
                {age !== null ? ` · ${t.profileReview.agePrefix} ${age}` : ''}
              </p>
              {profile.isDemo && (
                <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#00E5A0]/15 text-[#00E5A0]">
                  {t.settings.demoProfile}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="min-h-[40px] px-3 rounded-[12px] bg-[#19363D] border border-[#00E5A0]/40 text-[12px] font-semibold text-[#00E5A0] flex items-center gap-1 shrink-0"
          >
            <Edit3 className="w-3.5 h-3.5" />
            {t.common.edit}
          </button>
        </div>

        {statusNotice && (
          <div className="p-3 rounded-[12px] bg-[#00E5A0]/15 border border-[#00E5A0]/40 text-[12px] text-[#00E5A0]">
            {statusNotice}
          </div>
        )}

        {/* Profile Sections */}
        <div className="bg-[#10252B] border border-[#254047] rounded-[16px] divide-y divide-[#254047]/70">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-[15px] font-semibold text-[#F5F8FA]">
                {t.settings.personalInfo}
              </p>
              <p className="text-[12px] text-[#94A8AE]">
                {profile.phone ? `${profile.countryCode} ${profile.phone}` : t.settings.updatePersonal}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#647C85]" />
          </button>

          <button
            type="button"
            onClick={() => (onEditLanguage ? onEditLanguage() : onNavigate('profile'))}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-[15px] font-semibold text-[#F5F8FA]">
                {t.settings.language}
              </p>
              <p className="text-[12px] text-[#94A8AE]">
                {profile.language
                  ? t.common.languageNames[profile.language]
                  : t.common.notSelected}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#647C85]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('gender')}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-[15px] font-semibold text-[#F5F8FA]">
                {t.settings.genderSpectrum}
              </p>
              <p className="text-[12px] text-[#94A8AE]">
                {genderLabel} ·{' '}
                {profile.gender.sliderPosition !== null
                  ? `${profile.gender.sliderPosition}%`
                  : '—'}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#647C85]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('disability')}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-[15px] font-semibold text-[#F5F8FA]">
                {t.settings.disabilityProfile}
              </p>
              <p className="text-[12px] text-[#94A8AE]">
                {profile.disability.skipped
                  ? t.settings.skipped
                  : formatTemplate(t.settings.conditionsCount, { n: conditionCount })}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#647C85]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('facebank')}
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <div className="flex-1 pr-3">
              <p className="text-[15px] font-semibold text-[#F5F8FA]">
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
                      style={{ color: EMOTION_META[emo].color }}
                    >
                      {profile.faceBank[emo].initialRating ?? '—'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#647C85] shrink-0" />
          </button>
        </div>

        {/* Privacy & Simulation Info */}
        <div className="bg-[#091B20] border border-[#254047] rounded-[16px] p-4 space-y-2">
          <div className="flex items-center gap-2 text-[#00E5A0]">
            <Shield className="w-4 h-4" />
            <h2 className="text-[14px] font-semibold">{t.settings.privacyTitle}</h2>
          </div>
          <p className="text-[12px] text-[#94A8AE] leading-relaxed">
            {t.settings.privacyBody}
          </p>
          <div className="flex items-start gap-2 pt-1 text-[11px] text-[#647C85]">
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
            className="w-full min-h-[48px] px-4 rounded-[12px] bg-[#10252B] border border-[#254047] text-[14px] font-medium text-[#00E5A0] flex items-center justify-center gap-2 hover:border-[#00E5A0]/50"
          >
            <Sparkles className="w-4 h-4" />
            {t.settings.resetDemo}
          </button>

          <button
            type="button"
            onClick={() => setConfirmAction('wipe')}
            className="w-full min-h-[48px] px-4 rounded-[12px] bg-[#10252B] border border-[#254047] text-[14px] font-medium text-[#E78F89] flex items-center justify-center gap-2 hover:border-[#E78F89]/50"
          >
            <RotateCcw className="w-4 h-4" />
            {t.settings.resetAll}
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="w-full min-h-[48px] px-4 rounded-[12px] bg-[#091B20] border border-[#254047] text-[14px] font-medium text-[#94A8AE] hover:text-[#F5F8FA] flex items-center justify-center gap-2"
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
    </MobileScreenContainer>
  );
};
