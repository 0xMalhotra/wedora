const fs = require('fs');
const path = require('path');

const templates = [
  // PARADIGM 1: Modern Glassmorphism
  {
    slug: 'ocean-breeze',
    name: 'Ocean Breeze',
    paradigm: 1,
    fontMain: "'Montserrat', sans-serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#0F172A', // Dark mode for contrast
    text: '#F0F8FF',
    muted: '#38BDF8',
    subtle: '#1E293B',
    cssExtra: '@keyframes float-wave { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-10px) scale(1.02); } } .wave-bg { animation: float-wave 10s ease-in-out infinite; }',
    heroExtra: '',
    textClass: ''
  },
  {
    slug: 'lavender-haze',
    name: 'Lavender Haze',
    paradigm: 1,
    fontMain: "'Montserrat', sans-serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#1A1025',
    text: '#F5F3F9',
    muted: '#C084FC',
    subtle: '#2E1E3F',
    cssExtra: '',
    heroExtra: '',
    textClass: ''
  },
  {
    slug: 'winter-wonderland',
    name: 'Winter Wonderland',
    paradigm: 1,
    fontMain: "'Cormorant Garamond', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#0B1726',
    text: '#F0F8FF',
    muted: '#7DD3FC',
    subtle: '#152C46',
    cssExtra: '.snow { position: absolute; width: 4px; height: 4px; background: white; border-radius: 50%; opacity: 0.5; animation: fall linear infinite; } @keyframes fall { 0% { transform: translateY(-100px); } 100% { transform: translateY(100vh); } }',
    heroExtra: '{Array.from({ length: 30 }).map((_, i) => (<div key={i} className="snow" style={{left: `${Math.random() * 100}%`, animationDuration: `${10 + Math.random() * 10}s`, animationDelay: `-${Math.random() * 10}s`}} />))}',
    textClass: ''
  },
  {
    slug: 'neon-nights',
    name: 'Neon Nights',
    paradigm: 1,
    fontMain: "'Outfit', sans-serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#050014',
    text: '#FFFFFF',
    muted: '#E879F9',
    subtle: '#330033',
    cssExtra: '.neon-text { text-shadow: 0 0 10px #FF00FF, 0 0 20px #FF00FF; }',
    heroExtra: '',
    textClass: 'neon-text'
  },

  // PARADIGM 2: Classic Editorial
  {
    slug: 'golden-glamour',
    name: 'Golden Glamour',
    paradigm: 2,
    fontMain: "'Playfair Display', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#0A0A0A',
    text: '#F5DEB3',
    muted: '#D4AF37',
    subtle: '#1A1A1A',
    cssExtra: '.glitter { animation: shimmer 3s infinite; } @keyframes shimmer { 0%, 100% { opacity: 0.8; } 50% { opacity: 1; text-shadow: 0 0 15px #D4AF37; } }',
    heroExtra: '',
    textClass: 'glitter'
  },
  {
    slug: 'vintage-bloom',
    name: 'Vintage Bloom',
    paradigm: 2,
    fontMain: "'Cormorant Garamond', serif",
    fontSecondary: "'Cormorant Garamond', serif",
    bg: '#FAF5ED',
    text: '#4A3B32',
    muted: '#A58B76',
    subtle: '#E8DFD3',
    cssExtra: '',
    heroExtra: '',
    textClass: ''
  },
  {
    slug: 'crimson-silk',
    name: 'Crimson Silk',
    paradigm: 2,
    fontMain: "'Cinzel', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#4A0404',
    text: '#F5DEB3',
    muted: '#D4AF37',
    subtle: '#2C0202',
    cssExtra: '',
    heroExtra: '',
    textClass: ''
  },

  // PARADIGM 3: Earthy Minimalist
  {
    slug: 'desert-terracotta',
    name: 'Desert Terracotta',
    paradigm: 3,
    fontMain: "'Playfair Display', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#FDFBF7',
    text: '#5C4033',
    muted: '#B06B49',
    subtle: '#F2E8DB',
    cssExtra: '',
    heroExtra: '',
    textClass: ''
  },
  {
    slug: 'emerald-forest',
    name: 'Emerald Forest',
    paradigm: 3,
    fontMain: "'Cinzel', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#0B2B1B',
    text: '#F4F1EA',
    muted: '#D4AF37',
    subtle: '#16422C',
    cssExtra: '.firefly { position: absolute; width: 4px; height: 4px; background: #D4AF37; border-radius: 50%; box-shadow: 0 0 10px 2px rgba(212, 175, 55, 0.8); animation: float-firefly 5s ease-in-out infinite alternate; z-index: 1; } @keyframes float-firefly { 0% { transform: translate(0, 0) scale(1); opacity: 0.2; } 100% { transform: translate(20px, -30px) scale(1.5); opacity: 1; } }',
    heroExtra: '{Array.from({ length: 20 }).map((_, i) => (<div key={i} className="firefly" style={{left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 5}s`, animationDuration: `${5 + Math.random() * 5}s`}} />))}',
    textClass: ''
  },
  {
    slug: 'rustic-charm',
    name: 'Rustic Charm',
    paradigm: 3,
    fontMain: "'Playfair Display', serif",
    fontSecondary: "'Outfit', sans-serif",
    bg: '#FAEDDF',
    text: '#5C4033',
    muted: '#8C6C4B',
    subtle: '#E8D5C0',
    cssExtra: '',
    heroExtra: '',
    textClass: ''
  }
];

// Read paradigms into memory
const paradigms = {
  1: fs.readFileSync(path.join(__dirname, 'templates', 'paradigm1.tsx'), 'utf8'),
  2: fs.readFileSync(path.join(__dirname, 'templates', 'paradigm2.tsx'), 'utf8'),
  3: fs.readFileSync(path.join(__dirname, 'templates', 'paradigm3.tsx'), 'utf8')
};

templates.forEach(t => {
  let content = paradigms[t.paradigm];
  
  // Replace tokens
  content = content.replace(/\{\{THEME_SLUG\}\}/g, t.slug);
  content = content.replace(/\{\{THEME_NAME\}\}/g, t.name.replace(/\s+/g, ''));
  content = content.replace(/\{\{THEME_TEXT\}\}/g, t.text);
  content = content.replace(/\{\{THEME_MUTED\}\}/g, t.muted);
  content = content.replace(/\{\{THEME_SUBTLE\}\}/g, t.subtle);
  content = content.replace(/\{\{THEME_BG\}\}/g, t.bg);
  content = content.replace(/\{\{THEME_FONT_MAIN\}\}/g, t.fontMain);
  content = content.replace(/\{\{THEME_FONT_SEC\}\}/g, t.fontSecondary);
  content = content.replace(/\{\{THEME_EXTRA_CSS\}\}/g, t.cssExtra);
  content = content.replace(/\{\{THEME_HERO_EXTRA\}\}/g, t.heroExtra);
  content = content.replace(/\{\{THEME_TEXT_CLASS\}\}/g, t.textClass);
  
  // Write to destination
  const dir = path.join(__dirname, '..', 'src', 'templates', t.slug);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(path.join(dir, 'index.tsx'), content);
  console.log(`Generated premium template: ${t.slug} (Paradigm ${t.paradigm})`);
});
