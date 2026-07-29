import React, { useEffect, useRef, useState } from "react";
import {
  Menu, X, Globe2, BookOpen, PenLine, Users, Trophy, Palette,
  MapPin, Phone, Mail, Clock, ArrowRight, Quote, GraduationCap,
  Sparkles, Flag, Music
} from "lucide-react";
import heroCampus from "./assets/hero-campus.jpg";
import emblem from "./assets/emblem.jpg";

const HERO_IMG = heroCampus;
const LOGO_IMG = emblem;


/* ---------------------------------------------------------
   GLOBAL ACADEMY — Bardibas-1, Mahottari, Nepal
   Design grounded in the school's real emblem (globe + open
   book + pen) and real campus colours (marigold/blue trim,
   pink facade). Photos supplied by the school.

   Palette:
     --blue     #1B3F8B  primary (from emblem)
     --blue-dp  #12295E  deep blue, gradients/hover
     --magenta  #D6006D  accent (from emblem wordmark)
     --marigold #F2A93B  warm accent (campus trim, festival)
     --crimson  #C81E3A  sparing accent (Nepal flag)
     --paper    #FDFBF7  background
     --paper-alt#EFF3FA  alt section bg (cool tint)
     --ink      #171A2B  body text
   Type:
     Display: 'Space Grotesk'  (geometric, globe/world feel)
     Body:    'Inter'
     Utility: 'JetBrains Mono' (labels, dates)
   Signature element: an SVG globe with an open book + pen,
   redrawn from the school's own emblem, gently rotating with
   an orbiting dot ("global reach"). Reused small as a divider.
--------------------------------------------------------- */



