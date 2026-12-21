import React, { useId } from 'react';

interface BiyoAiLogoProps {
  className?: string;
}

/** Biyo AI logosu: yeşil yuvarlak zemin üzerinde yaprak işareti. */
export const BiyoAiLogo: React.FC<BiyoAiLogoProps> = ({ className = 'w-8 h-8' }) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const bgId = `biyo-ai-bg-${uid}`;
  const leafId = `biyo-ai-leaf-${uid}`;

  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Biyo AI" focusable="false">
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={leafId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d1fae5" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill={`url(#${bgId})`} />
      <circle cx="32" cy="32" r="29" fill="none" stroke="#a7f3d0" strokeOpacity="0.55" strokeWidth="2" />
      <path
        d="M18 44c-1-16 9-27 28-28 1 17-9 29-25 29-1.8 0-3-0.4-3-1z"
        fill={`url(#${leafId})`}
      />
      <path
        d="M20.5 42.5c7.5-9.5 14.5-15 23-20"
        fill="none"
        stroke="#047857"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M27 35c0-3 1-5.5 2.5-7.5M31.5 30.5c3 0 5.5 1 7.5 2.5"
        fill="none"
        stroke="#047857"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <circle cx="46" cy="17.5" r="2.6" fill="#ffffff" />
    </svg>
  );
};
