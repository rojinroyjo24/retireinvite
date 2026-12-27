import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  ExternalLink,
  Flame,
  HeartHandshake,
  Lightbulb,
  MapPin,
  MessageCircle,
  Phone,
  RadioTower,
  Sparkles,
} from "lucide-react";

// Update these details with your father's actual information before sharing.
const event = {
  honouree: "Raghavan Nair",
  designation: "Overseer, Kerala State Electricity Board",
  dateLabel: "31 December 2026",
  date: "2026-12-31",
  timeLabel: "6:00 PM onwards",
  venue: "Sree Nilayam, Kottayam, Kerala 686001",
  maps: "https://www.google.com/maps/search/?api=1&query=Sree+Nilayam+Kottayam+Kerala+686001",
  phone: "919876543210",
  phoneDisplay: "+91 98765 43210",
  years: "35",
};

function SectionKicker({ children }: { children: React.ReactNode }) {
  return <p className="section-kicker"><span />{children}</p>;
}

function Countdown() {
  const target = useMemo(() => new Date("2026-12-31T18:00:00+05:30").getTime(), []);
  const [remaining, setRemaining] = useState(Math.max(target - Date.now(), 0));
  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(Math.max(target - Date.now(), 0)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining / 3600000) % 24);
  const minutes = Math.floor((remaining / 60000) % 60);
  const seconds = Math.floor((remaining / 1000) % 60);
  return <div className="countdown" aria-label="Countdown to the retirement celebration">
    {[[days, "Days"], [hours, "Hours"], [minutes, "Minutes"], [seconds, "Seconds"]].map(([value, label]) => <div className="count-number" key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}
  </div>;
}

