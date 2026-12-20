import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen,
  onClose,
  title,
  children,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center bg-imme-outer/75 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-h-[85%] bg-imme-secondary border-t border-imme-border rounded-t-[24px] flex flex-col shadow-[0_-12px_40px_rgb(var(--imme-shadow-tint)/0.7)]">
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-imme-border" />
        </div>
        {title && (
          <div className="px-5 py-3 flex items-center justify-between border-b border-imme-border/60">
            <h3 className="text-[17px] font-semibold text-imme-text">{title}</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-10 h-10 -mr-2 rounded-[12px] flex items-center justify-center text-imme-text2 hover:text-imme-text hover:bg-imme-card"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="p-5 overflow-y-auto imme-scroll pb-[max(24px,env(safe-area-inset-bottom))]">
          {children}
        </div>
      </div>
    </div>
  );
};
