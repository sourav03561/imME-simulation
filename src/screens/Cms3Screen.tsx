import React from 'react';
import { Gamepad2, Briefcase, Armchair, Moon, Check, ArrowRight } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { TIME_CATEGORY_COLORS } from '../data/constants';
import { TimeCategory } from '../types/imme';
import { formatDurationLong } from '../utils/timeUtils';
import { useI18n } from '../i18n/I18nContext';

interface Cms3ScreenProps {
  selected: TimeCategory | null;
  durationMinutes: number;
  onSelect: (category: TimeCategory) => void;
  onContinue: (chosenCategory: TimeCategory) => void;
  onBack: () => void;
  continueLabel?: string;
}

const CATEGORIES: {
  key: TimeCategory;
  subtitle: string;
  icon: React.ReactNode;
}[] = [
  {
    key: 'Play',
    subtitle: 'Recreation, creative hobbies, leisure, or social enjoyment.',
    icon: <Gamepad2 className="w-7 h-7" />,
  },
  {
    key: 'Work',
    subtitle: 'Occupational tasks, study, caregiving, volunteering, or upkeep.',
    icon: <Briefcase className="w-7 h-7" />,
  },
  {
    key: 'Rest',
    subtitle: 'Waking downtime, relaxing, gentle pauses, or unwinding.',
    icon: <Armchair className="w-7 h-7" />,
  },
  {
    key: 'Sleep',
    subtitle: 'Sleeping or napping (skips non-time GEAR/CMS elements; Zones 1 only).',
    icon: <Moon className="w-7 h-7" />,
  },
];

export const Cms3Screen: React.FC<Cms3ScreenProps> = ({
  selected,
  durationMinutes,
  onSelect,
  onContinue,
  onBack,
  continueLabel,
}) => {
  const { t, language } = useI18n();
  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.cms3.title}
          subtitle={t.cms3.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-4 pb-6">
        <div className="bg-imme-secondary border border-imme-border rounded-[14px] px-4 py-3 flex items-center justify-between">
          <span className="text-[13px] text-imme-text2">{t.cms3.recordedDuration}</span>
          <span className="text-[16px] font-bold text-imme-accent">
            {formatDurationLong(durationMinutes, language)}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {CATEGORIES.map((cat) => {
            const active = selected === cat.key;
            const color = TIME_CATEGORY_COLORS[cat.key];
            const catCopy = t.cms3.items[cat.key];
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => onSelect(cat.key)}
                className={`w-full p-4 rounded-[16px] border flex items-center justify-between gap-3 text-left transition ${
                  active ? 'bg-imme-elevated' : 'bg-imme-card border-imme-border'
                }`}
                style={
                  active
                    ? {
                        borderColor: color,
                        boxShadow: `0 0 18px ${color}28`,
                      }
                    : undefined
                }
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-14 h-14 rounded-[14px] flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${color}20`,
                      color,
                      border: `1px solid ${color}45`,
                    }}
                  >
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="text-[18px] font-semibold text-imme-text">
                      {catCopy.label}
                    </h3>
                    <p className="text-[12px] text-imme-text2 mt-0.5 leading-snug">
                      {catCopy.subtitle}
                    </p>
                  </div>
                </div>

                <div
                  className="w-6 h-6 rounded-full border flex items-center justify-center shrink-0"
                  style={
                    active
                      ? { backgroundColor: color, borderColor: color }
                      : { borderColor: 'rgb(var(--imme-muted))' }
                  }
                >
                  {active && <Check className="w-3.5 h-3.5 text-imme-on-accent stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!selected}
          onClick={() => selected && onContinue(selected)}
          className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition disabled:opacity-40"
        >
          {selected === 'Sleep'
            ? t.cms3.reviewSleep
            : continueLabel ?? t.cms3.continueToSenses}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
