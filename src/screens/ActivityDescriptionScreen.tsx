import React, { useState } from 'react';
import { Mic, MicOff, Sparkles, ArrowRight } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { InputField } from '../components/InputField';
import { useI18n } from '../i18n/I18nContext';

interface ActivityDescriptionScreenProps {
  initialName: string;
  initialDescription: string;
  onContinue: (payload: { name: string; description: string }) => void;
  onBack: () => void;
}

const VOICE_SAMPLES = [
  {
    name: 'River trail morning walk',
    description: 'I went for a brisk morning walk along the river trail.',
  },
  {
    name: 'Neighborhood community event',
    description: 'I attended a community event in my neighborhood.',
  },
  {
    name: 'Overnight sleep',
    description: 'I slept from 10 PM to 6 AM.',
  },
];

export const ActivityDescriptionScreen: React.FC<ActivityDescriptionScreenProps> = ({
  initialName,
  initialDescription,
  onContinue,
  onBack,
}) => {
  const { t } = useI18n();
  const [name, setName] = useState(initialName);
  const [description, setDescription] = useState(initialDescription);
  const [listening, setListening] = useState(false);
  const [interpreting, setInterpreting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSimulatedVoice = () => {
    if (listening) {
      setListening(false);
      return;
    }
    setListening(true);
    setError(null);
    setTimeout(() => {
      const samples = t.activityDesc.voiceSamples;
      const sample = samples[Math.floor(Math.random() * samples.length)];
      if (!name.trim()) {
        setName(sample.name);
      }
      setDescription(sample.description);
      setListening(false);
    }, 1100);
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      setError(t.activityDesc.errName);
      return;
    }
    if (!description.trim()) {
      setError(t.activityDesc.errDesc);
      return;
    }
    setError(null);
    setInterpreting(true);
    setTimeout(() => {
      setInterpreting(false);
      onContinue({
        name: name.trim(),
        description: description.trim(),
      });
    }, 450);
  };

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.activityDesc.title}
          subtitle={t.activityDesc.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-5 pb-6">
        {/* 1. Activity Name */}
        <div>
          <InputField
            label={t.activityDesc.nameLabel}
            placeholder={t.activityDesc.namePlaceholder}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError(null);
            }}
          />
        </div>

        {/* 2. Activity Description */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="activity-desc-input"
              className="text-[13px] font-medium text-imme-text2"
            >
              {t.activityDesc.descLabel}
            </label>
            <span className="text-[11px] text-imme-accent flex items-center gap-1 shrink-0">
              <Sparkles className="w-3 h-3" />
              {t.activityDesc.ruleBasedAi}
            </span>
          </div>

          <div className="relative">
            <textarea
              id="activity-desc-input"
              rows={4}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setError(null);
              }}
              placeholder={t.activityDesc.descPlaceholder}
              className="w-full p-4 pb-14 rounded-[16px] bg-imme-secondary border border-imme-border text-[15px] text-imme-text placeholder:text-imme-muted focus:outline-none focus:border-imme-accent focus:ring-1 focus:ring-imme-accent/40 resize-none leading-relaxed"
            />
            <button
              type="button"
              onClick={handleSimulatedVoice}
              aria-label={t.activityDesc.voiceBtn}
              className={`absolute bottom-3 right-3 min-h-[40px] px-3.5 rounded-[12px] flex items-center gap-2 text-[12px] font-semibold border transition ${
                listening
                  ? 'bg-imme-accent text-imme-on-accent border-imme-accent animate-pulse'
                  : 'bg-imme-card text-imme-accent border-imme-border hover:border-imme-accent'
              }`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              {listening ? t.activityDesc.voiceListening : t.activityDesc.voiceBtn}
            </button>
          </div>
          {error && <p className="text-[12px] text-imme-danger">{error}</p>}
        </div>

        {/* Example activity suggestions */}
        <div>
          <p className="text-[12px] font-medium text-imme-text2 mb-2.5">
            {t.activityDesc.examplesTitle}
          </p>
          <div className="flex flex-wrap gap-2">
            {t.activityDesc.examples.map((ex) => (
              <button
                key={ex.description}
                type="button"
                onClick={() => {
                  setName(ex.name);
                  setDescription(ex.description);
                  setError(null);
                }}
                className="px-3 py-2 rounded-[12px] bg-imme-card border border-imme-border text-[12px] text-imme-text hover:border-imme-accent/60 text-left transition active:scale-[0.98]"
              >
                {ex.description}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-[12px] bg-imme-secondary border border-imme-border text-[12px] text-imme-text2 leading-relaxed">
          {t.activityDesc.aiNote}
        </div>

        <button
          type="button"
          disabled={interpreting}
          onClick={handleSubmit}
          className="w-full min-h-[54px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition disabled:opacity-60"
        >
          {interpreting ? t.activityDesc.interpreting : t.common.continue}
          {!interpreting && <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
    </MobileScreenContainer>
  );
};
