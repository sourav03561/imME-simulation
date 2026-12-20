import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EmotionKey, FaceBankEntry } from '../types/imme';
import { EMOTION_META } from '../data/constants';
import { FaceDisplay } from './FaceDisplay';
import { EmotionSlider } from './EmotionSlider';
import { useI18n } from '../i18n/I18nContext';
import { getReadableAccent, useTheme } from '../data/themes';

interface EmotionCardProps {
  entry: FaceBankEntry;
  rating: number | null;
  onRatingChange: (val: number) => void;
  onChooseFace?: () => void;
  onConfirmFace?: () => void;
  showConfirmControls?: boolean;
}

export const EmotionCard: React.FC<EmotionCardProps> = ({
  entry,
  rating,
  onRatingChange,
  onChooseFace,
  onConfirmFace,
  showConfirmControls = true,
}) => {
  const { t } = useI18n();
  const { isLight } = useTheme();
  const emoKey = entry.emotion as EmotionKey;
  const meta = EMOTION_META[emoKey];
  const readableColor = getReadableAccent(meta.color, isLight);
  const emotionLabel = t.faceBank.emotions[emoKey];

  return (
    <div
      className="bg-imme-card rounded-[16px] p-4 border transition"
      style={{
        borderColor: entry.confirmed && showConfirmControls ? `${meta.color}88` : `${meta.color}38`,
      }}
    >
      <div className="flex items-center justify-between gap-2.5 mb-4">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <FaceDisplay
            emotion={entry.emotion}
            faceType={entry.faceType}
            faceValue={entry.faceValue}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="text-[17px] font-semibold text-imme-text leading-tight">
                {emotionLabel}
              </h3>
              {showConfirmControls && entry.confirmed && (
                <span
                  className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0"
                  style={{
                    backgroundColor: `${meta.color}26`,
                    color: readableColor,
                  }}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {t.faceBank.confirmed}
                </span>
              )}
            </div>
            <p className="text-[12px] text-imme-text2 mt-0.5 truncate">
              {entry.faceType === 'photo'
                ? t.faceBank.sourcePhoto
                : entry.faceType === 'illustrated'
                ? t.faceBank.sourceIllustrated
                : t.faceBank.sourceEmoji}
            </p>
          </div>
        </div>

        {onChooseFace && (
          <button
            type="button"
            onClick={onChooseFace}
            className="min-h-[40px] px-3 rounded-[12px] bg-imme-secondary border border-imme-border text-[12px] font-medium text-imme-text hover:border-imme-accent transition shrink-0 whitespace-nowrap"
          >
            {entry.faceValue ? t.faceBank.changeFace : t.faceBank.chooseFace}
          </button>
        )}
      </div>

      <EmotionSlider
        label={emotionLabel}
        value={rating}
        color={meta.color}
        onChange={onRatingChange}
      />

      {showConfirmControls && onConfirmFace && (
        <div className="mt-4 pt-3 border-t border-imme-border/70 flex justify-end">
          <button
            type="button"
            onClick={onConfirmFace}
            className="min-h-[40px] px-4 rounded-[12px] text-[13px] font-semibold transition"
            style={
              entry.confirmed
                ? {
                    backgroundColor: `${meta.color}26`,
                    color: readableColor,
                    border: `1px solid ${meta.color}70`,
                  }
                : {
                    backgroundColor: 'rgb(var(--imme-secondary))',
                    color: 'rgb(var(--imme-text))',
                    border: '1px solid rgb(var(--imme-border))',
                  }
            }
          >
            {entry.confirmed ? t.faceBank.faceConfirmed : t.faceBank.confirmFace}
          </button>
        </div>
      )}
    </div>
  );
};
