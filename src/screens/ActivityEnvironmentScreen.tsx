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
        <div className="p-3 rounded-[12px] bg-[#091B20] border border-[#254047] flex items-center gap-2.5 text-[12px] text-[#94A8AE]">
          <ShieldCheck className="w-4 h-4 text-[#00E5A0] shrink-0" />
          <span>{t.environment.noGps}</span>
        </div>

        <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4 space-y-4">
          <div>
            <label className="block text-[13px] font-medium text-[#94A8AE] mb-1.5">
              {t.environment.placeLabel}
            </label>
            <input
              type="text"
              value={environment.placeName}
              onChange={(e) =>
                onChange({ ...environment, placeName: e.target.value })
              }
              placeholder={t.environment.placePlaceholder}
              className="w-full h-[54px] px-4 rounded-[12px] bg-[#091B20] border border-[#254047] text-[15px] text-[#F5F8FA] placeholder:text-[#647C85] focus:outline-none focus:border-[#00E5A0]"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#94A8AE] mb-2">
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
                        ? 'bg-[#19363D] border-[#00E5A0] text-[#00E5A0]'
                        : 'bg-[#091B20] border-[#254047] text-[#94A8AE] hover:text-[#F5F8FA]'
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
            <label className="block text-[13px] font-medium text-[#94A8AE] mb-1.5">
              {t.environment.surroundingsLabel}
            </label>
            <textarea
              rows={3}
              value={environment.surroundings}
              onChange={(e) =>
                onChange({ ...environment, surroundings: e.target.value })
              }
              placeholder={t.environment.surroundingsPlaceholder}
              className="w-full p-3.5 rounded-[12px] bg-[#091B20] border border-[#254047] text-[14px] text-[#F5F8FA] placeholder:text-[#647C85] focus:outline-none focus:border-[#00E5A0] resize-none"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="w-full min-h-[52px] rounded-[12px] bg-[#00E5A0] text-[#050D12] font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,229,160,0.28)] active:scale-[0.98] transition"
        >
          {t.environment.continueBtn}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
