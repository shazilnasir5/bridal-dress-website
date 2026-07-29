import React from 'react';

const LOGO_SRC = '/src/assets/images/wear_share_logo_1785322227651.jpg';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  lightMode?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  lightMode = false
}) => {
  const sizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9 sm:w-10 sm:h-10',
    lg: 'w-12 h-12 sm:w-14 sm:h-14',
    xl: 'w-16 h-16 sm:w-20 sm:h-20'
  };

  return (
    <div className={`flex items-center gap-2 sm:gap-3 ${className}`}>
      <img
        src={LOGO_SRC}
        alt="MH Wear & Share Logo"
        className={`${sizeClasses[size]} rounded-full object-cover border border-amber-200/60 shadow-xs shrink-0`}
        referrerPolicy="no-referrer"
      />
      {showText && (
        <div className="flex flex-col text-left">
          <span className={`font-serif tracking-tight font-bold leading-tight whitespace-nowrap ${
            lightMode ? 'text-white' : 'text-slate-900'
          } ${
            size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl sm:text-2xl' : size === 'xl' ? 'text-2xl sm:text-3xl' : 'text-base sm:text-lg md:text-xl'
          }`}>
            WEAR & SHARE
          </span>
          <span className={`text-[8px] sm:text-[9px] tracking-[0.18em] sm:tracking-[0.2em] font-medium uppercase whitespace-nowrap ${
            lightMode ? 'text-slate-300' : 'text-slate-500'
          }`}>
            Luxury Outfits On Rent
          </span>
        </div>
      )}
    </div>
  );
};
