import React, { useState } from 'react';
import { Check, ChevronDown, Lock } from 'lucide-react';
import { BottomSheet } from './BottomSheet';

export interface SelectSheetOption<T extends string> {
  value: T;
  label: string;
  color?: string;
  locked?: boolean;
}

interface SelectSheetProps<T extends string> {
  id?: string;
  ariaLabel?: string;
  title: string;
  options: SelectSheetOption<T>[];
  value: T;
  onChange: (value: T) => void;
  heightClass?: string;
  bgClass?: string;
}

export function SelectSheet<T extends string>({
  id,
  ariaLabel,
  title,
  options,
  value,
  onChange,
  heightClass = 'h-[44px]',
  bgClass = 'bg-imme-card',
}: SelectSheetProps<T>) {
  const [open, setOpen] = useState(false);
  const selectedOption = options.find((o) => o.value === value) ?? options[0];

  return (
    <>
      <button
        id={id}
        type="button"
        aria-label={ariaLabel || title}
        onClick={() => setOpen(true)}
        className={`w-full min-w-0 ${heightClass} px-3.5 rounded-[12px] ${bgClass} border border-imme-border hover:border-imme-accent/60 text-[13px] text-imme-text flex items-center justify-between gap-2 text-left transition`}
      >
        <span className="flex items-center gap-2 min-w-0">
          {selectedOption?.color && (
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: selectedOption.color }}
            />
          )}
          <span className="truncate font-medium">
            {selectedOption?.label ?? 'Select'}
          </span>
        </span>
        <ChevronDown className="w-4 h-4 text-imme-text2 shrink-0" />
      </button>

      <BottomSheet isOpen={open} onClose={() => setOpen(false)} title={title}>
        <div className="space-y-2">
          {options.map((opt) => {
            const active = opt.value === value;
            const isLocked = Boolean(opt.locked);
            return (
              <button
                key={opt.value}
                type="button"
                disabled={isLocked}
                onClick={() => {
                  if (isLocked) return;
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border flex items-center justify-between gap-3 text-left transition ${
                  isLocked
                    ? 'bg-imme-secondary/70 border-imme-border text-imme-muted opacity-65 cursor-not-allowed'
                    : active
                    ? 'bg-imme-elevated border-imme-accent text-imme-text'
                    : 'bg-imme-card border-imme-border text-imme-text2 hover:text-imme-text'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {opt.color && (
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: opt.color, opacity: isLocked ? 0.55 : 1 }}
                    />
                  )}
                  <span className="text-[14px] font-medium leading-snug">
                    {opt.label}
                  </span>
                </span>
                {isLocked ? (
                  <Lock className="w-4 h-4 text-imme-muted shrink-0" />
                ) : (
                  active && (
                    <span className="w-5 h-5 rounded-full bg-imme-accent flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-imme-on-accent stroke-[3]" />
                    </span>
                  )
                )}
              </button>
            );
          })}
        </div>
      </BottomSheet>
    </>
  );
}
