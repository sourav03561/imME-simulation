import React from 'react';

interface FilterOption<T extends string> {
  value: T;
  label: string;
}

interface FilterSelectorProps<T extends string> {
  options: FilterOption<T>[];
  selected: T;
  onChange: (val: T) => void;
  scrollable?: boolean;
}

export function FilterSelector<T extends string>({
  options,
  selected,
  onChange,
  scrollable = false,
}: FilterSelectorProps<T>) {
  return (
    <div
      className={
        scrollable
          ? 'flex items-center gap-2 overflow-x-auto imme-scroll pb-1'
          : 'flex items-center gap-1 bg-[#091B20] p-1 rounded-[14px] border border-[#254047]'
      }
    >
      {options.map((opt) => {
        const active = opt.value === selected;
        if (scrollable) {
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`shrink-0 min-h-[38px] px-3.5 rounded-[12px] text-[13px] font-medium border transition ${
                active
                  ? 'bg-[#00E5A0]/15 border-[#00E5A0] text-[#00E5A0]'
                  : 'bg-[#10252B] border-[#254047] text-[#94A8AE] hover:text-[#F5F8FA]'
              }`}
            >
              {opt.label}
            </button>
          );
        }
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`flex-auto min-h-[38px] px-2 rounded-[10px] text-[12px] font-medium whitespace-nowrap transition ${
              active
                ? 'bg-[#19363D] text-[#00E5A0] border border-[#00E5A0]/40 shadow-[0_0_12px_rgba(0,229,160,0.15)]'
                : 'text-[#94A8AE] hover:text-[#F5F8FA]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
