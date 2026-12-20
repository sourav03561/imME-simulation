import React from 'react';
import { Check, Lock } from 'lucide-react';
import { DevelopmentalZoneMeta } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface DevelopmentalZoneCardProps {
  zone: DevelopmentalZoneMeta;
  selected?: boolean;
  isSuggested?: boolean;
  onSelect?: () => void;
  compact?: boolean;
}

export const DevelopmentalZoneCard: React.FC<DevelopmentalZoneCardProps> = ({
  zone,
  selected = false,
  isSuggested = false,
  onSelect,
  compact = false,
}) => {
  const { t } = useI18n();
  const isLocked = Boolean(zone.pending);
  const clickable = Boolean(onSelect && !isLocked);
  const zoneI18n = t.coin.zones[zone.id];
  const zoneName = zoneI18n?.name ?? zone.name;
  const zoneActivities = zoneI18n?.activities ?? zone.activities;

  return (
    <div
      onClick={clickable ? onSelect : undefined}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      aria-disabled={isLocked ? true : undefined}
      onKeyDown={
        clickable && onSelect
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect();
              }
            }
          : undefined
      }
      className={`rounded-[16px] p-4 border transition ${
        isLocked
          ? 'bg-[#091B20]/75 opacity-70 cursor-not-allowed'
          : clickable
          ? 'cursor-pointer active:scale-[0.99]'
          : ''
      } ${!isLocked && selected ? 'bg-[#19363D]' : !isLocked ? 'bg-[#10252B]' : ''}`}
      style={{
        borderColor: !isLocked && selected ? zone.color : '#254047',
        boxShadow: !isLocked && selected ? `0 0 18px ${zone.color}28` : undefined,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className="w-9 h-9 rounded-[10px] flex items-center justify-center font-bold text-[14px] shrink-0 text-[#050D12]"
            style={{
              backgroundColor: zone.color,
              opacity: isLocked ? 0.65 : 1,
            }}
          >
            {isLocked ? <Lock className="w-4 h-4 text-[#050D12]" /> : zone.id}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-[15px] font-semibold text-[#F5F8FA] leading-snug">
                {isLocked ? `${t.coin.wheelPrefix} ${zone.id} · ${zoneName}` : zoneName}
              </h3>
              {isSuggested && !isLocked && (
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#00E5A0]/15 text-[#00E5A0] border border-[#00E5A0]/30">
                  {t.coin.suggestedBadge}
                </span>
              )}
              {isLocked && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#10252B] text-[#94A8AE] border border-[#254047]">
                  <Lock className="w-2.5 h-2.5" />
                  {t.coin.lockedBadge}
                </span>
              )}
              {zone.provisional && (
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#091B20] text-[#94A8AE] border border-[#254047]">
                  {t.coin.provisionalBadge}
                </span>
              )}
            </div>

            {!compact && (
              <>
                {zone.pending ? (
                  <p className="text-[12px] text-[#647C85] italic mt-1.5">
                    {t.coin.pendingNote}
                  </p>
                ) : (
                  <ul className="mt-2 space-y-1">
                    {zoneActivities.map((item) => (
                      <li
                        key={item}
                        className="text-[12px] text-[#94A8AE] flex items-start gap-1.5"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                          style={{ backgroundColor: zone.color }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
        </div>

        {isLocked ? (
          <div className="w-7 h-7 rounded-full bg-[#10252B] border border-[#254047] flex items-center justify-center shrink-0 text-[#647C85]">
            <Lock className="w-3.5 h-3.5" />
          </div>
        ) : (
          selected && (
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: zone.color }}
            >
              <Check className="w-3.5 h-3.5 text-[#050D12] stroke-[3]" />
            </div>
          )
        )}
      </div>
    </div>
  );
};
