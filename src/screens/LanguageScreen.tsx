import React, { useState } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { ImmeLogo } from '../components/ImmeLogo';
import { LanguageSelector } from '../components/LanguageSelector';
import { LanguageOption } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface LanguageScreenProps {
  initialLanguage: LanguageOption | null;
  onSelectLanguage?: (language: LanguageOption) => void;
  onContinue: (language: LanguageOption) => void;
}

const PREVIEW_COPY: Record<
  LanguageOption,
  { badge: string; heading: string; err: string; cta: string; footer: string }
> = {
  english: {
    badge: 'Language',
    heading: 'Choose Your Language',
    err: 'Please select a language to continue.',
    cta: 'Continue',
    footer: 'Activity Intelligence',
  },
  french: {
    badge: 'Langue',
    heading: 'Choisissez votre langue',
    err: 'Veuillez sélectionner une langue pour continuer.',
    cta: 'Continuer',
    footer: 'Intelligence d’Activité',
  },
  spanish: {
    badge: 'Idioma',
    heading: 'Elige tu idioma',
    err: 'Selecciona un idioma para continuar.',
    cta: 'Continuar',
    footer: 'Inteligencia de Actividad',
  },
};

export const LanguageScreen: React.FC<LanguageScreenProps> = ({
  initialLanguage,
  onSelectLanguage,
  onContinue,
}) => {
  const { language: ctxLanguage } = useI18n();
  const [selected, setSelected] = useState<LanguageOption | null>(initialLanguage);
  const [error, setError] = useState<string | null>(null);

  const activeCopy = PREVIEW_COPY[selected ?? ctxLanguage ?? 'english'];

  const handleContinue = () => {
    if (!selected) {
      setError(activeCopy.err);
      return;
    }
    setError(null);
    onContinue(selected);
  };

  return (
    <MobileScreenContainer>
      <div className="min-h-full flex flex-col justify-between pt-10 pb-4">
        {/* Top Hero */}
        <div className="relative flex flex-col items-center text-center pt-2">
          <div
            className="absolute -top-6 w-56 h-56 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(0,229,160,0.12) 0%, rgba(5,13,18,0) 70%)',
            }}
          />

          <ImmeLogo size="lg" glow showTagline withCycleRing />

          <div className="mt-7 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10252B] border border-[#254047] text-[11px] font-medium text-[#00E5A0]">
            <Globe className="w-3.5 h-3.5" />
            {activeCopy.badge}
          </div>

          <h1 className="text-[26px] font-bold text-[#F5F8FA] mt-3 leading-tight tracking-tight">
            {activeCopy.heading}
          </h1>
          <p className="text-[13px] text-[#94A8AE] mt-1">
            English · Français · Español
          </p>
        </div>

        {/* Language Selection Card */}
        <div className="my-6 bg-[#091B20]/90 border border-[#254047] rounded-[22px] p-5 shadow-[0_16px_48px_rgba(0,0,0,0.45)] space-y-4">
          <LanguageSelector
            value={selected}
            onChange={(lang) => {
              setSelected(lang);
              setError(null);
              onSelectLanguage?.(lang);
            }}
          />

          {error && (
            <div className="p-3 rounded-[12px] bg-[#E78F89]/10 border border-[#E78F89]/40 text-[12px] text-[#E78F89]">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleContinue}
            className={`w-full min-h-[52px] rounded-[12px] font-semibold text-[15px] flex items-center justify-center gap-2 transition ${
              selected
                ? 'bg-[#00E5A0] text-[#050D12] shadow-[0_0_24px_rgba(0,229,160,0.28)] active:scale-[0.98]'
                : 'bg-[#19363D] text-[#F5F8FA] border border-[#254047]'
            }`}
          >
            {activeCopy.cta}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center gap-1.5 pt-2">
          <div className="w-10 h-[1px] bg-[#254047]" />
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#647C85]">
            {activeCopy.footer}
          </p>
        </div>
      </div>
    </MobileScreenContainer>
  );
};
