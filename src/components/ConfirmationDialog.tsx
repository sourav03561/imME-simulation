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
    <div className="absolute inset-0 z-50 flex items-center justify-center p-5 bg-[#02070A]/80 backdrop-blur-sm">
      <div className="w-full max-w-[330px] bg-[#10252B] border border-[#254047] rounded-[20px] p-5 shadow-2xl">
        <div className="flex items-start gap-3">
          {destructive && (
            <div className="w-10 h-10 rounded-full bg-[#E78F89]/15 border border-[#E78F89]/40 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-[#E78F89]" />
            </div>
          )}
          <div>
            <h3 className="text-[18px] font-semibold text-[#F5F8FA] leading-snug">{title}</h3>
            <p className="text-[14px] text-[#94A8AE] mt-1.5 leading-relaxed">{message}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 min-h-[46px] rounded-[12px] bg-[#091B20] border border-[#254047] text-[14px] font-medium text-[#F5F8FA] hover:bg-[#19363D] transition"
          >
            {cancelLabel ?? t.common.cancel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`flex-1 min-h-[46px] rounded-[12px] text-[14px] font-semibold transition ${
              destructive
                ? 'bg-[#E78F89] text-[#050D12] hover:opacity-90'
                : 'bg-[#00E5A0] text-[#050D12] hover:opacity-90'
            }`}
          >
            {confirmLabel ?? t.common.confirm}
          </button>
        </div>
      </div>
    </div>
  );
};
