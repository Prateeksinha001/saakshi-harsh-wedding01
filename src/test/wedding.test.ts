import { describe, expect, it } from 'vitest';
import { calendarText, countdown, events, rsvpSchema } from '@/lib/wedding';
describe('Wedding rules', () => {
 it('counts down to January 24 2027 at 7 PM IST', () => { expect(countdown(new Date('2027-01-24T18:59:00+05:30').getTime())).toEqual([0,0,1,0]); });
 it('never counts below zero', () => { expect(countdown(new Date('2027-01-25T19:00:00+05:30').getTime())).toEqual([0,0,0,0]); });
 it('keeps sky blue and yellow dress codes and the exact venues', () => { expect(events[0]?.code).toBe('Sky Blue'); expect(events[1]?.code).toBe('Yellow'); expect(events[1]?.location).toBe('Samriddhi Banquet, Gamitola, Katihar'); expect(events[2]?.location).toBe(events[1]?.location); });
 it('exports wedding ceremony at 7 PM IST and other events as all-day without invented times', () => { expect(calendarText(2)).toContain('DTSTART:20270124T133000Z'); expect(calendarText(0)).toContain('DTSTART;VALUE=DATE:20270122'); });
 it('requires a valid name, email and bounded integer guest count', () => { const valid = { name:'Prateek Sinha', email:'prateek@example.com', attending:true, guests:2, events:['Shubh Vivah'], message:'', trap:'' }; expect(rsvpSchema.safeParse(valid).success).toBe(true); expect(rsvpSchema.safeParse({...valid,name:''}).success).toBe(false); expect(rsvpSchema.safeParse({...valid,email:'bad'}).success).toBe(false); expect(rsvpSchema.safeParse({...valid,guests:0}).success).toBe(false); expect(rsvpSchema.safeParse({...valid,guests:21}).success).toBe(false); });
});
