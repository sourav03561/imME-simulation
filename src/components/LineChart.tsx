import React from 'react';
import { EMOTION_KEYS, EMOTION_META } from '../data/constants';
import { EmotionKey } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

export interface LineSeriesDef {
  key: string;
  label: string;
  color: string;
}

export interface EmotionPoint {
  label: string;
  date: string;
  [key: string]: unknown;
}

interface LineChartProps {
  series: EmotionPoint[];
  visibleEmotions?: EmotionKey[];
  lines?: LineSeriesDef[];
  emptyMessage?: string;
}

export const LineChart: React.FC<LineChartProps> = ({
  series,
  visibleEmotions = EMOTION_KEYS,
  lines,
  emptyMessage,
}) => {
  const { t } = useI18n();
  const activeLines: LineSeriesDef[] =
    lines ??
    visibleEmotions.map((emo) => ({
      key: emo,
      label: t.faceBank.emotions[emo],
      color: EMOTION_META[emo].color,
    }));
  const width = 310;
  const height = 160;
  const padLeft = 24;
  const padRight = 12;
  const padTop = 12;
  const padBottom = 24;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const getX = (idx: number, total: number) =>
    total <= 1 ? padLeft + plotW / 2 : padLeft + (idx / (total - 1)) * plotW;

  const getY = (val: number) => padTop + plotH - (val / 9) * plotH;

  if (series.length === 0) {
    return (
      <p className="text-[13px] text-imme-muted py-6 text-center">
        {emptyMessage ?? t.intelligence.noEmotionRatings}
      </p>
    );
  }

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
        {/* Horizontal Gridlines for 0, 3, 6, 9 */}
        {[0, 3, 6, 9].map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="rgb(var(--imme-border))"
                strokeWidth="0.8"
                strokeDasharray={tick === 0 ? undefined : '3 3'}
              />
              <text
                x={padLeft - 6}
                y={y + 3.5}
                textAnchor="end"
                fill="rgb(var(--imme-muted))"
                className="text-[10px]"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Independent lines */}
        {activeLines.map((line) => {
          const pts = series
            .map((pt, i) => ({
              x: getX(i, series.length),
              yVal: typeof pt[line.key] === 'number' ? (pt[line.key] as number) : null,
            }))
            .filter((p): p is { x: number; yVal: number } => p.yVal !== null);

          if (pts.length === 0) return null;

          const pathD = pts
            .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${getY(p.yVal)}`)
            .join(' ');

          return (
            <g key={line.key}>
              {pts.length > 1 && (
                <path
                  d={pathD}
                  fill="none"
                  stroke={line.color}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              {pts.map((p, idx) => (
                <circle
                  key={idx}
                  cx={p.x}
                  cy={getY(p.yVal)}
                  r="3.5"
                  fill={line.color}
                  stroke="rgb(var(--imme-bg))"
                  strokeWidth="1.2"
                />
              ))}
            </g>
          );
        })}

        {/* X labels (first and last) */}
        {series.length > 0 && (
          <>
            <text
              x={getX(0, series.length)}
              y={height - 4}
              textAnchor="start"
              fill="rgb(var(--imme-muted))"
              className="text-[9px]"
            >
              {series[0].date}
            </text>
            {series.length > 1 && (
              <text
                x={getX(series.length - 1, series.length)}
                y={height - 4}
                textAnchor="end"
                fill="rgb(var(--imme-muted))"
                className="text-[9px]"
              >
                {series[series.length - 1].date}
              </text>
            )}
          </>
        )}
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-3 mt-2">
        {activeLines.map((line) => (
          <div key={line.key} className="flex items-center gap-1.5 text-[12px]">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: line.color }}
            />
            <span className="text-imme-text2">{line.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
