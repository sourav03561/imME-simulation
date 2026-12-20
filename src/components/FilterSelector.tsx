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
          : 'flex items-center gap-1 bg-imme-secondary p-1 rounded-[14px] border border-imme-border'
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
                  ? 'bg-imme-accent/15 border-imme-accent text-imme-accent'
                  : 'bg-imme-card border-imme-border text-imme-text2 hover:text-imme-text'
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
                ? 'bg-imme-elevated text-imme-accent border border-imme-accent/40 shadow-[0_0_12px_rgb(var(--imme-accent)/0.15)]'
                : 'text-imme-text2 hover:text-imme-text'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
