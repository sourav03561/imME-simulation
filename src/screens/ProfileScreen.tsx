import React, { useRef, useState } from 'react';
import {
  Camera,
  ChevronDown,
  ChevronRight,
  Upload,
  CheckCircle2,
  User,
  Sliders,
  Shield,
  Smile,
  Globe,
} from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { ProgressIndicator } from '../components/ProgressIndicator';
import { InputField } from '../components/InputField';
import { ProfileAvatar } from '../components/ProfileAvatar';
import { CameraSimulatorModal } from '../components/CameraSimulatorModal';
import { FaceDisplay } from '../components/FaceDisplay';
import { SelectSheet } from '../components/SelectSheet';
import { LanguageSelector } from '../components/LanguageSelector';
import {
  COUNTRY_CODES,
  EMOTION_KEYS,
  getGenderIdentityLabel,
  getLanguageLabel,
} from '../data/constants';
import { ScreenId, UserProfile } from '../types/imme';
import { calculateAge } from '../utils/timeUtils';
import { formatTemplate, useI18n } from '../i18n/I18nContext';

interface ProfileScreenProps {
  profile: UserProfile;
  initialSection?: 'personal' | 'gender' | 'disability' | 'facebank' | 'language';
  onUpdateProfile: (next: UserProfile) => void;
  onNavigate: (screen: ScreenId) => void;
  onSaveAndContinue: () => void;
  onCompleteLater: () => void;
  onBack?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  profile,
  initialSection = 'personal',
  onUpdateProfile,
  onNavigate,
  onSaveAndContinue,
  onCompleteLater,
  onBack,
}) => {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState<
    'personal' | 'gender' | 'disability' | 'facebank' | 'language' | null
  >(initialSection);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [emailError, setEmailError] = useState<string | undefined>();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const age = calculateAge(profile.dateOfBirth);

  // Calculate completion percentage across the 4 sections
  const personalFilled =
    Boolean(profile.firstName.trim()) &&
    Boolean(profile.lastName.trim()) &&
    Boolean(profile.email.trim());
  const genderFilled = profile.gender.confirmed;
  const disabilityFilled =
    profile.disability.skipped ||
    Boolean(
      profile.disability.mind.status ||
        profile.disability.body.status ||
        profile.disability.brain.status
    );
  const faceBankFilled = EMOTION_KEYS.every((k) => profile.faceBank[k].confirmed);
  const languageFilled = Boolean(profile.language);

  const completedCount = [
    personalFilled,
    genderFilled,
    disabilityFilled,
    faceBankFilled,
    languageFilled,
  ].filter(Boolean).length;
  const completionPct = (completedCount / 5) * 100;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateProfile({ ...profile, photoDataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (profile.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
      setExpanded('personal');
      setEmailError(t.welcome.emailInvalid);
      return;
    }
    setEmailError(undefined);
    onSaveAndContinue();
  };

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.profile.title}
          subtitle={t.profile.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-4">
        <ProgressIndicator
          percentage={completionPct}
          label={t.profile.completionLabel}
          sublabel={formatTemplate(t.profile.completionSub, { done: completedCount })}
        />

        {/* 1. Personal Information */}
        <div className="bg-[#10252B] border border-[#254047] rounded-[16px] overflow-hidden">
          <button
            type="button"
            onClick={() => setExpanded(expanded === 'personal' ? null : 'personal')}
            className="w-full p-4 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#091B20] border border-[#254047] flex items-center justify-center text-[#00E5A0]">
                <User className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-[16px] font-semibold text-[#F5F8FA]">
                    {t.profile.sec1Title}
                  </h2>
                  {personalFilled && <CheckCircle2 className="w-4 h-4 text-[#00E5A0]" />}
                </div>
                <p className="text-[12px] text-[#94A8AE]">
                  {profile.firstName
                    ? `${profile.firstName} ${profile.lastName}`
                    : t.profile.sec1EmptySub}
                </p>
              </div>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-[#94A8AE] transition-transform ${
                expanded === 'personal' ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expanded === 'personal' && (
            <div className="px-4 pb-4 pt-2 border-t border-[#254047]/70 space-y-4">
              {/* Profile photo upload or simulated camera */}
              <div className="flex items-center gap-4">
                <ProfileAvatar
                  photoDataUrl={profile.photoDataUrl}
                  firstName={profile.firstName}
                  lastName={profile.lastName}
                  size="lg"
                />
                <div className="flex-1 space-y-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 min-h-[42px] px-3 rounded-[12px] bg-[#091B20] border border-[#254047] text-[12px] font-medium text-[#F5F8FA] flex items-center justify-center gap-1.5 hover:border-[#00E5A0]"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#00E5A0]" />
                      {t.profile.upload}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCameraOpen(true)}
                      className="flex-1 min-h-[42px] px-3 rounded-[12px] bg-[#091B20] border border-[#254047] text-[12px] font-medium text-[#F5F8FA] flex items-center justify-center gap-1.5 hover:border-[#00E5A0]"
                    >
                      <Camera className="w-3.5 h-3.5 text-[#00E5A0]" />
                      {t.profile.camera}
                    </button>
                  </div>
                  {profile.photoDataUrl && (
                    <button
                      type="button"
                      onClick={() => onUpdateProfile({ ...profile, photoDataUrl: null })}
                      className="text-[11px] text-[#E78F89]"
                    >
                      {t.profile.removePhoto}
                    </button>
                  )}
                </div>
              </div>

              <InputField
                label={t.profile.emailLabel}
                type="email"
                value={profile.email}
                error={emailError}
                onChange={(e) => {
                  setEmailError(undefined);
                  onUpdateProfile({ ...profile, email: e.target.value });
                }}
                placeholder={t.welcome.emailPlaceholder}
              />

              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label={t.profile.firstName}
                  value={profile.firstName}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, firstName: e.target.value })
                  }
                  placeholder={t.profile.firstName}
                />
                <InputField
                  label={t.profile.lastName}
                  value={profile.lastName}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, lastName: e.target.value })
                  }
                  placeholder={t.profile.lastName}
                />
              </div>

              <div className="grid grid-cols-5 gap-2.5">
                <div className="col-span-2 min-w-0">
                  <label className="block text-[13px] font-medium text-[#94A8AE] mb-1.5">
                    {t.profile.country}
                  </label>
                  <SelectSheet
                    ariaLabel={t.profile.country}
                    title={t.profile.selectCountryCode}
                    heightClass="h-[56px]"
                    bgClass="bg-[#091B20]"
                    value={profile.countryCode}
                    onChange={(code) =>
                      onUpdateProfile({ ...profile, countryCode: code })
                    }
                    options={COUNTRY_CODES.map((c) => ({
                      value: c.code,
                      label: c.label,
                    }))}
                  />
                </div>
                <div className="col-span-3">
                  <InputField
                    label={t.profile.phone}
                    type="tel"
                    value={profile.phone}
                    onChange={(e) =>
                      onUpdateProfile({ ...profile, phone: e.target.value })
                    }
                    placeholder="555-0148"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 items-end">
                <div className="col-span-2">
                  <InputField
                    label={t.profile.dob}
                    type="date"
                    value={profile.dateOfBirth}
                    onChange={(e) =>
                      onUpdateProfile({ ...profile, dateOfBirth: e.target.value })
                    }
                  />
                </div>
                <div className="h-[56px] rounded-[12px] bg-[#091B20] border border-[#254047] px-3 flex flex-col justify-center">
                  <span className="text-[11px] text-[#94A8AE]">{t.profile.age}</span>
                  <span className="text-[18px] font-bold text-[#00E5A0] leading-tight">
                    {age !== null ? `${age} ${t.profile.yrs}` : '—'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 2. My Gender Spectrum */}
        <div className="bg-[#10252B] border border-[#254047] rounded-[16px] overflow-hidden">
          <button
            type="button"
            onClick={() => setExpanded(expanded === 'gender' ? null : 'gender')}
            className="w-full p-4 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#091B20] border border-[#254047] flex items-center justify-center text-[#D783A0]">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-[16px] font-semibold text-[#F5F8FA]">
                    {t.profile.sec2Title}
                  </h2>
                  {genderFilled && <CheckCircle2 className="w-4 h-4 text-[#00E5A0]" />}
                </div>
                <p className="text-[12px] text-[#94A8AE]">
                  {profile.gender.confirmed
                    ? `${
                        profile.gender.confirmedIdentity === 'another-identity' &&
                        profile.gender.selfDescription.trim()
                          ? profile.gender.selfDescription.trim()
                          : profile.gender.confirmedIdentity
                          ? t.gender.identities[
                              profile.gender.confirmedIdentity === ('non-binary' as never)
                                ? 'nonbinary'
                                : profile.gender.confirmedIdentity
                            ] ??
                            getGenderIdentityLabel(
                              profile.gender.confirmedIdentity,
                              profile.gender.selfDescription
                            )
                          : t.common.notSpecified
                      } · ${profile.gender.sliderPosition}%`
                    : t.profile.sec2Sub}
                </p>
              </div>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-[#94A8AE] transition-transform ${
                expanded === 'gender' ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expanded === 'gender' && (
            <div className="px-4 pb-4 pt-2 border-t border-[#254047]/70 space-y-3">
              <p className="text-[13px] text-[#94A8AE]">
                {t.profile.sec2Desc}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('gender')}
                className="w-full min-h-[46px] px-4 rounded-[12px] bg-[#19363D] border border-[#00E5A0]/40 text-[#00E5A0] text-[14px] font-semibold flex items-center justify-between"
              >
                <span>{t.profile.openGender}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* 3. My Disability Profile */}
        <div className="bg-[#10252B] border border-[#254047] rounded-[16px] overflow-hidden">
          <button
            type="button"
            onClick={() => setExpanded(expanded === 'disability' ? null : 'disability')}
            className="w-full p-4 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#091B20] border border-[#254047] flex items-center justify-center text-[#B6A0E5]">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-[16px] font-semibold text-[#F5F8FA]">
                    {t.profile.sec3Title}
                  </h2>
                  {disabilityFilled && <CheckCircle2 className="w-4 h-4 text-[#00E5A0]" />}
                </div>
                <p className="text-[12px] text-[#94A8AE]">
                  {t.profile.sec3Sub}
                </p>
              </div>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-[#94A8AE] transition-transform ${
                expanded === 'disability' ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expanded === 'disability' && (
            <div className="px-4 pb-4 pt-2 border-t border-[#254047]/70 space-y-3">
              <p className="text-[13px] text-[#94A8AE]">
                {t.profile.sec3Desc}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('disability')}
                className="w-full min-h-[46px] px-4 rounded-[12px] bg-[#19363D] border border-[#00E5A0]/40 text-[#00E5A0] text-[14px] font-semibold flex items-center justify-between"
              >
                <span>{t.profile.openDisability}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* 4. My Initial Face Bank */}
        <div className="bg-[#10252B] border border-[#254047] rounded-[16px] overflow-hidden">
          <button
            type="button"
            onClick={() => setExpanded(expanded === 'facebank' ? null : 'facebank')}
            className="w-full p-4 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#091B20] border border-[#254047] flex items-center justify-center text-[#F0C85D]">
                <Smile className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-[16px] font-semibold text-[#F5F8FA]">
                    {t.profile.sec4Title}
                  </h2>
                  {faceBankFilled && <CheckCircle2 className="w-4 h-4 text-[#00E5A0]" />}
                </div>
                <p className="text-[12px] text-[#94A8AE]">
                  {t.profile.sec4Sub}
                </p>
              </div>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-[#94A8AE] transition-transform ${
                expanded === 'facebank' ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expanded === 'facebank' && (
            <div className="px-4 pb-4 pt-2 border-t border-[#254047]/70 space-y-3">
              <div className="flex items-center justify-around py-1">
                {EMOTION_KEYS.map((emo) => (
                  <FaceDisplay
                    key={emo}
                    emotion={emo}
                    faceType={profile.faceBank[emo].faceType}
                    faceValue={profile.faceBank[emo].faceValue}
                    size="sm"
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('facebank')}
                className="w-full min-h-[46px] px-4 rounded-[12px] bg-[#19363D] border border-[#00E5A0]/40 text-[#00E5A0] text-[14px] font-semibold flex items-center justify-between"
              >
                <span>{t.profile.openFaceBank}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* 5. Language */}
        <div className="bg-[#10252B] border border-[#254047] rounded-[16px] overflow-hidden">
          <button
            type="button"
            onClick={() => setExpanded(expanded === 'language' ? null : 'language')}
            className="w-full p-4 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[#091B20] border border-[#254047] flex items-center justify-center text-[#80B9E9]">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-[16px] font-semibold text-[#F5F8FA]">
                    {t.profile.sec5Title}
                  </h2>
                  {languageFilled && <CheckCircle2 className="w-4 h-4 text-[#00E5A0]" />}
                </div>
                <p className="text-[12px] text-[#94A8AE]">
                  {profile.language
                    ? formatTemplate(t.profile.sec5Selected, {
                        lang: t.common.languageNames[profile.language],
                      })
                    : t.profile.sec5Sub}
                </p>
              </div>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-[#94A8AE] transition-transform ${
                expanded === 'language' ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expanded === 'language' && (
            <div className="px-4 pb-4 pt-2 border-t border-[#254047]/70 space-y-2.5">
              <p className="text-[13px] text-[#94A8AE]">
                {t.profile.sec5Prompt}
              </p>
              <LanguageSelector
                value={profile.language ?? null}
                onChange={(lang) => onUpdateProfile({ ...profile, language: lang })}
              />
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="pt-2 space-y-3 pb-4">
          <button
            type="button"
            onClick={handleSave}
            className="w-full min-h-[52px] rounded-[12px] bg-[#00E5A0] text-[#050D12] font-semibold text-[15px] shadow-[0_0_18px_rgba(0,229,160,0.25)] active:scale-[0.98] transition"
          >
            {t.profile.saveProfile}
          </button>
          <button
            type="button"
            onClick={onCompleteLater}
            className="w-full min-h-[48px] rounded-[12px] bg-[#10252B] border border-[#254047] text-[#94A8AE] font-medium text-[14px] hover:text-[#F5F8FA] transition"
          >
            {t.profile.saveLater}
          </button>
        </div>
      </div>

      <CameraSimulatorModal
        isOpen={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCapture={(dataUrl) => onUpdateProfile({ ...profile, photoDataUrl: dataUrl })}
        title={t.profile.cameraModalTitle}
      />
    </MobileScreenContainer>
  );
};
