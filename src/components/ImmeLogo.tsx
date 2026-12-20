import React from 'react';
import { useI18n } from '../i18n/I18nContext';

interface ImmeLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  glow?: boolean;
  withCycleRing?: boolean;
}

export const ImmeLogo: React.FC<ImmeLogoProps> = ({
  size = 'md',
  showTagline = false,
  glow = false,
  withCycleRing = false,
}) => {
  const { t } = useI18n();
  const fontSize =
    size === 'xl'
      ? 'text-[44px]'
      : size === 'lg'
      ? 'text-[34px]'
      : size === 'sm'
      ? 'text-[22px]'
      : 'text-[28px]';

  const dotSize =
    size === 'xl'
      ? 'w-[9px] h-[9px] top-[2px]'
      : size === 'lg'
      ? 'w-[7px] h-[7px] top-[2px]'
      : size === 'sm'
      ? 'w-[5px] h-[5px] top-[1px]'
      : 'w-[6px] h-[6px] top-[1.5px]';

  return (
    <div className="inline-flex flex-col items-center select-none">
      <div className="relative inline-flex items-center justify-center">
        {withCycleRing && (
          <svg
            viewBox="0 0 120 120"
            className="absolute w-32 h-32 -z-0 opacity-45 animate-spin-slow pointer-events-none"
          >
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="url(#immeRingGrad)"
              strokeWidth="1.2"
              strokeDasharray="10 6"
            />
            <circle
              cx="60"
              cy="60"
              r="42"
              fill="none"
              stroke="rgb(var(--imme-accent2))"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            <defs>
              <linearGradient id="immeRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(var(--imme-accent))" />
                <stop offset="100%" stopColor="rgb(var(--imme-accent2))" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
        )}

        <div
          className={`relative z-10 inline-flex items-baseline font-bold tracking-tight leading-none ${fontSize} ${
            glow ? 'drop-shadow-[0_0_18px_rgb(var(--imme-accent)/0.45)]' : ''
          }`}
        >
          {/* Dotless lowercase i with luminous emerald green dot */}
          <span className="relative inline-flex flex-col items-center text-imme-text">
            <span
              className={`absolute rounded-full bg-imme-accent shadow-[0_0_10px_rgb(var(--imme-accent))] ${dotSize}`}
              aria-hidden="true"
            />
            <span>ı</span>
          </span>
          <span className="text-imme-text">m</span>
          <span className="text-imme-accent">ME</span>
        </div>
      </div>

      {showTagline && (
        <p className="mt-2.5 text-[12px] font-medium tracking-[0.12em] uppercase text-imme-text2 text-center">
          {t.brand.taglineRecognize} <span className="text-imme-accent">→</span>{' '}
          {t.brand.taglineAddress} <span className="text-imme-accent">→</span>{' '}
          {t.brand.taglineMaintain}
        </p>
      )}
    </div>
  );
};
