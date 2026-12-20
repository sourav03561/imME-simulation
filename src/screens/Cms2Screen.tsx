import React, { useEffect, useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { PercentageSlider } from '../components/PercentageSlider';
import { useI18n } from '../i18n/I18nContext';

interface Cms2ScreenProps {
  value: {
    childlike: number;
    teenlike: number;
    adultlike: number;
    touched: boolean;
  };
  onChange: (next: {
    childlike: number;
    teenlike: number;
    adultlike: number;
    touched: boolean;
  }) => void;
  onContinue: () => void;
  onBack: () => void;
  continueLabel?: string;
}

type AgeKey = 'childlike' | 'teenlike' | 'adultlike';

function normalizeTo100(c: number, t: number, a: number): {
  childlike: number;
  teenlike: number;
  adultlike: number;
} {
  const sum = c + t + a;
  if (sum === 100) return { childlike: c, teenlike: t, adultlike: a };
  if (sum <= 0) return { childlike: 34, teenlike: 33, adultlike: 33 };
  const childlike = Math.round((c / sum) * 100);
  const teenlike = Math.round((t / sum) * 100);
  const adultlike = 100 - childlike - teenlike;
  if (adultlike < 0) {
    return { childlike: 34, teenlike: 33, adultlike: 33 };
  }
  return { childlike, teenlike, adultlike };
}

export const Cms2Screen: React.FC<Cms2ScreenProps> = ({
  value,
  onChange,
  onContinue,
  onBack,
  continueLabel,
}) => {
  const { t } = useI18n();
  // Track recency order so the least-recently-edited slider absorbs deltas first
  const [recentOrder, setRecentOrder] = useState<AgeKey[]>([
    'childlike',
    'teenlike',
    'adultlike',
  ]);

  const normalized = normalizeTo100(value.childlike, value.teenlike, value.adultlike);

  // If parent draft wasn't summing to 100 (e.g. old draft), normalize cleanly on mount
  useEffect(() => {
    if (value.childlike + value.teenlike + value.adultlike !== 100) {
      onChange({
        ...normalized,
        touched: value.touched,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSliderChange = (target: AgeKey, rawVal: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(rawVal)));
    const remaining = 100 - clamped;

    const others = recentOrder.filter((k) => k !== target);
    const keepKey = others[0]; // more recently edited other
    const absorbKey = others[1]; // least recently edited other

    const keepCurr = normalized[keepKey];
    const absorbCurr = normalized[absorbKey];

    let nextKeep = 0;
    let nextAbsorb = 0;

    if (keepCurr === 0 && absorbCurr === 0) {
      nextKeep = Math.floor(remaining / 2);
      nextAbsorb = remaining - nextKeep;
    } else {
      nextKeep = Math.min(keepCurr, remaining);
      nextAbsorb = remaining - nextKeep;
    }

    setRecentOrder([target, keepKey, absorbKey]);

    onChange({
      childlike:
        target === 'childlike'
          ? clamped
          : keepKey === 'childlike'
          ? nextKeep
          : nextAbsorb,
      teenlike:
        target === 'teenlike'
          ? clamped
          : keepKey === 'teenlike'
          ? nextKeep
          : nextAbsorb,
      adultlike:
        target === 'adultlike'
          ? clamped
          : keepKey === 'adultlike'
          ? nextKeep
          : nextAbsorb,
      touched: true,
    });
  };

  const combinedTotal =
    normalized.childlike + normalized.teenlike + normalized.adultlike;

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.cms2.title}
          subtitle={t.cms2.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-4 pb-6">
        <div className="p-3.5 rounded-[12px] bg-imme-secondary border border-imme-border flex items-start gap-2.5">
          <Info className="w-4 h-4 text-imme-accent shrink-0 mt-0.5" />
          <p className="text-[12px] text-imme-text2 leading-relaxed">
            {t.cms2.infoNote}
          </p>
        </div>

        <PercentageSlider
          label={t.cms2.items.Childlike.label}
          description={t.cms2.items.Childlike.description}
          value={normalized.childlike}
          accentColor="#F0C85D"
          onChange={(v) => handleSliderChange('childlike', v)}
        />

        <PercentageSlider
          label={t.cms2.items.Teenlike.label}
          description={t.cms2.items.Teenlike.description}
          value={normalized.teenlike}
          accentColor="#D783A0"
          onChange={(v) => handleSliderChange('teenlike', v)}
        />

        <PercentageSlider
          label={t.cms2.items.Adultlike.label}
          description={t.cms2.items.Adultlike.description}
          value={normalized.adultlike}
          accentColor="rgb(var(--imme-accent))"
          onChange={(v) => handleSliderChange('adultlike', v)}
        />

        {/* Combined 100% Distribution Bar & Total */}
        <div className="bg-imme-secondary border border-imme-border rounded-[14px] p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[13px] font-medium text-imme-text">
                {t.cms2.combinedTotal}
              </span>
              <p className="text-[11px] text-imme-text2">
                {t.cms2.balancedDesc}
              </p>
            </div>
            <span className="text-[22px] font-bold text-imme-accent tabular-nums">
              {combinedTotal}%
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-imme-card overflow-hidden flex">
            <div
              className="h-full bg-[#F0C85D] transition-all duration-150"
              style={{ width: `${normalized.childlike}%` }}
            />
            <div
              className="h-full bg-[#D783A0] transition-all duration-150"
              style={{ width: `${normalized.teenlike}%` }}
            />
            <div
              className="h-full bg-imme-accent transition-all duration-150"
              style={{ width: `${normalized.adultlike}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onChange({
              ...normalized,
              touched: true,
            });
            onContinue();
          }}
          className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition"
        >
          {continueLabel ?? t.cms2.continueToTime}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
