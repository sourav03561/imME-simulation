import React from 'react';

interface MobileScreenContainerProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  bottomNav?: React.ReactNode;
  noPadding?: boolean;
  className?: string;
}

export const MobileScreenContainer: React.FC<MobileScreenContainerProps> = ({
  children,
  header,
  bottomNav,
  noPadding = false,
  className = '',
}) => {
  return (
    <div className="min-h-screen w-full bg-[#02070A] flex items-center justify-center sm:p-4">
      {/* Decorative subtle radial ambient behind phone on desktop */}
      <div
        className="fixed inset-0 pointer-events-none hidden sm:block"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(0, 229, 160, 0.08), transparent 55%)',
        }}
      />

      {/* Primary Mobile Viewport: 390 x 844 px on desktop, full responsive on mobile */}
      <div
        className="relative w-full h-[100dvh] sm:w-[390px] sm:h-[844px] sm:max-h-[94vh] bg-[#050D12] sm:rounded-[38px] sm:border sm:border-[#254047] sm:shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(0,229,160,0.08)] flex flex-col overflow-hidden"
      >
        {/* Subtle top ambient gradient */}
        <div
          className="absolute top-0 inset-x-0 h-44 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 27, 32, 0.9) 0%, rgba(5, 13, 18, 0) 100%)',
          }}
        />

        {/* Safe area top notch spacer for desktop frame */}
        <div className="relative z-20 shrink-0 pt-[env(safe-area-inset-top)] sm:pt-3" />

        {header && <div className="relative z-20 shrink-0">{header}</div>}

        <main
          className={`flex-1 overflow-y-auto imme-scroll overscroll-contain ${
            noPadding ? '' : 'px-[20px]'
          } ${bottomNav ? 'pb-24' : 'pb-[max(24px,env(safe-area-inset-bottom))]'} ${className}`}
        >
          {children}
        </main>

        {bottomNav && (
          <div className="relative z-30 shrink-0">{bottomNav}</div>
        )}
      </div>
    </div>
  );
};
