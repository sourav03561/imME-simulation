import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

interface ConfirmationDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  isOpen,
  title,
  message,
  confirmLabel,
  cancelLabel,
  destructive = false,
  onConfirm,
  onCancel,
}) => {
  const { t } = useI18n();
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-5 bg-imme-outer/80 backdrop-blur-sm">
      <div className="w-full max-w-[330px] bg-imme-card border border-imme-border rounded-[20px] p-5 shadow-2xl">
        <div className="flex items-start gap-3">
          {destructive && (
            <div className="w-10 h-10 rounded-full bg-imme-danger/15 border border-imme-danger/40 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-imme-danger" />
            </div>
          )}
          <div>
            <h3 className="text-[18px] font-semibold text-imme-text leading-snug">{title}</h3>
            <p className="text-[14px] text-imme-text2 mt-1.5 leading-relaxed">{message}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 min-h-[46px] rounded-[12px] bg-imme-secondary border border-imme-border text-[14px] font-medium text-imme-text hover:bg-imme-elevated transition"
          >
            {cancelLabel ?? t.common.cancel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`flex-1 min-h-[46px] rounded-[12px] text-[14px] font-semibold transition ${
              destructive
                ? 'bg-imme-danger text-imme-on-accent hover:opacity-90'
                : 'bg-imme-accent text-imme-on-accent hover:opacity-90'
            }`}
          >
            {confirmLabel ?? t.common.confirm}
          </button>
        </div>
      </div>
    </div>
  );
};
