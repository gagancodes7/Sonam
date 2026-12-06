







import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Calendar,
  Clock,
  ChevronDown,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
  Navigation,
  Heart,
  Menu,
  X,
  Upload,
  Music
} from 'lucide-react';

// ============================================================================
// 1. CENTRALIZED WEDDING CONFIGURATION (weddingConfig)
// ============================================================================
export const weddingConfig = {
  auspiciousHeader: '॥ श्री गणेशाय नमः ॥',
  invitationTypeHindi: 'स्नेह निमंत्रण',
  invitationTypeEnglish: 'OPEN YOUR INVITATION',
  invitationButtonHindi: 'आमंत्रण खोलें',
  couple: {
    brideHindi: 'सौ. कां. सोनम शर्मा',
    brideFirstHindi: 'सोनम',
    brideEnglish: 'Sonam Sharma',
    brideFirstEnglish: 'SONAM',
    groomHindi: 'चि. सौरभ शर्मा',
    groomFirstHindi: 'सौरभ',
    groomEnglish: 'Saurabh Sharma',
    groomFirstEnglish: 'SAURABH',
    initials: 'S & S'
  },
  weddingDate: {
    displayHindi: '11 दिसंबर 2026',
    displayEnglish: '11 December 2026',
    dayEnglish: 'Friday',
    dayHindi: 'शुक्रवार',
    isoTargetIST: '2026-12-11T11:00:00+05:30'
  },
  heroQuote: 'With love, traditions and blessings, we invite you to celebrate our union.',
  blessingsSubtitle: 'WITH THE BLESSINGS OF OUR FAMILIES',
  ganeshVandana: {
    header: '॥ श्री गणेशाय नमः ॥',
    lines: [
      'विघ्न हरण मंगल करण,',
      'श्री गणपति जी महाराज।',
      'प्रथम निमंत्रण आपको,',
      'पूर्ण करियो काज॥'
    ],
    footer: '॥ मंगलमय कार्य ॥'
  },
  venue: {
    headingEnglish: 'THE WEDDING DESTINATION',
    headingHindi: 'विवाह स्थल',
    nameHindi: 'प्लाजा टेन्ट',
    nameEnglish: 'PLAZA TENT',
    cityHindi: 'प्लाजा टेन्ट, दिल्ली',
    addressLinesHindi: [
      'विवेक विहार साइट, विवेक विहार पुलिस चौकी,',
      'नियर जिंजर होटल, दिल्ली – 92.'
    ],
    fullAddressHindi: 'विवेक विहार साइट, विवेक विहार पुलिस चौकी, नियर जिंजर होटल, दिल्ली – 92.',
    mapsQuery: 'Plaza Tent, Vivek Vihar, Near Ginger Hotel, Delhi 110092',
    image: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=1800&q=85'
  },
  heroImage: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000&q=85',
  music: {
    audioSrc: ''
  },
  events: [
    {
      id: 'lagna-tilak',
      number: '01',
      titleHindi: 'शुभ लग्न एवं टीका',
      titleEnglish: 'SHUBH LAGNA & TILAK',
      dateHindi: 'शुक्रवार, 11 दिसंबर 2026',
      dateEnglish: 'Friday, 11 December 2026',
      timeHindi: 'सायं 04 बजे',
      timeEnglish: '04:00 PM Onwards',
      motif: 'kalash',
      theme: 'ivory',
      descriptionHindi: 'वैदिक मंत्रोच्चारण एवं पारंपरिक रीति-रिवाजों के साथ शुभ लग्न एवं टीका समारोह।',
      descriptionEnglish: 'Auspicious sacred rituals, Vedic chants, and traditional tilak blessings marking the formal commencement of our wedding festivities.',
      image: '/images/lagna-tilak.jpg',
      fallbackImage: 'public/images/preeti-bhoj.jpg'
    },
    {
      id: 'preeti-bhoj',
      number: '02',
      titleHindi: 'प्रतिभोज',
      titleEnglish: 'PREETI BHOJ',
      dateHindi: 'शुक्रवार, 11 दिसंबर 2026',
      dateEnglish: 'Friday, 11 December 2026',
      timeHindi: 'सायं 06 बजे',
      timeEnglish: '06:00 PM Onwards',
      motif: 'lotus',
      theme: 'emerald',
      descriptionHindi: 'आत्मीय स्वागत एवं पारंपरिक शाही भोज का स्नेहमय आयोजन।',
      descriptionEnglish: 'A warm royal feast celebrating togetherness, traditional Indian hospitality, and cherished family bonds.',
      image: '/images/preeti-bhoj.jpg',
      fallbackImage: 'public/images/lagna-tilak.jpg'
    },
    {
      id: 'swagat-barat',
      number: '03',
      titleHindi: 'स्वागत बारात',
      titleEnglish: 'WELCOME BARAT',
      dateHindi: 'शुक्रवार, 11 दिसंबर 2026',
      dateEnglish: 'Friday, 11 December 2026',
      timeHindi: 'सायं 08 बजे',
      timeEnglish: '08:00 PM Onwards',
      motif: 'peacock',
      theme: 'burgundy',
      descriptionHindi: 'ढोल-नगाड़ों, मंगल गीतों एवं शाही आतिशबाजी के साथ बारात का भव्य स्वागत।',
      descriptionEnglish: 'A grand royal procession filled with festive dhol rhythms, celebratory lights, floral garlands, and joyous welcoming.',
      image: '/images/swagat-barat.jpg',
      fallbackImage: 'public/images/swagat-barat.jpg'
    },
    {
      id: 'bheengi-palaken',
      number: '04',
      titleHindi: 'भींगी पलकें',
      titleEnglish: 'BHEENGI PALAKEN',
      dateHindi: '12 दिसंबर 2026',
      dateEnglish: '12 December 2026',
      timeHindi: 'प्रातः बेला',
      timeEnglish: 'Morning Hours',
      motif: 'swastik',
      theme: 'ivory-gold',
      descriptionHindi: 'परिवार की मंगलकामनाओं एवं पारंपरिक आशीर्वाद के साथ प्रातःकालीन रस्म।',
      descriptionEnglish: 'Traditional morning post-nuptial family rituals imbued with warmth, blessings, and timeless heritage.',
      image: '/images/bheegi-palaken.jpg',
      fallbackImage: 'public/images/bheegi-palaken.jpg'
    }
  ],
  contacts: {
    headingEnglish: 'FOR ANY ASSISTANCE',
    headingHindi: 'स्वागत एवं संपर्क सूत्र',
    phones: [
      { number: '9758174298', formatted: '+91 97581 74298' },
      { number: '7451800801', formatted: '+91 74518 00801' },
      { number: '9084258552', formatted: '+91 90842 58552' },
      { number: '9719042852', formatted: '+91 97190 42852' }
    ],
    whatsappPrimary: '919758174298'
  },
  footer: {
    closingHindi: 'आपका स्नेह एवं आशीर्वाद हमारे लिए अमूल्य है।',
    closingEnglish: 'WITH LOVE AND BLESSINGS',
    families: 'The Tenguriya Family'
  }
};

