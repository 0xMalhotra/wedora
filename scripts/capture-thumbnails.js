const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const templates = [
  { slug: 'royal-udaivilas', file: 'thumbnail.png' },
  { slug: 'floral-luxury', file: 'thumbnail.png' },
  { slug: 'modern-minimal', file: 'thumbnail.png' },
  { slug: 'royal-mandala', file: 'thumbnail.png' },
  { slug: 'framer-premium', file: 'thumbnail.png' },
  { slug: 'blush-garden', file: 'thumbnail.png' },
  { slug: 'midnight-palace', file: 'thumbnail.png' },
  { slug: 'ethereal-ivory', file: 'thumbnail.png' },
  { slug: 'desert-terracotta', file: 'thumbnail.png' },
  { slug: 'emerald-forest', file: 'thumbnail.png' },
  { slug: 'ocean-breeze', file: 'thumbnail.png' },
  { slug: 'golden-glamour', file: 'thumbnail.png' },
  { slug: 'vintage-bloom', file: 'thumbnail.png' },
  { slug: 'neon-nights', file: 'thumbnail.png' },
  { slug: 'lavender-haze', file: 'thumbnail.png' },
  { slug: 'rustic-charm', file: 'thumbnail.png' },
  { slug: 'crimson-silk', file: 'thumbnail.png' },
  { slug: 'winter-wonderland', file: 'thumbnail.png' },
];

// iPhone 14 Pro viewport
const VIEWPORT_WIDTH = 393;
const VIEWPORT_HEIGHT = 852;

async function capture() {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  });
  const page = await browser.newPage();

  // Set iPhone-sized viewport
  await page.setViewport({
    width: VIEWPORT_WIDTH,
    height: VIEWPORT_HEIGHT,
    deviceScaleFactor: 2, // Retina for crisp screenshots
  });

  for (const t of templates) {
    console.log(`Capturing hero section of ${t.slug}...`);
    try {
      await page.goto(`http://localhost:3000/preview/${t.slug}`, {
        waitUntil: 'networkidle0',
        timeout: 45000,
      });

      // Wait for animations/spline/particles to settle
      await new Promise(resolve => setTimeout(resolve, 4000));

      const outPath = path.join(__dirname, '..', 'public', 'templates', t.slug, t.file);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });

      // Capture exactly the visible viewport (hero section)
      await page.screenshot({
        path: outPath,
        type: 'png',
        clip: { x: 0, y: 0, width: VIEWPORT_WIDTH, height: VIEWPORT_HEIGHT },
      });

      console.log(`  ✓ Saved ${outPath}`);
    } catch (e) {
      console.error(`  ✗ Failed ${t.slug}:`, e.message);
    }
  }

  await browser.close();
  console.log('\nDone! All hero section thumbnails captured at iPhone resolution.');
}

capture();
