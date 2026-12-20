import React from 'react';

interface ProgressIndicatorProps {
  percentage: number;
  label?: string;
  sublabel?: string;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  percentage,
  label = 'Completion',
  sublabel,
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
  return (
    <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[13px] font-medium text-[#F5F8FA]">{label}</span>
        <span className="text-[13px] font-semibold text-[#00E5A0]">{clamped}%</span>
      </div>
      <div className="w-full h-2 rounded-full bg-[#050D12] overflow-hidden border border-[#254047]/60">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#00BFA5] to-[#00E5A0] transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>
      {sublabel && <p className="text-[12px] text-[#94A8AE] mt-2">{sublabel}</p>}
    </div>
  );
};
