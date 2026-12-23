import { z } from 'zod';
export const weddingDate = '2027-01-24T19:00:00+05:30';
export function countdown(now: number) {
  const seconds = Math.max(0, Math.floor((new Date(weddingDate).getTime() - now) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
}
export const rsvpSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(100),
  email: z.string().trim().email('Please enter a valid email address.').max(255),
  attending: z.boolean(), guests: z.number().int().min(1).max(20),
  events: z.array(z.enum(['Mehendi & Sangeet', 'Haldi and Satyanarayan Puja', 'Shubh Vivah'])).max(3),
  message: z.string().trim().max(1000), trap: z.string().max(200),
});
export type RSVP = z.infer<typeof rsvpSchema>;
export const events = [
  { title: 'Mehendi & Sangeet', hi: 'मेहंदी एवं संगीत', day: '22', date: 'Friday, January 22, 2027', dateHi: 'शुक्रवार, 22 जनवरी 2027', location: 'At Home (Binodpur, Katihar)', locationHi: 'हमारे घर पर (बिनोदपुर, कटिहार)', code: 'Sky Blue', codeHi: 'आसमानी नीला', color: 'indigo', desc: 'Henna-stained hands, heartfelt songs, and a little dancing. Let the celebrations begin!', descHi: 'मेहंदी के रंग, लोकगीत और नृत्य के साथ उत्सव का शुभारंभ।', start: '20270122', icon: 'music' },
  { title: 'Haldi and Satyanarayan Puja', hi: 'हल्दी एवं सत्यनारायण पूजा', day: '23', date: 'Saturday, January 23, 2027', dateHi: 'शनिवार, 23 जनवरी 2027', location: 'Samriddhi Banquet, Gamitola, Katihar', locationHi: 'समृद्धि बैंक्वेट, गामीटोला, कटिहार', code: 'Yellow', codeHi: 'पीला', color: 'gold', desc: 'A touch of turmeric, the sacred Satyanarayan Puja, a shower of blessings, and a day painted in sunshine.', descHi: 'हल्दी की खुशबू, सत्यनारायण पूजा और अपनों के आशीर्वाद से सजा एक सुनहरा दिन।', start: '20270123', icon: 'sun' },
  { title: 'Shubh Vivah', hi: 'शुभ विवाह', day: '24', date: 'Sunday, January 24, 2027', dateHi: 'रविवार, 24 जनवरी 2027', location: 'Samriddhi Banquet, Gamitola, Katihar', locationHi: 'समृद्धि बैंक्वेट, गामीटोला, कटिहार', code: '', codeHi: '', color: 'red', desc: 'Two hearts, seven sacred vows, and the beginning of our forever. Join us with your blessings.', descHi: 'दो दिल, सात वचन और साथ की एक नई शुरुआत। अपने आशीर्वाद से इस दिन को सजाएँ।', start: '20270124', icon: 'heart' },
];
export function calendarText(index: number) {
  const event = events[index]; if (!event) throw new Error('Unknown celebration');
  const end = `202701${Number(event.day) + 1}`;
  const timing = index === 2 ? 'DTSTART:20270124T133000Z\r\nDTEND:20270124T173000Z' : `DTSTART;VALUE=DATE:${event.start}\r\nDTEND;VALUE=DATE:${end}`;
  return `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Saakshi and Harsh//Wedding//EN\r\nBEGIN:VEVENT\r\nUID:saakshi-harsh-${event.start}@wedding\r\nDTSTAMP:20261222T000000Z\r\n${timing}\r\nSUMMARY:${event.title} - Saakshi & Harsh\r\nLOCATION:${event.location.replaceAll(',', '\\,')}\r\nDESCRIPTION:With love from The Sinha Family.\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n`;
}
export function downloadCalendar(index: number) {
  const url = URL.createObjectURL(new Blob([calendarText(index)], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = `saakshi-harsh-${events[index]?.start}.ics`; document.body.append(a); a.click(); a.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export const mapsLink = (place: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
