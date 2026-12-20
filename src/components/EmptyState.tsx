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
    <div className="bg-gradient-to-b from-imme-card to-imme-secondary border border-imme-border rounded-[20px] px-6 py-8 text-center flex flex-col items-center shadow-[0_10px_30px_rgb(var(--imme-shadow-tint)/0.3)]">
      <div className="w-14 h-14 rounded-full bg-imme-secondary border border-imme-accent/35 flex items-center justify-center text-imme-accent mb-4 shadow-[0_0_20px_rgb(var(--imme-accent)/0.12)]">
        {icon || <Sparkles className="w-6 h-6" />}
      </div>
      <h3 className="text-[17px] font-semibold text-imme-text">{title}</h3>
      <p className="text-[13px] text-imme-text2 mt-1.5 max-w-[260px] leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 w-full max-w-[210px] min-h-[48px] px-5 rounded-[12px] bg-imme-accent text-imme-on-accent text-[14px] font-semibold shadow-[0_0_18px_rgb(var(--imme-accent)/0.25)] active:scale-[0.98] transition"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
