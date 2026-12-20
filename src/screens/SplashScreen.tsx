import React, { useEffect } from 'react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { ImmeLogo } from '../components/ImmeLogo';
import { useI18n } from '../i18n/I18nContext';

interface SplashScreenProps {
  onDone: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onDone }) => {
  const { t } = useI18n();
  useEffect(() => {
    const timer = setTimeout(() => {
      onDone();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <MobileScreenContainer noPadding>
      <div
        onClick={onDone}
        className="relative h-full w-full flex flex-col items-center justify-center px-6 cursor-pointer overflow-hidden"
      >
        {/* Subtle animated circular background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[340px] h-[340px] rounded-full border border-imme-accent/15 animate-pulse-ring" />
          <div
            className="absolute w-[250px] h-[250px] rounded-full border border-imme-accent2/25 animate-spin-slow"
            style={{ borderStyle: 'dashed' }}
          />
          <div
            className="absolute w-[180px] h-[180px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgb(var(--imme-accent) / 0.14) 0%, rgb(var(--imme-bg) / 0) 72%)',
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <ImmeLogo size="xl" glow showTagline withCycleRing />

          <p className="mt-8 text-[14px] text-imme-text2 tracking-wide">
            {t.brand.philosophy}
          </p>
        </div>

        <div className="absolute bottom-10 flex flex-col items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-imme-accent animate-pulse" />
            <span className="w-1.5 h-1.5 rounded-full bg-imme-accent/60 animate-pulse" />
            <span className="w-1.5 h-1.5 rounded-full bg-imme-accent/30 animate-pulse" />
          </div>
          <span className="text-[11px] text-imme-muted">{t.brand.category}</span>
        </div>
      </div>
    </MobileScreenContainer>
  );
};
