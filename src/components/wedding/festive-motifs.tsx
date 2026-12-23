import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Toran({
  className = '',
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  const id = useId();
  return (
    <svg
      className={`toran ${inverted ? 'toran-inverted' : ''} ${className}`}
      viewBox="0 0 1440 104"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-cord`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--gold)" />
          <stop offset="50%" stopColor="var(--gold-light)" />
          <stop offset="100%" stopColor="var(--gold)" />
        </linearGradient>
        <radialGradient id={`${id}-genda`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFE17D" />
          <stop offset="55%" stopColor="#F4A11A" />
          <stop offset="100%" stopColor="#CE650E" />
        </radialGradient>
        <radialGradient id={`${id}-orange`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFD27A" />
          <stop offset="55%" stopColor="#EB7417" />
          <stop offset="100%" stopColor="#B83B0A" />
        </radialGradient>
      </defs>
      <path
        d="M0 8 Q120 74 240 8 Q360 74 480 8 Q600 74 720 8 Q840 74 960 8 Q1080 74 1200 8 Q1320 74 1440 8"
        fill="none"
        stroke={`url(#${id}-cord)`}
        strokeWidth="3.2"
      />
      <path
        d="M0 12 Q120 78 240 12 Q360 78 480 12 Q600 78 720 12 Q840 78 960 12 Q1080 78 1200 12 Q1320 78 1440 12"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1.1"
        strokeDasharray="4 4"
        opacity="0.7"
      />
      <g className="toran-sway-layer">
        {Array.from({ length: 6 }, (_, k) => {
          const bellX = 120 + k * 240;
          return (
            <g key={`bell-${k}`} transform={`translate(${bellX} 41)`}>
              <line x1="0" y1="0" x2="0" y2="17" stroke="var(--gold)" strokeWidth="1.5" />
              <circle cx="0" cy="12" r="3.4" fill="#FFF9EC" stroke="var(--gold)" strokeWidth="0.6" />
              <path
                d="M-8 31 Q-7 17 0 16 Q7 17 8 31 Z"
                fill={`url(#${id}-cord)`}
                stroke="#8D5810"
                strokeWidth="0.6"
              />
              <circle cx="0" cy="33" r="2.7" fill="#8D5810" />
              <path d="M-2 36 L0 48 L2 36 Z" fill="var(--primary)" />
              <circle cx="0" cy="49" r="3" fill="var(--gold-light)" />
            </g>
          );
        })}
      </g>
      {Array.from({ length: 61 }, (_, i) => {
        const x = i * 24;
        const wave = Math.sin(((i % 10) * Math.PI) / 10);
        const y = 8 + 31 * wave;
        const isStrand = i % 3 === 0;
        const isJasmine = i % 5 === 0 && i % 3 !== 0;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path
              d="M0 0 Q-14 13 0 36 Q13 13 0 0"
              fill="var(--leaf)"
              opacity={i % 2 === 0 ? '0.96' : '0.84'}
            />
            <path d="M0 2V29" stroke="#B7CE9B" strokeWidth="0.7" opacity="0.75" />
            {isStrand && (
              <g transform="translate(0 4)">
                <circle cy="5" r="7.2" fill={`url(#${id}-genda)`} />
                <circle cy="15" r="6.8" fill={`url(#${id}-orange)`} />
                <circle cy="24" r="6.2" fill={`url(#${id}-genda)`} />
                <circle cy="33" r="5.2" fill="#FFF8EC" stroke="var(--gold)" strokeWidth="0.5" />
                <path d="M-3 37 L0 48 L3 37 Z" fill="var(--primary)" opacity="0.9" />
                <circle cy="49" r="2.6" fill={`url(#${id}-orange)`} />
              </g>
            )}
            {isJasmine && (
              <g transform="translate(0 5)">
                <circle cy="4" r="4.5" fill="#FFFDF8" stroke="#E8DEC6" strokeWidth="0.6" />
                <circle cy="12" r="4.2" fill="#FFF8EA" stroke="#E8DEC6" strokeWidth="0.6" />
                <circle cy="20" r="4.8" fill={`url(#${id}-genda)`} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function Kalash({ className = '' }: { className?: string }) {
  const reduced = useReducedMotion();
  const id = useId();
  return (
    <motion.svg
      className={`kalash-svg ${className}`}
      viewBox="0 0 140 160"
      fill="none"
      aria-hidden="true"
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
    >
      <defs>
        <radialGradient id={`${id}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="var(--gold-light)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-pot`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5D782" />
          <stop offset="48%" stopColor="#D3982E" />
          <stop offset="100%" stopColor="#9A6010" />
        </linearGradient>
      </defs>
      <circle cx="70" cy="84" r="64" fill={`url(#${id}-aura)`} />
      <g stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M70 72 C53 49 54 24 70 10 C86 24 87 49 70 72 Z"
          fill="var(--leaf)"
          fillOpacity="0.22"
          stroke="var(--leaf)"
        />
        <path
          d="M66 71 C31 66 24 41 28 30 C49 34 60 48 66 71 Z"
          fill="var(--leaf)"
          fillOpacity="0.2"
          stroke="var(--leaf)"
        />
        <path
          d="M74 71 C109 66 116 41 112 30 C91 34 80 48 74 71 Z"
          fill="var(--leaf)"
          fillOpacity="0.2"
          stroke="var(--leaf)"
        />
        <path
          d="M62 72 C39 58 40 24 45 14 C60 28 65 46 62 72 Z"
          fill="var(--leaf)"
          fillOpacity="0.16"
          stroke="var(--leaf)"
        />
        <path
          d="M78 72 C101 58 100 24 95 14 C80 28 75 46 78 72 Z"
          fill="var(--leaf)"
          fillOpacity="0.16"
          stroke="var(--leaf)"
        />
        <ellipse
          cx="70"
          cy="60"
          rx="14"
          ry="18"
          fill="#8C5327"
          fillOpacity="0.28"
          stroke="#8C5327"
        />
        <path d="M62 56 Q70 50 78 56" stroke="var(--primary)" strokeWidth="1.6" />
        <circle cx="70" cy="52" r="2.2" fill="var(--primary)" stroke="none" />
        <path d="M47 72 H93 V80 H47 Z" fill={`url(#${id}-pot)`} fillOpacity="0.32" />
        <path
          d="M50 80 C18 99 27 139 70 144 C113 139 122 99 90 80 Z"
          fill={`url(#${id}-pot)`}
          fillOpacity="0.25"
        />
        <path d="M35 103 Q70 113 105 103" stroke="var(--primary)" strokeWidth="1.4" />
        <path
          d="M34 110 Q70 120 106 110"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeDasharray="3 3"
        />
        <path
          d="M70 96 L79 109 L70 122 L61 109 Z"
          fill="var(--primary)"
          fillOpacity="0.22"
          stroke="var(--primary)"
        />
        <circle cx="70" cy="109" r="3" fill="var(--primary)" stroke="none" />
        <circle cx="52" cy="122" r="2" fill="var(--primary)" stroke="none" />
        <circle cx="88" cy="122" r="2" fill="var(--primary)" stroke="none" />
        <path d="M53 144 V152 H87 V144" fill={`url(#${id}-pot)`} fillOpacity="0.3" />
      </g>
    </motion.svg>
  );
}

export function Diya({
  className = '',
  size = 56,
}: {
  className?: string;
  size?: number;
}) {
  const id = useId();
  return (
    <svg
      className={`diya-svg ${className}`}
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="38%" r="52%">
          <stop offset="0%" stopColor="#FFE98A" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#F5A124" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#F5A124" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-flame`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#E65100" />
          <stop offset="50%" stopColor="#FFB300" />
          <stop offset="100%" stopColor="#FFF8D2" />
        </linearGradient>
        <linearGradient id={`${id}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5D376" />
          <stop offset="55%" stopColor="#C88A1E" />
          <stop offset="100%" stopColor="#7C4E0B" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="30" r="28" fill={`url(#${id}-glow)`} className="diya-glow-pulse" />
      <path
        d="M40 12 C48 24 49 34 40 39 C31 34 32 24 40 12 Z"
        fill={`url(#${id}-flame)`}
        className="diya-flame-flicker"
      />
      <path d="M40 22 C43.5 28 43.5 34 40 37 C36.5 34 36.5 28 40 22 Z" fill="#FFFDF0" opacity="0.92" />
      <path
        d="M14 45 Q28 42 40 42 Q52 42 66 45 Q62 63 40 65 Q18 63 14 45 Z"
        fill={`url(#${id}-brass)`}
        stroke="#7A4C09"
        strokeWidth="1"
      />
      <path d="M18 48 Q40 53 62 48" stroke="#FCE59F" strokeWidth="1" opacity="0.8" />
      <path
        d="M24 55 Q40 60 56 55"
        stroke="#8C1D18"
        strokeWidth="1.2"
        strokeDasharray="2 2.5"
        opacity="0.8"
      />
      <path d="M31 65 Q40 69 49 65" stroke="#7A4C09" strokeWidth="1.5" />
    </svg>
  );
}

export function ShubhBanner({ text }: { text: string }) {
  return (
    <div className="shubh-banner">
      <svg width="26" height="14" viewBox="0 0 28 14" fill="none" aria-hidden="true">
        <path
          d="M2 7 H16 M16 7 C19 2 24 2 26 7 C24 12 19 12 16 7 Z"
          stroke="var(--gold)"
          strokeWidth="1.2"
        />
        <circle cx="21" cy="7" r="1.8" fill="var(--primary)" />
      </svg>
      <span>{text}</span>
      <svg width="26" height="14" viewBox="0 0 28 14" fill="none" aria-hidden="true">
        <path
          d="M26 7 H12 M12 7 C9 2 4 2 2 7 C4 12 9 12 12 7 Z"
          stroke="var(--gold)"
          strokeWidth="1.2"
        />
        <circle cx="7" cy="7" r="1.8" fill="var(--primary)" />
      </svg>
    </div>
  );
}

export function PaisleyCorner({
  className = '',
  position,
}: {
  className?: string;
  position: 'tl' | 'tr' | 'bl' | 'br';
}) {
  const rotate =
    position === 'tr'
      ? 'scale(-1, 1)'
      : position === 'bl'
        ? 'scale(1, -1)'
        : position === 'br'
          ? 'scale(-1, -1)'
          : '';
  return (
    <svg
      className={`paisley-corner paisley-${position} ${className}`}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      style={{ transform: rotate }}
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M6 88 V22 Q6 6 22 6 H88" opacity="0.72" />
        <path d="M12 72 V26 Q12 12 26 12 H72" opacity="0.45" />
        <path
          d="M20 20 C36 16 46 28 38 40 C30 50 18 40 20 20 Z"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <circle cx="28" cy="28" r="3" fill="currentColor" fillOpacity="0.55" stroke="none" />
        <path d="M44 10 Q52 18 62 12" opacity="0.65" />
        <path d="M10 44 Q18 52 12 62" opacity="0.65" />
        <circle cx="68" cy="12" r="2.2" fill="var(--primary)" stroke="none" opacity="0.7" />
        <circle cx="12" cy="68" r="2.2" fill="var(--primary)" stroke="none" opacity="0.7" />
      </g>
    </svg>
  );
}
