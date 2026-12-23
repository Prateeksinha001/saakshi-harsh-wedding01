import { type RefObject } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarDays,
  Car,
  ChevronDown,
  Heart,
  Hotel,
  MapPin,
  Music2,
  Sun,
  TrainFront,
} from 'lucide-react';
import groom from '@/assets/groom.asset.json';
import bride from '@/assets/bride.asset.json';
import { downloadCalendar, events, mapsLink } from '@/lib/wedding';
import {
  Diya,
  Divider,
  Flower,
  Kalash,
  PaisleyCorner,
  RoyalCrest,
} from './ornaments';
import {
  BlurText,
  FloatingMotes,
  GradientText,
  MagneticButton,
  RevealOnScroll,
  SpotlightCard,
  TiltedCard,
} from './animations';

const rituals = [
  {
    title: 'Mehendi & Lok Geet',
    hi: 'मेहंदी एवं लोकगीत',
    text: 'Intricate henna adorns the bride’s hands as the family gathers for traditional folk songs. A joyful celebration of love, laughter, and the women who carry our stories.',
    hiText:
      'दुल्हन के हाथों पर मेहंदी सजती है और परिवार पारंपरिक लोकगीत गाता है। स्नेह, हँसी और हमारी संस्कृति का एक सुंदर उत्सव।',
  },
  {
    title: 'Haldi and Satyanarayan Puja',
    hi: 'हल्दी एवं सत्यनारायण पूजा',
    text: 'Family lovingly applies turmeric to the bride and groom, offering wishes for health, happiness, and an auspicious beginning, followed by the sacred Satyanarayan Puja for divine blessings. Wear yellow and bring your brightest smile.',
    hiText:
      'परिवार प्यार से दूल्हा-दुल्हन को हल्दी लगाता है और स्वास्थ्य, खुशी व शुभ शुरुआत की कामना करता है, जिसके साथ भगवान सत्यनारायण की पवित्र पूजा और आशीर्वाद होता है। पीले परिधान में अपनी मुस्कान साथ लाएँ।',
  },
  {
    title: 'Shadi & Gathbandhan',
    hi: 'शादी एवं गठबंधन',
    text: 'Before the sacred fire, a symbolic knot unites two lives. Seven steps and seven vows mark a promise of companionship, respect, and a lifetime of love.',
    hiText:
      'पवित्र अग्नि के समक्ष गठबंधन दो जीवन को जोड़ता है। सात फेरे और सात वचन साथ, सम्मान और जीवन भर के प्रेम का संकल्प हैं।',
  },
];

export function WelcomeSection({ hindi }: { hindi: boolean }) {
  const t = (en: string, hi: string) => (hindi ? hi : en);
  return (
    <section id="our-story" className="welcome section">
      <PaisleyCorner position="tl" className="section-corner" />
      <PaisleyCorner position="tr" className="section-corner" />
      <div className="welcome-side-motif welcome-left" aria-hidden="true">
        <Kalash className="welcome-kalash" />
        <Diya size={52} />
      </div>
      <div className="welcome-side-motif welcome-right" aria-hidden="true">
        <RoyalCrest size="md" />
        <Diya size={52} />
      </div>
      <RevealOnScroll className="welcome-inner">
        <span className="eyebrow">{t('A NOTE FROM OUR HEARTS', 'हमारे दिल से एक निमंत्रण')}</span>
        <h2>
          <BlurText
            text={t(
              'Some celebrations are a little more special.',
              'कुछ उत्सव बहुत खास होते हैं।',
            )}
          />
          <br />
          <em>
            <GradientText>{t('This one is ours.', 'यह उत्सव हमारा है।')}</GradientText>
          </em>
        </h2>
        <p>{t('Dear family and friends,', 'प्रिय परिवारजन एवं मित्रों,')}</p>
        <p>
          {t(
            'With immense joy and hearts full of gratitude, The Sinha Family invites you to Katihar to celebrate the wedding of Saakshi and Harsh. Come join us for three beautiful days of music, colours, sacred rituals, and the warmth of being together.',
            'अपार खुशी और कृतज्ञता के साथ, सिन्हा परिवार आपको साक्षी और हर्ष के शुभ विवाह में कटिहार आमंत्रित करता है। संगीत, रंगों, पवित्र रीति-रिवाजों और अपनों के साथ तीन सुंदर दिनों का आनंद लें।',
          )}
        </p>
        <p>
          {t(
            'Your presence, love, and blessings will turn our most cherished moments into memories we’ll carry for a lifetime.',
            'आपकी उपस्थिति, स्नेह और आशीर्वाद हमारे इन अनमोल पलों को जीवन भर की मधुर यादों में बदल देंगे।',
          )}
        </p>
        <div className="family-signature">
          {t('With love & warm regards,', 'स्नेह एवं शुभकामनाओं सहित,')}
          <strong>{t('The Sinha Family', 'सिन्हा परिवार')}</strong>
        </div>
        <Divider />
      </RevealOnScroll>
    </section>
  );
}

