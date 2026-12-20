import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { GenderSlider } from '../components/GenderSlider';
import {
  GENDER_ADDITIONAL_IDENTITIES,
  GENDER_SPECTRUM_IDENTITIES,
} from '../data/constants';
import { GenderIdentityOption, GenderProfile } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface GenderSpectrumScreenProps {
  gender: GenderProfile;
  onConfirm: (next: GenderProfile) => void;
  onBack: () => void;
}

export const GenderSpectrumScreen: React.FC<GenderSpectrumScreenProps> = ({
  gender,
  onConfirm,
  onBack,
}) => {
  const { t } = useI18n();
  const [sliderPosition, setSliderPosition] = useState<number>(
    gender.sliderPosition ?? 90
  );
  const [selectedIdentity, setSelectedIdentity] = useState<GenderIdentityOption | null>(
    (gender.confirmedIdentity as string) === 'non-binary'
      ? 'nonbinary'
      : gender.confirmedIdentity
  );
  const [selfDescription, setSelfDescription] = useState(gender.selfDescription || '');
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = () => {
    if (!selectedIdentity) {
      setError(t.gender.errSelect);
      return;
    }
    if (selectedIdentity === 'another-identity' && !selfDescription.trim()) {
      setError(t.gender.errCustom);
      return;
    }
    setError(null);
    onConfirm({
      sliderPosition,
      confirmedIdentity: selectedIdentity,
      selfDescription: selfDescription.trim(),
      confirmed: true,
    });
  };

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.gender.headerTitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-4 pb-6">
        {/* Single unified dark card matching reference design */}
        <div className="bg-imme-secondary border border-imme-border rounded-[20px] p-4 space-y-5">
          {/* Top: How do I identify? */}
          <div className="space-y-3.5">
            <div>
              <h2 className="text-[22px] font-bold text-imme-text leading-tight">
                {t.gender.question}
              </h2>
              <p className="text-[13px] text-imme-text2 mt-1 leading-snug">
                {t.gender.questionSub}
              </p>
            </div>

            {/* MALE — FEMALE Segmented Spectrum Bar */}
            <div className="pt-1">
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider uppercase text-imme-text2 mb-1.5">
                <span>{t.gender.male}</span>
                <span>{t.gender.female}</span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                <div className="h-1.5 rounded-l-full bg-[#78A0C8]" />
                <div className="h-1.5 bg-[#9A9BC0]" />
                <div className="h-1.5 bg-[#C494BC]" />
                <div className="h-1.5 rounded-r-full bg-[#DF93BA]" />
              </div>
            </div>

            {/* 9 Spectrum Options */}
            <div role="radiogroup" aria-label={t.gender.headerTitle} className="space-y-2">
              {GENDER_SPECTRUM_IDENTITIES.map((item) => {
                const active = selectedIdentity === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setSelectedIdentity(item.id);
                      setError(null);
                    }}
                    className={`w-full min-h-[46px] px-4 py-2.5 rounded-[12px] border flex items-center justify-between gap-3 text-left transition ${
                      active
                        ? 'bg-imme-elevated border-imme-text2 text-imme-text shadow-[0_0_14px_rgb(var(--imme-accent)/0.14)]'
                        : 'bg-imme-bg/85 border-imme-border text-imme-text/90 hover:border-imme-muted'
                    }`}
                  >
                    <span className="text-[15px] font-medium">
                      {t.gender.identities[item.id] ?? item.label}
                    </span>
                    {active && (
                      <span className="w-5 h-5 rounded-full bg-imme-accent flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-imme-on-accent stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Middle: Other selections */}
          <div className="pt-4 border-t border-imme-border/70 space-y-2.5">
            <div>
              <h3 className="text-[15px] font-semibold text-imme-text">
                {t.gender.otherSelections}
              </h3>
              <p className="text-[12px] text-imme-text2 mt-0.5">
                {t.gender.otherSelectionsSub}
              </p>
            </div>

            <div className="space-y-2 pt-0.5">
              {GENDER_ADDITIONAL_IDENTITIES.map((opt) => {
                const active = selectedIdentity === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setSelectedIdentity(opt.id);
                      setError(null);
                    }}
                    className={`w-full min-h-[46px] px-4 py-2.5 rounded-[12px] border flex items-center justify-between gap-3 text-left transition ${
                      active
                        ? 'bg-imme-elevated border-imme-text2 text-imme-text shadow-[0_0_14px_rgb(var(--imme-accent)/0.14)]'
                        : 'bg-imme-bg/85 border-imme-border text-imme-text/90 hover:border-imme-muted'
                    }`}
                  >
                    <span className="text-[15px] font-medium">
                      {t.gender.identities[opt.id] ?? opt.label}
                    </span>
                    {active && (
                      <span className="w-5 h-5 rounded-full bg-imme-accent flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-imme-on-accent stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedIdentity === 'another-identity' && (
              <div className="pt-1.5">
                <label className="block text-[12px] font-medium text-imme-accent mb-1.5">
                  {t.gender.describeLabel}
                </label>
                <input
                  type="text"
                  value={selfDescription}
                  onChange={(e) => {
                    setSelfDescription(e.target.value);
                    setError(null);
                  }}
                  placeholder={t.gender.describePlaceholder}
                  className="w-full h-[48px] px-3.5 rounded-[12px] bg-imme-bg border border-imme-accent/60 text-[14px] text-imme-text placeholder:text-imme-muted focus:outline-none focus:border-imme-accent"
                />
              </div>
            )}
          </div>

          {/* Bottom: Strength rating slider + Save selection */}
          <div className="pt-4 border-t border-imme-border/70 space-y-4">
            <GenderSlider
              value={sliderPosition}
              onChange={(val) => {
                setSliderPosition(val);
              }}
            />

            {error && (
              <p className="text-[12px] text-imme-danger bg-imme-danger/10 border border-imme-danger/40 rounded-[12px] p-3">
                {error}
              </p>
            )}

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleConfirm}
                className="w-full min-h-[50px] rounded-full bg-imme-accent text-imme-on-accent font-semibold text-[15px] shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition"
              >
                {t.gender.saveSelection}
              </button>
              <p className="text-center text-[12px] text-imme-text2">
                {t.gender.footerNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </MobileScreenContainer>
  );
};
