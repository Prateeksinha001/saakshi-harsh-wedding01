import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, CalendarDays, Heart } from 'lucide-react';
import photo2 from '@/assets/photo2.asset.json';
import {
  Diya,
  Flower,
  MandalaHalo,
  PaisleyCorner,
  ShubhBanner,
  Toran,
} from './ornaments';
import {
  AnimatedDigit,
  GradientText,
  MagneticButton,
  PetalShower,
  ShinyText,
  SplitText,
  TiltedCard,
} from './animations';

export function WeddingHero({
  hindi,
  petals,
  hydrated,
  remaining,
}: {
  hindi: boolean;
  petals: boolean;
  hydrated: boolean;
  remaining: number[];
}) {
  const reduced = useReducedMotion();
  const t = (en: string, hi: string) => (hindi ? hi : en);

  return (
    <section id="home" className="hero">
      <div className="hero-bg-layer" aria-hidden="true">
        <div className="hero-bg-photo" />
        <div className="hero-bg-veil" />
        <div className="hero-mandala-wrap">
          <MandalaHalo size={660} />
        </div>
      </div>
      <Toran />
      <PetalShower enabled={petals} />

      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <ShubhBanner text="|| श्री गणेशाय नमः ||" />
          <div className="hero-intro">
            <span />
            {t(
              'WITH FULL HEARTS & THE BLESSINGS OF OUR FAMILIES',
              'परिवार के आशीर्वाद एवं स्नेह के साथ',
            )}
            <span />
          </div>
          <h1>
            <span className="name-line">
              <SplitText
                key={hindi ? 's-hi' : 's-en'}
                text={t('Saakshi', 'साक्षी')}
                delay={0.18}
                step={0.068}
              />
            </span>
            <motion.span
              className="ampersand"
              initial={reduced ? false : { opacity: 0, scale: 0.6, rotate: -18 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.45, duration: 0.7, type: 'spring', stiffness: 200 }}
            >
              <GradientText>&amp;</GradientText>
            </motion.span>
            <span className="name-line">
              <SplitText
                key={hindi ? 'h-hi' : 'h-en'}
                text={t('Harsh', 'हर्ष')}
                delay={0.42}
                step={0.075}
              />
            </span>
          </h1>
          <p className="hindi-invite">
            <ShinyText>शुभ विवाह • स्नेह निमंत्रण</ShinyText>
          </p>
          <p className="hero-description">
            {t(
              'Two hearts. Two families. A lifetime of togetherness.',
              'दो दिल। दो परिवार। जीवन भर का साथ।',
            )}
            <br />
            {t(
              'We invite you to be a part of our forever.',
              'हमारे जीवन की नई शुरुआत में आपका स्नेहिल स्वागत है।',
            )}
          </p>
          <div className="hero-date">
            <CalendarDays size={16} />
            <span>{t('January 22 – 24, 2027', '22 – 24 जनवरी 2027')}</span>
            <i />
            <span>{t('Katihar & Purnia, Bihar', 'कटिहार एवं पूर्णिया, बिहार')}</span>
          </div>
          <div className="hero-buttons">
            <MagneticButton href="#celebrations" className="button primary button-shimmer">
              {t('Explore the celebrations', 'समारोह देखें')}
              <ArrowDown size={16} />
            </MagneticButton>
            <MagneticButton href="#rsvp" className="button text-button">
              {t('Count me in', 'मैं जरूर आऊँगा / आऊँगी')}
              <Heart size={15} />
            </MagneticButton>
          </div>
          <div className="hero-footnote">
            <span />
            {t(
              'A CELEBRATION ROOTED IN TRADITION, WRAPPED IN LOVE',
              'परंपरा से जुड़ा, प्यार से सजा उत्सव',
            )}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-arch-halo" aria-hidden="true">
            <MandalaHalo size={430} />
          </div>
          <Flower className="hero-flower flower-top" spin duration={36} />
          <TiltedCard maxTilt={5} className="hero-arch-tilt">
            <div className="photo-arch">
              <PaisleyCorner position="tl" className="arch-corner" />
              <PaisleyCorner position="tr" className="arch-corner" />
              <img
                src={photo2.url}
                alt="Saakshi leaning lovingly on Harsh’s shoulder"
                fetchPriority="high"
              />
              <div className="photo-arch-gradient" aria-hidden="true" />
              <div className="photo-caption">a lifetime, with you.</div>
            </div>
          </TiltedCard>
          <div className="photo-stamp stamp-float">
            <Heart size={16} />
            <span>
              24 JAN
              <br />
              <strong>2027</strong>
            </span>
          </div>
          <Diya className="hero-diya hero-diya-left" size={48} />
          <Flower className="hero-flower flower-bottom" spin duration={42} />
          <span className="vertical-note">OUR FOREVER BEGINS HERE</span>
        </motion.div>
      </div>

      <div className="hero-bottom">
        <div className="forever-note">
          <Flower spin duration={40} />
          <div>
            <span>{t('THE COUNTDOWN TO FOREVER', 'हमेशा के साथ की उलटी गिनती')}</span>
            <p>{t('Every moment brings us closer.', 'हर पल हमें और करीब लाता है।')}</p>
          </div>
        </div>
        <div className="countdown" aria-label="Countdown to wedding">
          {remaining.map((value, i) => (
            <div key={i}>
              <AnimatedDigit value={value} hydrated={hydrated} />
              <span>
                {hindi
                  ? ['दिन', 'घंटे', 'मिनट', 'सेकंड'][i]
                  : ['DAYS', 'HOURS', 'MINUTES', 'SECONDS'][i]}
              </span>
            </div>
          ))}
        </div>
        <a className="scroll-hint" href="#our-story">
          {t('Scroll to our story', 'हमारी कहानी पढ़ें')}
          <span className="arrow-bob" style={{ display: 'inline-flex' }}>
            <ArrowDown size={17} />
          </span>
        </a>
      </div>
    </section>
  );
}
