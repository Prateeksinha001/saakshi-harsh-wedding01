import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Heart, Menu, Sparkles, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Diya, Divider, Flower, RoyalCrest, Toran } from '@/components/wedding/ornaments';
import {
  ClickSparkLayer,
  FloatingMotes,
  MagneticButton,
  ScrollProgressGarland,
  ShinyText,
} from '@/components/wedding/animations';
import { WeddingHero } from '@/components/wedding/hero';
import {
  CelebrationsSection,
  FamiliesSection,
  RitualsSection,
  VenueSection,
  WelcomeSection,
} from '@/components/wedding/sections';
import { MusicDock } from '@/components/wedding/music';
import { Gallery } from '@/components/wedding/gallery';
import { RSVPForm } from '@/components/wedding/rsvp';
import { countdown } from '@/lib/wedding';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Saakshi & Harsh · A Celebration of Love | January 2027' },
      {
        name: 'description',
        content:
          'With love, The Sinha Family invites you to celebrate Saakshi & Harsh’s wedding, January 22–24, 2027 in Katihar & Purnia, Bihar.',
      },
      { property: 'og:title', content: 'Saakshi & Harsh · You’re invited' },
      {
        property: 'og:description',
        content:
          'Three days of love, traditions and togetherness. January 22–24, 2027 · Katihar & Purnia, Bihar.',
      },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: WeddingInvitation,
});

const navigation = [
  { id: 'our-story', en: 'Our Story', hi: 'हमारी कहानी' },
  { id: 'celebrations', en: 'Celebrations', hi: 'समारोह' },
  { id: 'families', en: 'Our Families', hi: 'हमारे परिवार' },
  { id: 'gallery', en: 'Gallery', hi: 'तस्वीरें' },
  { id: 'venue', en: 'Venue', hi: 'शुभ स्थल' },
];

function WeddingInvitation() {
  const [hindi, setHindi] = useState(false);
  const [menu, setMenu] = useState(false);
  const [playRequest, setPlayRequest] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [remaining, setRemaining] = useState([0, 0, 0, 0]);
  const [ritual, setRitual] = useState<number | null>(0);
  const [petals, setPetals] = useState(true);
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const timeline = useRef<HTMLDivElement>(null);
  const t = (en: string, hi: string) => (hindi ? hi : en);

  useEffect(() => {
    setHydrated(true);
    const update = () => setRemaining(countdown(Date.now()));
    update();
    const id = window.setInterval(update, 1000);
    
    // Trigger music autoplay after small delay
    const musicTimer = setTimeout(() => {
      setPlayRequest((n) => n + 1);
    }, 1500);
    
    return () => {
      window.clearInterval(id);
      clearTimeout(musicTimer);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = hindi ? 'hi' : 'en';
  }, [hindi]);

  // Lightweight GPU-only GSAP ScrollTrigger choreography (1:1 scrub, no lag)
  useEffect(() => {
    if (reduced || !rootRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const context = gsap.context(() => {
      gsap.to('.hero-bg-photo', {
        yPercent: 9,
        force3D: true,
        ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.fromTo(
        '.timeline-vine',
        { scaleY: 0 },
        {
          scaleY: 1,
          force3D: true,
          ease: 'none',
          scrollTrigger: { trigger: timeline.current, start: 'top 82%', end: 'bottom 58%', scrub: true },
        },
      );
    }, rootRef);

    return () => context.revert();
  }, [reduced]);

  return (
    <ClickSparkLayer>
      <div ref={rootRef} className={hindi ? 'invitation is-hindi' : 'invitation'}>
        <header className="navbar">
          <a className="brand" href="#home" aria-label="Saakshi and Harsh home">
            <RoyalCrest size="sm" />
            <span className="brand-wordmark">
              <strong>
                S <i>&amp;</i> H
              </strong>
              <small>THE WEDDING</small>
            </span>
          </a>
          <nav aria-label="Main navigation" className={menu ? 'nav-links open' : 'nav-links'}>
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenu(false)}>
                {hindi ? item.hi : item.en}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="language"
              aria-label="Toggle English and Hindi"
              onClick={() => setHindi(!hindi)}
            >
              <span className={!hindi ? 'active' : ''}>ENG</span>
              <i>/</i>
              <span className={hindi ? 'active' : ''}>हिंदी</span>
            </button>
            <MagneticButton href="#rsvp" className="button primary nav-rsvp">
              {t('RSVP', 'जवाब दें')}
              <ArrowUpRight size={14} />
            </MagneticButton>
            <button
              className="mobile-menu"
              aria-label={menu ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
          <ScrollProgressGarland />
        </header>

        <main>
          <WeddingHero
            hindi={hindi}
            petals={petals}
            hydrated={hydrated}
            remaining={remaining}
          />

          <div className="festive-strip" aria-hidden="true">
            <div className="festive-track">
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i}>
                  स्नेह निमंत्रण <Flower spin duration={18} /> शुभ विवाह{' '}
                  <Flower spin duration={18} /> साक्षी संग हर्ष{' '}
                  <Sparkles size={14} className="strip-spark" /> मंगल उत्सव{' '}
                  <Flower spin duration={18} />
                </span>
              ))}
            </div>
          </div>

          <WelcomeSection hindi={hindi} />
          <CelebrationsSection hindi={hindi} timelineRef={timeline} />
          <FamiliesSection hindi={hindi} />
          <Gallery hindi={hindi} />
          <RitualsSection hindi={hindi} ritual={ritual} setRitual={setRitual} />
          <VenueSection hindi={hindi} />
          <RSVPForm hindi={hindi} />
        </main>

        <footer className="royal-footer">
          <FloatingMotes count={18} />
          <Toran inverted />
          <div className="footer-inner">
            <div className="footer-diya-row">
              <Diya size={58} />
              <RoyalCrest size="lg" light />
              <Diya size={58} />
            </div>
            <p className="footer-tagline">
              <ShinyText>
                {t('Two hearts. One beautiful beginning.', 'दो दिल। एक सुंदर शुरुआत।')}
              </ShinyText>
            </p>
            <span className="footer-meta">
              JANUARY 22 – 24, 2027 · KATIHAR &amp; PURNIA, BIHAR
            </span>
            <Divider light />
            <small>
              {t('Made with love, for the people we love.', 'प्यार से बनाया, अपनों के लिए।')}{' '}
              <Heart size={12} />
            </small>
            <p className="footer-credit">{t('Made by Prateek Sinha', 'निर्माता: प्रतीक सिन्हा')}</p>
            <button className="petal-toggle" onClick={() => setPetals(!petals)}>
              {petals ? t('Pause petals', 'पंखुड़ियाँ रोकें') : t('Resume petals', 'पंखुड़ियाँ चलाएँ')}
            </button>
          </div>
        </footer>

        <MusicDock />
      </div>
    </ClickSparkLayer>
  );
}
