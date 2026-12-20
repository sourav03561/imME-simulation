import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { MirrorComparisonBar } from '../components/MirrorComparisonBar';
import { formatTemplate, useI18n } from '../i18n/I18nContext';

interface IntellectualMentalValue {
  i: number | null;
  m: number | null;
}

interface IntellectualMentalScreenProps {
  value?: IntellectualMentalValue;
  onChange: (next: IntellectualMentalValue) => void;
  onContinue: () => void;
  onBack: () => void;
  continueLabel?: string;
}

const I_COLOR = '#80B9E9';
const M_COLOR = '#00E5A0';
const SCALE_NUMS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

interface SideScaleColumnProps {
  code: 'i' | 'm';
  title: string;
  sublabel: string;
  color: string;
  value: number | null;
  onChange: (val: number) => void;
}

const SideScaleColumn: React.FC<SideScaleColumnProps> = ({
  code,
  title,
  sublabel,
  color,
  value,
  onChange,
}) => {
  const isUnanswered = value === null;
  const displayVal = value ?? 0;

  return (
    <div
      className="bg-[#10252B] rounded-[16px] p-3 border flex flex-col justify-between gap-3 transition min-w-0"
      style={{ borderColor: !isUnanswered ? `${color}80` : `${color}35` }}
    >
      {/* Column Header */}
      <div className="flex items-start justify-between gap-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-8 h-8 rounded-[10px] flex items-center justify-center font-bold text-[17px] shrink-0 text-[#050D12]"
            style={{ backgroundColor: color }}
          >
            {code}
          </span>
          <div className="min-w-0">
            <h3 className="text-[13px] font-semibold text-[#F5F8FA] leading-tight truncate">
              {title}
            </h3>
            <p className="text-[10px] text-[#94A8AE] leading-tight mt-0.5 truncate">
              {sublabel}
            </p>
          </div>
        </div>
        {!isUnanswered && (
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color }} />
        )}
      </div>

      {/* Live Numeric Readout */}
      <div className="py-2 rounded-[12px] bg-[#091B20] border border-[#254047] text-center">
        <span
          className="text-[30px] font-bold leading-none tabular-nums"
          style={{ color: isUnanswered ? '#647C85' : color }}
        >
          {isUnanswered ? '—' : value}
        </span>
        <span className="text-[11px] text-[#647C85] ml-1">/ 9</span>
      </div>

      {/* Range Slider */}
      <input
        type="range"
        min={0}
        max={9}
        step={1}
        value={displayVal}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${code} ${title} rating from 0 to 9`}
        className="imme-slider"
        style={
          {
            '--slider-accent': color,
            background: isUnanswered
              ? '#091B20'
              : `linear-gradient(90deg, ${color} ${(displayVal / 9) * 100}%, #091B20 ${
                  (displayVal / 9) * 100
                }%)`,
            border: '1px solid #254047',
          } as React.CSSProperties
        }
      />

      {/* Compact 5x2 0-9 Picker */}
      <div className="grid grid-cols-5 gap-1">
        {SCALE_NUMS.map((num) => {
          const active = value === num;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onChange(num)}
              className={`h-8 rounded-[8px] text-[12px] font-semibold transition flex items-center justify-center ${
                active
                  ? 'text-[#050D12] shadow-sm'
                  : 'bg-[#091B20] text-[#94A8AE] border border-[#254047]/60 hover:border-[#254047]'
              }`}
              style={active ? { backgroundColor: color } : undefined}
            >
              {num}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const IntellectualMentalScreen: React.FC<IntellectualMentalScreenProps> = ({
  value = { i: null, m: null },
  onChange,
  onContinue,
  onBack,
  continueLabel,
}) => {
  const { t } = useI18n();
  const [error, setError] = useState<string | null>(null);

  const iVal = value.i;
  const mVal = value.m;
  const bothAnswered = iVal !== null && mVal !== null;

  const handleSetRating = (key: 'i' | 'm', num: number) => {
    setError(null);
    onChange({
      ...value,
      [key]: num,
    });
  };

  const handleSubmit = () => {
    if (iVal === null && mVal === null) {
      setError(t.weighingScale.errBoth);
      return;
    }
    if (iVal === null) {
      setError(t.weighingScale.errI);
      return;
    }
    if (mVal === null) {
      setError(t.weighingScale.errM);
      return;
    }
    setError(null);
    onContinue();
  };

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.weighingScale.title}
          subtitle={t.weighingScale.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="min-h-full flex flex-col justify-between pt-3.5 pb-4 gap-3.5">
        <div className="space-y-3">
          {/* The Objective */}
          <div className="bg-[#091B20] border border-[#00E5A0]/30 rounded-[14px] p-3 space-y-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#00E5A0]">
              {t.brand.objectiveLabel}
            </p>
            <p className="text-[12px] text-[#F5F8FA] leading-snug">
              {t.brand.objectiveText}
            </p>
          </div>

          {/* Prompt */}
          <div className="bg-[#091B20] border border-[#254047] rounded-[16px] p-3.5">
            <h2 className="text-[15px] font-semibold text-[#F5F8FA] leading-snug">
              {t.weighingScale.question}
            </h2>
            <p className="text-[12px] text-[#94A8AE] mt-1">
              {formatTemplate(t.weighingScale.compareHint, { i: 'i', m: 'm' })}
            </p>
          </div>

          {/* Side-by-Side Comparison Columns */}
          <div className="grid grid-cols-2 gap-2.5">
            <SideScaleColumn
              code="i"
              title={t.weighingScale.iTitle}
              sublabel={t.weighingScale.iSub}
              color={I_COLOR}
              value={iVal}
              onChange={(num) => handleSetRating('i', num)}
            />
            <SideScaleColumn
              code="m"
              title={t.weighingScale.mTitle}
              sublabel={t.weighingScale.mSub}
              color={M_COLOR}
              value={mVal}
              onChange={(num) => handleSetRating('m', num)}
            />
          </div>

          {/* Side-by-Side Mirror Bar */}
          <div className="bg-[#091B20] border border-[#254047] rounded-[14px] p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[12px] tabular-nums">
              <span className="font-semibold" style={{ color: I_COLOR }}>
                i : {iVal ?? '—'} / 9
              </span>
              <span className="text-[11px] text-[#647C85]">{t.weighingScale.sideBySide}</span>
              <span className="font-semibold" style={{ color: M_COLOR }}>
                m : {mVal ?? '—'} / 9
              </span>
            </div>

            {/* Center-outward mirror comparison */}
            <MirrorComparisonBar
              leftValue={iVal ?? 0}
              rightValue={mVal ?? 0}
              leftColor={I_COLOR}
              rightColor={M_COLOR}
            />
          </div>

          {error && (
            <div className="p-3 rounded-[12px] bg-[#E78F89]/15 border border-[#E78F89]/50 text-[12px] text-[#E78F89]">
              {error}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className={`w-full min-h-[54px] rounded-[12px] font-semibold text-[15px] flex items-center justify-center gap-2 transition ${
            bothAnswered
              ? 'bg-[#00E5A0] text-[#050D12] shadow-[0_0_20px_rgba(0,229,160,0.28)] active:scale-[0.98]'
              : 'bg-[#19363D] text-[#F5F8FA] border border-[#254047]'
          }`}
        >
          {continueLabel ?? t.weighingScale.reviewAndSave}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
