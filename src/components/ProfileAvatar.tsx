import React from 'react';
import { User } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

interface ProfileAvatarProps {
  photoDataUrl?: string | null;
  firstName?: string;
  lastName?: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  photoDataUrl,
  firstName = '',
  lastName = '',
  size = 'md',
  onClick,
}) => {
  const { t } = useI18n();
  const dims =
    size === 'lg'
      ? 'w-20 h-20 text-2xl'
      : size === 'sm'
      ? 'w-10 h-10 text-sm'
      : 'w-12 h-12 text-base';

  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  const content = photoDataUrl ? (
    <img
      src={photoDataUrl}
      alt={firstName || 'Profile avatar'}
      className="w-full h-full object-cover"
    />
  ) : initials ? (
    <span className="font-semibold text-imme-accent">{initials}</span>
  ) : (
    <User className="w-5 h-5 text-imme-text2" />
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={t.nav.profile}
        className={`${dims} rounded-full bg-imme-card border border-imme-accent/50 overflow-hidden flex items-center justify-center shadow-[0_0_12px_rgb(var(--imme-accent)/0.18)] active:scale-95 transition shrink-0`}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={`${dims} rounded-full bg-imme-card border border-imme-accent/50 overflow-hidden flex items-center justify-center shrink-0`}
    >
      {content}
    </div>
  );
};
