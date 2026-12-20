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
                'radial-gradient(circle, rgb(var(--imme-accent) / 0.12) 0%, rgb(var(--imme-bg) / 0) 70%)',
            }}
          />

          <ImmeLogo size="lg" glow showTagline withCycleRing />

          <div className="mt-7 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-imme-card border border-imme-border text-[11px] font-medium text-imme-accent">
            <Globe className="w-3.5 h-3.5" />
            {activeCopy.badge}
          </div>

          <h1 className="text-[26px] font-bold text-imme-text mt-3 leading-tight tracking-tight">
            {activeCopy.heading}
          </h1>
          <p className="text-[13px] text-imme-text2 mt-1">
            English · Français · Español
          </p>
        </div>

        {/* Language Selection Card */}
        <div className="my-6 bg-imme-secondary/90 border border-imme-border rounded-[22px] p-5 shadow-[0_16px_48px_rgb(var(--imme-shadow-tint)/0.45)] space-y-4">
          <LanguageSelector
            value={selected}
            onChange={(lang) => {
              setSelected(lang);
              setError(null);
              onSelectLanguage?.(lang);
            }}
          />

          {error && (
            <div className="p-3 rounded-[12px] bg-imme-danger/10 border border-imme-danger/40 text-[12px] text-imme-danger">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleContinue}
            className={`w-full min-h-[52px] rounded-[12px] font-semibold text-[15px] flex items-center justify-center gap-2 transition ${
              selected
                ? 'bg-imme-accent text-imme-on-accent shadow-[0_0_24px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98]'
                : 'bg-imme-elevated text-imme-text border border-imme-border'
            }`}
          >
            {activeCopy.cta}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center gap-1.5 pt-2">
          <div className="w-10 h-[1px] bg-imme-border" />
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-imme-muted">
            {activeCopy.footer}
          </p>
        </div>
      </div>
    </MobileScreenContainer>
  );
};
