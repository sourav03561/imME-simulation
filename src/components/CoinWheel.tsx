import React from 'react';
import { DEVELOPMENTAL_ZONES } from '../data/constants';
import { DZId } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface CoinWheelProps {
  selectedZone?: DZId | null;
  onSelectZone?: (zoneId: DZId) => void;
  zoneCounts?: Record<number, number>;
  size?: number;
  centerTitle?: string;
  centerSubtitle?: string;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeAnnularSector(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startAngle: number,
  endAngle: number
) {
  const p1 = polarToCartesian(cx, cy, rOuter, startAngle);
  const p2 = polarToCartesian(cx, cy, rOuter, endAngle);
  const p3 = polarToCartesian(cx, cy, rInner, endAngle);
  const p4 = polarToCartesian(cx, cy, rInner, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x} ${p4.y}`,
    'Z',
  ].join(' ');
}

export const CoinWheel: React.FC<CoinWheelProps> = ({
  selectedZone = null,
  onSelectZone,
  zoneCounts,
  size = 270,
  centerTitle = 'C.O.I.N.',
  centerSubtitle,
}) => {
  const { t } = useI18n();
  const resolvedSubtitle = centerSubtitle ?? `8 ${t.coin.wheelPrefix}`;
  const cx = 140;
  const cy = 140;
  const rInner = 50;
  const maxOuter = 126;
  const gapDeg = 3;
  const sliceSpan = 360 / 8 - gapDeg;

  const maxCount = zoneCounts
    ? Math.max(1, ...Object.values(zoneCounts))
    : 1;

  return (
    <div className="flex flex-col items-center">
      <svg
        width={size}
        height={size}
        viewBox="0 0 280 280"
        className="overflow-visible select-none"
      >
        {/* Outer subtle cycle ring */}
        <circle
          cx={cx}
          cy={cy}
          r={133}
          fill="none"
          stroke="rgb(var(--imme-border))"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {DEVELOPMENTAL_ZONES.map((zone, idx) => {
          const startAngle = idx * 45 + gapDeg / 2;
          const endAngle = startAngle + sliceSpan;
          const midAngle = startAngle + sliceSpan / 2;

          const isSelected = selectedZone === zone.id;
          const isLocked = Boolean(zone.pending);
          const count = zoneCounts ? zoneCounts[zone.id] ?? 0 : 0;

          // If showing analytics proportions, vary outer radius subtly based on activity count
          const dynamicOuter = zoneCounts
            ? count === 0
              ? rInner + 28
              : rInner + 36 + Math.round((count / maxCount) * 40)
            : isSelected && !isLocked
            ? maxOuter + 4
            : maxOuter - 6;

          const path = describeAnnularSector(
            cx,
            cy,
            rInner,
            dynamicOuter,
            startAngle,
            endAngle
          );

          const labelPos = polarToCartesian(
            cx,
            cy,
            (rInner + dynamicOuter) / 2,
            midAngle
          );

          const opacity = zoneCounts
            ? count > 0
              ? 0.92
              : 0.2
            : isLocked
            ? 0.22
            : selectedZone
            ? isSelected
              ? 1
              : 0.42
            : 0.85;

          const canSelect = Boolean(onSelectZone && !isLocked);

          return (
            <g
              key={zone.id}
              onClick={canSelect && onSelectZone ? () => onSelectZone(zone.id) : undefined}
              className={
                canSelect
                  ? 'cursor-pointer transition-opacity'
                  : isLocked && onSelectZone
                  ? 'cursor-not-allowed'
                  : ''
              }
            >
              <path
                d={path}
                fill={zone.color}
                fillOpacity={opacity}
                stroke={
                  isSelected && !isLocked
                    ? 'rgb(var(--imme-text))'
                    : isLocked
                    ? 'rgb(var(--imme-border))'
                    : 'rgb(var(--imme-bg))'
                }
                strokeWidth={isSelected && !isLocked ? 2.5 : 1.5}
                strokeDasharray={isLocked ? '3 3' : undefined}
              />
              <text
                x={labelPos.x}
                y={labelPos.y + 4}
                textAnchor="middle"
                className="font-bold text-[12px] pointer-events-none"
                fill={opacity > 0.5 ? '#050D12' : 'rgb(var(--imme-text2))'}
              >
                {zone.id}
              </text>
            </g>
          );
        })}

        {/* Center badge */}
        <circle
          cx={cx}
          cy={cy}
          r={43}
          fill="rgb(var(--imme-secondary))"
          stroke="rgb(var(--imme-border))"
          strokeWidth="1.5"
        />
        <text
          x={cx}
          y={cy - 3}
          textAnchor="middle"
          fill="rgb(var(--imme-accent))"
          className="text-[13px] font-bold tracking-wider"
        >
          {centerTitle}
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          fill="rgb(var(--imme-text2))"
          className="text-[10px] font-medium"
        >
          {resolvedSubtitle}
        </text>
      </svg>
    </div>
  );
};
