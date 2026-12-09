import React, { useState } from 'react';
import { MapPin, Navigation, Car, ShieldCheck, ArrowUpRight } from 'lucide-react';

export function BrandMark({ light = false, className = 'w-7 h-7' }: { light?: boolean; className?: string }) {
  const strokePrimary = light ? '#FFFFFF' : '#331E36';
  const accentTeal = '#679293';
  const accentRose = '#9B6A6C';

  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 4C11.5 4 6 9.5 6 16.5C6 24.5 13.5 30.5 18 32C22.5 30.5 30 24.5 30 16.5C30 9.5 24.5 4 18 4Z"
        stroke={strokePrimary}
        strokeWidth="1.75"
      />
      <path
        d="M12.5 18.5C14.2 14.2 18 11.5 23.5 11.5C22.8 17.5 19.6 21.8 14.5 23.2"
        stroke={accentTeal}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M11 19.5H15.2L17 15.8L19.4 22L21.3 18.5H25"
        stroke={accentRose}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Custom editorial fine-line companion-animal & botanical-medical contour illustration.
 * Designed for high-end architectural clinic identity without cartoon clichés.
 */
export function CompanionLineArt({ className = 'w-full h-auto', variant = 'light' }: { className?: string; variant?: 'light' | 'dark' }) {
  const primary = variant === 'dark' ? '#FFFFFF' : '#331E36';
  const teal = '#679293';
  const rose = '#9B6A6C';
  const bluegrey = '#93A8AC';

  return (
    <svg viewBox="0 0 360 220" fill="none" className={className} aria-hidden="true">
      {/* Subtle 3D-inspired architectural organic contour layers */}
      <path
        d="M36 168C28 118 68 58 134 46C200 34 268 48 308 98C338 136 322 184 264 196C198 210 44 218 36 168Z"
        fill={variant === 'dark' ? 'rgba(147, 168, 172, 0.08)' : 'rgba(147, 168, 172, 0.14)'}
      />
      <ellipse
        cx="236"
        cy="92"
        rx="64"
        ry="46"
        transform="rotate(-12 236 92)"
        fill={variant === 'dark' ? 'rgba(155, 106, 108, 0.14)' : 'rgba(155, 106, 108, 0.12)'}
      />

      {/* Fine-line stylized canine profile contour */}
      <path
        d="M78 164C78 142 84 118 96 102C102 94 106 82 112 72C116 66 126 68 128 76C131 86 126 98 124 104C138 100 156 102 170 112C182 120 192 122 198 128C202 132 198 140 190 142C182 144 176 144 170 152C164 160 162 168 162 174"
        stroke={primary}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Gentle canine ear & eye detail */}
      <path
        d="M110 86C106 96 104 110 112 118C118 124 126 116 126 104"
        stroke={teal}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Fine-line stylized feline silhouette resting beside */}
      <path
        d="M214 172C214 150 220 132 230 120L228 96L244 108C252 106 262 106 270 108L286 96L284 120C294 132 298 152 294 172"
        stroke={primary}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Curving feline tail */}
      <path
        d="M294 172C312 170 322 154 316 140C312 130 302 132 300 140"
        stroke={teal}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Continuous clinical vitality pulse & botanical arc */}
      <path
        d="M42 174H132L144 154L158 184L170 164L180 174H324"
        stroke={rose}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Minimal botanical stem */}
      <path
        d="M196 96C202 74 218 58 238 52C232 72 218 88 196 96Z"
        stroke={bluegrey}
        strokeWidth="1.4"
        fill={variant === 'dark' ? 'rgba(103, 146, 147, 0.16)' : 'rgba(103, 146, 147, 0.12)'}
      />
    </svg>
  );
}

/**
 * Subtle sculptural layered geometric accent inspired by organic ceramic forms
 * and gentle anatomical rhythm.
 */
