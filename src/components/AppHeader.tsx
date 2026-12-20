import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { ImmeLogo } from './ImmeLogo';
import { useI18n } from '../i18n/I18nContext';

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  rightElement?: React.ReactNode;
  showLogo?: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  subtitle,
  onBack,
  rightElement,
  showLogo = false,
}) => {
  const { t } = useI18n();
  return (
    <header className="px-[20px] py-3 flex items-center justify-between gap-3 border-b border-imme-border/60 bg-imme-bg/85 backdrop-blur-md">
      <div className="flex items-center gap-2.5 min-w-0">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label={t.common.back}
            className="w-11 h-11 -ml-2 rounded-[12px] flex items-center justify-center text-imme-text hover:bg-imme-card active:scale-95 transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
        {showLogo && !title && <ImmeLogo size="sm" />}
        {title && (
          <div className="min-w-0">
            <h1 className="text-[18px] font-semibold text-imme-text truncate leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-[12px] text-imme-text2 truncate mt-0.5">{subtitle}</p>
            )}
          </div>
        )}
      </div>
      {rightElement && <div className="shrink-0">{rightElement}</div>}
    </header>
  );
};
