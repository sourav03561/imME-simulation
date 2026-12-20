import React from 'react';
import { EmotionKey, FaceSourceType } from '../types/imme';
import { EMOTION_META } from '../data/constants';

interface FaceDisplayProps {
  emotion: EmotionKey;
  faceType: FaceSourceType;
  faceValue: string;
  size?: 'sm' | 'md' | 'lg';
}

export const FaceDisplay: React.FC<FaceDisplayProps> = ({
  emotion,
  faceType,
  faceValue,
  size = 'md',
}) => {
  const color = EMOTION_META[emotion].color;
  const dims =
    size === 'lg'
      ? 'w-16 h-16 text-4xl'
      : size === 'sm'
      ? 'w-10 h-10 text-xl'
      : 'w-14 h-14 text-3xl';

  if (faceType === 'photo' && faceValue) {
    return (
      <div
        className={`${dims} rounded-full overflow-hidden border-2 shrink-0 bg-imme-secondary`}
        style={{ borderColor: color }}
      >
        <img
          src={faceValue}
          alt={`${emotion} personal face`}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (faceType === 'illustrated') {
    const level = faceValue.endsWith('3') ? 3 : faceValue.endsWith('2') ? 2 : 1;
    return (
      <div
        className={`${dims} rounded-full flex items-center justify-center shrink-0 bg-imme-secondary border`}
        style={{ borderColor: `${color}66` }}
      >
        <svg viewBox="0 0 48 48" className="w-[82%] h-[82%]">
          <circle cx="24" cy="24" r="20" fill={`${color}22`} stroke={color} strokeWidth="2.2" />
          {/* Eyes */}
          {emotion === 'angry' ? (
            <>
              <path d="M14 17 L20 20" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
              <path d="M34 17 L28 20" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="17.5" cy="21.5" r="2" fill={color} />
              <circle cx="30.5" cy="21.5" r="2" fill={color} />
            </>
          ) : emotion === 'scared' ? (
            <>
              <circle cx="17" cy="20" r="3" fill="none" stroke={color} strokeWidth="2" />
              <circle cx="31" cy="20" r="3" fill="none" stroke={color} strokeWidth="2" />
              <circle cx="17" cy="20" r="1.2" fill={color} />
              <circle cx="31" cy="20" r="1.2" fill={color} />
            </>
          ) : (
            <>
              <circle cx="17.5" cy="20" r="2.2" fill={color} />
              <circle cx="30.5" cy="20" r="2.2" fill={color} />
            </>
          )}
          {/* Mouth */}
          {emotion === 'happy' && (
            <path
              d={level === 3 ? 'M15 27 Q24 37 33 27' : 'M16 28 Q24 34 32 28'}
              fill="none"
              stroke={color}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
          {emotion === 'sad' && (
            <>
              <path
                d="M16 33 Q24 27 32 33"
                fill="none"
                stroke={color}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {level === 3 && <circle cx="32" cy="26" r="1.6" fill={color} />}
            </>
          )}
          {emotion === 'scared' && (
            <ellipse
              cx="24"
              cy="31"
              rx={level === 3 ? 4.5 : 3.2}
              ry={level === 3 ? 5 : 2.6}
              fill="none"
              stroke={color}
              strokeWidth="2.2"
            />
          )}
          {emotion === 'angry' && (
            <path
              d={level === 3 ? 'M16 32 Q24 27 32 32' : 'M17 31 L31 31'}
              fill="none"
              stroke={color}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${dims} rounded-full flex items-center justify-center shrink-0 bg-imme-secondary border`}
      style={{ borderColor: `${color}55` }}
    >
      <span className="leading-none">{faceValue}</span>
    </div>
  );
};
