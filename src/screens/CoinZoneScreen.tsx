import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { CoinWheel } from '../components/CoinWheel';
import { DevelopmentalZoneCard } from '../components/DevelopmentalZoneCard';
import { DEVELOPMENTAL_ZONES, DZ_MAP } from '../data/constants';
import { DZId } from '../types/imme';
import { formatTemplate, useI18n } from '../i18n/I18nContext';

interface CoinZoneScreenProps {
  selectedZone: DZId;
  suggestedZone?: DZId;
  aiExplanation?: string;
  startInManualMode?: boolean;
  onConfirmZone: (zoneId: DZId) => void;
  onBack: () => void;
}

export const CoinZoneScreen: React.FC<CoinZoneScreenProps> = ({
  selectedZone,
  suggestedZone,
  aiExplanation,
  startInManualMode = false,
  onConfirmZone,
  onBack,
}) => {
  const { t } = useI18n();
  const [currentZone, setCurrentZone] = useState<DZId>(
    DZ_MAP[selectedZone]?.pending ? 1 : selectedZone
  );
  const [showAllZones, setShowAllZones] = useState<boolean>(startInManualMode);

  const handleSelectZone = (z: DZId) => {
    if (DZ_MAP[z]?.pending) return;
    setCurrentZone(z);
  };

  const activeMeta = DZ_MAP[currentZone];

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.coin.title}
          subtitle={t.coin.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-4 space-y-4 pb-6">
        <div className="bg-imme-card border border-imme-border rounded-[16px] p-4 flex flex-col items-center">
          <CoinWheel
            selectedZone={currentZone}
            onSelectZone={handleSelectZone}
            size={240}
            centerTitle={`${t.coin.wheelPrefix} ${currentZone}`}
            centerSubtitle={t.coin.tapZone}
          />
          <p className="text-[11px] text-imme-text2 mt-2 text-center">
            {t.coin.wheelHint}
          </p>
        </div>

        {/* Simulated AI Suggestion Explanation */}
        {aiExplanation && suggestedZone === currentZone && (
          <div className="p-3.5 rounded-[12px] bg-imme-secondary border border-imme-accent/35 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-imme-accent shrink-0 mt-0.5" />
            <div className="text-[12px] text-imme-text2 leading-relaxed">
              <span className="font-semibold text-imme-accent">{t.coin.aiSuggestion} </span>
              {aiExplanation}
            </div>
          </div>
        )}

        {/* Active Selected Zone Card */}
        <DevelopmentalZoneCard
          zone={activeMeta}
          selected
          isSuggested={suggestedZone === currentZone}
        />

        {/* Primary & Secondary Zone Controls */}
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => onConfirmZone(currentZone)}
            className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition"
          >
            {formatTemplate(t.coin.confirmZone, { id: currentZone })}
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setShowAllZones(!showAllZones)}
              className="min-h-[46px] rounded-[12px] bg-imme-card border border-imme-border text-[13px] font-medium text-imme-text hover:border-imme-accent/50"
            >
              {showAllZones ? t.coin.hideList : t.coin.changeZone}
            </button>
            <button
              type="button"
              onClick={() => setShowAllZones(true)}
              className="min-h-[46px] rounded-[12px] bg-imme-card border border-imme-border text-[13px] font-medium text-imme-accent hover:border-imme-accent/50"
            >
              {t.coin.selectManually}
            </button>
          </div>
        </div>

        {/* All 8 Developmental Zones List */}
        {showAllZones && (
          <div className="space-y-3 pt-2">
            <h3 className="text-[14px] font-semibold text-imme-text2">
              {t.coin.allZones}
            </h3>
            {DEVELOPMENTAL_ZONES.map((zone) => (
              <DevelopmentalZoneCard
                key={zone.id}
                zone={zone}
                selected={currentZone === zone.id}
                isSuggested={suggestedZone === zone.id}
                onSelect={() => handleSelectZone(zone.id)}
              />
            ))}
          </div>
        )}
      </div>
    </MobileScreenContainer>
  );
};