export function CelebrationsSection({
  hindi,
  timelineRef,
}: {
  hindi: boolean;
  timelineRef: RefObject<HTMLDivElement | null>;
}) {
  const t = (en: string, hi: string) => (hindi ? hi : en);
  return (
    <section id="celebrations" className="celebrations section">
      <RevealOnScroll className="section-heading">
        <span className="eyebrow">
          {t('THREE DAYS. A THOUSAND MEMORIES.', 'तीन दिन। हजारों यादें।')}
        </span>
        <h2>
          <BlurText text={t('Let the celebrations begin', 'शुरू हो उत्सव का रंग')} />
        </h2>
        <p>
          {t(
            'A little colour, a little music, and a whole lot of love.',
            'थोड़े रंग, थोड़ा संगीत और ढेर सारा प्यार।',
          )}
        </p>
      </RevealOnScroll>
      <div className="timeline" ref={timelineRef}>
        <div className="timeline-vine" aria-hidden="true" />
        {events.map((event, index) => (
          <div key={event.title} className="event-card-shell">
            <TiltedCard maxTilt={4}>
              <SpotlightCard
                className={`event-card ${event.color}`}
                spotlightColor={
                  index === 0
                    ? 'rgba(54, 78, 134, 0.16)'
                    : index === 1
                      ? 'rgba(232, 165, 32, 0.22)'
                      : 'rgba(166, 39, 36, 0.18)'
                }
              >
                <PaisleyCorner position="br" className="event-corner" />
                <div className="event-top">
                  <div className="event-icon">
                    <Flower className="event-icon-halo" spin duration={28} />
                    {index === 0 ? (
                      <Music2 size={26} />
                    ) : index === 1 ? (
                      <Sun size={27} />
                    ) : (
                      <Heart size={26} />
                    )}
                  </div>
                  <span className="event-day">
                    {event.day}
                    <small>JAN 2027</small>
                  </span>
                </div>
                <span className="event-kicker">
                  {t(
                    ['THE BEAUTIFUL BEGINNING', 'A LITTLE SUNSHINE', 'OUR FOREVER'][index] ?? '',
                    ['एक सुंदर शुरुआत', 'हल्दी एवं सत्यनारायण पूजा', 'जीवन भर का साथ'][index] ?? '',
                  )}
                </span>
                <h3>{hindi ? event.hi : event.title}</h3>
                {index === 2 && (
                  <span className="ceremony-subtitle">
                    {t('Wedding Ceremony', 'विवाह समारोह')}
                  </span>
                )}
                <p className="event-desc">{hindi ? event.descHi : event.desc}</p>
                <div className="event-details">
                  <p>
                    <CalendarDays size={15} />
                    {hindi ? event.dateHi : event.date}
                  </p>
                  <p>
                    <MapPin size={15} />
                    {hindi ? event.locationHi : event.location}
                  </p>
                </div>
                {event.code ? (
                  <span className="dress-code">
                    <i />
                    {t('Dress code:', 'परिधान:')}{' '}
                    <strong>{hindi ? event.codeHi : event.code}</strong>
                  </span>
                ) : (
                  <span className="blessings">
                    {t('Bring your love & blessings', 'अपना प्यार और आशीर्वाद लाएँ')}
                    <Heart size={12} />
                  </span>
                )}
                <div className="event-links">
                  <a target="_blank" rel="noreferrer" href={mapsLink(event.location)}>
                    {t('Directions', 'दिशा देखें')}
                    <ArrowUpRight size={14} />
                  </a>
                  <button onClick={() => downloadCalendar(index)}>
                    {t('Add to calendar', 'कैलेंडर में जोड़ें')}
                    <CalendarDays size={14} />
                  </button>
                </div>
              </SpotlightCard>
            </TiltedCard>
          </div>
        ))}
      </div>
      <RevealOnScroll className="celebration-note">
        <Flower spin duration={30} />
        <span>
          {t(
            'Come as family. Leave with a heart full of memories.',
            'परिवार बनकर आएँ। यादों से भरा दिल लेकर जाएँ।',
          )}
        </span>
        <Flower spin duration={30} />
      </RevealOnScroll>
    </section>
  );
}

