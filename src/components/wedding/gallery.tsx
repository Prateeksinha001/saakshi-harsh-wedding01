import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Upload, Heart, Sparkles } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import photo1 from '@/assets/photo1.asset.json';
import photo2 from '@/assets/photo2.asset.json';
import photo3 from '@/assets/photo3.asset.json';
import photo4 from '@/assets/photo4.asset.json';
import bride from '@/assets/bride.asset.json';
import groom from '@/assets/groom.asset.json';
import { BlurText, RevealOnScroll, TiltedCard } from './animations';
import { Divider, PaisleyCorner } from './ornaments';

interface GalleryItem {
  url: string;
  caption: string;
  captionHi: string;
  category: string;
  position: string;
}

const original: GalleryItem[] = [
  {
    url: photo4.url,
    caption: 'The easiest yes · Saakshi & Harsh',
    captionHi: 'वो सबसे खूबसूरत हाँ · साक्षी एवं हर्ष',
    category: 'Engagement',
    position: '50% 35%',
  },
  {
    url: photo1.url,
    caption: 'Written in our hands',
    captionHi: 'हाथों में लिखी तक़दीर',
    category: 'Engagement',
    position: '50% 52%',
  },
  {
    url: photo2.url,
    caption: 'My favourite place',
    captionHi: 'मेरी सबसे प्यारी जगह',
    category: 'Together',
    position: '50% 24%',
  },
  {
    url: photo3.url,
    caption: 'Forever by your side',
    captionHi: 'हर पल तुम्हारे साथ',
    category: 'Together',
    position: '50% 20%',
  },
  {
    url: bride.url,
    caption: 'Saakshi · Our Bride',
    captionHi: 'साक्षी · हमारी दुल्हन',
    category: 'Bride & Groom',
    position: '50% 22%',
  },
  {
    url: groom.url,
    caption: 'Harsh · Our Groom',
    captionHi: 'हर्ष · हमारे दूल्हे',
    category: 'Bride & Groom',
    position: '50% 18%',
  },
];

const FILTERS = ['All', 'Together', 'Bride & Groom', 'Engagement'] as const;
const FILTER_LABELS_HI = ['सभी', 'हम दोनों', 'दुल्हन और दूल्हा', 'सगाई की झलकियाँ'] as const;

export function Gallery({ hindi }: { hindi: boolean }) {
  const [filter, setFilter] = useState<string>('All');
  const [photos, setPhotos] = useState<GalleryItem[]>(original);
  const [selected, setSelected] = useState<number | null>(null);
  const [error, setError] = useState('');
  const urls = useRef<string[]>([]);
  const reduced = useReducedMotion();

  const visible = photos.filter((photo) => filter === 'All' || photo.category === filter);
  const current = selected === null ? undefined : visible[selected];

  useEffect(() => () => urls.current.forEach(URL.revokeObjectURL), []);

  function add(files: FileList | null) {
    if (!files) return;
    const list = Array.from(files);
    const images = list.filter((f) => f.type.startsWith('image/') && f.size <= 20 * 1024 * 1024);
    if (images.length !== list.length) {
      setError('Please choose images smaller than 20 MB.');
    } else {
      setError('');
    }
    setPhotos((prev) => [
      ...prev,
      ...images.map((file) => {
        const url = URL.createObjectURL(file);
        urls.current.push(url);
        return {
          url,
          caption: file.name,
          captionHi: file.name,
          category: 'Engagement',
          position: '50% 35%',
        };
      }),
    ]);
    setFilter('Engagement');
  }

  function step(direction: number) {
    if (!visible.length) return;
    setSelected((n) => ((n ?? 0) + direction + visible.length) % visible.length);
  }

  return (
    <section id="gallery" className="section gallery-section">
      <PaisleyCorner position="tl" className="section-corner" />
      <PaisleyCorner position="tr" className="section-corner" />
      <RevealOnScroll className="section-heading">
        <span className="eyebrow">
          {hindi ? 'हमारी यादें' : 'LITTLE MOMENTS, FOREVER MEMORIES'}
        </span>
        <h2>
          <BlurText text={hindi ? 'साक्षी और हर्ष की झलकियाँ' : 'Saakshi & Harsh · Captured'} />
        </h2>
        <p>
          {hindi
            ? 'दूल्हा और दुल्हन के कुछ खास और प्यारे पल।'
            : 'Moments of love, laughter, and the beginning of our forever.'}
        </p>
      </RevealOnScroll>

      <div
        className="gallery-filters"
        role="tablist"
        aria-label={hindi ? 'तस्वीरें फ़िल्टर करें' : 'Filter gallery photos'}
      >
        {FILTERS.map((name, i) => {
          const active = filter === name;
          return (
            <button
              aria-pressed={active}
              className={active ? 'active' : ''}
              key={name}
              onClick={() => setFilter(name)}
            >
              {active && (
                <motion.span
                  layoutId="gallery-filter-pill"
                  className="filter-pill-bg"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <span className="filter-label">{hindi ? FILTER_LABELS_HI[i] : name}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="photo-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((photo, i) => {
            const label = hindi ? photo.captionHi : photo.caption;
            return (
              <motion.div
                layout
                key={photo.url}
                initial={reduced ? false : { opacity: 0, scale: 0.92, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
              >
                <TiltedCard maxTilt={5} className="scrapbook-tilt">
                  <button
                    type="button"
                    className={`scrapbook-photo tilt-${i % 3}`}
                    onClick={() => setSelected(i)}
                  >
                    <div className="scrapbook-frame">
                      <img
                        src={photo.url}
                        alt={label}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: photo.position }}
                      />
                      <span className="photo-sheen" aria-hidden="true" />
                    </div>
                    <span className="scrapbook-caption">
                      {label}
                      <Heart size={13} />
                    </span>
                  </button>
                </TiltedCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <div
        className="photo-upload"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          add(e.dataTransfer.files);
        }}
      >
        <span className="upload-icon-ring">
          <Upload size={19} />
        </span>
        <div>
          <label>
            {hindi ? 'अपनी यादें जोड़ें' : 'Have a moment to share?'}
            <input
              aria-label="Add local photos"
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => add(e.target.files)}
            />
          </label>
          <p>
            {hindi
              ? 'तस्वीरें खींचकर डालें या चुनें • केवल आपके लिए स्थानीय पूर्वावलोकन'
              : 'Drop photos here or click to browse · A private preview, just for you'}
          </p>
        </div>
        <Sparkles size={16} className="upload-sparkle" aria-hidden="true" />
      </div>

      {error && (
        <p role="alert" className="form-error" style={{ textAlign: 'center' }}>
          {error}
        </p>
      )}

      <Divider />

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          className="lightbox"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') step(1);
            if (e.key === 'ArrowLeft') step(-1);
          }}
        >
          <DialogTitle>
            {current ? (hindi ? current.captionHi : current.caption) : 'Our memories'}
          </DialogTitle>
          <DialogDescription>Use the arrow keys to explore, or Escape to close.</DialogDescription>
          {current && (
            <img src={current.url} alt={hindi ? current.captionHi : current.caption} />
          )}
          <div className="lightbox-controls">
            <button aria-label="Previous photo" onClick={() => step(-1)}>
              <ArrowLeft />
            </button>
            <span>
              {(selected ?? 0) + 1} / {visible.length}
            </span>
            <button aria-label="Next photo" onClick={() => step(1)}>
              <ArrowRight />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
