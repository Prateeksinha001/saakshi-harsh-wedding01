import { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { ArrowUpRight, Check, Heart } from 'lucide-react';
import { submitRSVP } from '@/lib/rsvp.functions';
import { rsvpSchema, events, type RSVP } from '@/lib/wedding';
import { Diya, Flower, PaisleyCorner } from './ornaments';
import { BlurText, GradientText, RevealOnScroll, SpotlightCard } from './animations';

export function RSVPForm({ hindi }: { hindi: boolean }) {
  const [attending, setAttending] = useState(true);
  const [chosen, setChosen] = useState<string[]>(['Shubh Vivah']);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<RSVP | null>(null);\n  const [notificationWarning, setNotificationWarning] = useState(false);
  const save = useServerFn(submitRSVP);
  const mutation = useMutation({ mutationFn: save });

  return (
    <section id="rsvp" className="rsvp-section section">
      <PaisleyCorner position="bl" className="section-corner" />
      <PaisleyCorner position="br" className="section-corner" />
      <RevealOnScroll className="rsvp-copy">
        <span className="eyebrow">
          {hindi ? 'आपके बिना अधूरा है' : 'IT WOULDN’T BE THE SAME WITHOUT YOU'}
        </span>
        <h2>
          <BlurText
            text={
              hindi
                ? 'हमारे उत्सव का\nहिस्सा बनें।'
                : 'Come for the love.\nStay for the memories.'
            }
          />
        </h2>
        <p>
          {hindi
            ? 'आपका साथ और आशीर्वाद हमारे लिए सबसे बड़ा उपहार है। हमें बताएँ कि आप आ रहे हैं।'
            : 'Your presence is the most precious gift we could ask for. Let us know if you’ll be joining our celebration.'}
        </p>
        <div className="rsvp-ornament-row">
          <Diya size={54} />
          <Flower className="rsvp-flower" spin duration={36} />
          <Diya size={54} />
        </div>
        <span className="rsvp-signature">
          <GradientText>{hindi ? 'स्नेह सहित, साक्षी एवं हर्ष' : 'With love, Saakshi & Harsh'}</GradientText>
        </span>
      </RevealOnScroll>

      <RevealOnScroll delay={0.12}>
        <SpotlightCard className="rsvp-card" spotlightColor="rgba(217, 155, 38, 0.22)">
          <PaisleyCorner position="tl" className="card-corner" />
          <PaisleyCorner position="tr" className="card-corner" />
          {confirmation ? (
            <motion.div
              className="confirmation"
              role="status"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
            >
              <div className="confirmation-icon">
                <Check />
              </div>
              <span className="eyebrow">
                {hindi ? 'आपका जवाब मिल गया!' : 'YOUR RSVP IS SAVED'}
              </span>
              <h3>
                {hindi ? `धन्यवाद, ${confirmation.name}!` : `Thank you, ${confirmation.name}!`}
              </h3>
              <p>
                {confirmation.attending
                  ? hindi
                    ? 'आपसे मिलकर खुशी होगी।'
                    : 'We can’t wait to celebrate with you.'
                  : hindi
                    ? 'आपकी शुभकामनाओं के लिए धन्यवाद।'
                    : 'You’ll be with us in spirit. Thank you for your wishes.'}
              </p>
              <div className="summary">
                <p>
                  <strong>{confirmation.guests}</strong> {hindi ? 'अतिथि' : 'guest(s)'} ·{' '}
                  {confirmation.attending ? 'Attending' : 'Unable to attend'}
                </p>
                <p>{confirmation.attending ? confirmation.events.join(' · ') : ''}</p>
              </div>
              {notificationWarning && (
                <p className="form-note" role="status">
                  {hindi
                    ? 'आपका जवाब सेव हो गया है, लेकिन ईमेल सूचना नहीं भेजी जा सकी।'
                    : 'Your RSVP was saved, but the email notification could not be sent. Please check the site configuration.'}
                </p>
              )}
              <a
                className="button primary"
                target="_blank"
                rel="noreferrer"
                href={`https://wa.me/?text=${encodeURIComponent(`My RSVP for Saakshi & Harsh’s wedding: ${confirmation.name}, ${confirmation.attending ? `attending with ${confirmation.guests} guest(s) for ${confirmation.events.join(', ')}` : 'unable to attend'}. January 22–24, 2027. ${confirmation.message}`)}`}
              >
                {hindi ? 'WhatsApp पर साझा करें' : 'Share RSVP on WhatsApp'}
                <ArrowUpRight size={17} />
              </a>
              <small>This opens WhatsApp so you can choose who receives your reply.</small>
            </motion.div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setError('');
                const form = new FormData(e.currentTarget);
                const result = rsvpSchema.safeParse({
                  name: form.get('name'),
                  email: form.get('email'),
                  guests: Number(form.get('guests') ?? 1),
                  attending,
                  events: attending ? chosen : [],
                  message: form.get('message'),
                  trap: form.get('website'),
                });
                if (!result.success) {
                  setError(result.error.issues[0]?.message ?? 'Please check your details.');
                  return;
                }
                if (attending && !chosen.length) {
                  setError(
                    hindi
                      ? 'कृपया एक समारोह चुनें।'
                      : 'Please choose at least one celebration.',
                  );
                  return;
                }
                try {
                  const response = await mutation.mutateAsync({ data: result.data });
                  if (response.ok) setConfirmation(result.data);
                  else setError('Your reply could not be saved. Please try again.');
                } catch {
                  setError('We couldn’t connect. Please try again.');
                }
              }}
            >
              <h3>{hindi ? 'क्या आप आ रहे हैं?' : 'Will you celebrate with us?'}</h3>
              <div className="attendance-toggle">
                <button
                  type="button"
                  aria-pressed={attending}
                  className={attending ? 'selected' : ''}
                  onClick={() => setAttending(true)}
                >
                  {hindi ? 'खुशी से आऊँगा / आऊँगी' : 'Joyfully accepts'}
                </button>
                <button
                  type="button"
                  aria-pressed={!attending}
                  className={!attending ? 'selected' : ''}
                  onClick={() => setAttending(false)}
                >
                  {hindi ? 'आना संभव नहीं है' : 'Regretfully declines'}
                </button>
              </div>
              <label>
                {hindi ? 'आपका नाम' : 'Your full name'}
                <input
                  name="name"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder={hindi ? 'पूरा नाम' : 'Full name'}
                />
              </label>
              <div className="form-row">
                <label>
                  {hindi ? 'ईमेल पता' : 'Email address'}
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={255}
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  {hindi ? 'अतिथियों की संख्या' : 'Number of guests'}
                  <input name="guests" type="number" min="1" max="20" defaultValue="1" required />
                </label>
              </div>
              {attending && (
                <fieldset>
                  <legend>{hindi ? 'समारोह चुनें' : 'I’ll be joining for'}</legend>
                  {events.map((event) => (
                    <label className="event-check" key={event.title}>
                      <input
                        type="checkbox"
                        checked={chosen.includes(event.title)}
                        onChange={(e) =>
                          setChosen(
                            e.target.checked
                              ? [...chosen, event.title]
                              : chosen.filter((item) => item !== event.title),
                          )
                        }
                      />
                      {hindi ? event.hi : event.title}
                    </label>
                  ))}
                </fieldset>
              )}
              <label>
                {hindi ? 'हमारे लिए एक संदेश (वैकल्पिक)' : 'A little note for us (optional)'}
                <textarea
                  name="message"
                  rows={2}
                  maxLength={1000}
                  placeholder={hindi ? 'आपकी शुभकामनाएँ…' : 'Send us your wishes…'}
                />
              </label>
              <label className="honeypot" aria-hidden="true">
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              {error && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="button primary submit-button"
                disabled={mutation.isPending}
                type="submit"
              >
                {mutation.isPending
                  ? hindi
                    ? 'भेज रहे हैं…'
                    : 'Saving your RSVP…'
                  : hindi
                    ? 'अपना जवाब भेजें'
                    : 'Send my RSVP'}
                <Heart size={17} />
              </motion.button>
              <p className="form-note">
                {hindi
                  ? 'आपकी जानकारी केवल परिवार के साथ साझा की जाएगी।'
                  : 'Your details are shared only with the hosting family.'}
              </p>
            </form>
          )}
        </SpotlightCard>
      </RevealOnScroll>
    </section>
  );
}