export function SculpturalContourAccent({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="plumSphere" x1="15%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#679293" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#93A8AC" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#331E36" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="roseRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9B6A6C" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#679293" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <path
        d="M74 14C104 16 126 40 124 72C122 104 96 126 64 124C32 122 14 96 16 66C18 36 44 12 74 14Z"
        fill="url(#plumSphere)"
      />
      <ellipse
        cx="70"
        cy="70"
        rx="44"
        ry="24"
        transform="rotate(-28 70 70)"
        stroke="url(#roseRing)"
        strokeWidth="1.5"
      />
      <ellipse
        cx="70"
        cy="70"
        rx="32"
        ry="16"
        transform="rotate(24 70 70)"
        stroke="#679293"
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function OrganicSectionCurve({
  topColor = '#FFFFFF',
  bottomColor = '#F2F5F6',
  flip = false,
}: {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
}) {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className={`block w-full h-8 md:h-12 ${flip ? '-scale-x-100' : ''}`}
      >
        <path
          d="M0,28 C320,62 680,2 1040,34 C1220,48 1350,36 1440,22 L1440,56 L0,56 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  eager = false,
  objectPosition = 'object-center',
}: {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  eager?: boolean;
  objectPosition?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F2F5F6] via-[#EEF4F4] to-[#F7F1F1] p-6 text-center ${containerClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <BrandMark className="w-10 h-10 mb-3 opacity-80" />
        <span className="text-xs font-medium text-[#331E36]/70 max-w-[220px]">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F2F5F6] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${objectPosition} ${className}`}
      />
    </div>
  );
}

/**
 * Interactive architectural clinic access map for Section 12 & Contact page.
 * Allows visitors to inspect clinic entrances, quiet feline access, and parking
 * while providing a direct Google Maps external integration link.
 */
export function ClinicAccessMap() {
  const [activePin, setActivePin] = useState<'main' | 'feline' | 'parking'>('main');

  const pins = {
    main: {
      title: 'Main Clinic Reception Entrance',
      detail: 'Step-free architectural entry directly into the sunlit waiting lounge with wide leash clearance.',
      tag: 'Ground Level Access',
    },
    feline: {
      title: 'Quiet Feline Carrier Entry Zone',
      detail: 'Dedicated low-noise seating alcove with elevated carrier rests away from canine traffic.',
      tag: 'Calm Cat Zone',
    },
    parking: {
      title: 'Client Drop-Off & Mobility Bays',
      detail: 'Short-walk arrival bays designed for senior dogs, post-operative collection, and heavy carriers.',
      tag: 'Step-Free Approach',
    },
  };

  const current = pins[activePin];

  return (
    <div className="relative flex flex-col justify-between bg-[#F2F5F6] border border-[#93A8AC]/30 rounded-2xl overflow-hidden h-full min-h-[380px]">
      {/* Stylized architectural neighborhood & access vector canvas */}
      <div className="relative flex-1 min-h-[260px] bg-[#EEF3F4] overflow-hidden">
        <svg viewBox="0 0 600 320" className="w-full h-full object-cover" aria-hidden="true">
          {/* Urban blocks & botanical park contours */}
          <rect width="600" height="320" fill="#EEF3F4" />
          <path d="M0 78 L600 108" stroke="#FFFFFF" strokeWidth="22" />
          <path d="M196 0 L164 320" stroke="#FFFFFF" strokeWidth="18" />
          <path d="M430 0 L468 320" stroke="#FFFFFF" strokeWidth="16" />
          <path d="M0 244 L600 226" stroke="#FFFFFF" strokeWidth="14" />

          {/* Botanical green park area */}
          <path
            d="M22 108 C80 96 138 118 152 172 C164 216 112 232 48 228 C12 226 0 180 22 108Z"
            fill="#679293"
            fillOpacity="0.16"
          />
          <path
            d="M474 22 C528 18 580 42 586 88 L462 84 Z"
            fill="#93A8AC"
            fillOpacity="0.22"
          />

          {/* Clinic architectural footprint */}
          <rect
            x="236"
            y="124"
            width="156"
            height="86"
            rx="16"
            fill="#331E36"
            fillOpacity="0.08"
            stroke="#331E36"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <rect x="256" y="140" width="116" height="54" rx="10" fill="#FFFFFF" stroke="#679293" strokeWidth="1.5" />

          {/* Subtle path dashed guides */}
          <path
            d="M180 184 Q212 182 256 168"
            stroke="#9B6A6C"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            fill="none"
          />
        </svg>

        {/* Interactive clinic access pins */}
        <button
          type="button"
          onClick={() => setActivePin('main')}
          className={`absolute left-[52%] top-[52%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
            activePin === 'main'
              ? 'bg-[#331E36] text-white shadow-md scale-105'
              : 'bg-white text-[#331E36] border border-[#331E36]/20 hover:bg-[#331E36]/5'
          }`}
          aria-pressed={activePin === 'main'}
        >
          <MapPin className="w-3.5 h-3.5 text-[#9B6A6C]" />
          <span>Verbena Clinic</span>
        </button>

        <button
          type="button"
          onClick={() => setActivePin('feline')}
          className={`absolute left-[63%] top-[34%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
            activePin === 'feline'
              ? 'bg-[#4A7172] text-white shadow-md scale-105'
              : 'bg-white text-[#331E36] border border-[#679293]/40 hover:bg-[#EEF4F4]'
          }`}
          aria-pressed={activePin === 'feline'}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Quiet Cat Zone</span>
        </button>

        <button
          type="button"
          onClick={() => setActivePin('parking')}
          className={`absolute left-[29%] top-[60%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
            activePin === 'parking'
              ? 'bg-[#9B6A6C] text-white shadow-md scale-105'
              : 'bg-white text-[#331E36] border border-[#9B6A6C]/40 hover:bg-[#F7F1F1]'
          }`}
          aria-pressed={activePin === 'parking'}
        >
          <Car className="w-3.5 h-3.5" />
          <span>Client Drop-Off</span>
        </button>
      </div>

      {/* Active Pin Detail + Google Maps Action */}
      <div className="bg-white border-t border-[#93A8AC]/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#4A7172] mb-1">{current.tag}</p>
          <h4 className="text-sm font-semibold text-[#331E36]">{current.title}</h4>
          <p className="text-xs text-[#260F26]/70 mt-1 max-w-md">{current.detail}</p>
        </div>
        <a
          href="https://maps.google.com/?q=Veterinary+Clinic"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F2F5F6] text-[#331E36] text-xs font-semibold hover:bg-[#331E36] hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Google Maps Directions</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
