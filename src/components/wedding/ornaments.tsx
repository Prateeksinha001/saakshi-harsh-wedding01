import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export { Diya, Kalash, PaisleyCorner, ShubhBanner, Toran } from './festive-motifs';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Flower({
  className = '',
  spin = false,
  duration = 32,
}: {
  className?: string;
  spin?: boolean;
  duration?: number;
}) {
  const id = useId();
  return (
    <svg
      className={`${className} ${spin ? 'css-spin-cw' : ''}`}
      {...(spin ? { style: { animationDuration: `${duration}s` } } : {})}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-core`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.38" />
          <stop offset="65%" stopColor="currentColor" stopOpacity="0.1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="46" fill={`url(#${id}-core)`} />
      <g stroke="currentColor" strokeWidth="1.25">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={`outer-${i}`}
            d="M60 12 C69 24 70 40 60 52 C50 40 51 24 60 12 Z"
            fill="currentColor"
            fillOpacity="0.06"
            transform={`rotate(${i * 30} 60 60)`}
          />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={`inner-${i}`}
            d="M60 22 C66 32 66 43 60 50 C54 43 54 32 60 22 Z"
            transform={`rotate(${i * 30 + 15} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="14" strokeWidth="1.3" />
        <circle cx="60" cy="60" r="9.5" strokeDasharray="2 2.5" strokeWidth="1" />
        <circle cx="60" cy="60" r="4.5" fill="currentColor" fillOpacity="0.7" />
        {Array.from({ length: 12 }, (_, i) => (
          <circle
            key={`dot-${i}`}
            cx="60"
            cy="7"
            r="1.7"
            fill="currentColor"
            stroke="none"
            transform={`rotate(${i * 30} 60 60)`}
          />
        ))}
      </g>
    </svg>
  );
}

export function MandalaHalo({
  className = '',
  size = 540,
}: {
  className?: string;
  size?: number;
}) {
  const id = useId();
  return (
    <div className={`mandala-halo ${className}`} aria-hidden="true">
      <svg
        width={size}
        height={size}
        viewBox="0 0 400 400"
        fill="none"
        className="mandala-ring-outer css-spin-cw"
      >
        <defs>
          <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.9" />
            <stop offset="50%" stopColor="var(--gold-light)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <g stroke={`url(#${id}-gold)`}>
          <circle cx="200" cy="200" r="192" strokeWidth="0.9" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="181" strokeWidth="1.2" />
          <circle cx="200" cy="200" r="154" strokeWidth="0.8" />
          {Array.from({ length: 24 }, (_, i) => (
            <path
              key={`arch-${i}`}
              d="M200 18 Q214 34 200 50 Q186 34 200 18 Z"
              fill="var(--gold)"
              fillOpacity="0.06"
              strokeWidth="1"
              transform={`rotate(${i * 15} 200 200)`}
            />
          ))}
          {Array.from({ length: 24 }, (_, i) => (
            <circle
              key={`bead-${i}`}
              cx="200"
              cy="12"
              r="2.4"
              fill="var(--gold)"
              fillOpacity="0.65"
              stroke="none"
              transform={`rotate(${i * 15 + 7.5} 200 200)`}
            />
          ))}
        </g>
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 400 400"
        fill="none"
        className="mandala-ring-inner css-spin-ccw"
      >
        <g stroke="var(--gold)">
          <circle cx="200" cy="200" r="138" strokeWidth="1" strokeDasharray="2 4" opacity="0.7" />
          <circle cx="200" cy="200" r="106" strokeWidth="1.1" opacity="0.6" />
          {Array.from({ length: 16 }, (_, i) => (
            <path
              key={`lotus-${i}`}
              d="M200 62 C219 86 218 118 200 136 C182 118 181 86 200 62 Z"
              fill="var(--primary)"
              fillOpacity="0.045"
              strokeWidth="1.05"
              opacity="0.78"
              transform={`rotate(${i * 22.5} 200 200)`}
            />
          ))}
          {Array.from({ length: 16 }, (_, i) => (
            <path
              key={`tip-${i}`}
              d="M200 76 L204 88 L200 94 L196 88 Z"
              fill="var(--gold)"
              fillOpacity="0.38"
              stroke="none"
              transform={`rotate(${i * 22.5} 200 200)`}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

export function RoyalCrest({
  size = 'md',
  className = '',
  light = false,
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  light?: boolean;
}) {
  const reduced = useReducedMotion();
  const id = useId();
  const dims = size === 'sm' ? 46 : size === 'lg' ? 128 : 82;
  const strokeColor = light ? 'var(--gold-light)' : 'var(--gold)';
  const letterColor = light ? 'var(--ivory)' : 'var(--primary)';

  return (
    <span
      className={`royal-crest royal-crest-${size} ${light ? 'is-light' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg width={dims} height={dims} viewBox="0 0 120 120" fill="none">
        <defs>
          <linearGradient id={`${id}-foil`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={light ? '#F5DE9B' : '#B97B18'} />
            <stop offset="50%" stopColor={light ? '#FFF1C7' : '#E7BA4C'} />
            <stop offset="100%" stopColor={light ? '#C9962B' : '#8C5910'} />
          </linearGradient>
        </defs>
        <g className="crest-petal-ring">
          <circle
            cx="60"
            cy="60"
            r="53"
            stroke={`url(#${id}-foil)`}
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={`c-p-${i}`}
              d="M60 4 C64 11 64 16 60 20 C56 16 56 11 60 4 Z"
              fill={`url(#${id}-foil)`}
              fillOpacity={light ? '0.68' : '0.42'}
              transform={`rotate(${i * 30} 60 60)`}
            />
          ))}
        </g>
        <motion.circle
          cx="60"
          cy="60"
          r="42"
          stroke={`url(#${id}-foil)`}
          strokeWidth="1.6"
          initial={reduced ? false : { pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: EASE_OUT }}
        />
        <circle cx="60" cy="60" r="37.5" stroke={strokeColor} strokeWidth="0.7" opacity="0.7" />
        <path
          d="M44 26 Q60 17 76 26 Q68 30 60 27 Q52 30 44 26 Z"
          fill={`url(#${id}-foil)`}
          opacity="0.85"
        />
        <circle cx="60" cy="95" r="2.2" fill={`url(#${id}-foil)`} />
        <path d="M51 95 H56 M64 95 H69" stroke={strokeColor} strokeWidth="0.9" />
      </svg>
      <span className="royal-crest-monogram" style={{ color: letterColor }}>
        <span>S</span>
        <i style={{ color: light ? 'var(--gold-light)' : 'var(--gold)' }}>&amp;</i>
        <span>H</span>
      </span>
    </span>
  );
}

export function Divider({ light = false }: { light?: boolean }) {
  return (
    <div className={`ornament-divider ${light ? 'is-light' : ''}`}>
      <span />
      <svg width="24" height="12" viewBox="0 0 24 12" fill="none" aria-hidden="true">
        <path d="M0 6 Q8 1 12 6 Q16 11 24 6" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="12" cy="6" r="1.8" fill="currentColor" />
      </svg>
      <Flower spin duration={28} />
      <svg width="24" height="12" viewBox="0 0 24 12" fill="none" aria-hidden="true">
        <path d="M0 6 Q8 11 12 6 Q16 1 24 6" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="12" cy="6" r="1.8" fill="currentColor" />
      </svg>
      <span />
    </div>
  );
}
