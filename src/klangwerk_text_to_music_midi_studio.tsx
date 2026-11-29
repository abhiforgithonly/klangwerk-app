import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Square,
  Download,
  Heart,
  LogOut,
  Plus,
  Sparkles,
  Sliders,
  Music,
  CheckCircle2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Volume2,
  ShieldCheck,
  Layers,
  Zap,
  Disc
} from 'lucide-react';

// =========================================================================
// 1. INITIAL DATA & CONSTANTS
// =========================================================================
const PITCH_NAMES = ['C5', 'B4', 'A4', 'G4', 'E4', 'C4', 'A3', 'F3'];
const PITCH_FREQS = [523.25, 493.88, 440.00, 392.00, 329.63, 261.63, 220.00, 174.61];
const MIDI_NOTES = [72, 71, 69, 67, 64, 60, 57, 53];

const INITIAL_TRACKS = [
  {
    id: 1,
    title: 'Nordic Morning Mist',
    genre: 'Ambient Piano',
    mood: 'Peaceful',
    bpm: 84,
    musicalKey: 'C Major',
    duration: '01:54',
    liked: true,
    coverColor: 'from-sky-100 to-indigo-100',
    prompt: 'Felt upright piano with soft tape flutter and distant string harmonics',
    waveform: [28, 45, 62, 55, 78, 84, 65, 42, 58, 72, 88, 92, 76, 60, 48, 68, 85, 90, 74, 52, 40, 64],
    midiGrid: [
      [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0]
    ]
  },
  {
    id: 2,
    title: 'Kyoto Rain on Glass',
    genre: 'Lo-Fi & Soul',
    mood: 'Reflective',
    bpm: 92,
    musicalKey: 'F Minor',
    duration: '02:12',
    liked: false,
    coverColor: 'from-amber-100 to-orange-100',
    prompt: 'Warm Rhodes electric piano, dusty rimshot groove, subtle vinyl crackle',
    waveform: [35, 58, 74, 82, 66, 54, 79, 91, 84, 68, 52, 75, 89, 94, 72, 61, 80, 86, 69, 55, 77, 88],
    midiGrid: [
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0],
      [1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]
    ]
  },
  {
    id: 3,
    title: 'Archipelago Pulse',
    genre: 'Minimal Electronica',
    mood: 'Focused',
    bpm: 118,
    musicalKey: 'D Minor',
    duration: '02:38',
    liked: true,
    coverColor: 'from-indigo-100 to-purple-100',
    prompt: 'Plucked modular marimba arpeggio over warm sub-bass and crisp micro-percussion',
    waveform: [42, 68, 85, 72, 90, 95, 78, 64, 88, 92, 76, 81, 96, 89, 70, 62, 84, 91, 79, 68, 93, 87],
    midiGrid: [
      [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
      [0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0]
    ]
  },
  {
    id: 4,
    title: 'Solstice Documentary Cue',
    genre: 'Chamber Strings',
    mood: 'Inspiring',
    bpm: 76,
    musicalKey: 'G Major',
    duration: '01:40',
    liked: false,
    coverColor: 'from-emerald-100 to-teal-100',
    prompt: 'Intimate string quartet ostinato with acoustic guitar harmonics for editorial film',
    waveform: [22, 34, 48, 61, 72, 68, 75, 83, 89, 84, 76, 65, 71, 82, 91, 87, 79, 68, 62, 74, 85, 80],
    midiGrid: [
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
      [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0]
    ]
  }
];

const TESTIMONIALS = [
  {
    quote: '“Klangwerk helps me score client films in minutes instead of digging through stock libraries—and having the MIDI stems lets me reshape the ending cadence effortlessly.”',
    author: 'Jimmy Candy',
    role: 'Commercial Video Editor',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=640&q=80'
  },
  {
    quote: '“Describing a scene in plain words and immediately exporting both a mastered WAV and 4-channel MIDI into Logic Pro has completely transformed our studio workflow.”',
    author: 'Anders Andersson',
    role: 'Documentary Filmmaker',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=640&q=80'
  },
  {
    quote: '“Zero copyright claims across 90+ YouTube essays this year. Every cue feels warm, organic, and tailored to our pacing rather than generic loops.”',
    author: 'Jessica Jane',
    role: 'Independent Creator & Director',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=640&q=80'
  }
];

const MOOD_TREE = {
  Hopeful: ['Sunrise Acoustic', 'Gentle Strings'],
  Inspiring: ['Documentary Pulse', 'Uplifting Piano'],
  Peaceful: ['Warm Piano', 'Nordic Rain', 'Soft Rhodes'],
  Playful: ['Marimba Bounce', 'Pizzicato'],
  Sad: ['Solo Cello', 'Distant Tape'],
  Serious: ['Minimal Pulse', 'Deep Drone']
};

