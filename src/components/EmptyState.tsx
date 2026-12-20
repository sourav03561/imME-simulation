import React from 'react';
import { Sparkles } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}) => {
  return (
    <div className="bg-gradient-to-b from-[#10252B] to-[#091B20] border border-[#254047] rounded-[20px] px-6 py-8 text-center flex flex-col items-center shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
      <div className="w-14 h-14 rounded-full bg-[#091B20] border border-[#00E5A0]/35 flex items-center justify-center text-[#00E5A0] mb-4 shadow-[0_0_20px_rgba(0,229,160,0.12)]">
        {icon || <Sparkles className="w-6 h-6" />}
      </div>
      <h3 className="text-[17px] font-semibold text-[#F5F8FA]">{title}</h3>
      <p className="text-[13px] text-[#94A8AE] mt-1.5 max-w-[260px] leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 w-full max-w-[210px] min-h-[48px] px-5 rounded-[12px] bg-[#00E5A0] text-[#050D12] text-[14px] font-semibold shadow-[0_0_18px_rgba(0,229,160,0.25)] active:scale-[0.98] transition"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
