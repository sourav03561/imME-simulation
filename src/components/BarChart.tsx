import React from 'react';

export interface BarDatum {
  label: string;
  value: number;
  displayValue?: string;
  color: string;
}

interface BarChartProps {
  data: BarDatum[];
  maxValue?: number;
}

export const BarChart: React.FC<BarChartProps> = ({ data, maxValue }) => {
  const max = maxValue ?? Math.max(1, ...data.map((d) => d.value));

  return (
    <div className="space-y-3">
      {data.map((item) => {
        const pct = Math.min(100, Math.round((item.value / max) * 100));
        return (
          <div key={item.label}>
            <div className="flex items-center justify-between text-[13px] mb-1">
              <span className="text-imme-text font-medium">{item.label}</span>
              <span className="text-imme-text2 font-semibold tabular-nums">
                {item.displayValue ?? item.value}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-imme-secondary border border-imme-border/70 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${pct}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
