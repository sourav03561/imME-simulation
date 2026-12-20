import React from 'react';
import { Home, Trees, Globe, Layers, ArrowRight, ShieldCheck } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { ENVIRONMENT_TYPES } from '../data/constants';
import { EnvironmentType } from '../types/imme';
import { useI18n } from '../i18n/I18nContext';

interface ActivityEnvironmentScreenProps {
  environment: {
    placeName: string;
    type: EnvironmentType | null;
    surroundings: string;
  };
  onChange: (next: {
    placeName: string;
    type: EnvironmentType | null;
    surroundings: string;
  }) => void;
  onContinue: () => void;
  onBack: () => void;
}

export const ActivityEnvironmentScreen: React.FC<ActivityEnvironmentScreenProps> = ({
  environment,
  onChange,
  onContinue,
  onBack,
}) => {
  const { t } = useI18n();
  const getIcon = (type: EnvironmentType) => {
    switch (type) {
      case 'Indoor':
        return <Home className="w-5 h-5" />;
      case 'Outdoor':
        return <Trees className="w-5 h-5" />;
      case 'Virtual':
        return <Globe className="w-5 h-5" />;
      case 'Mixed':
        return <Layers className="w-5 h-5" />;
    }
  };

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.environment.title}
          subtitle={t.environment.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-5 pb-6">
        <div className="p-3 rounded-[12px] bg-imme-secondary border border-imme-border flex items-center gap-2.5 text-[12px] text-imme-text2">
          <ShieldCheck className="w-4 h-4 text-imme-accent shrink-0" />
          <span>{t.environment.noGps}</span>
        </div>

        <div className="bg-imme-card border border-imme-border rounded-[16px] p-4 space-y-4">
          <div>
            <label className="block text-[13px] font-medium text-imme-text2 mb-1.5">
              {t.environment.placeLabel}
            </label>
            <input
              type="text"
              value={environment.placeName}
              onChange={(e) =>
                onChange({ ...environment, placeName: e.target.value })
              }
              placeholder={t.environment.placePlaceholder}
              className="w-full h-[54px] px-4 rounded-[12px] bg-imme-secondary border border-imme-border text-[15px] text-imme-text placeholder:text-imme-muted focus:outline-none focus:border-imme-accent"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-imme-text2 mb-2">
              {t.environment.typeLabel}
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {ENVIRONMENT_TYPES.map((typeKey) => {
                const active = environment.type === typeKey;
                return (
                  <button
                    key={typeKey}
                    type="button"
                    onClick={() => onChange({ ...environment, type: typeKey })}
                    className={`min-h-[54px] px-3.5 rounded-[12px] border flex items-center gap-2.5 transition ${
                      active
                        ? 'bg-imme-elevated border-imme-accent text-imme-accent'
                        : 'bg-imme-secondary border-imme-border text-imme-text2 hover:text-imme-text'
                    }`}
                  >
                    {getIcon(typeKey)}
                    <span className="text-[14px] font-semibold">
                      {t.environment.types[typeKey]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-imme-text2 mb-1.5">
              {t.environment.surroundingsLabel}
            </label>
            <textarea
              rows={3}
              value={environment.surroundings}
              onChange={(e) =>
                onChange({ ...environment, surroundings: e.target.value })
              }
              placeholder={t.environment.surroundingsPlaceholder}
              className="w-full p-3.5 rounded-[12px] bg-imme-secondary border border-imme-border text-[14px] text-imme-text placeholder:text-imme-muted focus:outline-none focus:border-imme-accent resize-none"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition"
        >
          {t.environment.continueBtn}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
