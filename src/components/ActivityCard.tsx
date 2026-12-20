import React from 'react';
import { ChevronRight, Moon } from 'lucide-react';
import { ActivityRecord } from '../types/imme';
import { DZ_MAP, TIME_CATEGORY_COLORS } from '../data/constants';
import { formatDuration, formatReadableDate, formatTime12h } from '../utils/timeUtils';
import { useI18n } from '../i18n/I18nContext';

interface ActivityCardProps {
  activity: ActivityRecord;
  onClick?: () => void;
  showDate?: boolean;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  onClick,
  showDate = true,
}) => {
  const { t, language } = useI18n();
  const zone = DZ_MAP[activity.developmentalZone];
  const zoneName = t.coin.zones[activity.developmentalZone]?.name ?? zone?.name;
  const categoryColor = activity.cms3
    ? TIME_CATEGORY_COLORS[activity.cms3]
    : '#94A8AE';

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left bg-[#10252B] hover:bg-[#19363D]/70 border border-[#254047] rounded-[16px] p-4 transition active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full text-[#050D12]"
              style={{ backgroundColor: zone?.color || '#00E5A0' }}
            >
              {t.coin.wheelPrefix} {activity.developmentalZone}
            </span>
            {activity.cms3 && (
              <span
                className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#091B20] border"
                style={{ borderColor: `${categoryColor}60`, color: categoryColor }}
              >
                {activity.isSleep && <Moon className="w-3 h-3" />}
                {t.cms3.items[activity.cms3].label}
              </span>
            )}
            {!activity.isSleep &&
              activity.contributions?.i != null &&
              activity.contributions?.m != null && (
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#091B20] border border-[#254047] text-[#94A8AE] tabular-nums">
                  <span className="text-[#80B9E9]">i {activity.contributions.i}</span>
                  {' · '}
                  <span className="text-[#00E5A0]">m {activity.contributions.m}</span>
                </span>
              )}
            {activity.status === 'draft' && (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F0C85D]/20 text-[#F0C85D] border border-[#F0C85D]/40">
                {t.common.draft}
              </span>
            )}
          </div>

          <h4 className="text-[15px] font-semibold text-[#F5F8FA] leading-snug line-clamp-1">
            {activity.name || activity.description || t.home.untitledActivity}
          </h4>
          {activity.name && activity.description && activity.name !== activity.description && (
            <p className="text-[13px] text-[#94A8AE] mt-0.5 line-clamp-2 leading-snug">
              {activity.description}
            </p>
          )}

          <p className="text-[12px] text-[#647C85] mt-1">
            {zoneName}
          </p>

          <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2 text-[12px] text-[#647C85]">
            {showDate && <span>{formatReadableDate(activity.date, language)}</span>}
            <span>
              {formatTime12h(activity.startTime)} – {formatTime12h(activity.endTime)}
              {activity.followingDay ? ' (+1d)' : ''}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end justify-between shrink-0 self-stretch">
          <span className="text-[15px] font-bold text-[#00E5A0] tabular-nums">
            {formatDuration(activity.durationMinutes, language)}
          </span>
          <ChevronRight className="w-4 h-4 text-[#647C85] mt-3" />
        </div>
      </div>
    </button>
  );
};
