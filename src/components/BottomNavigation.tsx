import React from 'react';
import { Home, Clock, Plus, Activity, User } from 'lucide-react';
import { ScreenId } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface BottomNavigationProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onLogActivity: () => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  currentScreen,
  onNavigate,
  onLogActivity,
}) => {
  const { t } = useI18n();
  const isHome = currentScreen === 'home';
  const isHistory = currentScreen === 'history' || currentScreen === 'activity-details';
  const isIntel = currentScreen === 'intelligence';
  const isProfile = currentScreen === 'settings' || currentScreen === 'profile';

  return (
    <nav
      aria-label={t.nav.primaryAria}
      className="absolute bottom-0 inset-x-0 bg-imme-secondary/95 backdrop-blur-lg border-t border-imme-border px-2 pt-2 pb-[max(10px,env(safe-area-inset-bottom))] flex items-end justify-around"
    >
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className={`min-w-[56px] min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-[12px] transition ${
          isHome ? 'text-imme-accent' : 'text-imme-text2 hover:text-imme-text'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[11px] font-medium">{t.nav.home}</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('history')}
        className={`min-w-[56px] min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-[12px] transition ${
          isHistory ? 'text-imme-accent' : 'text-imme-text2 hover:text-imme-text'
        }`}
      >
        <Clock className="w-5 h-5" />
        <span className="text-[11px] font-medium">{t.nav.history}</span>
      </button>

      {/* Prominent Central Log Activity Button */}
      <button
        type="button"
        onClick={onLogActivity}
        aria-label={t.nav.logActivityAria}
        className="relative -mt-6 flex flex-col items-center justify-center group"
      >
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-imme-accent to-imme-accent2 text-imme-on-accent flex items-center justify-center shadow-[0_0_24px_rgb(var(--imme-accent)/0.45)] border-4 border-imme-bg group-active:scale-95 transition">
          <Plus className="w-7 h-7 stroke-[2.5]" />
        </div>
        <span className="text-[11px] font-semibold text-imme-accent mt-1">{t.nav.log}</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('intelligence')}
        className={`min-w-[56px] min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-[12px] transition ${
          isIntel ? 'text-imme-accent' : 'text-imme-text2 hover:text-imme-text'
        }`}
      >
        <Activity className="w-5 h-5" />
        <span className="text-[11px] font-medium">{t.nav.intelligence}</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('settings')}
        className={`min-w-[56px] min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-[12px] transition ${
          isProfile ? 'text-imme-accent' : 'text-imme-text2 hover:text-imme-text'
        }`}
      >
        <User className="w-5 h-5" />
        <span className="text-[11px] font-medium">{t.nav.profile}</span>
      </button>
    </nav>
  );
};
