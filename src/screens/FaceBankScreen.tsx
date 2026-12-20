import React, { useRef, useState } from 'react';
import { Camera, Upload, Info } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { EmotionCard } from '../components/EmotionCard';
import { BottomSheet } from '../components/BottomSheet';
import { FaceDisplay } from '../components/FaceDisplay';
import { CameraSimulatorModal } from '../components/CameraSimulatorModal';
import { EMOTION_KEYS, EMOTION_META } from '../data/constants';
import { EmotionKey, FaceBankEntry, FaceSourceType } from '../types/imme';
import { formatTemplate, useI18n } from '../i18n/I18nContext';

interface FaceBankScreenProps {
  faceBank: Record<EmotionKey, FaceBankEntry>;
  onSave: (next: Record<EmotionKey, FaceBankEntry>) => void;
  onCompleteLater: (next: Record<EmotionKey, FaceBankEntry>) => void;
  onBack: () => void;
}

export const FaceBankScreen: React.FC<FaceBankScreenProps> = ({
  faceBank,
  onSave,
  onCompleteLater,
  onBack,
}) => {
  const { t } = useI18n();
  const [draft, setDraft] = useState<Record<EmotionKey, FaceBankEntry>>(faceBank);
  const [pickerEmotion, setPickerEmotion] = useState<EmotionKey | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateFace = (
    emotion: EmotionKey,
    faceType: FaceSourceType,
    faceValue: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      [emotion]: {
        ...prev[emotion],
        faceType,
        faceValue,
      },
    }));
    setPickerEmotion(null);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !pickerEmotion) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateFace(pickerEmotion, 'photo', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const activeMeta = pickerEmotion ? EMOTION_META[pickerEmotion] : null;

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.faceBank.title}
          subtitle={t.faceBank.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-4 pb-6">
        <div className="p-3.5 rounded-[12px] bg-imme-secondary border border-imme-border flex items-start gap-2.5">
          <Info className="w-4 h-4 text-imme-accent shrink-0 mt-0.5" />
          <p className="text-[12px] text-imme-text2 leading-relaxed">
            {t.faceBank.infoNote}
          </p>
        </div>

        {EMOTION_KEYS.map((emo) => (
          <EmotionCard
            key={emo}
            entry={draft[emo]}
            rating={draft[emo].initialRating}
            onRatingChange={(val) =>
              setDraft((prev) => ({
                ...prev,
                [emo]: { ...prev[emo], initialRating: val },
              }))
            }
            onChooseFace={() => setPickerEmotion(emo)}
            onConfirmFace={() =>
              setDraft((prev) => ({
                ...prev,
                [emo]: { ...prev[emo], confirmed: !prev[emo].confirmed },
              }))
            }
          />
        ))}

        <div className="pt-2 space-y-3">
          <button
            type="button"
            onClick={() => {
              // Confirm all when saving
              const confirmedBank = { ...draft };
              for (const k of EMOTION_KEYS) {
                confirmedBank[k] = { ...confirmedBank[k], confirmed: true };
              }
              onSave(confirmedBank);
            }}
            className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] shadow-[0_0_18px_rgb(var(--imme-accent)/0.25)] active:scale-[0.98] transition"
          >
            {t.faceBank.saveBtn}
          </button>
          <button
            type="button"
            onClick={() => onCompleteLater(draft)}
            className="w-full min-h-[48px] rounded-[12px] bg-imme-card border border-imme-border text-imme-text2 font-medium text-[14px] hover:text-imme-text transition"
          >
            {t.faceBank.completeLater}
          </button>
        </div>
      </div>

      {/* Choose or Change Face Bottom Sheet */}
      <BottomSheet
        isOpen={Boolean(pickerEmotion)}
        onClose={() => setPickerEmotion(null)}
        title={
          pickerEmotion
            ? formatTemplate(t.faceBank.chooseTitle, {
                emotion: t.faceBank.emotions[pickerEmotion],
              })
            : t.faceBank.chooseFallback
        }
      >
        {pickerEmotion && activeMeta && (
          <div className="space-y-5">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-imme-text2 mb-2.5">
                {t.faceBank.emojiExpressions}
              </p>
              <div className="grid grid-cols-5 gap-2">
                {activeMeta.emojis.map((emoji) => {
                  const selected =
                    draft[pickerEmotion].faceType === 'emoji' &&
                    draft[pickerEmotion].faceValue === emoji;
                  return (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => updateFace(pickerEmotion, 'emoji', emoji)}
                      className={`h-14 rounded-[14px] text-[28px] flex items-center justify-center border transition ${
                        selected
                          ? 'bg-imme-elevated border-imme-accent'
                          : 'bg-imme-card border-imme-border'
                      }`}
                    >
                      {emoji}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-imme-text2 mb-2.5">
                {t.faceBank.illustratedFaces}
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {activeMeta.illustratedPresets.map((preset) => {
                  const selected =
                    draft[pickerEmotion].faceType === 'illustrated' &&
                    draft[pickerEmotion].faceValue === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        updateFace(pickerEmotion, 'illustrated', preset.id)
                      }
                      className={`p-3 rounded-[14px] border flex flex-col items-center gap-1.5 transition ${
                        selected
                          ? 'bg-imme-elevated border-imme-accent'
                          : 'bg-imme-card border-imme-border'
                      }`}
                    >
                      <FaceDisplay
                        emotion={pickerEmotion}
                        faceType="illustrated"
                        faceValue={preset.id}
                        size="sm"
                      />
                      <span className="text-[11px] text-imme-text2">
                        {(t.faceBank.presets as Record<string, string>)[preset.id] ?? preset.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-imme-text2 mb-2.5">
                {t.faceBank.personalPhoto}
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[48px] px-3 rounded-[12px] bg-imme-card border border-imme-border text-[13px] font-medium text-imme-text flex items-center justify-center gap-2 hover:border-imme-accent"
                >
                  <Upload className="w-4 h-4 text-imme-accent" />
                  {t.faceBank.pickImage}
                </button>
                <button
                  type="button"
                  onClick={() => setCameraOpen(true)}
                  className="min-h-[48px] px-3 rounded-[12px] bg-imme-card border border-imme-border text-[13px] font-medium text-imme-text flex items-center justify-center gap-2 hover:border-imme-accent"
                >
                  <Camera className="w-4 h-4 text-imme-accent" />
                  {t.faceBank.simulatedCamera}
                </button>
              </div>
            </div>
          </div>
        )}
      </BottomSheet>

      <CameraSimulatorModal
        isOpen={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCapture={(dataUrl) => {
          if (pickerEmotion) {
            updateFace(pickerEmotion, 'photo', dataUrl);
          }
        }}
        title={t.faceBank.captureModalTitle}
      />
    </MobileScreenContainer>
  );
};
