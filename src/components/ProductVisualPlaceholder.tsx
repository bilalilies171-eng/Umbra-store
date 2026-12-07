import { useId } from 'react';

interface ProductVisualPlaceholderProps {
  brand: string;
  title: string;
  volume: string;
  badgeText: string;
  compact?: boolean;
}

export function ProductVisualPlaceholder({
  brand,
  title,
  volume,
  badgeText,
  compact = false
}: ProductVisualPlaceholderProps) {
  const uid = useId().replace(/:/g, '');
  const tubeGradId = `umbraTubeGrad-${uid}`;
  const capGradId = `umbraCapGrad-${uid}`;

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#421525] via-[#2C0B17] to-[#421525] text-[#FEFEFE] px-5 py-6 text-center select-none"
      aria-label={title}
    >
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(254, 254, 254, 0.35) 0%, transparent 66%)'
        }}
      />

      {/* Cleanser tube silhouette strictly in logo colors (#FEFEFE and #421525) */}
      <svg
        className={`${compact ? 'w-24 h-32 mb-2.5' : 'w-32 h-40 mb-4'} relative z-10 drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]`}
        viewBox="0 0 120 164"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={tubeGradId} x1="20" y1="16" x2="100" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEFEFE" />
            <stop offset="100%" stopColor="#F4EAEF" />
          </linearGradient>
          <linearGradient id={capGradId} x1="40" y1="126" x2="80" y2="152" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5A1C32" />
            <stop offset="100%" stopColor="#2C0B17" />
          </linearGradient>
        </defs>
        <circle cx="19" cy="48" r="3.5" fill="#FEFEFE" fillOpacity="0.24" />
        <circle cx="101" cy="64" r="5" fill="#FEFEFE" fillOpacity="0.18" />
        <circle cx="96" cy="36" r="2.2" fill="#FEFEFE" fillOpacity="0.32" />
        <circle cx="24" cy="108" r="2.8" fill="#FEFEFE" fillOpacity="0.2" />
        <path
          d="M25 18h70l-8 106c-.4 4.2-3.8 7-8 7H41c-4.2 0-7.6-2.8-8-7L25 18Z"
          fill={`url(#${tubeGradId})`}
          stroke="rgba(254,254,254,0.5)"
          strokeWidth="1.2"
        />
        <rect x="23" y="13" width="74" height="7" rx="2" fill="#FEFEFE" />
        <rect x="42" y="131" width="36" height="20" rx="4" fill={`url(#${capGradId})`} />
        <rect x="35" y="42" width="50" height="58" rx="3" fill="#FEFEFE" stroke="#421525" strokeOpacity="0.15" />
        <text
          x="60"
          y="58"
          textAnchor="middle"
          fill="#421525"
          fontSize="6.5"
          fontWeight="700"
          letterSpacing="1.6"
        >
          CENTELLA
        </text>
        <text
          x="60"
          y="70"
          textAnchor="middle"
          fill="#421525"
          fontSize="5.2"
          fontWeight="600"
          letterSpacing="0.8"
          opacity="0.8"
        >
          AMPOULE FOAM
        </text>
        <text
          x="60"
          y="85"
          textAnchor="middle"
          fill="#421525"
          fontSize="5"
          opacity="0.65"
        >
          125 ML
        </text>
      </svg>

      <div className="relative z-10 max-w-[230px]">
        <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#FEFEFE]/85">
          {brand} • {volume}
        </p>
        <p className="mt-1.5 inline-block px-2.5 py-0.5 rounded border border-[#FEFEFE]/30 bg-[#FEFEFE]/10 text-[10px] text-[#FEFEFE]/95">
          {badgeText}
        </p>
      </div>
    </div>
  );
}
