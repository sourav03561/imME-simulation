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
          <div className="bg-[#091B20] border border-[#254047] rounded-[14px] p-4">
            <p className="text-[13px] text-[#94A8AE] leading-relaxed">
              {t.cms6.intro}
            </p>
          </div>

          {/* Interactive Awareness Spectrum Card */}
          <div className="bg-[#10252B] border border-[#254047] rounded-[20px] p-5 space-y-6 shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#94A8AE]">
                {t.cms6.cardTitle}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#091B20] border border-[#254047] text-[11px] font-medium text-[#F5F8FA]">
                {neutralLabel}
              </span>
            </div>

            {/* Dual Endpoint Readout Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div
                className={`p-3.5 rounded-[14px] bg-[#091B20] border transition text-center ${
                  localSpectrum < 50 ? 'border-[#94A8AE]/70' : 'border-[#254047]'
                }`}
              >
                <div className="inline-flex items-center justify-center gap-1.5 text-[#94A8AE]">
                  <CircleDashed className="w-4 h-4 shrink-0" />
                  <span className="text-[13px] font-bold tracking-tight text-[#F5F8FA]">
                    mindLESS
                  </span>
                </div>
                <p className="text-[28px] font-bold text-[#94A8AE] mt-1.5 leading-none tabular-nums">
                  {mindlessPct}%
                </p>
              </div>

              <div
                className={`p-3.5 rounded-[14px] bg-[#091B20] border transition text-center ${
                  localSpectrum > 50 ? 'border-[#00BFA5]/70' : 'border-[#254047]'
                }`}
              >
                <div className="inline-flex items-center justify-center gap-1.5 text-[#00BFA5]">
                  <CircleDot className="w-4 h-4 shrink-0" />
                  <span className="text-[13px] font-bold tracking-tight text-[#F5F8FA]">
                    MINDfull
                  </span>
                </div>
                <p className="text-[28px] font-bold text-[#00BFA5] mt-1.5 leading-none tabular-nums">
                  {mindfullPct}%
                </p>
              </div>
            </div>

            {/* Live Split Bar */}
            <div className="space-y-1.5">
              <div className="w-full h-2.5 rounded-full bg-[#091B20] border border-[#254047] overflow-hidden flex">
                <div
                  className="h-full bg-[#94A8AE] transition-all duration-150"
                  style={{ width: `${mindlessPct}%` }}
                />
                <div
                  className="h-full bg-[#00BFA5] transition-all duration-150"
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
                    '--slider-accent': '#00BFA5',
                    background:
                      'linear-gradient(90deg, #647C85 0%, #254047 50%, #00BFA5 100%)',
                  } as React.CSSProperties
                }
              />

              <div className="flex items-center justify-between text-[12px] font-medium">
                <button
                  type="button"
                  onClick={() => handleSliderChange(0)}
                  className="text-[#94A8AE] hover:text-[#F5F8FA] py-1"
                >
                  ← mindLESS
                </button>
                <button
                  type="button"
                  onClick={() => handleSliderChange(50)}
                  className="px-3 py-1 rounded-full bg-[#091B20] border border-[#254047] text-[11px] text-[#F5F8FA] hover:border-[#94A8AE]"
                >
                  {t.cms6.balancedChip}
                </button>
                <button
                  type="button"
                  onClick={() => handleSliderChange(100)}
                  className="text-[#00BFA5] hover:text-[#00E5A0] py-1"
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
          className="w-full min-h-[54px] rounded-[12px] bg-[#00E5A0] text-[#050D12] font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,229,160,0.28)] active:scale-[0.98] transition"
        >
          {continueLabel ?? t.review.saveActivity}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