function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function GlobeDivider({ tone = "blue" }) {
  return (
    <div className="globe-divider" aria-hidden="true">
      <svg width="110" height="24" viewBox="0 0 110 24" fill="none">
        <path d="M2 12 H36" stroke={tone === "gold" ? "#F2A93B" : "#1B3F8B"} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="55" cy="12" r="9" stroke={tone === "gold" ? "#F2A93B" : "#1B3F8B"} strokeWidth="1.4" />
        <path d="M46 12 H64 M55 3 C60 7 60 17 55 21 M55 3 C50 7 50 17 55 21" stroke={tone === "gold" ? "#F2A93B" : "#1B3F8B"} strokeWidth="1" />
        <path d="M74 12 H108" stroke={tone === "gold" ? "#F2A93B" : "#1B3F8B"} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function EmblemMark({ size = 160 }) {
  return (
    <svg className="emblem-svg" width={size} height={size} viewBox="0 0 220 220" aria-hidden="true">
      <circle cx="110" cy="110" r="104" fill="none" stroke="#C81E3A" strokeWidth="3" />
      <circle className="emblem-rotate" cx="110" cy="110" r="70" fill="none" stroke="#1B3F8B" strokeWidth="2.4" />
      <g className="emblem-rotate">
        <ellipse cx="110" cy="110" rx="70" ry="26" fill="none" stroke="#1B3F8B" strokeWidth="1.4" opacity="0.7" />
        <ellipse cx="110" cy="110" rx="70" ry="26" fill="none" stroke="#1B3F8B" strokeWidth="1.4" opacity="0.7" transform="rotate(60 110 110)" />
        <ellipse cx="110" cy="110" rx="70" ry="26" fill="none" stroke="#1B3F8B" strokeWidth="1.4" opacity="0.7" transform="rotate(120 110 110)" />
      </g>
      <circle className="emblem-dot" cx="180" cy="110" r="4" fill="#F2A93B" />
      {/* open book */}
      <path d="M110 92 C96 84 78 84 66 90 V138 C78 132 96 132 110 140 C124 132 142 132 154 138 V90 C142 84 124 84 110 92 Z"
        fill="#FDFBF7" stroke="#1B3F8B" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M110 92 V140" stroke="#1B3F8B" strokeWidth="2.2" />
      <path d="M74 100 H100 M74 110 H100 M74 120 H98" stroke="#D6006D" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M120 100 H146 M120 110 H146 M122 120 H146" stroke="#D6006D" strokeWidth="1.6" strokeLinecap="round" />
      {/* pen */}
      <path d="M150 84 L172 62" stroke="#171A2B" strokeWidth="5" strokeLinecap="round" />
      <path d="M166 68 L172 62 L178 68 L156 90 L148 92 L150 84 Z" fill="#F2A93B" stroke="#171A2B" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

const wings = [
  {
    icon: Sparkles,
    name: "Basic Level",
    grades: "Grades 1 – 8",
    desc: "Foundational years built on activity-based learning — reading, numeracy and Nepali & English language, taught by teachers who stay with the same group year to year.",
    tone: "blue",
  },
  {
    icon: GraduationCap,
    name: "Secondary Level",
    grades: "Grades 9 – 10",
    desc: "Focused preparation for the Secondary Education Examination (SEE), with subject teachers, regular test series, and extra support for weaker subjects before boards.",
    tone: "magenta",
  },
  {
    icon: Music,
    name: "Arts & Culture Wing",
    grades: "All Grades",
    desc: "Dance, music, debate and our national-day celebrations — where students perform in full traditional dress and the whole campus turns out to watch.",
    tone: "gold",
  },
];

const pillars = [
  { icon: Globe2, title: "A global outlook", text: "Our emblem carries a globe for a reason — we want students who see Bardibas as a starting point, not a limit." },
  { icon: Users, title: "Teachers who know your child", text: "Small sections mean a teacher can tell you how your child is really doing, not just what their marks say." },
  { icon: Trophy, title: "Full sports periods", text: "Athletics and games are on the timetable every week, not squeezed in only before Sports Day." },
  { icon: Palette, title: "A stage for every talent", text: "Our cultural programmes give every student — not just the strongest performers — a turn on stage." },
];

const admissionSteps = [
  { step: "01", title: "Enquiry", text: "Call, email, or visit our office in Bardibas-1 to ask about seats.", when: "Year-round" },
  { step: "02", title: "Campus Visit", text: "See the classrooms and meet the wing teacher before you decide.", when: "By appointment" },
  { step: "03", title: "Interaction", text: "A short, friendly conversation with your child — no written test below Grade 9.", when: "Chaitra – Baisakh" },
  { step: "04", title: "Enrolment", text: "Seats are confirmed once the form and fees are submitted at our office.", when: "New session: mid-Baisakh" },
];

const testimonials = [
  {
    quote: "My son used to be shy about speaking in front of people. After two years in the culture wing, he hosted this year's annual programme himself.",
    name: "Sita Yadav",
    role: "Parent, Grade 7",
  },
  {
    quote: "The SEE batch teachers gave up their Saturdays for extra classes before boards. That's not something you get everywhere in Mahottari.",
    name: "Bikash Chaudhary",
    role: "Alumnus, SEE 2081",
  },
  {
    quote: "We moved from Janakpur mid-year and were worried about the change. The teachers made sure my daughter had a friend in class by the first week.",
    name: "Puja Mandal",
    role: "Parent, Grade 4",
  },
];

export default function GlobalAcademy() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Academics", href: "#academics" },
    { label: "Gallery", href: "#gallery" },
    { label: "Admissions", href: "#admissions" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="ga-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap');

        .ga-root {
          --blue: #1B3F8B;
          --blue-dp: #12295E;
          --magenta: #D6006D;
          --marigold: #F2A93B;
          --crimson: #C81E3A;
          --paper: #FDFBF7;
          --paper-alt: #EFF3FA;
          --ink: #171A2B;
          background: var(--paper);
          color: var(--ink);
          font-family: 'Inter', sans-serif;
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
        }
        .ga-root * { box-sizing: border-box; }
        .display { font-family: 'Space Grotesk', sans-serif; }
        .mono { font-family: 'JetBrains Mono', monospace; letter-spacing: 0.06em; }
        a, button { font-family: inherit; }
        :focus-visible { outline: 2px solid var(--marigold); outline-offset: 3px; }

        /* ---------- NAV ---------- */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 50;
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 6vw;
          transition: background 0.35s ease, padding 0.35s ease, box-shadow 0.35s ease;
        }
        .nav.scrolled {
          background: rgba(253, 251, 247, 0.92);
          backdrop-filter: blur(8px);
          padding: 10px 6vw;
          box-shadow: 0 1px 0 rgba(27,63,139,0.14);
        }
        .nav-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--blue); }
        .nav-logo-img {
          width: 40px; height: 40px; border-radius: 50%; object-fit: cover;
          border: 1.5px solid var(--crimson); flex-shrink: 0;
        }
        .nav-logo-text { display: flex; flex-direction: column; line-height: 1; }
        .nav-logo-text .name { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 17px; color: var(--blue); }
        .nav-logo-text .sub { font-family: 'JetBrains Mono', monospace; font-size: 9px; letter-spacing: 0.12em; color: var(--magenta); margin-top: 2px; }
        .nav-links { display: flex; align-items: center; gap: 30px; }
        .nav-links a {
          text-decoration: none; color: var(--ink); font-size: 14.5px; font-weight: 500;
          position: relative; padding-bottom: 4px;
        }
        .nav-links a::after {
          content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1.5px;
          background: var(--marigold); transform: scaleX(0); transform-origin: left;
          transition: transform 0.25s ease;
        }
        .nav-links a:hover::after { transform: scaleX(1); }
        .nav-cta {
          background: var(--blue); color: #fff; border: none; border-radius: 999px;
          padding: 10px 22px; font-size: 14px; font-weight: 600; cursor: pointer;
          transition: background 0.25s ease, transform 0.2s ease;
          display: inline-flex; align-items: center; gap: 6px;
        }
        .nav-cta:hover { background: var(--blue-dp); transform: translateY(-1px); }
        .nav-burger { display: none; background: none; border: none; color: var(--blue); cursor: pointer; }
        .mobile-menu {
          position: fixed; inset: 0; background: var(--blue); z-index: 60;
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 26px;
        }
        .mobile-menu a { color: #fff; text-decoration: none; font-family: 'Space Grotesk', sans-serif; font-size: 26px; }
        .mobile-close { position: absolute; top: 22px; right: 6vw; background: none; border: none; color: #fff; cursor: pointer; }

        @media (max-width: 900px) {
          .nav-links, .nav-cta.desktop-only { display: none; }
          .nav-burger { display: block; }
        }

        /* ---------- HERO ---------- */
        .hero {
          position: relative; min-height: 100svh; display: flex; align-items: flex-end;
          padding: 140px 6vw 80px; overflow: hidden;
        }
        .hero-bg {
          position: absolute; inset: 0; z-index: 0;
        }
        .hero-bg img { width: 100%; height: 100%; object-fit: cover; object-position: center 30%; }
        .hero-bg::after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(18,41,94,0.55) 0%, rgba(18,41,94,0.75) 55%, rgba(23,26,43,0.92) 100%);
        }
        .hero-content { position: relative; z-index: 2; max-width: 1280px; margin: 0 auto; width: 100%; }
        .eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.16em;
          text-transform: uppercase; color: var(--marigold); margin-bottom: 20px;
        }
        .eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--marigold); }
        .hero h1 {
          font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: clamp(36px, 5.4vw, 64px);
          line-height: 1.06; color: #fff; margin: 0 0 20px; max-width: 16ch;
        }
        .hero h1 span { color: var(--marigold); }
        .hero p.lede { font-size: 17.5px; line-height: 1.65; color: #E7ECF7; max-width: 50ch; margin-bottom: 32px; }
        .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 44px; }
        .btn-primary {
          background: var(--marigold); color: var(--blue-dp); border: none; border-radius: 999px;
          padding: 15px 30px; font-size: 15px; font-weight: 700; cursor: pointer;
          display: inline-flex; align-items: center; gap: 8px;
          transition: background 0.25s ease, transform 0.2s ease;
        }
        .btn-primary:hover { background: #ffbf5c; transform: translateY(-2px); }
        .btn-secondary {
          background: rgba(255,255,255,0.08); color: #fff; border: 1.5px solid rgba(255,255,255,0.5); border-radius: 999px;
          padding: 15px 30px; font-size: 15px; font-weight: 600; cursor: pointer;
          display: inline-flex; align-items: center; gap: 8px;
          transition: background 0.25s ease;
        }
        .btn-secondary:hover { background: rgba(255,255,255,0.18); }
        .hero-stats { display: flex; gap: 34px; flex-wrap: wrap; }
        .hero-stat .num { font-family: 'Space Grotesk', sans-serif; font-size: 26px; color: var(--marigold); font-weight: 700; }
        .hero-stat .lbl { font-size: 12px; color: #C9D3E8; margin-top: 2px; }

        /* ---------- SECTION SHELLS ---------- */
        section { padding: 104px 6vw; position: relative; }
        .section-inner { max-width: 1200px; margin: 0 auto; }
        .section-alt { background: var(--paper-alt); }
        .section-dark { background: var(--blue-dp); color: #fff; }
        .section-head { max-width: 640px; margin-bottom: 54px; }
        .section-head h2 { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: clamp(28px, 3.4vw, 42px); margin: 10px 0 16px; }
        .section-head p { font-size: 16px; line-height: 1.65; color: #4A4F63; }
        .section-dark .section-head p { color: #C9D3E8; }
        .globe-divider { margin: 0 0 20px; }

        .reveal { opacity: 0; transform: translateY(26px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .reveal-visible { opacity: 1; transform: translateY(0); }

        /* ---------- ABOUT ---------- */
        .about-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 60px; align-items: start; }
        .about-copy p { font-size: 16.5px; line-height: 1.75; color: #3A3F52; margin-bottom: 18px; }
        .emblem-wrap { display: flex; justify-content: center; padding-top: 10px; }
        .emblem-rotate { transform-origin: 110px 110px; animation: spin 26s linear infinite; }
        .emblem-dot { transform-origin: 110px 110px; animation: spin 8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .pillars { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: 28px; }
        .pillar-card {
          background: var(--paper); border: 1px solid #DDE4F0; border-radius: 18px; padding: 24px;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .pillar-card:hover { transform: translateY(-4px); box-shadow: 0 16px 34px rgba(27,63,139,0.10); }
        .pillar-icon {
          width: 40px; height: 40px; border-radius: 12px; background: var(--blue);
          display: flex; align-items: center; justify-content: center; color: #fff; margin-bottom: 14px;
        }
        .pillar-card h3 { font-family: 'Space Grotesk', sans-serif; font-size: 16px; margin: 0 0 6px; color: var(--blue); }
        .pillar-card p { font-size: 13.5px; line-height: 1.55; color: #565B6E; margin: 0; }

        /* ---------- ACADEMICS ---------- */
        .wing-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .wing-card {
          background: var(--paper); border-radius: 22px; padding: 32px 26px; position: relative;
          border-top: 3px solid var(--blue);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .wing-card.tone-magenta { border-top-color: var(--magenta); }
        .wing-card.tone-gold { border-top-color: var(--marigold); }
        .wing-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(18,41,94,0.14); }
        .wing-icon {
          width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          margin-bottom: 18px; background: var(--blue); color: #fff;
        }
        .wing-card.tone-magenta .wing-icon { background: var(--magenta); }
        .wing-card.tone-gold .wing-icon { background: var(--marigold); color: var(--blue-dp); }
        .wing-card h3 { font-family: 'Space Grotesk', sans-serif; font-size: 20px; margin: 0 0 4px; color: var(--blue); }
        .wing-card .grades { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--magenta); letter-spacing: 0.06em; margin-bottom: 12px; display: block; }
        .wing-card p.desc { font-size: 14.5px; line-height: 1.65; color: #4A4F63; }

        /* ---------- GALLERY ---------- */
        .gallery-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 24px; }
        .gallery-photo { border-radius: 22px; overflow: hidden; position: relative; height: 100%; min-height: 340px; }
        .gallery-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .gallery-caption {
          position: absolute; left: 0; right: 0; bottom: 0; padding: 22px;
          background: linear-gradient(0deg, rgba(18,41,94,0.85), transparent);
          color: #fff; font-size: 13.5px;
        }
        .gallery-side { display: flex; flex-direction: column; gap: 24px; }
        .emblem-card {
          background: var(--blue-dp); border-radius: 22px; padding: 30px; text-align: center; color: #fff; flex: 1;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
        }
        .emblem-card img { width: 90px; height: 90px; border-radius: 50%; margin-bottom: 14px; border: 2px solid var(--marigold); }
        .emblem-card h4 { font-family: 'Space Grotesk', sans-serif; margin: 0 0 8px; font-size: 16px; }
        .emblem-card p { font-size: 13px; color: #C9D3E8; line-height: 1.6; margin: 0; }
        .flag-strip {
          background: var(--paper); border: 1px solid #DDE4F0; border-radius: 22px; padding: 24px; display: flex; align-items: center; gap: 14px;
        }
        .flag-strip .ic { width: 38px; height: 38px; border-radius: 10px; background: var(--crimson); color: #fff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .flag-strip p { font-size: 13px; color: #4A4F63; margin: 0; line-height: 1.5; }

        /* ---------- ADMISSIONS ---------- */
        .timeline { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; position: relative; }
        .timeline::before {
          content: ""; position: absolute; top: 22px; left: 6%; right: 6%; height: 1.5px; background: rgba(255,255,255,0.2);
        }
        .step .step-num {
          width: 44px; height: 44px; border-radius: 50%; background: var(--marigold); color: var(--blue-dp);
          display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace;
          font-size: 13px; font-weight: 600; margin-bottom: 20px; position: relative; z-index: 1;
        }
        .step h4 { font-family: 'Space Grotesk', sans-serif; font-size: 18px; margin: 0 0 8px; color: #fff; }
        .step p { font-size: 14px; line-height: 1.6; color: #C9D3E8; margin: 0 0 8px; }
        .step .when { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--marigold); }
        .admissions-cta {
          margin-top: 60px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 24px;
          border-top: 1px solid rgba(255,255,255,0.15); padding-top: 38px;
        }
        .admissions-cta h3 { font-family: 'Space Grotesk', sans-serif; font-size: 24px; margin: 0 0 6px; color: #fff; }
        .admissions-cta p { color: #C9D3E8; margin: 0; font-size: 15px; }
        .btn-gold {
          background: var(--marigold); color: var(--blue-dp); border: none; border-radius: 999px;
          padding: 15px 30px; font-size: 15px; font-weight: 700; cursor: pointer;
          display: inline-flex; align-items: center; gap: 8px; transition: transform 0.2s ease, background 0.2s ease;
          white-space: nowrap;
        }
        .btn-gold:hover { background: #ffbf5c; transform: translateY(-2px); }

        /* ---------- TESTIMONIALS ---------- */
        .testi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        .testi-card { background: var(--paper-alt); border-radius: 20px; padding: 28px; display: flex; flex-direction: column; }
        .testi-card svg.quote-mark { color: var(--marigold); margin-bottom: 12px; }
        .testi-card p.quote { font-size: 14.5px; line-height: 1.7; color: #3A3F52; flex: 1; margin: 0 0 18px; font-style: italic; }
        .testi-name { font-weight: 700; font-size: 14px; color: var(--blue); font-family: 'Space Grotesk', sans-serif; }
        .testi-role { font-size: 12px; color: #6b7080; }

        /* ---------- CONTACT ---------- */
        .contact-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 56px; }
        .contact-item { display: flex; gap: 16px; margin-bottom: 24px; }
        .contact-item .ic {
          width: 40px; height: 40px; border-radius: 10px; background: var(--blue); color: #fff;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .contact-item h4 { margin: 0 0 4px; font-size: 15px; color: var(--blue); font-family: 'Space Grotesk', sans-serif; }
        .contact-item p { margin: 0; font-size: 14.5px; color: #4A4F63; line-height: 1.5; }
        .contact-item a { color: inherit; text-decoration: none; }
        .form-card { background: var(--paper); border: 1px solid #DDE4F0; border-radius: 22px; padding: 32px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
        .field { display: flex; flex-direction: column; gap: 6px; }
        .field.full { grid-column: 1 / -1; }
        .field label { font-size: 12.5px; font-weight: 600; color: var(--blue); }
        .field input, .field select, .field textarea {
          border: 1.5px solid #DDE4F0; border-radius: 10px; padding: 11px 13px; font-size: 14.5px;
          font-family: 'Inter', sans-serif; background: #fff; color: var(--ink);
        }
        .field input:focus, .field select:focus, .field textarea:focus { outline: none; border-color: var(--marigold); }
        .form-submit {
          width: 100%; margin-top: 6px; background: var(--blue); color: #fff; border: none;
          border-radius: 999px; padding: 14px; font-size: 15px; font-weight: 600; cursor: pointer;
          transition: background 0.25s ease;
        }
        .form-submit:hover { background: var(--blue-dp); }
        .form-note { font-size: 12px; color: #8a8fa0; margin-top: 10px; text-align: center; }

        /* ---------- FOOTER ---------- */
        footer { background: var(--blue-dp); color: #C9D3E8; padding: 54px 6vw 26px; }
        .footer-grid { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 40px; }
        .footer-brand { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
        .footer-brand img { width: 34px; height: 34px; border-radius: 50%; }
        .footer-brand .name { font-family: 'Space Grotesk', sans-serif; font-size: 18px; color: #fff; }
        footer p.tag { font-size: 13.5px; color: #A9B4CC; max-width: 32ch; line-height: 1.6; }
        footer h5 { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.1em; color: var(--marigold); margin: 0 0 16px; text-transform: uppercase; }
        footer ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
        footer a { color: #C9D3E8; text-decoration: none; font-size: 14px; }
        footer a:hover { color: var(--marigold); }
        .footer-bottom {
          max-width: 1200px; margin: 38px auto 0; padding-top: 22px; border-top: 1px solid rgba(201,211,232,0.15);
          display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; font-size: 12.5px; color: #8f9ab3;
        }

        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr; }
          .pillars { grid-template-columns: 1fr; }
          .wing-cards { grid-template-columns: 1fr; }
          .gallery-grid { grid-template-columns: 1fr; }
          .timeline { grid-template-columns: 1fr 1fr; row-gap: 34px; }
          .timeline::before { display: none; }
          .testi-grid { grid-template-columns: 1fr; }
          .contact-grid { grid-template-columns: 1fr; }
          .form-row { grid-template-columns: 1fr; }
          .footer-grid { grid-template-columns: 1fr 1fr; }
          .admissions-cta { flex-direction: column; align-items: flex-start; }
        }
        @media (prefers-reduced-motion: reduce) {
          .reveal, .emblem-rotate, .emblem-dot { animation: none !important; transition: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <a href="#top" className="nav-logo">
          <img src={LOGO_IMG} alt="Global Academy emblem" className="nav-logo-img" />
          <span className="nav-logo-text">
            <span className="name">Global Academy</span>
            <span className="sub">BARDIBAS · ESTD. 2060 B.S.</span>
          </span>
        </a>
        <div className="nav-links">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href}>{l.label}</a>
          ))}
        </div>
        <button className="nav-cta desktop-only">Apply Now <ArrowRight size={15} /></button>
        <button className="nav-burger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <Menu size={26} />
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={28} />
          </button>
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
          ))}
          <button className="btn-gold" onClick={() => setMenuOpen(false)}>Apply Now</button>
        </div>
      )}

      {/* HERO */}
      <header id="top" className="hero">
        <div className="hero-bg"><img src={HERO_IMG} alt="Global Academy students and staff on campus" /></div>
        <div className="hero-content">
          <span className="eyebrow"><span className="eyebrow-dot" />Bardibas-1, Mahottari · Nepal</span>
          <h1>A global outlook, <span>rooted in Bardibas.</span></h1>
          <p className="lede">
            Global Academy has taught the children of Mahottari since 2060 B.S. — small
            classes, teachers who stay for years, and a campus that turns every national day
            into a lesson worth remembering.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Schedule a Visit <ArrowRight size={16} /></button>
            <button className="btn-secondary">Call the Office</button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><div className="num">2060 B.S.</div><div className="lbl">Established</div></div>
            <div className="hero-stat"><div className="num">1–10</div><div className="lbl">Grades taught</div></div>
            <div className="hero-stat"><div className="num">Bardibas-1</div><div className="lbl">Mahottari, Nepal</div></div>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about">
        <div className="section-inner">
          <Reveal>
            <GlobeDivider />
            <div className="section-head">
              <span className="mono" style={{ color: "var(--magenta)", fontSize: 12 }}>ABOUT US</span>
              <h2 style={{ color: "var(--blue)" }}>A school named for the world, built for its own neighbourhood.</h2>
            </div>
          </Reveal>
          <div className="about-grid">
            <Reveal>
              <div className="emblem-wrap"><EmblemMark /></div>
            </Reveal>
            <Reveal delay={100}>
              <div className="about-copy">
                <p>
                  Global Academy has been part of Bardibas-1 since 2060 B.S., teaching Grades
                  1 through 10 on a campus that families here have watched grow year by year.
                  Our emblem — a globe cradling an open book and pen — is a promise we make
                  to every new student: the world is bigger than this town, and we intend to
                  prepare you for it.
                </p>
                <p>
                  That promise shows up in small ways as much as big ones — in teachers who
                  greet students by name in the corridor, in a cultural calendar that treats
                  national days as full school events, and in a staff room that has taught
                  siblings from the same families for years.
                </p>
                <div className="pillars">
                  {pillars.map((p) => (
                    <div className="pillar-card" key={p.title}>
                      <div className="pillar-icon"><p.icon size={18} /></div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ACADEMICS */}
      <section id="academics" className="section-alt">
        <div className="section-inner">
          <Reveal>
            <GlobeDivider />
            <div className="section-head">
              <span className="mono" style={{ color: "var(--magenta)", fontSize: 12 }}>ACADEMICS</span>
              <h2 style={{ color: "var(--blue)" }}>From first letters to SEE boards, in one continuous campus.</h2>
              <p>Every wing hands the next a student who's already comfortable asking questions in class.</p>
            </div>
          </Reveal>
          <div className="wing-cards">
            {wings.map((w, i) => (
              <Reveal delay={i * 100} key={w.name}>
                <div className={`wing-card tone-${w.tone}`}>
                  <div className="wing-icon"><w.icon size={20} /></div>
                  <h3>{w.name}</h3>
                  <span className="grades">{w.grades}</span>
                  <p className="desc">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery">
        <div className="section-inner">
          <Reveal>
            <GlobeDivider />
            <div className="section-head">
              <span className="mono" style={{ color: "var(--magenta)", fontSize: 12 }}>CAMPUS LIFE</span>
              <h2 style={{ color: "var(--blue)" }}>What a day at Global Academy looks like.</h2>
            </div>
          </Reveal>
          <div className="gallery-grid">
            <Reveal className="gallery-photo">
              <img src={HERO_IMG} alt="Students, teachers and staff of Global Academy gathered in the courtyard for a school celebration, many in traditional dress" />
              <div className="gallery-caption">Students and staff gathered in the courtyard for one of our school celebrations.</div>
            </Reveal>
            <Reveal delay={100} className="gallery-side">
              <div className="emblem-card">
                <img src={LOGO_IMG} alt="Global Academy emblem" />
                <h4>Our Emblem</h4>
                <p>A globe for outlook, an open book for learning, a pen to write what comes next — the three ideas we build every class around.</p>
              </div>
              <div className="flag-strip">
                <div className="ic"><Flag size={18} /></div>
                <p>National days are full school events here — assemblies, performances, and every student in their best dress, tika and all.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ADMISSIONS */}
      <section id="admissions" className="section-dark">
        <div className="section-inner">
          <Reveal>
            <GlobeDivider tone="gold" />
            <div className="section-head">
              <span className="mono" style={{ color: "var(--marigold)", fontSize: 12 }}>ADMISSIONS</span>
              <h2 style={{ color: "#fff" }}>Four simple steps, no written test before Grade 9.</h2>
              <p>We'd rather spend twenty minutes talking with your child than an hour watching them fill in bubbles.</p>
            </div>
          </Reveal>
          <div className="timeline">
            {admissionSteps.map((s, i) => (
              <Reveal delay={i * 100} key={s.step} className="step">
                <div className="step-num">{s.step}</div>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
                <span className="when">{s.when}</span>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300}>
            <div className="admissions-cta">
              <div>
                <h3>Ready to see the campus?</h3>
                <p>Visit our office in Bardibas-1 any weekday, or call ahead to arrange a tour.</p>
              </div>
              <button className="btn-gold">Book a Campus Visit <ArrowRight size={16} /></button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section>
        <div className="section-inner">
          <Reveal>
            <GlobeDivider />
            <div className="section-head">
              <span className="mono" style={{ color: "var(--magenta)", fontSize: 12 }}>FAMILIES TELL US</span>
              <h2 style={{ color: "var(--blue)" }}>In their own words.</h2>
            </div>
          </Reveal>
          <div className="testi-grid">
            {testimonials.map((t, i) => (
              <Reveal delay={i * 100} key={t.name}>
                <div className="testi-card">
                  <Quote className="quote-mark" size={20} />
                  <p className="quote">"{t.quote}"</p>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-alt">
        <div className="section-inner">
          <Reveal>
            <GlobeDivider />
            <div className="section-head">
              <span className="mono" style={{ color: "var(--magenta)", fontSize: 12 }}>CONTACT</span>
              <h2 style={{ color: "var(--blue)" }}>Come see it for yourself.</h2>
            </div>
          </Reveal>
          <div className="contact-grid">
            <Reveal>
              <div className="contact-item">
                <div className="ic"><MapPin size={18} /></div>
                <div><h4>Campus Address</h4><p>Global Academy, Bardibas-1, Mahottari, Nepal</p></div>
              </div>
              <div className="contact-item">
                <div className="ic"><Phone size={18} /></div>
                <div><h4>Phone</h4><p><a href="tel:+9779801674620">+977 980-1674620</a></p></div>
              </div>
              <div className="contact-item">
                <div className="ic"><Mail size={18} /></div>
                <div><h4>Email</h4><p><a href="mailto:arjunsir143u@gmail.com">arjunsir143u@gmail.com</a></p></div>
              </div>
              <div className="contact-item">
                <div className="ic"><Clock size={18} /></div>
                <div><h4>Office Hours</h4><p>Sunday – Friday, school hours</p></div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="form-card">
                <div className="form-row">
                  <div className="field"><label>Parent name</label><input type="text" placeholder="Your full name" /></div>
                  <div className="field"><label>Phone</label><input type="tel" placeholder="+977" /></div>
                </div>
                <div className="form-row">
                  <div className="field"><label>Email</label><input type="email" placeholder="you@email.com" /></div>
                  <div className="field">
                    <label>Grade applying for</label>
                    <select defaultValue="">
                      <option value="" disabled>Select grade</option>
                      <option>Grade 1</option><option>Grade 2</option><option>Grade 3</option>
                      <option>Grade 6</option><option>Grade 9</option><option>Grade 10</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="field full"><label>Message</label><textarea rows={4} placeholder="Tell us a little about your child" /></div>
                </div>
                <button className="form-submit" type="button">Send Enquiry</button>
                <p className="form-note">We reply within two working days.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img src={LOGO_IMG} alt="Global Academy emblem" />
              <span className="name">Global Academy</span>
            </div>
            <p className="tag">Teaching Grades 1–10 in Bardibas-1, Mahottari, since 2060 B.S.</p>
          </div>
          <div>
            <h5>Explore</h5>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#academics">Academics</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#admissions">Admissions</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5>Academics</h5>
            <ul>
              <li><a href="#academics">Basic Level (1–8)</a></li>
              <li><a href="#academics">Secondary Level (9–10)</a></li>
              <li><a href="#academics">Arts & Culture Wing</a></li>
            </ul>
          </div>
          <div>
            <h5>Connect</h5>
            <ul>
              <li><a href="tel:+9779801674620">+977 980-1674620</a></li>
              <li><a href="mailto:arjunsir143u@gmail.com">arjunsir143u@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Global Academy, Bardibas. All rights reserved.</span>
          {/* <span>Built with the school's own photos and emblem.</span> */}
        </div>
      </footer>
    </div>
  );
}
