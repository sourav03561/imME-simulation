import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  error,
  hint,
  leftSlot,
  rightSlot,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || `input-${label?.toLowerCase().replace(/\s+/g, '-')}`;
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-[13px] font-medium text-imme-text2 mb-1.5"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {leftSlot && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-imme-muted">
            {leftSlot}
          </div>
        )}
        <input
          id={inputId}
          className={`w-full h-[54px] px-4 rounded-[12px] bg-imme-secondary border text-[15px] text-imme-text placeholder:text-imme-muted focus:outline-none focus:border-imme-accent focus:ring-1 focus:ring-imme-accent/40 transition ${
            error ? 'border-imme-danger' : 'border-imme-border'
          } ${leftSlot ? 'pl-11' : ''} ${rightSlot ? 'pr-12' : ''} ${className}`}
          {...props}
        />
        {rightSlot && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">{rightSlot}</div>
        )}
      </div>
      {error && <p className="mt-1.5 text-[12px] text-imme-danger">{error}</p>}
      {!error && hint && <p className="mt-1.5 text-[12px] text-imme-muted">{hint}</p>}
    </div>
  );
};
