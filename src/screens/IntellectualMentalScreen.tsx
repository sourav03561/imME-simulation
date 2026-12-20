import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { MirrorComparisonBar } from '../components/MirrorComparisonBar';
import { formatTemplate, useI18n } from '../i18n/I18nContext';
import { getReadableAccent, useTheme } from '../data/themes';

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
const M_COLOR = 'rgb(var(--imme-accent))';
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
  const { isLight } = useTheme();
  const readableColor = code === 'i' ? getReadableAccent(color, isLight) : color;
  const activeTextClass = code === 'm' ? 'text-imme-on-accent' : 'text-[#050D12]';
  const isUnanswered = value === null;
  const displayVal = value ?? 0;

  return (
    <div
      className="bg-imme-card rounded-[16px] p-3 border flex flex-col justify-between gap-3 transition min-w-0"
      style={{
        borderColor:
          code === 'm'
            ? !isUnanswered
              ? 'rgb(var(--imme-accent) / 0.5)'
              : 'rgb(var(--imme-accent) / 0.25)'
            : !isUnanswered
            ? `${color}80`
            : `${color}35`,
      }}
    >
      {/* Column Header */}
      <div className="flex items-start justify-between gap-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-8 h-8 rounded-[10px] flex items-center justify-center font-bold text-[17px] shrink-0 ${activeTextClass}`}
            style={{ backgroundColor: color }}
          >
            {code}
          </span>
          <div className="min-w-0">
            <h3 className="text-[13px] font-semibold text-imme-text leading-tight truncate">
              {title}
            </h3>
            <p className="text-[10px] text-imme-text2 leading-tight mt-0.5 truncate">
              {sublabel}
            </p>
          </div>
        </div>
        {!isUnanswered && (
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: readableColor }} />
        )}
      </div>

      {/* Live Numeric Readout */}
      <div className="py-2 rounded-[12px] bg-imme-secondary border border-imme-border text-center">
        <span
          className="text-[30px] font-bold leading-none tabular-nums"
          style={{ color: isUnanswered ? 'rgb(var(--imme-muted))' : readableColor }}
        >
          {isUnanswered ? '—' : value}
        </span>
        <span className="text-[11px] text-imme-muted ml-1">/ 9</span>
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
              ? 'rgb(var(--imme-secondary))'
              : `linear-gradient(90deg, ${color} ${(displayVal / 9) * 100}%, rgb(var(--imme-secondary)) ${
                  (displayVal / 9) * 100
                }%)`,
            border: '1px solid rgb(var(--imme-border))',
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
                  ? `${activeTextClass} shadow-sm`
                  : 'bg-imme-secondary text-imme-text2 border border-imme-border/60 hover:border-imme-border'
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
          <div className="bg-imme-secondary border border-imme-accent/30 rounded-[14px] p-3 space-y-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-imme-accent">
              {t.brand.objectiveLabel}
            </p>
            <p className="text-[12px] text-imme-text leading-snug">
              {t.brand.objectiveText}
            </p>
          </div>

          {/* Prompt */}
          <div className="bg-imme-secondary border border-imme-border rounded-[16px] p-3.5">
            <h2 className="text-[15px] font-semibold text-imme-text leading-snug">
              {t.weighingScale.question}
            </h2>
            <p className="text-[12px] text-imme-text2 mt-1">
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
          <div className="bg-imme-secondary border border-imme-border rounded-[14px] p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[12px] tabular-nums">
              <span className="font-semibold" style={{ color: I_COLOR }}>
                i : {iVal ?? '—'} / 9
              </span>
              <span className="text-[11px] text-imme-muted">{t.weighingScale.sideBySide}</span>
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
            <div className="p-3 rounded-[12px] bg-imme-danger/15 border border-imme-danger/50 text-[12px] text-imme-danger">
              {error}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className={`w-full min-h-[54px] rounded-[12px] font-semibold text-[15px] flex items-center justify-center gap-2 transition ${
            bothAnswered
              ? 'bg-imme-accent text-imme-on-accent shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98]'
              : 'bg-imme-elevated text-imme-text border border-imme-border'
          }`}
        >
          {continueLabel ?? t.weighingScale.reviewAndSave}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