function addToCalendar() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Retirement Celebration//EN",
    "BEGIN:VEVENT",
    "UID:retirement-celebration-2026@retireinvite.local",
    "DTSTAMP:20260101T000000Z",
    "DTSTART:20261231T123000Z",
    "DTEND:20261231T150000Z",
    `SUMMARY:Retirement Celebration — ${event.honouree}`,
    `LOCATION:${event.venue}`,
    `DESCRIPTION:Please join me for a warm evening celebrating my retirement after ${event.years} years of public service.`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "retirement-celebration.ics";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Home() {
  const whatsapp = `https://wa.me/${event.phone}?text=${encodeURIComponent(`Hello ${event.honouree}, thank you for the warm invitation! I would be delighted to join your retirement celebration on ${event.dateLabel}.`)}`;
  const [copied, setCopied] = useState(false);
  const copyLink = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return <main className="invitation-shell">
    <section className="hero" id="top">
      <div className="hero-lines" aria-hidden="true"><i /><i /><i /></div>
      <div className="hero-topline"><span className="monogram">RC</span><span>31 · 12 · 2026</span></div>
      <div className="hero-copy">
        <p className="eyebrow"><Sparkles size={14} /> A new chapter begins</p>
        <h1>Retirement<br /><em>Celebration</em></h1>
        <p className="hero-intro">Please join me for an evening of gratitude, light and togetherness.</p>
      </div>
      <div className="portrait-wrap">
        <div className="portrait-halo" />
        <div className="portrait-frame"><div className="portrait-placeholder"><Lightbulb size={46} strokeWidth={1} /><span>PHOTO<br />COMING SOON</span></div></div>
        <div className="portrait-caption"><span>Warmly inviting you</span><strong>{event.honouree}</strong><small>{event.designation}</small></div>
      </div>
      <a className="scroll-cue" href="#invitation"><ArrowDown size={16} /> Scroll to the invitation</a>
    </section>

    <section className="section invitation-section" id="invitation">
      <SectionKicker>A personal invitation</SectionKicker>
      <div className="lamp" aria-hidden="true"><Flame size={24} /><span /></div>
      <h2>പ്രിയപ്പെട്ടവരേ,</h2>
      <p className="malayalam">നീണ്ട {event.years} വർഷത്തെ സേവനത്തിന് ശേഷം ഔദ്യോഗിക ജീവിതത്തിൽ നിന്നും വിരമിക്കുന്ന ഈ സന്തോഷനിമിഷത്തിൽ, എന്നോടൊപ്പം ഈ സായാഹ്നം പങ്കുചേരാൻ താങ്കളെയും കുടുംബത്തെയും സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു.</p>
      <div className="gold-rule" />
      <p className="english">After {event.years} fulfilling years of service with the Kerala State Electricity Board, I am stepping into a new chapter of life. I warmly invite you and your family to join me for an evening of gratitude, memories and togetherness. Your presence will make this moment truly special.</p>
      <p className="signature">With warm regards,<br /><strong>{event.honouree}</strong></p>
    </section>

    <section className="section navy-section journey-section">
      <div className="journey-art" aria-hidden="true"><RadioTower size={118} strokeWidth={0.7} /><div className="glow-dot" /></div>
      <SectionKicker>My journey in service</SectionKicker>
      <h2>A steady light<br /><em>for {event.years} years.</em></h2>
      <p>Every working day carried a simple promise: to keep the lights on, the lines strong, and our communities connected. As I look back on these decades of service, I am deeply grateful to everyone who walked alongside me along the way.</p>
      <div className="years-mark"><strong>{event.years}</strong><span>years of<br />public service</span></div>
    </section>

    <section className="section details-section" id="details">
      <SectionKicker>Save the evening</SectionKicker>
      <h2>Join me<br /><em>under the lights.</em></h2>
      <div className="detail-stack">
        <div className="detail-card"><CalendarDays /><div><small>Retirement date</small><strong>{event.dateLabel}</strong></div></div>
        <div className="detail-card"><Clock3 /><div><small>Function</small><strong>Thursday · {event.timeLabel}</strong><span>Indian Standard Time</span></div></div>
        <div className="detail-card"><MapPin /><div><small>Venue</small><strong>{event.venue}</strong><span>My residence</span></div></div>
      </div>
    </section>

    <section className="section countdown-section">
      <SectionKicker>The moment draws near</SectionKicker>
      <h2>Until we<br /><em>meet.</em></h2>
      <Countdown />
      <p className="count-note">Thursday, 31 December 2026 · 6:00 PM IST</p>
    </section>

    <section className="section location-section" id="location">
      <div className="location-copy"><SectionKicker>Find your way</SectionKicker><h2>I look forward<br /><em>to welcoming you.</em></h2><p>{event.venue}</p><a className="text-link" href={event.maps} target="_blank" rel="noreferrer">Get directions <ExternalLink size={14} /></a></div>
      <div className="map-card"><div className="map-grid" /><MapPin className="map-pin" size={32} /><span>Venue location · Kottayam</span></div>
    </section>

    <section className="section actions-section">
      <SectionKicker>Stay in touch</SectionKicker><h2>I’d love<br /><em>to hear from you.</em></h2>
      <div className="action-list">
        <button className="action-button gold-button" onClick={addToCalendar}><CalendarDays /><span><strong>Add to Calendar</strong><small>Save the date to your phone</small></span><ChevronDown /></button>
        <a className="action-button" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle /><span><strong>Confirm Attendance</strong><small>Send me a WhatsApp message</small></span><ChevronDown /></a>
        <a className="action-button" href={`tel:+${event.phone}`}><Phone /><span><strong>Call Me</strong><small>{event.honouree} · {event.phoneDisplay}</small></span><ChevronDown /></a>
      </div>
      <button className="share-button" onClick={copyLink}>{copied ? <Check size={15} /> : <HeartHandshake size={15} />}{copied ? "Invitation link copied" : "Share this invitation"}</button>
    </section>

    <footer className="footer"><div className="footer-mark"><span className="monogram">RC</span><span /></div><h2>Thank you<br /><em>for being part of my journey.</em></h2><p>Your presence, blessings and good wishes mean the world to me and my family.</p><strong>{event.honouree}</strong><small>With gratitude · December 2026</small></footer>
  </main>;
}
