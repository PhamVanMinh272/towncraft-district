import React from 'react';
import { PropKind } from '../data/districtData';

interface ModularPropSvgProps {
  kind: PropKind;
  isLit?: boolean;
  className?: string;
}

export const ModularPropSvg: React.FC<ModularPropSvgProps> = ({
  kind,
  isLit = false,
  className = 'w-12 h-12',
}) => {
  switch (kind) {
    case 'oak-tree':
      return (
        <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
          <ellipse cx="32" cy="64" rx="18" ry="5" fill="#1F2E22" fillOpacity="0.22" />
          <path
            d="M28 42 L26 62 C26 64 38 64 38 62 L36 42 Z"
            fill="#8D5B3C"
            stroke="#3E2723"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M31 46 L31 61" stroke="#6D4329" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="32" cy="31" r="19" fill="#3D7A47" stroke="#3E2723" strokeWidth="2.2" />
          <circle cx="21" cy="34" r="11" fill="#468950" stroke="#3E2723" strokeWidth="2" />
          <circle cx="43" cy="33" r="11" fill="#376F40" stroke="#3E2723" strokeWidth="2" />
          <circle cx="32" cy="21" r="13" fill="#5CA45E" stroke="#3E2723" strokeWidth="2" />
          <circle cx="28" cy="18" r="6" fill="#78BE6E" />
          <circle cx="20" cy="30" r="4" fill="#6BB265" />
        </svg>
      );

    case 'pine-tree':
      return (
        <svg viewBox="0 0 64 76" className={className} aria-hidden="true">
          <ellipse cx="32" cy="68" rx="16" ry="4.5" fill="#1F2E22" fillOpacity="0.22" />
          <rect
            x="28"
            y="54"
            width="8"
            height="14"
            rx="2"
            fill="#7B4E33"
            stroke="#3E2723"
            strokeWidth="2.2"
          />
          <path
            d="M32 30 L52 57 L12 57 Z"
            fill="#2E6444"
            stroke="#3E2723"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M32 18 L48 43 L16 43 Z"
            fill="#3B7951"
            stroke="#3E2723"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M32 7 L44 29 L20 29 Z"
            fill="#4F9361"
            stroke="#3E2723"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M32 10 L25 26 L32 26 Z" fill="#68AD73" fillOpacity="0.55" />
        </svg>
      );

    case 'flowering-bush':
      return (
        <svg viewBox="0 0 64 48" className={className} aria-hidden="true">
          <ellipse cx="32" cy="41" rx="22" ry="4.5" fill="#1F2E22" fillOpacity="0.2" />
          <path
            d="M12 36 C9 28 14 20 22 20 C25 13 38 13 42 20 C50 20 55 28 52 36 C50 40 14 40 12 36 Z"
            fill="#478B50"
            stroke="#3E2723"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M19 25 C22 18 35 18 39 24 C34 28 24 28 19 25 Z"
            fill="#66AC67"
          />
          <circle cx="22" cy="28" r="2.6" fill="#FDE047" stroke="#3E2723" strokeWidth="1" />
          <circle cx="33" cy="23" r="2.6" fill="#FCA5A5" stroke="#3E2723" strokeWidth="1" />
          <circle cx="42" cy="30" r="2.6" fill="#FDE047" stroke="#3E2723" strokeWidth="1" />
        </svg>
      );

    case 'potted-shrub':
      return (
        <svg viewBox="0 0 48 64" className={className} aria-hidden="true">
          <ellipse cx="24" cy="58" rx="11" ry="3.5" fill="#1F2E22" fillOpacity="0.2" />
          <path
            d="M15 40 L33 40 L30 57 L18 57 Z"
            fill="#C96B42"
            stroke="#3E2723"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <rect
            x="13"
            y="36"
            width="22"
            height="5"
            rx="1.5"
            fill="#DA7C52"
            stroke="#3E2723"
            strokeWidth="2.1"
          />
          <circle cx="24" cy="24" r="13" fill="#478B50" stroke="#3E2723" strokeWidth="2.1" />
          <circle cx="20" cy="20" r="5" fill="#69B36B" />
          <circle cx="28" cy="25" r="2" fill="#FEF08A" />
        </svg>
      );

    case 'park-bench':
      return (
        <svg viewBox="0 0 72 52" className={className} aria-hidden="true">
          <ellipse cx="36" cy="46" rx="26" ry="4" fill="#1F2E22" fillOpacity="0.2" />
          <path d="M16 32 L16 45 M56 32 L56 45" stroke="#3E2723" strokeWidth="3.2" strokeLinecap="round" />
          <rect x="13" y="12" width="46" height="14" rx="2.5" fill="#BA7B45" stroke="#3E2723" strokeWidth="2.1" />
          <line x1="14" y1="19" x2="58" y2="19" stroke="#8C582D" strokeWidth="1.5" />
          <rect x="11" y="28" width="50" height="7" rx="2" fill="#D49559" stroke="#3E2723" strokeWidth="2.1" />
          <path d="M14 25 L14 35 M58 25 L58 35" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case 'street-lamp':
      return (
        <svg viewBox="0 0 48 84" className={className} aria-hidden="true">
          <ellipse cx="24" cy="78" rx="9" ry="3.2" fill="#1F2E22" fillOpacity="0.24" />
          {isLit && (
            <circle cx="24" cy="20" r="19" fill="#FDE68A" fillOpacity="0.48" />
          )}
          <path
            d="M20 76 L28 76 L26 67 L22 67 Z"
            fill="#334155"
            stroke="#27272A"
            strokeWidth="2"
          />
          <rect x="22" y="27" width="4" height="41" fill="#475569" stroke="#27272A" strokeWidth="1.8" />
          <path
            d="M16 26 L32 26 L30 14 L18 14 Z"
            fill={isLit ? '#FDE047' : '#FEF3C7'}
            stroke="#27272A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M14 14 L34 14 L24 6 Z"
            fill="#334155"
            stroke="#27272A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'wooden-fence':
      return (
        <svg viewBox="0 0 96 44" className={className} aria-hidden="true">
          <ellipse cx="48" cy="39" rx="42" ry="3" fill="#1F2E22" fillOpacity="0.16" />
          <rect x="6" y="16" width="84" height="5" rx="1" fill="#B57B48" stroke="#3E2723" strokeWidth="1.8" />
          <rect x="6" y="27" width="84" height="5" rx="1" fill="#A36B3B" stroke="#3E2723" strokeWidth="1.8" />
          {[12, 27, 42, 57, 72, 84].map((x) => (
            <path
              key={x}
              d={`M${x - 4} 38 L${x - 4} 12 L${x} 6 L${x + 4} 12 L${x + 4} 38 Z`}
              fill="#D49B63"
              stroke="#3E2723"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          ))}
        </svg>
      );

    case 'cargo-crates':
      return (
        <svg viewBox="0 0 64 56" className={className} aria-hidden="true">
          <ellipse cx="32" cy="50" rx="22" ry="4" fill="#1F2E22" fillOpacity="0.22" />
          <rect x="10" y="26" width="21" height="21" rx="2" fill="#C8935B" stroke="#3E2723" strokeWidth="2" />
          <path d="M10 33 L31 33 M20 26 L20 47" stroke="#9B6C3D" strokeWidth="1.4" />
          <rect x="33" y="28" width="21" height="19" rx="2" fill="#BA844E" stroke="#3E2723" strokeWidth="2" />
          <path d="M33 35 L54 35" stroke="#8C5F32" strokeWidth="1.4" />
          <rect x="21" y="9" width="21" height="19" rx="2" fill="#DCA76E" stroke="#3E2723" strokeWidth="2" />
          <rect x="28" y="9" width="7" height="6" fill="#F3D9B1" stroke="#3E2723" strokeWidth="1.3" />
        </svg>
      );
  }
};

export const LearnerAvatarSvg: React.FC<{ className?: string }> = ({ className = 'w-11 h-14' }) => (
  <svg viewBox="0 0 48 64" className={className} aria-hidden="true">
    <ellipse cx="24" cy="58" rx="11" ry="3.8" fill="#14231A" fillOpacity="0.3" />
    {/* Legs */}
    <rect x="17" y="42" width="5" height="14" rx="2.5" fill="#2563EB" stroke="#1E293B" strokeWidth="1.8" />
    <rect x="26" y="42" width="5" height="14" rx="2.5" fill="#2563EB" stroke="#1E293B" strokeWidth="1.8" />
    {/* Torso / Backpack */}
    <rect x="13" y="25" width="22" height="20" rx="6" fill="#1F6F50" stroke="#1E293B" strokeWidth="2" />
    <path d="M18 25 L24 31 L30 25" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.4" />
    {/* Head */}
    <circle cx="24" cy="15" r="10" fill="#FCD5B5" stroke="#1E293B" strokeWidth="2" />
    {/* Hair cap */}
    <path d="M14 14 C14 7 34 7 34 14 C31 11 17 11 14 14 Z" fill="#4A3222" stroke="#1E293B" strokeWidth="1.6" />
    {/* Eyes */}
    <circle cx="20.5" cy="15.5" r="1.4" fill="#1E293B" />
    <circle cx="27.5" cy="15.5" r="1.4" fill="#1E293B" />
    <path d="M21.5 19.5 Q24 21.5 26.5 19.5" fill="none" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
