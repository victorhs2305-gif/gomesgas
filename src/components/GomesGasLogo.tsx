import React from 'react';

interface GomesGasLogoProps {
  theme?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function GomesGasMenuIcon({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="menuGoldFlame" x1="34" y1="78" x2="48" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="45%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
        <linearGradient id="menuRedFlame" x1="55" y1="45" x2="66" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="#b30b1c" />
      {/* Chama principal */}
      <path
        d="M47 10 C35 28 24 44 26 61 C28 74 40 81 59 79 C43 76 37 66 38 52 C39 39 45 25 47 10 Z"
        fill="url(#menuGoldFlame)"
      />
      {/* Sombra interna sutil */}
      <path
        d="M38 52 C37 64 42 74 56 78 C46 77 37 70 36 57 Z"
        fill="#9f1222"
        opacity="0.45"
      />
      {/* Chama menor à direita */}
      <path
        d="M56 26 C55 33 55 38 55 41 C61 41 67 43 72 46 C69 38 64 31 56 26 Z"
        fill="url(#menuRedFlame)"
      />
      {/* Letra G branca com contorno escuro */}
      <path
        d="M68.2 52.7 A12.5 14.5 0 1 0 65.5 73.2 L69.0 73.2 L69.0 59.5 L58.0 59.5 L58.0 64.5 L64.0 64.5 A6.5 8.5 0 1 1 63.3 56.1 Z"
        fill="#ffffff"
        stroke="#111827"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GomesGasFlame({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gomesGoldFlame" x1="14" y1="58" x2="38" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="48%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>
        <linearGradient id="gomesRedFlame" x1="34" y1="30" x2="47" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
      </defs>
      {/* Chama principal dourada/laranja sem fundo */}
      <path
        d="M36 4C23 16 11 29 12 43C13 55 24 61 45 59C30 57 23 49 24 38C25 27 30 16 36 4Z"
        fill="url(#gomesGoldFlame)"
      />
      {/* Chama secundária vermelha sem fundo */}
      <path
        d="M39 15C34 21 33 26 34 30C38 29 43 29 47 30C46 24 43 19 39 15Z"
        fill="url(#gomesRedFlame)"
      />
    </svg>
  );
}

export default function GomesGasLogo({
  theme = 'light',
  size = 'md',
  className = '',
}: GomesGasLogoProps) {
  const isDark = theme === 'dark';

  const iconSizes = {
    sm: 'w-9 h-9 sm:w-11 sm:h-11',
    md: 'w-12 h-12 sm:w-14 sm:h-14',
    lg: 'w-16 h-16 sm:w-20 sm:h-20',
  };

  const textSizes = {
    sm: 'text-xl sm:text-2xl',
    md: 'text-2xl sm:text-3xl',
    lg: 'text-3xl sm:text-4xl',
  };

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <GomesGasFlame className={`${iconSizes[size]} shrink-0 drop-shadow-sm -mr-1.5`} />
      <span
        className={`font-black tracking-tight uppercase leading-none whitespace-nowrap ${textSizes[size]} ${
          isDark ? 'text-white drop-shadow-md' : 'text-[#b8181f]'
        }`}
      >
        GOMES GÁS
      </span>
    </div>
  );
}
