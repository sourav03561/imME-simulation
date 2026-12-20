import React from 'react';
import { ArrowRight, CircleDashed, CircleDot } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { AwarenessKey } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface Cms6ScreenProps {
  selected: AwarenessKey[];
  spectrumValue?: number | null;
  onChange: (nextSelected: AwarenessKey[], nextSpectrum: number) => void;
  onContinue: () => void;
  onBack: () => void;
  continueLabel?: string;
}

function deriveAwarenessTags(val: number): AwarenessKey[] {
  if (val < 40) return ['mindLESS'];
  if (val > 60) return ['MINDfull'];
  return ['mindLESS', 'MINDfull'];
}

export const Cms6Screen: React.FC<Cms6ScreenProps> = ({
  selected,
  spectrumValue,
  onChange,
  onContinue,
  onBack,
  continueLabel,
}) => {
  const { t } = useI18n();
  const initialSpectrum =
    spectrumValue !== null && spectrumValue !== undefined
      ? spectrumValue
      : selected.includes('MINDfull') && !selected.includes('mindLESS')
      ? 80
      : selected.includes('mindLESS') && !selected.includes('MINDfull')
      ? 20
      : 50;

  const [localSpectrum, setLocalSpectrum] = React.useState<number>(initialSpectrum);

  const handleSliderChange = (val: number) => {
    setLocalSpectrum(val);
    onChange(deriveAwarenessTags(val), val);
  };

  const handleContinue = () => {
    if (spectrumValue === null || spectrumValue === undefined) {
      onChange(deriveAwarenessTags(localSpectrum), localSpectrum);
    }
    onContinue();
  };

  const mindlessPct = 100 - localSpectrum;
  const mindfullPct = localSpectrum;

  const neutralLabel =
    localSpectrum < 40
      ? t.cms6.leaningMindless
      : localSpectrum > 60
      ? t.cms6.leaningMindfull
      : t.cms6.balanced;

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.cms6.title}
          subtitle={t.cms6.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="min-h-full flex flex-col justify-between pt-5 pb-4 gap-6">
        <div className="space-y-5">
          <div className="bg-imme-secondary border border-imme-border rounded-[14px] p-4">
            <p className="text-[13px] text-imme-text2 leading-relaxed">
              {t.cms6.intro}
            </p>
          </div>

          {/* Interactive Awareness Spectrum Card */}
          <div className="bg-imme-card border border-imme-border rounded-[20px] p-5 space-y-6 shadow-[0_12px_36px_rgb(var(--imme-shadow-tint)/0.35)]">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-imme-text2">
                {t.cms6.cardTitle}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-imme-secondary border border-imme-border text-[11px] font-medium text-imme-text">
                {neutralLabel}
              </span>
            </div>

            {/* Dual Endpoint Readout Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div
                className={`p-3.5 rounded-[14px] bg-imme-secondary border transition text-center ${
                  localSpectrum < 50 ? 'border-imme-text2/70' : 'border-imme-border'
                }`}
              >
                <div className="inline-flex items-center justify-center gap-1.5 text-imme-text2">
                  <CircleDashed className="w-4 h-4 shrink-0" />
                  <span className="text-[13px] font-bold tracking-tight text-imme-text">
                    mindLESS
                  </span>
                </div>
                <p className="text-[28px] font-bold text-imme-text2 mt-1.5 leading-none tabular-nums">
                  {mindlessPct}%
                </p>
              </div>

              <div
                className={`p-3.5 rounded-[14px] bg-imme-secondary border transition text-center ${
                  localSpectrum > 50 ? 'border-imme-accent2/70' : 'border-imme-border'
                }`}
              >
                <div className="inline-flex items-center justify-center gap-1.5 text-imme-accent2">
                  <CircleDot className="w-4 h-4 shrink-0" />
                  <span className="text-[13px] font-bold tracking-tight text-imme-text">
                    MINDfull
                  </span>
                </div>
                <p className="text-[28px] font-bold text-imme-accent2 mt-1.5 leading-none tabular-nums">
                  {mindfullPct}%
                </p>
              </div>
            </div>

            {/* Live Split Bar */}
            <div className="space-y-1.5">
              <div className="w-full h-2.5 rounded-full bg-imme-secondary border border-imme-border overflow-hidden flex">
                <div
                  className="h-full bg-imme-text2 transition-all duration-150"
                  style={{ width: `${mindlessPct}%` }}
                />
                <div
                  className="h-full bg-imme-accent2 transition-all duration-150"
                  style={{ width: `${mindfullPct}%` }}
                />
              </div>
            </div>

            {/* Spectrum Slider */}
            <div className="space-y-3">
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={localSpectrum}
                onChange={(e) => handleSliderChange(Number(e.target.value))}
                aria-label="Awareness spectrum from mindLESS 0 to MINDfull 100"
                className="imme-slider"
                style={
                  {
                    '--slider-accent': 'rgb(var(--imme-accent2))',
                    background:
                      'linear-gradient(90deg, rgb(var(--imme-muted)) 0%, rgb(var(--imme-border)) 50%, rgb(var(--imme-accent2)) 100%)',
                  } as React.CSSProperties
                }
              />

              <div className="flex items-center justify-between text-[12px] font-medium">
                <button
                  type="button"
                  onClick={() => handleSliderChange(0)}
                  className="text-imme-text2 hover:text-imme-text py-1"
                >
                  ← mindLESS
                </button>
                <button
                  type="button"
                  onClick={() => handleSliderChange(50)}
                  className="px-3 py-1 rounded-full bg-imme-secondary border border-imme-border text-[11px] text-imme-text hover:border-imme-text2"
                >
                  {t.cms6.balancedChip}
                </button>
                <button
                  type="button"
                  onClick={() => handleSliderChange(100)}
                  className="text-imme-accent2 hover:text-imme-accent py-1"
                >
                  MINDfull →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-anchored CTA */}
        <button
          type="button"
          onClick={handleContinue}
          className="w-full min-h-[54px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition"
        >
          {continueLabel ?? t.review.saveActivity}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
