import React, { useState } from 'react';
import { Camera, Check, Sparkles } from 'lucide-react';
import { BottomSheet } from './BottomSheet';
import { useI18n } from '../i18n/I18nContext';

interface CameraSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (dataUrl: string) => void;
  title?: string;
}

const SIMULATED_AVATAR_PRESETS = [
  { id: 'teal', label: 'Teal Studio Portrait', bg1: '#091B20', bg2: '#00E5A0', accent: '#F5F8FA' },
  { id: 'warm', label: 'Amber Glow Portrait', bg1: '#19363D', bg2: '#F0C85D', accent: '#F5F8FA' },
  { id: 'lavender', label: 'Calm Dusk Portrait', bg1: '#10252B', bg2: '#B6A0E5', accent: '#F5F8FA' },
];

function generateSvgDataUrl(bg1: string, bg2: string, label: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}" stop-opacity="0.45"/>
      </linearGradient>
    </defs>
    <rect width="240" height="240" fill="url(#g)"/>
    <circle cx="120" cy="94" r="38" fill="${bg2}" fill-opacity="0.85"/>
    <path d="M52 214 C52 162, 188 162, 188 214" fill="${bg2}" fill-opacity="0.75"/>
    <text x="120" y="230" font-family="sans-serif" font-size="11" fill="#F5F8FA" text-anchor="middle" opacity="0.7">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CameraSimulatorModal: React.FC<CameraSimulatorModalProps> = ({
  isOpen,
  onClose,
  onCapture,
  title,
}) => {
  const { t } = useI18n();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [flash, setFlash] = useState(false);

  const handleSnap = () => {
    setFlash(true);
    const preset = SIMULATED_AVATAR_PRESETS[selectedIdx];
    const presetLabel = t.camera.presets[selectedIdx] ?? preset.label;
    const url = generateSvgDataUrl(preset.bg1, preset.bg2, presetLabel);
    setTimeout(() => {
      setFlash(false);
      onCapture(url);
      onClose();
    }, 260);
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={title ?? t.camera.defaultTitle}>
      <div className="space-y-4">
        <p className="text-[12px] text-imme-text2">
          {t.camera.subtitle}
        </p>

        <div className="relative h-56 rounded-[16px] overflow-hidden border border-imme-border bg-imme-bg flex items-center justify-center">
          <img
            src={generateSvgDataUrl(
              SIMULATED_AVATAR_PRESETS[selectedIdx].bg1,
              SIMULATED_AVATAR_PRESETS[selectedIdx].bg2,
              t.camera.presets[selectedIdx] ?? SIMULATED_AVATAR_PRESETS[selectedIdx].label
            )}
            alt={t.camera.previewBadge}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-4 border border-dashed border-imme-accent/50 rounded-[12px] pointer-events-none" />
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-imme-bg/80 text-[11px] text-imme-accent flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            {t.camera.previewBadge}
          </div>
          {flash && <div className="absolute inset-0 bg-white/70 transition-opacity" />}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {SIMULATED_AVATAR_PRESETS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`p-2 rounded-[12px] border text-[12px] font-medium flex items-center justify-center gap-1 transition ${
                selectedIdx === idx
                  ? 'bg-imme-elevated border-imme-accent text-imme-accent'
                  : 'bg-imme-card border-imme-border text-imme-text2'
              }`}
            >
              {selectedIdx === idx && <Check className="w-3.5 h-3.5" />}
              {t.camera.preset} {idx + 1}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleSnap}
          className="w-full min-h-[50px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 active:scale-[0.98] transition"
        >
          <Camera className="w-5 h-5" />
          {t.camera.captureBtn}
        </button>
      </div>
    </BottomSheet>
  );
};
