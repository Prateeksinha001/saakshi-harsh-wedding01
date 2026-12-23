import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const SPRING_SOFT = { stiffness: 190, damping: 24, mass: 0.7 };
const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

function splitGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }
  return Array.from(text);
}

/**
 * ReactBits-inspired SplitText with Devanagari-safe grapheme segmentation.
 */
export function SplitText({
  text,
  delay = 0,
  step = 0.055,
  className = '',
}: {
  text: string;
  delay?: number;
  step?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const segments = useMemo(() => splitGraphemes(text), [text]);

  return (
    <span className={`rb-split-text ${className}`} aria-label={text}>
      {segments.map((char, index) => (
        <motion.span
          key={`${text}-${index}-${char}`}
          aria-hidden="true"
          className="rb-split-char"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.62,
            delay: delay + index * step,
            ease: EASE_LUXURY,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * ReactBits-inspired BlurText reveal triggered on scroll.
 */
export function BlurText({
  text,
  className = '',
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const lines = useMemo(() => text.split('\n'), [text]);

  return (
    <span className={`rb-blur-text ${className}`}>
      {lines.map((line, lineIdx) => (
        <span key={`line-${lineIdx}`} className="rb-blur-line">
          {line.split(' ').map((word, wordIdx) => (
            <motion.span
              key={`word-${lineIdx}-${wordIdx}`}
              className="rb-blur-word"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.5,
                delay: delay + (lineIdx * 3 + wordIdx) * 0.04,
                ease: EASE_LUXURY,
              }}
            >
              {word}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  );
}

/**
 * ReactBits-inspired ShinyText sweep with metallic gold-foil sheen.
 */
export function ShinyText({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={`rb-shiny-text ${className}`}>{children}</span>;
}

/**
 * ReactBits-inspired GradientText flowing through sindoor, saffron, and gold.
 */
export function GradientText({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={`rb-gradient-text ${className}`}>{children}</span>;
}

/**
 * ReactBits-inspired SpotlightCard with golden cursor-tracking glow.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(217, 155, 38, 0.2)',
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    ref.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    ref.current.style.setProperty('--spot-color', spotlightColor);
  }

  return (
    <div ref={ref} className={`rb-spotlight-card ${className}`} onMouseMove={handleMove}>
      {children}
    </div>
  );
}

/**
 * ReactBits + Motion.dev 3D TiltedCard with soft specular shimmer.
 */
export function TiltedCard({
  children,
  className = '',
  maxTilt = 6,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [maxTilt, -maxTilt]), SPRING_SOFT);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-maxTilt, maxTilt]), SPRING_SOFT);

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((event.clientX - rect.left) / rect.width - 0.5);
    rawY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className={`rb-tilted-card ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...(reduced
        ? {}
        : {
            style: {
              rotateX,
              rotateY,
              transformPerspective: 950,
            },
          })}
    >
      {children}
    </motion.div>
  );
}

/**
 * Motion.dev MagneticButton with subtle elastic pull toward cursor.
 */
export function MagneticButton({
  children,
  className = '',
  href,
  target,
  rel,
  strength = 0.22,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  strength?: number;
}) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20 });
  const sy = useSpring(y, { stiffness: 260, damping: 20 });

  function onMove(event: MouseEvent<HTMLElement>) {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  if (href) {
    return (
      <motion.a
        href={href}
        {...(target ? { target } : {})}
        {...(rel ? { rel } : {})}
        className={className}
        {...(reduced ? {} : { style: { x: sx, y: sy }, whileTap: { scale: 0.97 } })}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.div
      className={className}
      {...(reduced ? {} : { style: { x: sx, y: sy } })}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

/**
 * Motion.dev animated odometer roll for countdown digits.
 */
export function AnimatedDigit({ value, hydrated }: { value: number; hydrated: boolean }) {
  const reduced = useReducedMotion();
  const display = hydrated ? String(value).padStart(2, '0') : '—';

  return (
    <span className="countdown-roll">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.strong
          key={display}
          initial={reduced ? false : { y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          {...(reduced ? {} : { exit: { y: 12, opacity: 0 } })}
          transition={{ duration: 0.28, ease: EASE_LUXURY }}
        >
          {display}
        </motion.strong>
      </AnimatePresence>
    </span>
  );
}

/**
 * Motion.dev scroll-progress golden zari ribbon below navbar.
 */
export function ScrollProgressGarland() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <div className="scroll-garland" aria-hidden="true">
      <motion.div className="scroll-garland-bar" style={{ scaleX }} />
    </div>
  );
}

/**
 * Standardized Framer Motion / Motion.dev scroll reveal container.
 */
export function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.58, delay, ease: EASE_LUXURY }}
    >
      {children}
    </motion.div>
  );
}

interface SparkBurst {
  id: number;
  x: number;
  y: number;
}

/**
 * ReactBits-inspired ClickSpark emitting delicate golden marigold rays on tap/click.
 */
export function ClickSparkLayer({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [bursts, setBursts] = useState<SparkBurst[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    if (!bursts.length) return;
    const timer = window.setTimeout(() => {
      setBursts((prev) => prev.slice(1));
    }, 650);
    return () => window.clearTimeout(timer);
  }, [bursts]);

  function handleClick(event: MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const target = event.target;
    if (target instanceof HTMLElement && target.closest('input, textarea, select, iframe')) {
      return;
    }
    const id = nextId.current++;
    setBursts((prev) => [...prev.slice(-4), { id, x: event.clientX, y: event.clientY }]);
  }

  return (
    <div onClick={handleClick} className="click-spark-root">
      {children}
      {!reduced && (
        <div className="click-spark-overlay" aria-hidden="true">
          <AnimatePresence>
            {bursts.map((burst) => (
              <div
                key={burst.id}
                className="spark-burst"
                style={{ left: burst.x, top: burst.y }}
              >
                {Array.from({ length: 8 }, (_, i) => {
                  const angle = (i * Math.PI) / 4;
                  const dist = 28 + (i % 2) * 10;
                  return (
                    <motion.span
                      key={i}
                      className={i % 2 === 0 ? 'spark-ray gold' : 'spark-ray crimson'}
                      initial={{ x: 0, y: 0, scale: 1, opacity: 0.95 }}
                      animate={{
                        x: Math.cos(angle) * dist,
                        y: Math.sin(angle) * dist,
                        scale: 0.15,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.58, ease: 'easeOut' }}
                    />
                  );
                })}
              </div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

/**
 * Enhanced falling marigold, rose & jasmine petal shower (deterministic layout).
 */
export function PetalShower({ enabled }: { enabled: boolean }) {
  const reduced = useReducedMotion();
  if (!enabled || reduced) return null;

  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => {
        const left = ((i * 23 + 6) % 90) + 4;
        const duration = 12 + (i % 4) * 2.2;
        const delay = (i * 1.4) % 9;
        const size = 6 + (i % 3) * 2.2;
        const variant = i % 3 === 0 ? 'petal-rose' : i % 3 === 1 ? 'petal-marigold' : 'petal-gold';
        return (
          <i
            key={i}
            className={variant}
            style={{
              left: `${left}%`,
              width: `${size}px`,
              height: `${size * 1.55}px`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        );
      })}
    </div>
  );
}

/**
 * Pure CSS GPU-composited floating lantern/diya motes for royal maroon sections.
 */
export function FloatingMotes({ count = 10 }: { count?: number }) {
  const reduced = useReducedMotion();
  if (reduced) return null;
  const total = Math.min(count, 10);

  return (
    <div className="floating-motes" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => {
        const left = ((i * 29 + 7) % 92) + 4;
        const top = ((i * 37 + 11) % 82) + 9;
        const size = 3.5 + (i % 3) * 1.8;
        return (
          <span
            key={i}
            className="mote"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              animationDelay: `${(i * 0.6) % 4}s`,
              animationDuration: `${5 + (i % 4) * 1.1}s`,
            }}
          />
        );
      })}
    </div>
  );
}