// =========================================================================
// 2. REAL BINARY STANDARD MIDI (.MID) EXPORTER
// =========================================================================
function exportTrackToMidiFile(track) {
  const events = [];
  const mpqn = Math.round(60000000 / track.bpm);
  events.push({
    delta: 0,
    bytes: [0xff, 0x51, 0x03, (mpqn >> 16) & 0xff, (mpqn >> 8) & 0xff, mpqn & 0xff]
  });

  const ticksPerStep = 120;
  let lastTick = 0;
  const noteEvents = [];

  for (let step = 0; step < 16; step++) {
    const startTick = step * ticksPerStep;
    const endTick = startTick + 100;
    track.midiGrid.forEach((row, rowIdx) => {
      if (row[step] === 1) {
        noteEvents.push({ tick: startTick, bytes: [0x90, MIDI_NOTES[rowIdx], 92] });
        noteEvents.push({ tick: endTick, bytes: [0x80, MIDI_NOTES[rowIdx], 0] });
      }
    });
  }

  noteEvents.sort((a, b) => a.tick - b.tick);
  noteEvents.forEach((ev) => {
    const delta = ev.tick - lastTick;
    lastTick = ev.tick;
    events.push({ delta, bytes: ev.bytes });
  });

  events.push({ delta: 0, bytes: [0xff, 0x2f, 0x00] });

  const encodeVarLen = (val) => {
    let buffer = val & 0x7f;
    const out = [];
    while ((val >>= 7)) {
      buffer <<= 8;
      buffer |= (val & 0x7f) | 0x80;
    }
    while (true) {
      out.push(buffer & 0xff);
      if (buffer & 0x80) buffer >>= 8;
      else break;
    }
    return out;
  };

  const trackBytes = [];
  events.forEach((ev) => {
    trackBytes.push(...encodeVarLen(ev.delta), ...ev.bytes);
  });

  const headerChunk = [
    0x4d, 0x54, 0x68, 0x64,
    0x00, 0x00, 0x00, 0x06,
    0x00, 0x00,
    0x00, 0x01,
    0x01, 0xe0
  ];

  const len = trackBytes.length;
  const trackHeader = [
    0x4d, 0x54, 0x72, 0x6b,
    (len >> 24) & 0xff,
    (len >> 16) & 0xff,
    (len >> 8) & 0xff,
    len & 0xff
  ];

  const fullFile = new Uint8Array([...headerChunk, ...trackHeader, ...trackBytes]);
  const blob = new Blob([fullFile], { type: 'audio/midi' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = track.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  link.href = url;
  link.download = `${slug}-${track.bpm}bpm.mid`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return `${slug}-${track.bpm}bpm.mid`;
}

// =========================================================================
// 3. ATMOSPHERIC BACKGROUND & SHARED BRAND COMPONENTS
// =========================================================================
function AtmosphericBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#F9F9FB]" aria-hidden="true">
      {/* Custom Keyframes for Smooth Fluid Aurora & Acoustic Ribbon Motion */}
      <style>{`
        @keyframes auroraFloatOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          33% { transform: translate3d(60px, 40px, 0) scale(1.08); }
          66% { transform: translate3d(-40px, 70px, 0) scale(0.95); }
        }
        @keyframes auroraFloatTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          40% { transform: translate3d(-70px, -45px, 0) scale(1.1); }
          75% { transform: translate3d(45px, -25px, 0) scale(0.96); }
        }
        @keyframes waveDriftSlow {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes pulseRipple {
          0%, 100% { transform: scale(0.96); opacity: 0.35; }
          50% { transform: scale(1.04); opacity: 0.65; }
        }
        .animate-aurora-1 {
          animation: auroraFloatOne 18s ease-in-out infinite;
        }
        .animate-aurora-2 {
          animation: auroraFloatTwo 22s ease-in-out infinite;
        }
        .animate-wave-slow {
          animation: waveDriftSlow 26s linear infinite;
        }
        .animate-wave-reverse {
          animation: waveDriftSlow 34s linear infinite reverse;
        }
        .animate-ripple {
          animation: pulseRipple 11s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle Tactile Paper Grain Texture */}
      <div
        className="absolute inset-0 opacity-[0.028]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Drifting Pastel Harmonic Aurora Orbs */}
      <div className="absolute -top-36 left-[6%] w-[580px] h-[580px] rounded-full bg-gradient-to-tr from-blue-200/45 via-indigo-200/35 to-sky-100/40 blur-[115px] animate-aurora-1" />
      <div className="absolute top-[18%] right-[4%] w-[540px] h-[540px] rounded-full bg-gradient-to-bl from-violet-200/45 via-fuchsia-100/30 to-indigo-100/40 blur-[120px] animate-aurora-2" />
      <div className="absolute bottom-[-8%] left-[22%] w-[620px] h-[620px] rounded-full bg-gradient-to-r from-sky-200/35 via-blue-100/40 to-emerald-100/25 blur-[130px] animate-aurora-1" />

      {/* Concentric Harmonic Acoustic Rings */}
      <div className="absolute top-24 right-[10%] w-[440px] h-[440px] rounded-full border border-indigo-400/[0.08] animate-ripple hidden lg:block" />
      <div
        className="absolute top-36 right-[12.5%] w-[340px] h-[340px] rounded-full border border-blue-400/[0.09] animate-ripple hidden lg:block"
        style={{ animationDelay: '2.5s' }}
      />

      {/* Flowing Seamless Harmonic Sine-Wave Ribbons */}
      <div className="absolute top-[26%] left-0 w-[200%] h-64 opacity-70 animate-wave-slow">
        <svg className="w-full h-full" viewBox="0 0 2880 260" fill="none" preserveAspectRatio="none">
          <path
            d="M0 130 C 360 30, 720 230, 1080 130 C 1260 80, 1350 105, 1440 130 C 1800 30, 2160 230, 2520 130 C 2700 80, 2790 105, 2880 130"
            stroke="url(#klangWaveGrad1)"
            strokeWidth="1.6"
          />
          <path
            d="M0 155 C 360 245, 720 45, 1080 155 C 1260 205, 1350 180, 1440 155 C 1800 245, 2160 45, 2520 155 C 2700 205, 2790 180, 2880 155"
            stroke="url(#klangWaveGrad2)"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />
          <defs>
            <linearGradient id="klangWaveGrad1" x1="0" y1="0" x2="2880" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.16" />
              <stop offset="50%" stopColor="#6366F1" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.16" />
            </linearGradient>
            <linearGradient id="klangWaveGrad2" x1="0" y1="0" x2="2880" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.12" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Counter-Drifting Lower Harmonic Ribbon */}
      <div className="absolute bottom-[14%] left-0 w-[200%] h-48 opacity-55 animate-wave-reverse">
        <svg className="w-full h-full" viewBox="0 0 2880 200" fill="none" preserveAspectRatio="none">
          <path
            d="M0 100 C 480 180, 960 20, 1440 100 C 1920 180, 2400 20, 2880 100"
            stroke="rgba(59, 130, 246, 0.14)"
            strokeWidth="1.4"
          />
        </svg>
      </div>
    </div>
  );
}

function BrandLogo({ onClick, size = 'md' }) {
  const iconBox = size === 'sm' ? 'w-6 h-6' : 'w-7 h-7';
  const textClass = size === 'sm' ? 'text-base' : 'text-lg';
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 group focus:outline-none"
    >
      <span
        className={`${iconBox} rounded-lg bg-gradient-to-tr from-slate-900 via-blue-700 to-blue-500 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform`}
      >
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 16V8M8 19V5M12 15V9M16 20V4M20 14V10"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={`${textClass} font-bold tracking-tight text-slate-900`}>
        Klangwerk
      </span>
    </button>
  );
}

function PublicNavbar({
  currentView,
  navigateTo,
  isAuthenticated,
  handleLogout,
  announcementVisible,
  setAnnouncementVisible
}) {
  return (
    <>
      {announcementVisible && (
        <div className="relative z-30 bg-[#090A0F] text-white text-xs py-2.5 px-4">
          <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-center pr-6">
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-blue-600 text-[10px] font-bold">
              ✦
            </span>
            <span className="text-slate-300">
              Studio Release v2.4 — Export phase-aligned 4-channel MIDI &amp; stems from plain text prompts.
            </span>
            <button
              type="button"
              onClick={() => navigateTo('features')}
              className="text-blue-400 hover:text-blue-300 font-medium underline underline-offset-2"
            >
              Explore specs →
            </button>
          </div>
          <button
            type="button"
            onClick={() => setAnnouncementVisible(false)}
            aria-label="Close banner"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <BrandLogo onClick={() => navigateTo('landing')} size="md" />
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
              <button
                type="button"
                onClick={() => navigateTo('app')}
                className="hover:text-slate-900 transition"
              >
                Create Music
              </button>
              <button
                type="button"
                onClick={() => navigateTo('features')}
                className={`${
                  currentView === 'features' ? 'text-blue-600 font-semibold' : 'hover:text-slate-900'
                } transition`}
              >
                Features &amp; MIDI
              </button>
              <button
                type="button"
                onClick={() => {
                  navigateTo('landing');
                  setTimeout(() => document.getElementById('pricing-licenses')?.scrollIntoView({ behavior: 'smooth' }), 60);
                }}
                className="hover:text-slate-900 transition"
              >
                Licensing
              </button>
              <button
                type="button"
                onClick={() => {
                  navigateTo('landing');
                  setTimeout(() => document.getElementById('testimonials-section')?.scrollIntoView({ behavior: 'smooth' }), 60);
                }}
                className="hover:text-slate-900 transition"
              >
                Creators
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <button
                  type="button"
                  onClick={() => navigateTo('app')}
                  className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition shadow-sm"
                >
                  Open Studio
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3.5 py-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-medium transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigateTo('login')}
                  className="px-3.5 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('signup')}
                  className="px-4 py-2 rounded-full bg-[#090A0F] hover:bg-slate-800 text-white text-sm font-semibold transition shadow-sm"
                >
                  Sign up
                </button>
              </>
            )}
          </div>
        </div>
      </header>
    </>
  );
}

function DarkFooter({ navigateTo, isAuthenticated }) {
  return (
    <>
      <section id="pricing-licenses" className="relative z-10 bg-[#090A0F] text-white pt-20 pb-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Ready to compose?</h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
              Generate original royalty-free tracks from plain text prompts and export full multi-track MIDI &amp; stems in seconds.
            </p>
            <button
              type="button"
              onClick={() => navigateTo(isAuthenticated ? 'app' : 'signup')}
              className="px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition shadow-lg shadow-blue-600/25"
            >
              Start for free
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <div className="rounded-2xl bg-[#12141D] border border-slate-800/90 p-7 sm:p-8 hover:border-slate-700 transition">
              <div className="w-9 h-9 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Free license for unsubscribers</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Keep a lifetime personal license to any track and MIDI file you generate during your studio trial—even if you never subscribe.
              </p>
            </div>

            <div className="rounded-2xl bg-[#12141D] border border-slate-800/90 p-7 sm:p-8 hover:border-slate-700 transition">
              <div className="w-9 h-9 rounded-xl bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-5">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Commercial and game license</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Full clearance for monetized YouTube channels, indie games, client commercials, and streaming platforms with downloadable MIDI ownership.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 bg-white/90 backdrop-blur-md border-t border-slate-200/80 py-5 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <BrandLogo onClick={() => navigateTo('landing')} size="sm" />
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <button type="button" onClick={() => navigateTo('features')} className="hover:text-slate-900">
              MIDI Engine
            </button>
            <button type="button" onClick={() => navigateTo('app')} className="hover:text-slate-900">
              Web Studio
            </button>
            <button type="button" onClick={() => navigateTo('login')} className="hover:text-slate-900">
              Account
            </button>
          </div>
          <p className="text-xs text-slate-500">© 2026 — Designed and Developed by Klangwerk</p>
        </div>
      </footer>
    </>
  );
}

// =========================================================================
// 4. LANDING PAGE VIEW
// =========================================================================
function LandingView({ tracks, navigateTo, openDemoModal }) {
  const [demoGenre, setDemoGenre] = useState('Cinematic Ambient');
  const [demoLength, setDemoLength] = useState('02:00');
  const [demoTempo, setDemoTempo] = useState('Medium (94 BPM)');
  const [expandedMood, setExpandedMood] = useState('Peaceful');
  const [selectedSubMood, setSelectedSubMood] = useState('Warm Piano');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div className="relative z-10">
      {/* HERO SECTION */}
      <section className="pt-14 sm:pt-20 pb-16 px-4 sm:px-6 border-b border-slate-200/60">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-xs border border-slate-200/80 text-xs font-medium text-slate-600 mb-6 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            <span>Text-to-Audio &amp; Multi-Track MIDI Synthesis</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-5">
            Stop searching for the song<br className="hidden sm:inline" />
            you need.{' '}
            <span
              className="italic font-normal text-blue-600 tracking-normal text-[1.12em]"
              style={{ fontFamily: "'Newsreader', Georgia, serif" }}
            >
              Compose it.
            </span>
          </h1>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
            Royalty-free music &amp; editable MIDI generated for you. Describe your scene, mood, or tempo, and Klangwerk composes original stems you own.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
            <button
              type="button"
              onClick={() => navigateTo('app')}
              className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition shadow-md shadow-blue-600/20"
            >
              Create a song
            </button>
            <button
              type="button"
              onClick={openDemoModal}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-800 hover:text-blue-600 transition"
            >
              <span>Video demo</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3-TIER STACKED DAW PREVIEW */}
        <div className="max-w-4xl mx-auto relative pt-4">
          {/* Tier 1 */}
          <div className="hidden sm:flex items-center justify-between mx-auto w-[84%] bg-white/85 backdrop-blur-xs border border-slate-200/90 rounded-t-2xl px-5 py-3 shadow-xs -mb-2">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-slate-900 inline-block" />
              <span className="text-xs font-bold text-slate-800">Klangwerk</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-500">
              <span className="px-2.5 py-0.5 rounded-full border border-blue-200 bg-blue-50 text-blue-700 font-medium">
                Find Music
              </span>
              <span className="px-2.5 py-0.5 rounded-full border border-slate-200">Genre</span>
              <span className="px-2.5 py-0.5 rounded-full border border-slate-200">Mood</span>
              <span className="px-2.5 py-0.5 rounded-full border border-slate-200">MIDI</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-medium">
              Create a Song
            </span>
          </div>

          {/* Tier 2 */}
          <div className="hidden sm:flex items-center justify-between mx-auto w-[92%] bg-white/95 border border-slate-200 rounded-t-2xl px-5 py-3.5 shadow-sm -mb-2 relative z-10">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-800">Klangwerk</span>
              <span className="text-slate-300">|</span>
              <span className="text-xs text-slate-500">
                Music list <strong className="text-slate-900 font-mono">128</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                92 BPM • Fm
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-medium">
                Export .MID
              </span>
            </div>
          </div>

          {/* Foreground Interactive DAW Card */}
          <div
            onClick={() => navigateTo('app')}
            className="cursor-pointer group bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] overflow-hidden relative z-20 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="hidden md:flex md:col-span-3 border-r border-slate-100 bg-slate-50/70 p-4 flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <span className="w-5 h-5 rounded-md bg-slate-900 flex items-center justify-center text-white text-[10px] font-bold">
                      |||
                    </span>
                    <span className="text-sm font-bold text-slate-900">Klangwerk</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="px-3 py-2 rounded-lg bg-blue-50 text-blue-700 font-semibold flex items-center gap-2">
                      <span>●</span> Create Music
                    </div>
                    <div className="px-3 py-2 rounded-lg text-slate-600 flex items-center gap-2">
                      <span>○</span> MIDI Piano Roll
                    </div>
                    <div className="px-3 py-2 rounded-lg text-slate-600 flex items-center gap-2">
                      <span>○</span> Stem Mixer
                    </div>
                    <div className="px-3 py-2 rounded-lg text-slate-600 flex items-center gap-2">
                      <span>○</span> Downloads
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-200/70 text-[11px] text-slate-500">
                  Click anywhere to launch full studio →
                </div>
              </div>

              <div className="md:col-span-9 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Create your own music</h3>
                    <p className="text-xs text-slate-500">
                      Prompt-to-audio + 4-channel MIDI stems ready for DAW import
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-slate-900 group-hover:bg-blue-600 text-white text-xs font-semibold transition">
                    Open Studio
                  </span>
                </div>

                <div className="space-y-2.5">
                  {tracks.slice(0, 4).map((t, idx) => (
                    <div
                      key={t.id}
                      className={`flex items-center justify-between gap-3 p-2.5 rounded-xl border ${
                        idx === 1 ? 'border-blue-200 bg-blue-50/35' : 'border-slate-100 hover:bg-slate-50'
                      } transition`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-lg bg-gradient-to-br ${t.coverColor} flex items-center justify-center text-xs font-bold text-slate-700 shrink-0`}
                        >
                          {idx === 1 ? '▶' : idx + 1}
                        </span>
                        <div className="truncate">
                          <div className="text-xs font-semibold text-slate-900 truncate">{t.title}</div>
                          <div className="text-[11px] text-slate-400 truncate">
                            {t.genre} • {t.musicalKey}
                          </div>
                        </div>
                      </div>
                      <span className="hidden sm:inline font-mono text-[11px] text-slate-500">{t.duration}</span>
                      <div className="hidden sm:flex items-end gap-[2px] h-5 w-28">
                        {t.waveform.slice(0, 18).map((v, wIdx) => (
                          <span
                            key={wIdx}
                            className={`w-1 rounded-full ${idx === 1 ? 'bg-blue-500' : 'bg-slate-300'}`}
                            style={{ height: `${Math.max(20, v)}%` }}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                        <span className="px-2 py-0.5 rounded bg-slate-100 font-mono text-[10px] text-slate-600">
                          .MID
                        </span>
                        <span>↓</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED BY LOGO STRIP */}
      <section className="py-12 px-4 sm:px-6 border-b border-slate-200/60 bg-white/75 backdrop-blur-xs">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs font-medium text-slate-500 mb-7">
            Trusted by <span className="text-blue-600 font-semibold">filmmakers</span> and{' '}
            <span className="text-blue-600 font-semibold">music</span> creators
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 text-slate-400 font-semibold tracking-tight text-base sm:text-lg select-none">
            <span className="hover:text-slate-700 transition">● Spotify</span>
            <span className="hover:text-slate-700 transition">◎ SHAZAM</span>
            <span className="hover:text-slate-700 transition">☁ SOUNDCLOUD</span>
            <span className="hover:text-slate-700 transition">▶ YouTube</span>
            <span className="hover:text-slate-700 transition"> MUSIC</span>
            <span className="hover:text-slate-700 transition">♪ TikTok</span>
          </div>
        </div>
      </section>

      {/* BENTO FEATURE SECTION */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">
              Create unlimited music, customize the songs.
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Stream directly in our studio or export WAV and MIDI stems. Customize every chord, instrument, and tempo without ever worrying about royalties.
            </p>
          </div>

          {/* Wide Card 1 */}
          <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.06)] p-7 sm:p-10 mb-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-5">
                <Music className="w-5 h-5" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">Unimaginable possibilities.</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                Simply write a prompt or choose the genre and duration. Our harmonic synthesis engine composes a full arrangement and MIDI score for you.
              </p>
              <button
                type="button"
                onClick={() => navigateTo('app')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-blue-600 transition"
              >
                <span>Start creating</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-7 bg-slate-50/90 rounded-2xl border border-slate-200/80 p-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
                    Genre
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {['Cinematic Ambient', 'Lo-Fi Soul', 'Indie Electronic', 'Chamber Strings'].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setDemoGenre(g)}
                        className={`p-2 rounded-lg text-left text-[11px] font-medium border transition ${
                          demoGenre === g
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {g.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
                    Length
                  </div>
                  <div className="space-y-1.5">
                    {['00:30', '01:00', '02:00', '03:30'].map((len) => (
                      <button
                        key={len}
                        type="button"
                        onClick={() => setDemoLength(len)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-mono border transition ${
                          demoLength === len
                            ? 'bg-blue-50 border-blue-300 text-blue-700 font-semibold'
                            : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        <span>{len}</span>
                        <span
                          className={`w-2 h-2 rounded-full ${
                            demoLength === len ? 'bg-blue-600' : 'bg-slate-200'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
                    Tempo
                  </div>
                  <div className="space-y-1.5">
                    {['Slow (72 BPM)', 'Medium (94 BPM)', 'Fast (124 BPM)'].map((tmp) => (
                      <button
                        key={tmp}
                        type="button"
                        onClick={() => setDemoTempo(tmp)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] border transition ${
                          demoTempo === tmp
                            ? 'bg-blue-50 border-blue-300 text-blue-700 font-semibold'
                            : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        {tmp}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-500">
                  {demoGenre} • {demoLength}
                </span>
                <button
                  type="button"
                  onClick={() => navigateTo('app')}
                  className="px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold transition"
                >
                  Create Music
                </button>
              </div>
            </div>
          </div>

          {/* 2-Column Bento Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Mood & Instrument Tree */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.06)] p-7 sm:p-9 flex flex-col justify-between">
              <div className="mb-7">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-5">
                  <Sliders className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2.5">A lot of instrument &amp; mood.</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Klangwerk models acoustic pianos, analog synths, strings, and percussion so every MIDI channel maps cleanly to real instruments.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-slate-50 rounded-2xl border border-slate-200/70 p-4">
                <div className="space-y-1">
                  {Object.keys(MOOD_TREE).map((mood) => (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => {
                        setExpandedMood(mood);
                        setSelectedSubMood(MOOD_TREE[mood][0]);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                        expandedMood === mood
                          ? 'bg-blue-600 text-white font-semibold'
                          : 'text-slate-600 hover:bg-white'
                      }`}
                    >
                      <span>{mood}</span>
                      <span>›</span>
                    </button>
                  ))}
                </div>
                <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase text-slate-400 px-1.5">Sub-Palette</div>
                  {(MOOD_TREE[expandedMood] || []).map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSelectedSubMood(sub)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition ${
                        selectedSubMood === sub
                          ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      ● {sub}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Copyright Free Card */}
            <div className="bg-gradient-to-br from-white/95 via-indigo-50/60 to-blue-50/70 backdrop-blur-md rounded-3xl border border-slate-200/80 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.06)] p-7 sm:p-9 flex flex-col justify-between overflow-hidden relative">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-indigo-600 mb-5 shadow-xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2.5">Worry free, no copyright strike.</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Publish confidently on YouTube, Spotify, TikTok, or client films. Every generated note and MIDI sequence is cleared for monetization.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  { icon: '▶', label: 'YouTube', badge: 'bg-red-50 text-red-600', shift: '' },
                  { icon: '●', label: 'Spotify', badge: 'bg-emerald-50 text-emerald-600', shift: 'translate-y-2' },
                  { icon: '☁', label: 'SoundCloud', badge: 'bg-orange-50 text-orange-600', shift: '' },
                  { icon: '◎', label: 'Shazam', badge: 'bg-sky-50 text-sky-600', shift: '' },
                  { icon: '♪', label: 'TikTok', badge: 'bg-slate-100 text-slate-900', shift: 'translate-y-2' },
                  { icon: '.MID', label: 'Any DAW', badge: 'bg-indigo-50 text-indigo-600 font-mono text-xs', shift: '' }
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`bg-white/95 rounded-2xl border border-slate-200/80 p-3.5 shadow-sm flex flex-col items-center justify-center gap-1 ${item.shift}`}
                  >
                    <span className={`w-8 h-8 rounded-lg ${item.badge} flex items-center justify-center font-bold text-sm`}>
                      {item.icon}
                    </span>
                    <span className="text-[11px] font-medium text-slate-600">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Wide Card 2: Stem & MIDI adjustment */}
          <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.06)] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 mb-5">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">Adjust the music you need.</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                Mute stems, reshape MIDI notes on the piano roll, or shift the bridge intensity to match your cut—then export standard{' '}
                <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">.mid</code> files.
              </p>
              <button
                type="button"
                onClick={() => navigateTo('features')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-blue-600 transition"
              >
                <span>Explore MIDI &amp; stem engine</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200/80 p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-800 font-semibold">
                    Fm • 92 BPM
                  </span>
                  <span>4 Stems + MIDI</span>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('app')}
                  className="px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-semibold"
                >
                  Edit in Studio
                </button>
              </div>

              <div className="space-y-2.5 text-xs">
                {[
                  { name: 'Melody', blocks: ['bg-blue-200/80', 'bg-blue-600', 'bg-blue-500', 'bg-blue-300'] },
                  { name: 'Chords', blocks: ['bg-blue-500', 'bg-blue-600', 'bg-blue-200', 'bg-blue-600'] },
                  { name: 'Bass', blocks: ['bg-slate-200', 'bg-blue-500', 'bg-blue-600', 'bg-blue-400'] },
                  { name: 'Drums', blocks: ['bg-blue-300', 'bg-blue-600', 'bg-blue-600', 'bg-slate-200'] }
                ].map((row) => (
                  <div key={row.name} className="grid grid-cols-12 items-center gap-2">
                    <span className="col-span-3 font-medium text-slate-600">{row.name}</span>
                    <div className="col-span-9 grid grid-cols-4 gap-1.5 h-6">
                      {row.blocks.map((bg, i) => (
                        <div key={i} className={`rounded ${bg}`} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials-section" className="py-20 px-4 sm:px-6 bg-white/80 backdrop-blur-sm border-t border-slate-200/60">
        <div className="max-w-5xl mx-auto">
          <blockquote className="max-w-3xl mx-auto text-center text-xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug mb-12">
            {activeTestimonial.quote}
          </blockquote>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={item.author}
                onClick={() => setTestimonialIdx(idx)}
                className="cursor-pointer group"
              >
                <div
                  className={`relative rounded-2xl overflow-hidden bg-slate-100 aspect-[4/3] mb-3.5 border ${
                    testimonialIdx === idx ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-slate-200'
                  }`}
                >
                  <img
                    src={item.img}
                    alt={item.author}
                    className={`w-full h-full object-cover transition duration-500 ${
                      testimonialIdx === idx ? 'grayscale-0 scale-[1.02]' : 'grayscale group-hover:grayscale-0'
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-slate-900">{item.author}</div>
                    <div className="text-xs text-slate-500">{item.role}</div>
                  </div>
                  {testimonialIdx === idx && (
                    <span className="text-[11px] font-mono text-blue-600 font-semibold">Active</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              type="button"
              onClick={() => setTestimonialIdx((testimonialIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-slate-400 flex items-center justify-center text-slate-700 shadow-xs transition"
              aria-label="Previous creator"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setTestimonialIdx((testimonialIdx + 1) % TESTIMONIALS.length)}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-slate-400 flex items-center justify-center text-slate-700 shadow-xs transition"
              aria-label="Next creator"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// =========================================================================
// 5. FEATURES & MIDI ARCHITECTURE VIEW
// =========================================================================
function FeaturesView({ navigateTo, handleDownloadMidi, sampleTrack }) {
  return (
    <div className="relative z-10">
      <section className="pt-16 pb-14 px-4 sm:px-6 border-b border-slate-200/70">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-mono text-xs font-medium mb-4">
            ARCHITECTURE &amp; STUDIO CAPABILITIES
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4">
            From natural language to<br />
            <span
              className="italic font-normal text-blue-600 text-[1.12em]"
              style={{ fontFamily: "'Newsreader', Georgia, serif" }}
            >
              editable multi-track MIDI.
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
            Unlike black-box audio generators, Klangwerk composes symbolic harmonic structures first—giving you discrete MIDI tracks, clean stem separation, and deterministic tempo control.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigateTo('app')}
              className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
            >
              Launch Interactive Studio
            </button>
            <button
              type="button"
              onClick={() => handleDownloadMidi(sampleTrack)}
              className="px-5 py-3 rounded-full bg-white border border-slate-200 hover:border-slate-300 text-slate-800 text-sm font-semibold transition"
            >
              Download Sample .MID
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 bg-white/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="rounded-2xl border border-slate-200 p-6 bg-white">
              <div className="font-mono text-xs text-blue-600 font-semibold mb-2">01 / SEMANTIC PARSER</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Prompt to Harmonic Graph</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Describe instrumentation, cadence, or film pacing. Klangwerk infers modal scale, chord extensions (9ths, 11ths), and groove swing.
              </p>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-700">
                "92 BPM, F Dorian, Rhodes + Cello"
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 bg-white">
              <div className="font-mono text-xs text-indigo-600 font-semibold mb-2">02 / SYMBOLIC MIDI</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">4-Channel SMF Export</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Every note velocity, duration, and pitch bend is written to standard MIDI channels ready for Ableton Live, Logic Pro, or FL Studio.
              </p>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-700">
                CH1: Keys • CH2: Bass • CH3: Drums
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 bg-white">
              <div className="font-mono text-xs text-emerald-600 font-semibold mb-2">03 / NEURAL RENDERING</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">24-Bit Phase-Aligned Stems</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Acoustic instruments and analog synthesizers render directly from the MIDI score with zero phase bleed between stems.
              </p>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-700">
                48kHz WAV + Dry/Wet Bus
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="rounded-3xl border border-slate-200 overflow-hidden bg-white shadow-sm">
            <div className="px-6 py-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Studio &amp; Licensing Comparison</h2>
                <p className="text-xs text-slate-500">Transparent rights for solo creators, agencies, and game studios</p>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('signup')}
                className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold"
              >
                Create Free Account
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-6">Capability</th>
                    <th className="py-3.5 px-6">Starter (Free)</th>
                    <th className="py-3.5 px-6 text-blue-700">Creator Pro ($14/mo)</th>
                    <th className="py-3.5 px-6">Studio &amp; Game ($39/mo)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-3.5 px-6 font-medium">Text-to-Music Generations</td>
                    <td className="py-3.5 px-6">15 tracks / month</td>
                    <td className="py-3.5 px-6 font-semibold text-slate-900">Unlimited</td>
                    <td className="py-3.5 px-6 font-semibold text-slate-900">Unlimited + Priority</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-6 font-medium">Standard MIDI (.MID) Export</td>
                    <td className="py-3.5 px-6">Single track MIDI</td>
                    <td className="py-3.5 px-6 font-semibold text-blue-600">Multi-track 4-Channel SMF</td>
                    <td className="py-3.5 px-6 font-semibold text-blue-600">Multi-track + CC Automation</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-6 font-medium">Isolated WAV Stems</td>
                    <td className="py-3.5 px-6 text-slate-400">Stereo mix only</td>
                    <td className="py-3.5 px-6">Drums, Bass, Chords, Lead</td>
                    <td className="py-3.5 px-6">8-Stem + Dry/Wet</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-6 font-medium">Monetization &amp; Copyright</td>
                    <td className="py-3.5 px-6">Personal &amp; Social</td>
                    <td className="py-3.5 px-6">YouTube, Podcasts, Client Ads</td>
                    <td className="py-3.5 px-6">Full Commercial, Film &amp; Games</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// =========================================================================
// 6. AUTH VIEW (LOGIN & SIGN UP SPLIT SCREEN)
// =========================================================================
function AuthView({ mode, navigateTo, onAuthSuccess, onDemoLogin }) {
  const isSignup = mode === 'signup';
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('clara@nordicframe.se');
  const [password, setPassword] = useState('••••••••••••');

  const handleSubmit = (e) => {
    e.preventDefault();
    const resolvedName =
      fullName.trim() ||
      email
        .split('@')[0]
        .replace(/[._]/g, ' ')
        .replace(/\b\w/g, (l) => l.toUpperCase());
    onAuthSuccess({ name: resolvedName, email }, mode);
  };

  return (
    <div className="relative z-10 min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white/95 backdrop-blur-md">
      {/* Left Form Column */}
      <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-12">
        <div className="flex items-center justify-between">
          <BrandLogo onClick={() => navigateTo('landing')} size="md" />
          <button
            type="button"
            onClick={() => navigateTo('landing')}
            className="text-xs font-medium text-slate-500 hover:text-slate-900 transition"
          >
            ← Back to home
          </button>
        </div>

        <div className="max-w-sm w-full mx-auto my-10">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-2">
            {isSignup ? 'Create your studio account' : 'Welcome back to Klangwerk'}
          </h1>
          <p className="text-sm text-slate-500 mb-7">
            {isSignup
              ? 'Start generating royalty-free tracks and editable MIDI stems in seconds.'
              : 'Sign in to access your saved MIDI sessions, stems, and custom prompts.'}
          </p>

          <button
            type="button"
            onClick={onDemoLogin}
            className="w-full mb-5 py-2.5 px-4 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-xs font-semibold flex items-center justify-center gap-2 transition"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>1-Click Demo Studio Login (No password needed)</span>
          </button>

          <div className="relative flex py-2 items-center mb-5">
            <div className="flex-grow border-t border-slate-200" />
            <span className="flex-shrink mx-3 text-[11px] font-mono uppercase text-slate-400">or with email</span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignup && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Clara Lindqvist"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Work or creator email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-700">Password</label>
                {!isSignup && <span className="text-xs text-blue-600">Forgot password?</span>}
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#090A0F] hover:bg-slate-800 text-white text-sm font-semibold transition shadow-sm"
            >
              {isSignup ? 'Create Free Account' : 'Sign In to Studio'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            {isSignup ? 'Already have a Klangwerk account?' : 'New to Klangwerk?'}
            <button
              type="button"
              onClick={() => navigateTo(isSignup ? 'login' : 'signup')}
              className="text-blue-600 font-semibold hover:underline ml-1"
            >
              {isSignup ? 'Login here' : 'Create an account'}
            </button>
          </p>
        </div>

        <div className="text-xs text-slate-400 flex items-center justify-between">
          <span>Royalty-Free MIDI &amp; WAV</span>
          <span>ISO-27001 Cloud Storage</span>
        </div>
      </div>

      {/* Right Showcase Column */}
      <div className="hidden lg:flex lg:col-span-6 bg-gradient-to-br from-blue-50/80 via-indigo-50/60 to-slate-50 border-l border-slate-200/80 p-12 flex-col justify-between">
        <div className="flex justify-end">
          <span className="px-3 py-1 rounded-full bg-white/90 border border-slate-200 text-xs font-mono text-slate-600">
            Klangwerk Studio v2.4
          </span>
        </div>

        <div className="max-w-md mx-auto w-full">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs font-mono text-blue-600 font-semibold">LIVE MIDI PREVIEW</div>
                <div className="text-base font-bold text-slate-900">Nordic Morning Mist</div>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-mono text-xs text-slate-700">
                84 BPM • C Maj
              </span>
            </div>

            <div className="grid grid-cols-8 gap-1.5 mb-4">
              {Array.from({ length: 24 }, (_, i) => (
                <div
                  key={i}
                  className={`h-5 rounded ${
                    [0, 2, 5, 7, 9, 12, 14, 17, 19, 21].includes(i) ? 'bg-blue-600' : 'bg-slate-100'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100">
              <span>4 Stems + Standard MIDI</span>
              <span className="text-emerald-600 font-semibold">✓ Cleared for YouTube &amp; Film</span>
            </div>
          </div>

          <blockquote className="text-lg font-medium text-slate-800 leading-relaxed mb-4">
            “Klangwerk cut our post-production scoring time from two days to ten minutes—and exporting clean MIDI lets our composer refine every phrase.”
          </blockquote>
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
              alt="Anders Andersson"
              className="w-10 h-10 rounded-full object-cover border border-slate-200"
            />
            <div>
              <div className="text-sm font-bold text-slate-900">Anders Andersson</div>
              <div className="text-xs text-slate-500">Documentary Filmmaker, Stockholm</div>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-slate-500">
          Trusted by 42,000+ video editors, game developers, and musicians.
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 7. MAIN STUDIO WORKSPACE VIEW (WITH WEB AUDIO MIDI & LOGOUT)
// =========================================================================
function StudioWorkspaceView({
  user,
  tracks,
  setTracks,
  navigateTo,
  handleLogout,
  handleDownloadMidi,
  showToast,
  onDeductCredit
}) {
  const [appTab, setAppTab] = useState('create');
  const [promptInput, setPromptInput] = useState(
    'Warm analog Rhodes chords in F minor with brushed vinyl drums and lyrical cello melody'
  );
  const [selectedGenre, setSelectedGenre] = useState('Lo-Fi & Soul');
  const [selectedMood, setSelectedMood] = useState('Peaceful');
  const [selectedKey, setSelectedKey] = useState('F Minor');
  const [selectedBpm, setSelectedBpm] = useState(92);
  const [isGenerating, setIsGenerating] = useState(false);

  const [selectedTrackId, setSelectedTrackId] = useState(tracks[0]?.id || 1);
  const [playingTrackId, setPlayingTrackId] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);

  const [stemMutes, setStemMutes] = useState({ drums: false, bass: false, chords: false, melody: false });
  const [stemSolos, setStemSolos] = useState({ drums: false, bass: false, chords: false, melody: false });

  const audioCtxRef = useRef(null);
  const timerRef = useRef(null);

  const selectedTrack = tracks.find((t) => t.id === selectedTrackId) || tracks[0];
  const displayedTracks = appTab === 'library' ? tracks.filter((t) => t.liked) : tracks;

  const stopAudio = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlayingTrackId(null);
    setCurrentStep(0);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const getAudioCtx = () => {
    if (!audioCtxRef.current) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioContextClass();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const triggerStepAudio = (track, stepIdx) => {
    try {
      const ctx = getAudioCtx();
      const now = ctx.currentTime;
      const anySolo = Object.values(stemSolos).some(Boolean);
      const isAudible = (stem) => {
        if (stemMutes[stem]) return false;
        if (anySolo && !stemSolos[stem]) return false;
        return true;
      };

      track.midiGrid.forEach((row, rowIdx) => {
        if (row[stepIdx] === 1) {
          const stemType = rowIdx < 3 ? 'melody' : rowIdx < 6 ? 'chords' : 'bass';
          if (!isAudible(stemType)) return;

          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = rowIdx >= 6 ? 'triangle' : rowIdx < 3 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(PITCH_FREQS[rowIdx], now);

          const peakGain = rowIdx >= 6 ? 0.13 : 0.08;
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.36);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.38);
        }
      });

      if (isAudible('drums') && (stepIdx % 4 === 0 || stepIdx % 4 === 2)) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const isKick = stepIdx % 4 === 0;
        osc.frequency.setValueAtTime(isKick ? 115 : 260, now);
        osc.frequency.exponentialRampToValueAtTime(isKick ? 38 : 90, now + 0.09);

        gain.gain.setValueAtTime(isKick ? 0.13 : 0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.11);
      }
    } catch (err) {
      // Audio playback blocked fallback
    }
  };

  const togglePlayTrack = (track, e) => {
    if (e) e.stopPropagation();
    if (playingTrackId === track.id) {
      stopAudio();
      return;
    }

    stopAudio();
    setPlayingTrackId(track.id);
    setSelectedTrackId(track.id);
    let step = 0;
    setCurrentStep(0);
    triggerStepAudio(track, 0);

    const stepMs = (60 / track.bpm / 4) * 1000;
    timerRef.current = setInterval(() => {
      step = (step + 1) % 16;
      setCurrentStep(step);
      triggerStepAudio(track, step);
    }, stepMs);
  };

  const handleGenerateTrack = () => {
    if (isGenerating) return;
    setIsGenerating(true);

    setTimeout(() => {
      const titles = [
        'Oslo Harbor Dawn',
        'Paper Lantern Waltz',
        'Glasshouse Reflection',
        'Autumn Tape Study',
        'Solitary Train North',
        'Velvet Rhodes Sketch'
      ];
      const palettes = [
        'from-blue-100 to-indigo-100',
        'from-violet-100 to-fuchsia-100',
        'from-cyan-100 to-sky-100',
        'from-amber-100 to-rose-100'
      ];
      const title = `${titles[Math.floor(Math.random() * titles.length)]} #${tracks.length + 1}`;
      const coverColor = palettes[tracks.length % palettes.length];

      const newGrid = Array.from({ length: 8 }, (_, r) =>
        Array.from({ length: 16 }, (_, c) => {
          if (r === 7 && c % 4 === 0) return 1;
          if (r < 5 && c % 2 === 0 && Math.random() > 0.58) return 1;
          if (r >= 5 && c % 4 === 2 && Math.random() > 0.65) return 1;
          return 0;
        })
      );

      const newTrack = {
        id: Date.now(),
        title,
        genre: selectedGenre,
        mood: selectedMood,
        bpm: Number(selectedBpm) || 92,
        musicalKey: selectedKey,
        duration: '01:48',
        liked: false,
        coverColor,
        prompt: promptInput.trim() || 'Expressive felt piano over warm analog bass',
        waveform: Array.from({ length: 22 }, () => Math.floor(25 + Math.random() * 70)),
        midiGrid: newGrid
      };

      setTracks((prev) => [newTrack, ...prev]);
      setSelectedTrackId(newTrack.id);
      onDeductCredit();
      setIsGenerating(false);
      showToast(`Generated "${newTrack.title}" with 4-channel MIDI`);
    }, 850);
  };

  const toggleMidiCell = (rowIdx, colIdx) => {
    setTracks((prev) =>
      prev.map((t) => {
        if (t.id !== selectedTrack.id) return t;
        const nextGrid = t.midiGrid.map((row, r) =>
          r === rowIdx ? row.map((cell, c) => (c === colIdx ? (cell ? 0 : 1) : cell)) : row
        );
        if (nextGrid[rowIdx][colIdx] === 1) {
          try {
            const ctx = getAudioCtx();
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(PITCH_FREQS[rowIdx], now);
            gain.gain.setValueAtTime(0.09, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.26);
          } catch (err) {}
        }
        return { ...t, midiGrid: nextGrid };
      })
    );
  };

  const toggleLike = (trackId, e) => {
    if (e) e.stopPropagation();
    setTracks((prev) => prev.map((t) => (t.id === trackId ? { ...t, liked: !t.liked } : t)));
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col lg:flex-row">
      {/* LEFT SIDEBAR + LOGOUT */}
      <aside className="w-full lg:w-64 bg-white/95 backdrop-blur-md border-b lg:border-b-0 lg:border-r border-slate-200/90 flex flex-col justify-between shrink-0">
        <div>
          <div className="h-16 px-5 border-b border-slate-100 flex items-center justify-between">
            <BrandLogo
              onClick={() => {
                stopAudio();
                navigateTo('landing');
              }}
              size="sm"
            />
            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-mono text-[10px] font-semibold">
              PRO
            </span>
          </div>

          <nav className="p-3.5 flex lg:flex-col gap-1 overflow-x-auto">
            <button
              type="button"
              onClick={() => setAppTab('create')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                appTab === 'create' ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>Create Music</span>
            </button>

            <button
              type="button"
              onClick={() => setAppTab('midi')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                appTab === 'midi' ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Music className="w-4 h-4 shrink-0" />
              <span>MIDI Piano Roll</span>
            </button>

            <button
              type="button"
              onClick={() => setAppTab('library')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                appTab === 'library' ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Heart className="w-4 h-4 shrink-0" />
              <span>Saved Favorites</span>
            </button>

            <button
              type="button"
              onClick={() => {
                stopAudio();
                navigateTo('features');
              }}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap text-slate-600 hover:bg-slate-50 transition"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Features &amp; Specs</span>
            </button>
          </nav>
        </div>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/70">
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-900 truncate">{user.name}</div>
              <div className="text-[11px] text-slate-500 truncate">{user.email}</div>
            </div>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 shrink-0">
              {user.credits} cr
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              stopAudio();
              handleLogout();
            }}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-slate-700 hover:text-rose-700 text-xs font-semibold transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE CONTENT */}
      <main className="flex-1 min-w-0">
        <header className="h-16 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-base sm:text-lg font-bold text-slate-900">Create your own music</h1>
            <span className="hidden sm:inline-block text-xs text-slate-400">
              • Text-to-Audio &amp; MIDI Synthesizer
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                stopAudio();
                navigateTo('landing');
              }}
              className="px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-600 transition"
            >
              Landing Page
            </button>
            <button
              type="button"
              onClick={() => handleDownloadMidi(selectedTrack)}
              className="px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold transition"
            >
              Export Active .MID
            </button>
          </div>
        </header>

        <div className="p-4 sm:p-8 max-w-6xl mx-auto space-y-6">
          {/* Prompt Composer */}
          <section className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.06)] p-5 sm:p-6">
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Describe the music, instruments, and mood
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setPromptInput(
                        'Airy Nordic felt piano with warm Juno pad, soft rimshot groove, and lyrical cello solo'
                      )
                    }
                    className="text-[11px] text-blue-600 hover:underline font-medium"
                  >
                    Insert example prompt
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="e.g., Warm analog Rhodes chords at 92 BPM with dusty vinyl drums and lyrical cello lead..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-600"
                  >
                    {['Lo-Fi & Soul', 'Ambient Piano', 'Minimal Electronica', 'Chamber Strings', 'Indie Electronic'].map(
                      (g) => (
                        <option key={g} value={g}>
                          Genre: {g}
                        </option>
                      )
                    )}
                  </select>

                  <select
                    value={selectedMood}
                    onChange={(e) => setSelectedMood(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-600"
                  >
                    {['Peaceful', 'Reflective', 'Focused', 'Inspiring', 'Nostalgic'].map((m) => (
                      <option key={m} value={m}>
                        Mood: {m}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedKey}
                    onChange={(e) => setSelectedKey(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-mono text-xs text-slate-700 focus:outline-none focus:border-blue-600"
                  >
                    {['F Minor', 'C Major', 'D Minor', 'G Major', 'A Minor'].map((k) => (
                      <option key={k} value={k}>
                        Key: {k}
                      </option>
                    ))}
                  </select>

                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white">
                    <span className="text-[11px] text-slate-500 font-mono">BPM</span>
                    <input
                      type="number"
                      min={60}
                      max={160}
                      value={selectedBpm}
                      onChange={(e) => setSelectedBpm(e.target.value)}
                      className="w-12 font-mono text-xs font-semibold text-slate-900 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerateTrack}
                  disabled={isGenerating}
                  className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-xs sm:text-sm font-semibold transition shadow-sm flex items-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      <span>Composing Audio + MIDI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Generate Track + MIDI</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* Generated Sessions List */}
          <section className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.06)] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-900">
                  {appTab === 'library' ? 'Saved Favorites' : 'Generated Sessions'}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 font-mono text-[11px] text-slate-600">
                  {displayedTracks.length}
                </span>
              </div>
              <span className="text-[11px] text-slate-400">
                Select any track to edit its MIDI Piano Roll below
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {displayedTracks.length === 0 ? (
                <div className="p-10 text-center text-sm text-slate-500">
                  No favorite tracks yet. Click the heart icon on any track to save it here.
                </div>
              ) : (
                displayedTracks.map((track) => {
                  const isPlaying = playingTrackId === track.id;
                  const isSelected = selectedTrack.id === track.id;
                  return (
                    <div
                      key={track.id}
                      onClick={() => setSelectedTrackId(track.id)}
                      className={`cursor-pointer px-4 sm:px-6 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 transition ${
                        isSelected ? 'bg-blue-50/45' : 'hover:bg-slate-50/80'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={(e) => togglePlayTrack(track, e)}
                          className={`w-9 h-9 rounded-xl ${
                            isPlaying
                              ? 'bg-blue-600 text-white'
                              : `bg-gradient-to-br ${track.coverColor} text-slate-800 hover:scale-105`
                          } flex items-center justify-center shadow-xs transition shrink-0`}
                        >
                          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        </button>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900 truncate">{track.title}</span>
                            {isSelected && (
                              <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700 font-mono text-[10px] font-semibold">
                                EDITING
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-500 truncate">{track.prompt}</div>
                        </div>
                      </div>

                      <div className="hidden md:flex items-center gap-2 shrink-0">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-mono text-[11px] text-slate-700">
                          {track.bpm} BPM
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-mono text-[11px] text-slate-700">
                          {track.musicalKey}
                        </span>
                        <span className="font-mono text-xs text-slate-500 w-11 text-right">{track.duration}</span>
                      </div>

                      <div className="hidden sm:flex items-end gap-[2px] h-7 w-32 shrink-0">
                        {track.waveform.map((val, wIdx) => (
                          <span
                            key={wIdx}
                            className={`w-1 rounded-full transition-all ${
                              isPlaying ? 'bg-blue-600' : isSelected ? 'bg-blue-400' : 'bg-slate-300'
                            }`}
                            style={{ height: `${Math.max(18, val)}%` }}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => toggleLike(track.id, e)}
                          title="Favorite"
                          className={`p-2 rounded-lg hover:bg-white border border-transparent hover:border-slate-200 ${
                            track.liked ? 'text-rose-500' : 'text-slate-400'
                          } transition`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${track.liked ? 'fill-rose-500' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownloadMidi(track);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-blue-600 border border-slate-200 hover:border-blue-600 text-slate-700 hover:text-white font-mono text-[11px] font-semibold transition"
                        >
                          .MID
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            showToast(`Preparing 24-bit WAV stems for "${track.title}"...`);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-900 border border-slate-200 hover:border-slate-900 text-slate-700 hover:text-white font-mono text-[11px] font-semibold transition"
                        >
                          .WAV
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          {/* Interactive MIDI Piano Roll & Stem Mixer */}
          <section className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.06)] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  <h2 className="text-sm sm:text-base font-bold text-slate-900">
                    MIDI Piano Roll &amp; Stem Mixer — {selectedTrack.title}
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Click cells on the 16-step matrix to compose notes, toggle stem Mute/Solo, and download a real{' '}
                  <code className="font-mono text-[11px] bg-slate-100 px-1 rounded">.mid</code> file.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => togglePlayTrack(selectedTrack)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full ${
                    playingTrackId === selectedTrack.id
                      ? 'bg-rose-600 hover:bg-rose-700'
                      : 'bg-blue-600 hover:bg-blue-700'
                  } text-white text-xs font-semibold transition`}
                >
                  {playingTrackId === selectedTrack.id ? (
                    <>
                      <Square className="w-3 h-3" />
                      <span>Stop Synth</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" />
                      <span>Audition MIDI</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadMidi(selectedTrack)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
                >
                  <Download className="w-3 h-3" />
                  <span>Download .MID</span>
                </button>
              </div>
            </div>

            {/* 4-Stem Mute / Solo Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { id: 'melody', label: 'CH 01 • Lead Melody', color: 'bg-blue-600' },
                { id: 'chords', label: 'CH 02 • Harmony Keys', color: 'bg-indigo-600' },
                { id: 'bass', label: 'CH 03 • Sub Bass', color: 'bg-sky-600' },
                { id: 'drums', label: 'CH 04 • Percussion', color: 'bg-slate-800' }
              ].map((stem) => (
                <div
                  key={stem.id}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className={`w-2 h-2 rounded-full ${stem.color} shrink-0`} />
                    <span className="text-xs font-semibold text-slate-800 truncate">{stem.label}</span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setStemMutes((p) => ({ ...p, [stem.id]: !p[stem.id] }))}
                      className={`w-6 h-6 rounded text-[10px] font-mono font-bold border transition ${
                        stemMutes[stem.id]
                          ? 'bg-rose-600 text-white border-rose-600'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      M
                    </button>
                    <button
                      type="button"
                      onClick={() => setStemSolos((p) => ({ ...p, [stem.id]: !p[stem.id] }))}
                      className={`w-6 h-6 rounded text-[10px] font-mono font-bold border transition ${
                        stemSolos[stem.id]
                          ? 'bg-amber-500 text-white border-amber-500'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      S
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 16-Step Tactile Piano Roll Matrix */}
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[620px] border border-slate-200 rounded-xl overflow-hidden bg-white">
                <div
                  className="grid bg-slate-50 border-b border-slate-200 text-[10px] font-mono text-slate-400"
                  style={{ gridTemplateColumns: '64px repeat(16, minmax(0, 1fr))' }}
                >
                  <div className="py-1.5 px-2.5 border-r border-slate-200 font-semibold text-slate-600">
                    PITCH
                  </div>
                  {Array.from({ length: 16 }, (_, c) => {
                    const isCurrentCol = playingTrackId === selectedTrack.id && currentStep === c;
                    return (
                      <div
                        key={c}
                        className={`py-1.5 text-center border-r last:border-r-0 border-slate-200/70 transition ${
                          isCurrentCol
                            ? 'bg-blue-600 text-white font-bold'
                            : c % 4 === 0
                            ? 'font-bold text-slate-700'
                            : ''
                        }`}
                      >
                        {c % 4 === 0 ? `${c / 4 + 1}.1` : '·'}
                      </div>
                    );
                  })}
                </div>

                {PITCH_NAMES.map((pitch, rIdx) => (
                  <div
                    key={pitch}
                    className="grid border-b last:border-b-0 border-slate-100"
                    style={{ gridTemplateColumns: '64px repeat(16, minmax(0, 1fr))' }}
                  >
                    <div className="py-2 px-2.5 bg-slate-50/80 border-r border-slate-200 font-mono text-[11px] font-semibold text-slate-600 flex items-center justify-between">
                      <span>{pitch}</span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          rIdx < 3 ? 'bg-blue-500' : rIdx < 6 ? 'bg-indigo-500' : 'bg-sky-500'
                        }`}
                      />
                    </div>
                    {selectedTrack.midiGrid[rIdx].map((active, cIdx) => {
                      const isPlayhead = playingTrackId === selectedTrack.id && currentStep === cIdx;
                      return (
                        <button
                          key={cIdx}
                          type="button"
                          onClick={() => toggleMidiCell(rIdx, cIdx)}
                          aria-label={`Toggle ${pitch} step ${cIdx + 1}`}
                          className={`h-8 border-r last:border-r-0 border-slate-100 p-1 transition ${
                            isPlayhead
                              ? 'bg-blue-50/90'
                              : cIdx % 4 === 0
                              ? 'bg-slate-50/40'
                              : 'bg-white'
                          } hover:bg-blue-50/60`}
                        >
                          <span
                            className={`block w-full h-full rounded-md transition-all ${
                              active
                                ? rIdx < 3
                                  ? 'bg-blue-600 shadow-xs'
                                  : rIdx < 6
                                  ? 'bg-indigo-600 shadow-xs'
                                  : 'bg-sky-600 shadow-xs'
                                : 'bg-transparent'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

// =========================================================================
// 8. ROOT APPLICATION COMPONENT
// =========================================================================
export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({
    name: 'Clara Lindqvist',
    email: 'clara@nordicframe.se',
    plan: 'Creator Pro',
    credits: 48
  });
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [tracks, setTracks] = useState(INITIAL_TRACKS);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Inject editorial Google Fonts dynamically (Outfit + Newsreader + JetBrains Mono)
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400;1,6..72,500&family=Outfit:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const showToast = (message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const navigateTo = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = (profile, mode) => {
    setIsAuthenticated(true);
    setUser((prev) => ({ ...prev, name: profile.name, email: profile.email }));
    navigateTo('app');
    showToast(mode === 'signup' ? `Welcome to Klangwerk, ${profile.name}!` : `Signed in as ${profile.name}`);
  };

  const handleDemoLogin = () => {
    setIsAuthenticated(true);
    setUser({
      name: 'Clara Lindqvist',
      email: 'clara@nordicframe.se',
      plan: 'Creator Pro',
      credits: 48
    });
    navigateTo('app');
    showToast('Signed in with Klangwerk Studio Demo');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigateTo('landing');
    showToast('You have been securely logged out.');
  };

  const handleDownloadMidi = (track) => {
    const filename = exportTrackToMidiFile(track);
    showToast(`Exported MIDI file: ${filename}`);
  };

  return (
    <div
      className="min-h-screen bg-[#F9F9FB] text-slate-900 relative selection:bg-blue-100 selection:text-blue-900"
      style={{ fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Subtle Ambient Visual Backdrop */}
      <AtmosphericBackdrop />

      {/* Toast Notifications */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-2.5 bg-slate-900 text-white text-xs font-medium px-4 py-3 rounded-xl shadow-lg border border-slate-800"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      {/* Video Demo Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                <span className="font-semibold text-sm text-slate-900">
                  Klangwerk Engine v2.4 — Text to MIDI &amp; Stems
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 bg-slate-950 text-white">
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
                  <span>PROMPT → HARMONIC GRAPH → 4-STEM MIDI</span>
                  <span className="text-emerald-400">● 48kHz / 24-bit + SMF Type 1</span>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-sm text-slate-200 font-medium mb-4">
                  "Warm analog Rhodes chords in F minor at 94 BPM with brushed vinyl percussion and expressive cello lead"
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
                  <div className="p-3 rounded-lg bg-blue-600/15 border border-blue-500/30">
                    <div className="text-[11px] font-mono text-blue-300">CH 01 • KEYS</div>
                    <div className="text-xs font-semibold mt-1">Fm9 → DbMaj7</div>
                  </div>
                  <div className="p-3 rounded-lg bg-indigo-600/15 border border-indigo-500/30">
                    <div className="text-[11px] font-mono text-indigo-300">CH 02 • BASS</div>
                    <div className="text-xs font-semibold mt-1">Sub Analog</div>
                  </div>
                  <div className="p-3 rounded-lg bg-sky-600/15 border border-sky-500/30">
                    <div className="text-[11px] font-mono text-sky-300">CH 03 • DRUMS</div>
                    <div className="text-xs font-semibold mt-1">Dusty Kit 94bpm</div>
                  </div>
                  <div className="p-3 rounded-lg bg-violet-600/15 border border-violet-500/30">
                    <div className="text-[11px] font-mono text-violet-300">CH 04 • LEAD</div>
                    <div className="text-xs font-semibold mt-1">Solo Cello</div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-400">
                    Try generating and editing MIDI directly in the studio.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDemoModalOpen(false);
                      navigateTo('app');
                    }}
                    className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition"
                  >
                    Open Live Studio →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW ROUTING */}
      {currentView === 'landing' && (
        <>
          <PublicNavbar
            currentView={currentView}
            navigateTo={navigateTo}
            isAuthenticated={isAuthenticated}
            handleLogout={handleLogout}
            announcementVisible={announcementVisible}
            setAnnouncementVisible={setAnnouncementVisible}
          />
          <LandingView
            tracks={tracks}
            navigateTo={navigateTo}
            openDemoModal={() => setDemoModalOpen(true)}
          />
          <DarkFooter navigateTo={navigateTo} isAuthenticated={isAuthenticated} />
        </>
      )}

      {currentView === 'features' && (
        <>
          <PublicNavbar
            currentView={currentView}
            navigateTo={navigateTo}
            isAuthenticated={isAuthenticated}
            handleLogout={handleLogout}
            announcementVisible={announcementVisible}
            setAnnouncementVisible={setAnnouncementVisible}
          />
          <FeaturesView
            navigateTo={navigateTo}
            handleDownloadMidi={handleDownloadMidi}
            sampleTrack={tracks[0]}
          />
          <DarkFooter navigateTo={navigateTo} isAuthenticated={isAuthenticated} />
        </>
      )}

      {(currentView === 'login' || currentView === 'signup') && (
        <AuthView
          mode={currentView}
          navigateTo={navigateTo}
          onAuthSuccess={handleAuthSuccess}
          onDemoLogin={handleDemoLogin}
        />
      )}

      {currentView === 'app' && (
        <StudioWorkspaceView
          user={user}
          tracks={tracks}
          setTracks={setTracks}
          navigateTo={navigateTo}
          handleLogout={handleLogout}
          handleDownloadMidi={handleDownloadMidi}
          showToast={showToast}
          onDeductCredit={() =>
            setUser((prev) => ({ ...prev, credits: Math.max(1, prev.credits - 1) }))
          }
        />
      )}
    </div>
  );
}