// ============================================================================
// 2. CLASSICAL INDIAN WEDDING AMBIENT AUDIO ENGINE (FALLBACK SYNTH)
// ============================================================================
class IndianWeddingAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.intervalId = null;
    this.volume = 0.75;
    this.step = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume * 0.25, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
  }

  setVolume(val) {
    this.volume = val;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(val * 0.25, this.ctx.currentTime, 0.08);
    }
  }

  playNote(freq, duration = 1.6, type = 'sine', gainScale = 0.35) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(gainScale, now + 0.18);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  start() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    if (this.isPlaying) return;
    this.isPlaying = true;

    // Raga Yaman / Kalyani auspicious notes (Sa, Re, Ga, Ma#, Pa, Dha, Ni, Sa')
    const scale = [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25];
    const pattern = [0, 2, 4, 6, 7, 6, 4, 2, 1, 2, 4, 3, 2, 0];

    const triggerStep = () => {
      if (!this.isPlaying) return;
      const idx = pattern[this.step % pattern.length];
      this.playNote(scale[idx], 1.8, 'sine', 0.32);
      if (this.step % 4 === 0) {
        // Gentle Tanpura Sa-Pa drone
        this.playNote(130.81, 3.4, 'triangle', 0.18);
        this.playNote(196.0, 3.4, 'sine', 0.14);
      }
      this.step += 1;
    };

    triggerStep();
    this.intervalId = setInterval(triggerStep, 950);
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

// ============================================================================
// 3. CUSTOM ROYAL INDIAN SVG MOTIFS & ORNAMENTS
// ============================================================================
const CornerOrnament = ({ className = '', flipX = false, flipY = false, color = '#B89A62' }) => {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
      aria-hidden="true"
    >
      <path
        d="M6 94V24C6 14.0589 14.0589 6 24 6H94"
        stroke={color}
        strokeWidth="1.6"
      />
      <path
        d="M14 86V28C14 20.268 20.268 14 28 14H86"
        stroke={color}
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />
      <path
        d="M22 22C34 22 42 14 48 6M22 22C22 34 14 42 6 48M22 22C30 30 34 38 34 48C26 42 22 34 22 22ZM22 22C30 30 38 34 48 34C42 26 34 22 22 22Z"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="22" cy="22" r="3" fill={color} />
    </svg>
  );
};

const RoyalDivider = ({ className = '', color = '#B89A62' }) => (
  <svg viewBox="0 0 320 28" fill="none" className={className} aria-hidden="true">
    <line x1="8" y1="14" x2="128" y2="14" stroke={color} strokeWidth="1" />
    <line x1="192" y1="14" x2="312" y2="14" stroke={color} strokeWidth="1" />
    <path
      d="M160 4C164 9 169 12 176 14C169 16 164 19 160 24C156 19 151 16 144 14C151 12 156 9 160 4Z"
      stroke={color}
      strokeWidth="1.3"
      fill="none"
    />
    <circle cx="160" cy="14" r="2.5" fill={color} />
    <circle cx="136" cy="14" r="2" fill={color} />
    <circle cx="184" cy="14" r="2" fill={color} />
  </svg>
);