export function FamiliesSection({ hindi }: { hindi: boolean }) {
  const t = (en: string, hi: string) => (hindi ? hi : en);
  return (
    <section id="families" className="families section">
      <RevealOnScroll className="section-heading">
        <span className="eyebrow">
          {t('TWO FAMILIES, ONE BEAUTIFUL BOND', 'दो परिवार, एक सुंदर बंधन')}
        </span>
        <h2>
          <BlurText text={t('The hearts behind our story', 'हमारी कहानी के अपने')} />
        </h2>
      </RevealOnScroll>
      <div className="family-grid">
        <div className="family-card-shell">
          <SpotlightCard className="family-card">
            <PaisleyCorner position="tr" className="card-corner" />
            <div className="family-portrait">
              <img src={bride.url} alt="Saakshi Sinha" loading="lazy" decoding="async" />
            </div>
            <div className="family-info">
              <span className="eyebrow">{t('THE SINHA FAMILY', 'सिन्हा परिवार')}</span>
              <h3>{t('Saakshi Sinha', 'साक्षी सिन्हा')}</h3>
              <span className="family-relation">{t('Beloved daughter of', 'सुपुत्री')}</span>
              <p>
                {t('Shri Rup Kumar Sinha', 'श्री रूप कुमार सिन्हा')}
                <br />
                &amp; {t('Smt. Neetu Sinha', 'श्रीमती नीतू सिन्हा')}
              </p>
              <p className="brother">{t('Brother: Prateek Sinha', 'भाई: प्रतीक सिन्हा')}</p>
              <p className="family-address">
                <MapPin size={14} />
                {t('Binodpur, Katihar, Bihar', 'बिनोदपुर, कटिहार, बिहार')}
              </p>
            </div>
          </SpotlightCard>
        </div>
        <div className="family-card-shell">
          <SpotlightCard className="family-card">
            <PaisleyCorner position="tr" className="card-corner" />
            <div className="family-portrait">
              <img src={groom.url} alt="Harsh Verma" loading="lazy" decoding="async" />
            </div>
            <div className="family-info">
              <span className="eyebrow">{t('THE VERMA FAMILY', 'वर्मा परिवार')}</span>
              <h3>{t('Harsh Verma', 'हर्ष वर्मा')}</h3>
              <span className="family-relation">{t('Beloved son of', 'सुपुत्र')}</span>
              <p>
                {t('Shri Anil Kumar Verma', 'श्री अनिल कुमार वर्मा')}
                <br />
                &amp; {t('Smt. Neelam Devi', 'श्रीमती नीलम देवी')}
              </p>
              <p className="family-address">
                <MapPin size={14} />
                {t(
                  'Shastri Nagar, Madhubani, Purnia, Bihar',
                  'शास्त्री नगर, मधुबनी, पूर्णिया, बिहार',
                )}
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

export function RitualsSection({
  hindi,
  ritual,
  setRitual,
}: {
  hindi: boolean;
  ritual: number | null;
  setRitual: (next: number | null) => void;
}) {
  const reduced = useReducedMotion();
  const t = (en: string, hi: string) => (hindi ? hi : en);
  return (
    <section className="ritual-section section">
      <FloatingMotes count={16} />
      <PaisleyCorner position="tl" className="section-corner light-corner" />
      <PaisleyCorner position="br" className="section-corner light-corner" />
      <RevealOnScroll className="ritual-intro">
        <span className="eyebrow">{t('ROOTED IN OUR CULTURE', 'अपनी संस्कृति से जुड़े')}</span>
        <h2>
          <BlurText
            text={t(
              'Traditions that\nbind us together',
              'परंपराएँ जो\nहमें साथ जोड़ती हैं',
            )}
          />
        </h2>
        <p>
          {t(
            'From folk melodies to seven sacred vows, every ritual carries a little piece of home.',
            'लोकगीतों से लेकर सात पवित्र वचनों तक, हर रस्म में अपनों का प्यार है।',
          )}
        </p>
        <div className="ritual-motifs">
          <Kalash className="ritual-kalash" />
          <Diya size={62} />
        </div>
      </RevealOnScroll>
      <div className="ritual-accordion">
        {rituals.map((item, i) => (
          <div className={ritual === i ? 'ritual-item open' : 'ritual-item'} key={item.title}>
            <button
              aria-expanded={ritual === i}
              aria-controls={`ritual-${i}`}
              onClick={() => setRitual(ritual === i ? null : i)}
            >
              <span className="ritual-number">0{i + 1}</span>
              <h3>{hindi ? item.hi : item.title}</h3>
              <ChevronDown className={ritual === i ? 'rotated' : ''} size={19} />
            </button>
            <AnimatePresence initial={false}>
              {ritual === i && (
                <motion.div
                  id={`ritual-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.34 }}
                >
                  <p>{hindi ? item.hiText : item.text}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

export function VenueSection({ hindi }: { hindi: boolean }) {
  const t = (en: string, hi: string) => (hindi ? hi : en);
  return (
    <section id="venue" className="venue-section section">
      <RevealOnScroll className="section-heading">
        <span className="eyebrow">{t('ALL ROADS LEAD TO LOVE', 'सभी रास्ते प्यार की ओर')}</span>
        <h2>
          <BlurText text={t('Meet us in Katihar', 'कटिहार में मिलेंगे')} />
        </h2>
        <p>
          {t(
            'A warm welcome awaits you in the heart of Bihar.',
            'बिहार की धरती पर आपका हार्दिक स्वागत है।',
          )}
        </p>
      </RevealOnScroll>
      <div className="venue-grid">
        <RevealOnScroll className="venue-info">
          <span className="eyebrow">
            {t(
              'HALDI AND SATYANARAYAN PUJA & WEDDING VENUE',
              'हल्दी एवं सत्यनारायण पूजा व विवाह स्थल',
            )}
          </span>
          <h3>{t('Samriddhi Banquet', 'समृद्धि बैंक्वेट')}</h3>
          <p className="venue-address">
            <MapPin size={17} />
            {t('Gamitola, Katihar, Bihar', 'गामीटोला, कटिहार, बिहार')}
          </p>
          <p>{t('January 23 & 24, 2027', '23 एवं 24 जनवरी 2027')}</p>
          <MagneticButton
            href={mapsLink('Samriddhi Banquet, Gamitola, Katihar')}
            target="_blank"
            rel="noreferrer"
            className="button primary button-shimmer"
          >
            {t('Open in Google Maps', 'Google Maps में खोलें')}
            <ArrowUpRight size={16} />
          </MagneticButton>
          <div className="travel-notes">
            <p>
              <TrainFront />
              <span>
                <strong>{t('By rail', 'रेल मार्ग')}</strong>
                {t(
                  'Plan your arrival at Katihar Junction. Check your train schedule before travelling.',
                  'कटिहार जंक्शन पहुँचने की योजना बनाएँ। यात्रा से पहले समय-सारणी जाँचें।',
                )}
              </span>
            </p>
            <p>
              <Car />
              <span>
                <strong>{t('By road', 'सड़क मार्ग')}</strong>
                {t(
                  'Katihar is connected by road with Purnia. Confirm your final route on Maps.',
                  'कटिहार सड़क मार्ग से पूर्णिया से जुड़ा है। Maps पर अपना मार्ग जाँचें।',
                )}
              </span>
            </p>
            <p>
              <Hotel />
              <span>
                <strong>{t('Your stay', 'ठहरने के लिए')}</strong>
                {t(
                  'Please coordinate your stay and local travel with the hosting families.',
                  'ठहरने और स्थानीय यात्रा के लिए परिवार से संपर्क करें।',
                )}
              </span>
            </p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.14} className="venue-map-wrap">
          <div className="venue-map">
            <iframe
              title="Samriddhi Banquet location in Katihar"
              src="https://maps.google.com/maps?q=Samriddhi%20Banquet%20Gamitola%20Katihar&t=&z=14&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-label">
              <span className="map-pin-pulse">
                <MapPin size={17} />
              </span>
              <span>
                Samriddhi Banquet
                <small>Gamitola, Katihar</small>
              </span>
              <a
                href={mapsLink('Samriddhi Banquet, Gamitola, Katihar')}
                target="_blank"
                rel="noreferrer"
                aria-label="View venue directions"
              >
                <ArrowUpRight size={21} />
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