const GaneshaIllustration = ({ className = 'w-20 h-20', color = '#B89A62' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-label="Shri Ganesha">
    {/* Decorative Halo */}
    <circle cx="60" cy="60" r="52" stroke={color} strokeWidth="1.2" strokeDasharray="3 3" />
    <circle cx="60" cy="60" r="46" stroke={color} strokeWidth="0.8" />
    {/* Crown (Mukut) */}
    <path
      d="M44 34L60 16L76 34H44Z"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M48 28H72" stroke={color} strokeWidth="1.2" />
    <circle cx="60" cy="13" r="2.5" fill={color} />
    {/* Tilak */}
    <path d="M56 38V44C56 46 64 46 64 44V38" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="60" cy="41" r="1.5" fill={color} />
    {/* Ears */}
    <path
      d="M42 40C30 38 24 48 28 58C31 65 39 66 44 62"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M78 40C90 38 96 48 92 58C89 65 81 66 76 62"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Eyes */}
    <path d="M48 48C50 46 53 46 55 48" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M65 48C67 46 70 46 72 48" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    {/* Trunk */}
    <path
      d="M55 52C55 62 56 74 63 79C69 83 76 79 75 72C74 68 69 68 68 72"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Lotus Base */}
    <path
      d="M36 92C44 86 52 86 60 92C68 86 76 86 84 92"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path d="M42 96H78" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const KalashMotif = ({ className = 'w-10 h-10', color = '#B89A62' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <ellipse cx="32" cy="18" rx="9" ry="7" stroke={color} strokeWidth="1.6" />
    <path d="M23 22C17 17 13 18 11 22" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M41 22C47 17 51 18 53 22" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    <path
      d="M24 25H40L38 30C45 33 48 41 44 49C41 54 23 54 20 49C16 41 19 33 26 30L24 25Z"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M27 38L32 43L37 38L32 33L27 38Z" stroke={color} strokeWidth="1.2" />
    <line x1="22" y1="56" x2="42" y2="56" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const LotusMotif = ({ className = 'w-10 h-10', color = '#B89A62' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 12C37 22 39 32 32 44C25 32 27 22 32 12Z"
      stroke={color}
      strokeWidth="1.6"
    />
    <path
      d="M26 20C19 25 17 34 25 44C28 38 28 29 26 20Z"
      stroke={color}
      strokeWidth="1.5"
    />
    <path
      d="M38 20C45 25 47 34 39 44C36 38 36 29 38 20Z"
      stroke={color}
      strokeWidth="1.5"
    />
    <path
      d="M18 30C11 33 10 40 20 46C22 41 21 35 18 30Z"
      stroke={color}
      strokeWidth="1.4"
    />
    <path
      d="M46 30C53 33 54 40 44 46C42 41 43 35 46 30Z"
      stroke={color}
      strokeWidth="1.4"
    />
    <path d="M16 50H48" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const PeacockMotif = ({ className = 'w-10 h-10', color = '#B89A62' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M32 54V16" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    <ellipse cx="32" cy="24" rx="12" ry="15" stroke={color} strokeWidth="1.5" />
    <ellipse cx="32" cy="24" rx="7" ry="9" stroke={color} strokeWidth="1.3" />
    <circle cx="32" cy="24" r="3" fill={color} />
    <path d="M32 36L20 30M32 42L18 38M32 48L22 46" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    <path d="M32 36L44 30M32 42L46 38M32 48L42 46" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

const SwastikMotif = ({ className = 'w-10 h-10', color = '#B89A62' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 14V50M14 32H50M32 14H44M50 32V44M32 50H20M14 32V20"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="23" cy="23" r="2" fill={color} />
    <circle cx="41" cy="23" r="2" fill={color} />
    <circle cx="41" cy="41" r="2" fill={color} />
    <circle cx="23" cy="41" r="2" fill={color} />
  </svg>
);

const MotifSelector = ({ type, className, color }) => {
  switch (type) {
    case 'kalash':
      return <KalashMotif className={className} color={color} />;
    case 'lotus':
      return <LotusMotif className={className} color={color} />;
    case 'peacock':
      return <PeacockMotif className={className} color={color} />;
    case 'swastik':
    default:
      return <SwastikMotif className={className} color={color} />;
  }
};

// ============================================================================
// 4. INTERACTIVE INVITATION ENVELOPE OPENING EXPERIENCE
// ============================================================================
const InvitationOpening = ({ onComplete }) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    // Start audio immediately inside the user's click gesture (browser autoplay policy).
    window.dispatchEvent(new Event('wedding-invitation-opened'));
    setTimeout(() => {
      onComplete();
    }, 1150);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#F7F2E8] paper-texture transition-opacity duration-700 ${
        opening ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Skip Button */}
      <button
        onClick={onComplete}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 px-4 py-2 rounded-full border border-[#B89A62]/70 bg-[#FAF6EE]/90 text-[#652E3B] font-cinzel text-xs tracking-[0.2em] uppercase hover:bg-[#652E3B] hover:text-[#F7F2E8] transition-colors cursor-pointer"
      >
        Skip
      </button>

      {/* Handcrafted Invitation Card */}
      <div
        className={`relative w-full max-w-md rounded-3xl bg-[#FAF6EE] border-2 border-[#B89A62] shadow-[0_25px_70px_rgba(40,36,31,0.18)] p-6 sm:p-10 text-center transition-transform duration-700 ${
          opening ? 'scale-105' : 'scale-100'
        }`}
      >
        <CornerOrnament className="absolute top-3 left-3 w-11 h-11" />
        <CornerOrnament className="absolute top-3 right-3 w-11 h-11" flipX />
        <CornerOrnament className="absolute bottom-3 left-3 w-11 h-11" flipY />
        <CornerOrnament className="absolute bottom-3 right-3 w-11 h-11" flipX flipY />

        <div className="space-y-3 sm:space-y-4 py-2">
          <GaneshaIllustration className="w-16 h-16 sm:w-20 sm:h-20 mx-auto" color="#652E3B" />

          <p className="font-tiro text-base sm:text-lg text-[#652E3B] font-medium">
            {weddingConfig.auspiciousHeader}
          </p>

          <p className="font-tiro text-sm sm:text-base text-[#193D32] tracking-wide">
            {weddingConfig.invitationTypeHindi}
          </p>

          <RoyalDivider className="w-48 h-5 mx-auto" color="#B89A62" />

          <div className="py-1">
            <h1 className="font-cinzel text-2xl sm:text-3xl tracking-[0.22em] text-[#28241F] font-semibold">
              {weddingConfig.couple.brideFirstEnglish}
            </h1>
            <p className="font-vibes text-3xl text-[#B89A62] my-0.5">&amp;</p>
            <h1 className="font-cinzel text-2xl sm:text-3xl tracking-[0.22em] text-[#28241F] font-semibold">
              {weddingConfig.couple.groomFirstEnglish}
            </h1>
          </div>

          {/* Royal Wax Seal */}
          <div className="py-1 flex justify-center">
            <div
              className={`w-16 h-16 rounded-full bg-[#652E3B] border-2 border-[#E8D9BF] shadow-lg flex items-center justify-center transition-transform duration-700 ${
                opening ? 'rotate-180 scale-110' : ''
              }`}
            >
              <span className="font-cinzel text-sm font-bold tracking-widest text-[#E8D9BF]">
                {weddingConfig.couple.initials}
              </span>
            </div>
          </div>

          <div className="space-y-0.5">
            <p className="font-tiro text-lg text-[#652E3B]">शुभ विवाह</p>
            <p className="font-tiro text-base sm:text-lg text-[#193D32] font-medium">
              {weddingConfig.weddingDate.displayHindi}
            </p>
          </div>

          <div className="pt-3">
            <button
              onClick={handleOpen}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#652E3B] hover:bg-[#52242F] text-[#F7F2E8] border border-[#B89A62] shadow-lg transition-all cursor-pointer group"
            >
              <span className="block font-tiro text-base sm:text-lg leading-tight">
                {weddingConfig.invitationButtonHindi}
              </span>
              <span className="block font-cinzel text-[10px] tracking-[0.24em] text-[#E8D9BF] mt-0.5">
                {weddingConfig.invitationTypeEnglish}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. ROYAL NAVIGATION BAR
// ============================================================================
const RoyalNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#vandana', label: 'मंगलाचरण' },
    { href: '#countdown', label: 'शुभ घड़ी' },
    { href: '#events', label: 'समारोह' },
    { href: '#venue', label: 'विवाह स्थल' },
    { href: '#contact', label: 'संपर्क' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F2E8]/95 backdrop-blur-md border-b border-[#B89A62]/40 shadow-sm py-2.5'
          : 'bg-gradient-to-b from-black/55 to-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a
          href="#top"
          className={`font-cinzel text-sm sm:text-base tracking-[0.22em] font-semibold transition-colors ${
            scrolled ? 'text-[#652E3B]' : 'text-[#F7F2E8]'
          }`}
        >
          SONAM <span className="text-[#B89A62]">&amp;</span> SAURABH
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`font-tiro text-base transition-colors hover:text-[#B89A62] ${
                scrolled ? 'text-[#28241F]' : 'text-[#F7F2E8]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className={`md:hidden p-2 rounded-lg transition-colors ${
            scrolled ? 'text-[#652E3B]' : 'text-[#F7F2E8]'
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#F7F2E8] border-b border-[#B89A62]/60 px-6 py-4 space-y-3 shadow-lg">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block font-tiro text-lg text-[#28241F] hover:text-[#652E3B] py-1"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

// ============================================================================
// 6. FULL-SCREEN CINEMATIC HERO SECTION
// ============================================================================
const HeroSection = ({ revealed }) => {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-4 py-24 text-center"
    >
      {/* Background Palace Courtyard Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={weddingConfig.heroImage}
          alt="Royal Indian Palace Wedding Courtyard"
          className="w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1410]/70 via-[#281A18]/55 to-[#193D32]/85" />
      </div>

      {/* Mughal Arch Frame */}
      <div
        className={`relative z-10 max-w-3xl w-full mx-auto rounded-t-[140px] sm:rounded-t-[200px] rounded-b-3xl border border-[#B89A62]/75 bg-[#1F1815]/45 backdrop-blur-[2px] px-5 sm:px-12 py-12 sm:py-16 shadow-2xl transition-all duration-1000 ${
          revealed ? 'opacity-100 translate-y-0' : 'opacity-95 translate-y-2'
        }`}
      >
        <p className="font-tiro text-lg sm:text-xl text-[#E8D9BF] mb-2">
          {weddingConfig.auspiciousHeader}
        </p>

        <p className="font-cinzel text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#B89A62] mb-6">
          {weddingConfig.blessingsSubtitle}
        </p>

        <div className="space-y-2 sm:space-y-3 my-4">
          <h1 className="font-tiro text-3xl sm:text-5xl md:text-6xl text-[#F7F2E8] font-normal tracking-wide">
            {weddingConfig.couple.brideHindi}
          </h1>
          <p className="font-vibes text-3xl sm:text-4xl text-[#B89A62]">&amp;</p>
          <h1 className="font-tiro text-3xl sm:text-5xl md:text-6xl text-[#F7F2E8] font-normal tracking-wide">
            {weddingConfig.couple.groomHindi}
          </h1>
        </div>

        <RoyalDivider className="w-56 sm:w-72 h-6 mx-auto my-5" color="#B89A62" />

        <p className="font-cormorant italic text-lg sm:text-2xl text-[#E8D9BF] max-w-xl mx-auto leading-relaxed">
          &ldquo;{weddingConfig.heroQuote}&rdquo;
        </p>

        <div className="mt-7 pt-6 border-t border-[#B89A62]/35 space-y-1.5">
          <p className="font-tiro text-lg sm:text-xl text-[#B89A62]">शुभ विवाह</p>
          <p className="font-tiro text-2xl sm:text-3xl text-[#F7F2E8]">
            {weddingConfig.weddingDate.displayHindi}
          </p>
          <p className="font-tiro text-base sm:text-lg text-[#E8D9BF]">
            {weddingConfig.venue.cityHindi}
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#vandana"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#E8D9BF] hover:text-white transition-colors"
      >
        <span className="font-cinzel text-[10px] tracking-[0.3em] uppercase">
          SCROLL TO EXPLORE
        </span>
        <ChevronDown className="w-5 h-5 text-[#B89A62] animate-bounce" />
      </a>
    </section>
  );
};

// ============================================================================
// 7. GANESH VANDANA & MANGALACHARAN
// ============================================================================
const GaneshVandana = () => {
  return (
    <section
      id="vandana"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F7F2E8] paper-texture"
    >
      <div className="max-w-3xl mx-auto">
        <div className="relative rounded-3xl bg-[#FAF6EE] border border-[#B89A62] shadow-[0_18px_50px_rgba(40,36,31,0.08)] px-6 sm:px-14 py-12 sm:py-16 text-center">
          <CornerOrnament className="absolute top-3 left-3 sm:top-4 sm:left-4 w-12 h-12" />
          <CornerOrnament className="absolute top-3 right-3 sm:top-4 sm:right-4 w-12 h-12" flipX />
          <CornerOrnament className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 w-12 h-12" flipY />
          <CornerOrnament className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-12 h-12" flipX flipY />

          <GaneshaIllustration className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4" color="#652E3B" />

          <h2 className="font-tiro text-2xl sm:text-3xl text-[#652E3B] mb-6">
            {weddingConfig.ganeshVandana.header}
          </h2>

          <div className="space-y-2 sm:space-y-3 my-6">
            {weddingConfig.ganeshVandana.lines.map((line, index) => (
              <p
                key={index}
                className="font-tiro text-xl sm:text-2xl md:text-3xl text-[#28241F]"
              >
                {line}
              </p>
            ))}
          </div>

          <RoyalDivider className="w-52 sm:w-64 h-6 mx-auto my-6" color="#B89A62" />

          <p className="font-tiro text-xl sm:text-2xl text-[#193D32] font-medium">
            {weddingConfig.ganeshVandana.footer}
          </p>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 8. REAL-TIME IST WEDDING COUNTDOWN (Asia/Kolkata)
// ============================================================================
const CountdownTimer = () => {
  const calculateTimeLeft = () => {
    const targetMs = new Date(weddingConfig.weddingDate.isoTargetIST).getTime();
    const nowMs = Date.now();
    const diff = targetMs - nowMs;

    if (diff <= 0) {
      return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      expired: false,
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60)
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds }
  ];

  return (
    <section
      id="countdown"
      className="relative py-16 sm:py-24 px-4 sm:px-6 bg-[#193D32] text-[#F7F2E8] border-y-2 border-[#B89A62] overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <p className="font-cinzel text-xs sm:text-sm tracking-[0.3em] uppercase text-[#B89A62]">
          THE COUNTDOWN TO FOREVER
        </p>

        <h2 className="font-tiro text-3xl sm:text-5xl text-[#F7F2E8]">
          {weddingConfig.couple.brideFirstHindi}{' '}
          <span className="text-[#B89A62]">❤️</span>{' '}
          {weddingConfig.couple.groomFirstHindi}
        </h2>

        <p className="font-cinzel text-sm sm:text-base tracking-[0.26em] text-[#E8D9BF]">
          11 DECEMBER 2026
        </p>

        <RoyalDivider className="w-56 sm:w-72 h-6 mx-auto" color="#B89A62" />

        {timeLeft.expired ? (
          <div className="py-8 space-y-2">
            <p className="font-cinzel text-2xl sm:text-4xl tracking-[0.2em] text-[#E8D9BF]">
              THE CELEBRATION HAS BEGUN
            </p>
            <p className="font-tiro text-3xl sm:text-4xl text-[#B89A62]">शुभ विवाह</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 max-w-3xl mx-auto pt-4">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="rounded-2xl bg-[#122E25] border border-[#B89A62]/70 px-4 py-6 sm:py-8 shadow-lg"
              >
                <p className="font-cormorant text-4xl sm:text-6xl font-semibold text-[#E8D9BF] tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </p>
                <div className="w-10 h-px bg-[#B89A62]/60 mx-auto my-2.5" />
                <p className="font-cinzel text-[11px] sm:text-xs tracking-[0.25em] text-[#B89A62]">
                  {unit.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

// ============================================================================
// 9. WEDDING CELEBRATIONS (EDITORIAL CARDS)
// ============================================================================
const EventCard = ({ event, index }) => {
  const [imgSrc, setImgSrc] = useState(event.image);

  const themeStyles = {
    ivory: {
      card: 'bg-[#FAF6EE] text-[#28241F] border-[#B89A62]',
      badge: 'bg-[#652E3B] text-[#F7F2E8]',
      sub: 'text-[#652E3B]',
      motifColor: '#652E3B',
      metaBg: 'bg-[#F7F2E8] border-[#B89A62]/50'
    },
    emerald: {
      card: 'bg-[#193D32] text-[#F7F2E8] border-[#B89A62]',
      badge: 'bg-[#B89A62] text-[#193D32]',
      sub: 'text-[#E8D9BF]',
      motifColor: '#B89A62',
      metaBg: 'bg-[#122D25] border-[#B89A62]/50'
    },
    burgundy: {
      card: 'bg-[#652E3B] text-[#F7F2E8] border-[#B89A62]',
      badge: 'bg-[#E8D9BF] text-[#652E3B]',
      sub: 'text-[#E8D9BF]',
      motifColor: '#E8D9BF',
      metaBg: 'bg-[#52232E] border-[#B89A62]/50'
    },
    'ivory-gold': {
      card: 'bg-[#F3E9D6] text-[#28241F] border-[#B89A62]',
      badge: 'bg-[#193D32] text-[#F7F2E8]',
      sub: 'text-[#193D32]',
      motifColor: '#193D32',
      metaBg: 'bg-[#FAF6EE] border-[#B89A62]/60'
    }
  };

  const style = themeStyles[event.theme] || themeStyles.ivory;
  const isReversed = index % 2 === 1;

  return (
    <article
      className={`rounded-3xl border overflow-hidden shadow-[0_20px_50px_rgba(40,36,31,0.12)] grid grid-cols-1 lg:grid-cols-12 ${style.card}`}
    >
      {/* Photograph */}
      <div
        className={`lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] overflow-hidden ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <img
          src={imgSrc}
          onError={() => {
            if (imgSrc !== event.fallbackImage) {
              setImgSrc(event.fallbackImage);
            }
          }}
          alt={`${event.titleEnglish} - ${event.titleHindi}`}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span
            className={`inline-block px-3.5 py-1 rounded-full font-cinzel text-xs font-semibold tracking-[0.22em] shadow ${style.badge}`}
          >
            EVENT {event.number}
          </span>
        </div>
      </div>

      {/* Editorial Details */}
      <div
        className={`lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between ${
          isReversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className={`font-cinzel text-xs tracking-[0.25em] uppercase ${style.sub}`}>
              {event.titleEnglish}
            </span>
            <MotifSelector type={event.motif} className="w-10 h-10 shrink-0" color={style.motifColor} />
          </div>

          <h3 className="font-tiro text-3xl sm:text-4xl font-normal mb-3">
            {event.titleHindi}
          </h3>

          <p className="font-noto-serif text-sm sm:text-base opacity-90 mb-2">
            {event.descriptionHindi}
          </p>
          <p className="font-cormorant italic text-base sm:text-lg opacity-85">
            {event.descriptionEnglish}
          </p>
        </div>

        <div className={`mt-6 p-4 rounded-2xl border grid grid-cols-1 sm:grid-cols-2 gap-3 ${style.metaBg}`}>
          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[#B89A62] mt-1 shrink-0" />
            <div>
              <p className="font-tiro text-base font-medium">{event.dateHindi}</p>
              <p className="font-inter text-xs opacity-75">{event.dateEnglish}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-[#B89A62] mt-1 shrink-0" />
            <div>
              <p className="font-tiro text-base font-medium">{event.timeHindi}</p>
              <p className="font-inter text-xs opacity-75">{event.timeEnglish}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

const WeddingEvents = () => {
  return (
    <section
      id="events"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F7F2E8] paper-texture"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="font-cinzel text-xs sm:text-sm tracking-[0.28em] uppercase text-[#B89A62] mb-2">
            ROYAL WEDDING ITINERARY
          </p>
          <h2 className="font-tiro text-3xl sm:text-5xl text-[#652E3B] mb-3">
            शुभ विवाह समारोह
          </h2>
          <p className="font-tiro text-lg sm:text-xl text-[#28241F]/85">
            आइए, हमारे जीवन के इन मंगलमय पलों का हिस्सा बनें।
          </p>
          <RoyalDivider className="w-56 sm:w-64 h-6 mx-auto mt-4" color="#B89A62" />
        </div>

        <div className="space-y-8 sm:space-y-12">
          {weddingConfig.events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 10. WEDDING VENUE & GOOGLE MAPS INTEGRATION
// ============================================================================
const VenueSection = () => {
  const [copied, setCopied] = useState(false);

  const encodedQuery = encodeURIComponent(weddingConfig.venue.mapsQuery);
  const googleMapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${weddingConfig.venue.nameHindi} (${weddingConfig.venue.nameEnglish}), ${weddingConfig.venue.fullAddressHindi}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="venue"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#652E3B] text-[#F7F2E8] border-t-2 border-[#B89A62]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-cinzel text-xs sm:text-sm tracking-[0.3em] uppercase text-[#E8D9BF] mb-2">
            {weddingConfig.venue.headingEnglish}
          </p>
          <h2 className="font-tiro text-3xl sm:text-5xl text-[#F7F2E8]">
            {weddingConfig.venue.headingHindi}
          </h2>
          <RoyalDivider className="w-56 sm:w-64 h-6 mx-auto mt-4" color="#B89A62" />
        </div>

        <div className="rounded-3xl bg-[#FAF6EE] text-[#28241F] border-2 border-[#B89A62] overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          {/* Venue Image & Details */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="h-60 sm:h-72 overflow-hidden relative">
              <img
                src={weddingConfig.venue.image}
                alt={weddingConfig.venue.nameEnglish}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-5 font-cinzel text-xs tracking-[0.26em] uppercase text-[#F7F2E8] bg-[#652E3B]/90 px-3.5 py-1 rounded-full border border-[#B89A62]">
                {weddingConfig.venue.nameEnglish}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div>
                <h3 className="font-tiro text-3xl sm:text-4xl text-[#652E3B]">
                  {weddingConfig.venue.nameHindi}
                </h3>
                <p className="font-cinzel text-xs tracking-[0.24em] text-[#193D32] mt-1">
                  {weddingConfig.venue.nameEnglish}
                </p>
              </div>

              <div className="flex items-start gap-3 text-[#28241F]">
                <MapPin className="w-5 h-5 text-[#652E3B] mt-1 shrink-0" />
                <div className="font-tiro text-lg sm:text-xl leading-relaxed">
                  {weddingConfig.venue.addressLinesHindi.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#193D32] hover:bg-[#122D25] text-[#F7F2E8] border border-[#B89A62] font-cinzel text-xs tracking-[0.2em] uppercase transition-colors shadow"
                >
                  <Navigation className="w-4 h-4 text-[#B89A62]" />
                  <span>GET DIRECTIONS</span>
                </a>

                <button
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F7F2E8] hover:bg-[#E8D9BF] text-[#28241F] border border-[#B89A62] font-noto-sans text-xs font-medium transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#193D32]" />
                      <span>पता कॉपी हो गया</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#652E3B]" />
                      <span>पता कॉपी करें</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Google Map */}
          <div className="lg:col-span-6 min-h-[300px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-[#B89A62]/60">
            <iframe
              title="Plaza Tent Vivek Vihar Delhi Map"
              src={googleMapsEmbedUrl}
              className="w-full h-full min-h-[320px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 11. CONTACT INFORMATION — PHONE & WHATSAPP
// ============================================================================
const ContactSection = () => {
  const whatsappMessage = encodeURIComponent(
    '॥ श्री गणेशाय नमः ॥ नमस्कार! सौ. कां. सोनम शर्मा एवं चि. सौरभ शर्मा के शुभ विवाह (11 दिसंबर 2026) के संबंध में जानकारी हेतु संपर्क कर रहे हैं।'
  );
  const whatsappUrl = `https://wa.me/${weddingConfig.contacts.whatsappPrimary}?text=${whatsappMessage}`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F7F2E8] paper-texture"
    >
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl bg-[#FAF6EE] border border-[#B89A62]/80 shadow-[0_18px_45px_rgba(40,36,31,0.08)] p-6 sm:p-12">
          <CornerOrnament className="absolute top-3 left-3 sm:top-4 sm:left-4 w-12 h-12" />
          <CornerOrnament className="absolute top-3 right-3 sm:top-4 sm:right-4 w-12 h-12" flipX />

          <div className="text-center mb-10">
            <p className="font-cinzel text-xs sm:text-sm tracking-[0.28em] uppercase text-[#B89A62] mb-2">
              {weddingConfig.contacts.headingEnglish}
            </p>
            <h2 className="font-tiro text-3xl sm:text-4xl text-[#652E3B] font-semibold">
              {weddingConfig.contacts.headingHindi}
            </h2>
            <RoyalDivider className="w-52 sm:w-64 h-6 mx-auto mt-4" color="#B89A62" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
            {weddingConfig.contacts.phones.map((item) => (
              <a
                key={item.number}
                href={`tel:+91${item.number}`}
                className="group p-4 rounded-2xl bg-white/80 hover:bg-[#193D32] border border-[#B89A62]/60 flex items-center justify-between transition-all shadow-sm"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#193D32]/10 group-hover:bg-[#B89A62]/20 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-[#193D32] group-hover:text-[#E8D9BF]" />
                  </div>
                  <div>
                    <p className="font-inter text-base sm:text-lg font-semibold text-[#28241F] group-hover:text-[#F7F2E8] tracking-wide">
                      {item.number}
                    </p>
                    <p className="font-cinzel text-[10px] tracking-[0.2em] uppercase text-[#652E3B] group-hover:text-[#E8D9BF]">
                      TAP TO CALL
                    </p>
                  </div>
                </div>
                <span className="font-tiro text-sm text-[#B89A62] group-hover:text-[#E8D9BF]">
                  कॉल करें
                </span>
              </a>
            ))}
          </div>

          <div className="flex justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#193D32] hover:bg-[#122D25] text-[#F7F2E8] border border-[#B89A62] shadow-lg flex items-center justify-center gap-3 transition-all"
            >
              <MessageCircle className="w-5 h-5 text-[#B89A62]" />
              <span className="font-noto-sans text-sm sm:text-base font-medium">
                WhatsApp पर संपर्क करें
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 12. FLOATING WEDDING MUSIC PLAYER (ICON-ONLY PLAY/PAUSE & AUDIO CONTROLS)
// ============================================================================
const formatAudioTime = (secs) => {
  if (!Number.isFinite(secs) || secs < 0) return '0:00';
  const mins = Math.floor(secs / 60);
  const rem = Math.floor(secs % 60);
  return `${mins}:${String(rem).padStart(2, '0')}`;
};

const MusicPlayer = () => {
  const synthRef = useRef(null);
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);

  // Put your MP3 at public/audio/music.mp3, or set weddingConfig.music.audioSrc.
  const [audioUrl, setAudioUrl] = useState('/audio/music.mp3');
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [expanded, setExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    synthRef.current = new IndianWeddingAudioEngine();
    return () => {
      synthRef.current?.stop();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
    synthRef.current?.setVolume(volume);
  }, [volume]);

  // Auto-play when the visitor opens the invitation. This event is dispatched
  // directly from the Open Invitation button click to satisfy browser policies.
  useEffect(() => {
    const startMusicOnInvitationOpen = async () => {
      if (!audioRef.current || !audioUrl) return;
      try {
        synthRef.current?.stop();
        audioRef.current.volume = volume;
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        // Some browsers/devices may still block playback; the visible Play button
        // remains available as a manual fallback.
        setIsPlaying(false);
      }
    };

    window.addEventListener('wedding-invitation-opened', startMusicOnInvitationOpen);
    return () => window.removeEventListener('wedding-invitation-opened', startMusicOnInvitationOpen);
  }, [audioUrl, volume]);

  const togglePlay = async () => {
    if (audioUrl && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        synthRef.current?.stop();
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
      return;
    }

    if (!synthRef.current) return;
    if (isPlaying) {
      synthRef.current.stop();
      setIsPlaying(false);
    } else {
      synthRef.current.start();
      setIsPlaying(true);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    synthRef.current?.stop();
    if (audioUrl && audioUrl.startsWith('blob:')) {
      URL.revokeObjectURL(audioUrl);
    }

    const objectUrl = URL.createObjectURL(file);
    setAudioUrl(objectUrl);

    setTimeout(async () => {
      if (audioRef.current) {
        audioRef.current.src = objectUrl;
        audioRef.current.volume = volume;
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
    }, 60);
  };

  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2 max-w-[calc(100vw-2rem)]">
      <audio
        ref={audioRef}
        src={audioUrl || undefined}
        loop
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => setIsPlaying(false)}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileUpload}
        className="hidden"
      />

      {expanded && (
        <div className="w-64 sm:w-72 p-4 rounded-2xl bg-[#193D32]/95 text-[#F7F2E8] border border-[#B89A62] shadow-2xl backdrop-blur-md space-y-3">
          {audioUrl && (
            <div className="space-y-1">
              <input
                type="range"
                min="0"
                max={duration || 100}
                step="0.5"
                value={currentTime}
                onChange={handleSeek}
                aria-label="Seek Audio"
                className="w-full accent-[#B89A62] cursor-pointer h-1.5"
              />
              <div className="flex justify-between font-inter text-[10px] text-[#E8D9BF]/75 tabular-nums">
                <span>{formatAudioTime(currentTime)}</span>
                <span>{formatAudioTime(duration)}</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#652E3B] hover:bg-[#7A3848] text-[#F7F2E8] border border-[#B89A62]/60 text-xs font-noto-sans transition-colors cursor-pointer shrink-0"
            >
              <Upload className="w-3.5 h-3.5 text-[#E8D9BF]" />
              <span>{audioUrl ? 'Change Audio' : 'Load Audio'}</span>
            </button>

            <div className="flex items-center gap-1.5 min-w-0">
              <Volume2 className="w-3.5 h-3.5 text-[#B89A62] shrink-0" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                aria-label="Music Volume"
                className="w-20 accent-[#B89A62] cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-1 rounded-full bg-[#193D32] text-[#F7F2E8] border border-[#B89A62] shadow-[0_10px_30px_rgba(25,61,50,0.45)] p-1.5">
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause Music' : 'Play Music'}
          className="w-9 h-9 rounded-full bg-[#652E3B] hover:bg-[#7A3848] flex items-center justify-center transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-[#E8D9BF]" />
          ) : (
            <Play className="w-4 h-4 text-[#E8D9BF] fill-[#E8D9BF] ml-0.5" />
          )}
        </button>

        <button
          onClick={() => setExpanded(!expanded)}
          aria-label="Toggle Audio & Volume Controls"
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#E8D9BF] hover:text-white transition-colors cursor-pointer"
          title="Audio & Volume Controls"
        >
          {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

const NextSectionButton = () => {
  const handleNextSection = () => {
    const nextSection = document.getElementById('vandana');

    if (nextSection) {
      nextSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <button
      onClick={handleNextSection}
      aria-label="Scroll Down to Next Section"
      title="Scroll Down"
      className="fixed bottom-5 right-20 z-40
        flex items-center gap-2
        px-4 py-3 rounded-full
        bg-[#193D32] hover:bg-[#652E3B]
        text-[#E8D9BF]
        border border-[#B89A62]
        shadow-xl
        transition-all duration-300 hover:scale-105"
    >
      <span className="text-xs font-semibold tracking-[2px] uppercase">
        Scroll Down
      </span>

      <ChevronDown className="w-5 h-5 animate-bounce" />
    </button>
  );
};

// ============================================================================
// 13. ROYAL FOOTER
// ============================================================================
const Footer = () => {
  return (
    <footer className="relative py-16 sm:py-20 px-4 sm:px-6 bg-[#193D32] text-[#F7F2E8] border-t-2 border-[#B89A62] overflow-hidden">
      <CornerOrnament className="absolute top-3 left-3 sm:top-5 sm:left-5 w-12 h-12 sm:w-16 sm:h-16 opacity-65" />
      <CornerOrnament className="absolute top-3 right-3 sm:top-5 sm:right-5 w-12 h-12 sm:w-16 sm:h-16 opacity-65" flipX />

      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4">
        <LotusMotif className="w-12 h-12 mx-auto" color="#B89A62" />

        <p className="font-tiro text-lg sm:text-xl text-[#E8D9BF]">
          {weddingConfig.auspiciousHeader}
        </p>

        <div className="py-2 space-y-1">
          <p className="font-tiro text-2xl sm:text-4xl text-[#F7F2E8]">
            {weddingConfig.couple.brideHindi}
          </p>
          <div className="flex justify-center py-1">
            <Heart className="w-5 h-5 text-[#B89A62] fill-[#B89A62]" />
          </div>
          <p className="font-tiro text-2xl sm:text-4xl text-[#F7F2E8]">
            {weddingConfig.couple.groomHindi}
          </p>
        </div>

        <p className="font-tiro text-xl sm:text-2xl text-[#B89A62]">
          {weddingConfig.weddingDate.displayHindi}
        </p>

        <RoyalDivider className="w-52 sm:w-64 h-6 mx-auto my-4" color="#B89A62" />

        <p className="font-tiro text-lg sm:text-xl text-[#F7F2E8]/95">
          &ldquo;{weddingConfig.footer.closingHindi}&rdquo;
        </p>

        <p className="font-cinzel text-xs tracking-[0.26em] uppercase text-[#B89A62] pt-2">
          {weddingConfig.footer.closingEnglish}
        </p>

        <p className="font-cormorant text-xl sm:text-2xl text-[#E8D9BF]">
          {weddingConfig.footer.families}
        </p>
      </div>
    </footer>
  );
};

// ============================================================================
// 14. MAIN APPLICATION COMPONENT (App)
// ============================================================================
export default function App() {
  const [invitationOpened, setInvitationOpened] = useState(false);

  const autoScrollFrameRef = useRef(null);

  // Called by both the "Open Invitation" and "Skip" buttons.
  const handleInvitationComplete = () => {
    setInvitationOpened(true);

    // Skip is also a direct user gesture, so try starting the music here too.
    window.dispatchEvent(new Event('wedding-invitation-opened'));

    window.setTimeout(() => {
      // Begin at the top, then continuously scroll all the way to the footer.
      window.scrollTo({ top: 0, behavior: 'auto' });
      let lastTime = 0;
      const pixelsPerSecond = 200;

      const scrollStep = (timestamp) => {
        if (!lastTime) lastTime = timestamp;
        const delta = Math.min(timestamp - lastTime, 40);
        lastTime = timestamp;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const nextY = Math.min(window.scrollY + (pixelsPerSecond * delta) / 1000, maxScroll);
        window.scrollTo(0, nextY);

        if (nextY < maxScroll) {
          autoScrollFrameRef.current = window.requestAnimationFrame(scrollStep);
        } else {
          autoScrollFrameRef.current = null;
        }
      };

      if (autoScrollFrameRef.current) {
        window.cancelAnimationFrame(autoScrollFrameRef.current);
      }
      autoScrollFrameRef.current = window.requestAnimationFrame(scrollStep);
    }, 350);
  };

  // Let visitors take control: manual scrolling or keyboard navigation stops auto-scroll.
  useEffect(() => {
    const stopAutoScroll = () => {
      if (autoScrollFrameRef.current) {
        window.cancelAnimationFrame(autoScrollFrameRef.current);
        autoScrollFrameRef.current = null;
      }
    };
    window.addEventListener('wheel', stopAutoScroll, { passive: true });
    window.addEventListener('touchstart', stopAutoScroll, { passive: true });
    window.addEventListener('keydown', stopAutoScroll);
    return () => {
      stopAutoScroll();
      window.removeEventListener('wheel', stopAutoScroll);
      window.removeEventListener('touchstart', stopAutoScroll);
      window.removeEventListener('keydown', stopAutoScroll);
    };
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F7F2E8] text-[#28241F] selection:bg-[#652E3B] selection:text-[#F7F2E8]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Great+Vibes&family=Inter:wght@400;500;600&family=Noto+Sans+Devanagari:wght@400;500;600&family=Noto+Serif+Devanagari:wght@400;500;600&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap');

        html {
          scroll-behavior: smooth;
        }

        .font-cormorant {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-cinzel {
          font-family: 'Cinzel', Georgia, serif;
        }
        .font-inter {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .font-vibes {
          font-family: 'Great Vibes', cursive;
        }
        .font-tiro {
          font-family: 'Tiro Devanagari Hindi', 'Noto Serif Devanagari', serif;
          line-height: 1.45;
        }
        .font-noto-serif {
          font-family: 'Noto Serif Devanagari', serif;
          line-height: 1.65;
        }
        .font-noto-sans {
          font-family: 'Noto Sans Devanagari', sans-serif;
        }

        .paper-texture {
          background-image:
            radial-gradient(rgba(184, 154, 98, 0.08) 1px, transparent 0),
            radial-gradient(rgba(101, 46, 59, 0.04) 1px, transparent 0);
          background-size: 28px 28px;
          background-position: 0 0, 14px 14px;
        }

        @keyframes kenBurnsSlow {
          0% {
            transform: scale(1) translate3d(0, 0, 0);
          }
          50% {
            transform: scale(1.07) translate3d(-1%, -1%, 0);
          }
          100% {
            transform: scale(1) translate3d(0, 0, 0);
          }
        }

        .animate-ken-burns {
          animation: kenBurnsSlow 26s ease-in-out infinite;
        }
      `}</style>

      {!invitationOpened && (
        <InvitationOpening onComplete={handleInvitationComplete} />
      )}

      <RoyalNavbar />

      <main>
        <HeroSection revealed={invitationOpened} />
        <GaneshVandana />
        <WeddingEvents />
        <VenueSection />
        <CountdownTimer />
        <ContactSection />
      
      </main>

      <Footer />
     {/* <MusicPlayer /> */}
      <NextSectionButton />
    </div>
  );
} 


