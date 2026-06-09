const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const templates = [
  { slug: 'royal-udaivilas', file: 'thumbnail.png' },
  { slug: 'floral-luxury', file: 'thumbnail.png' },
  { slug: 'modern-minimal', file: 'thumbnail.png' },
  { slug: 'royal-mandala', file: 'thumbnail.jpg' },
  { slug: 'framer-premium', file: 'thumbnail.png' }
];

async function capture() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  // Set viewport to a nice portrait size for 3/4 aspect ratio
  await page.setViewport({ width: 900, height: 1200 });

  for (const t of templates) {
    console.log(`Capturing ${t.slug}...`);
    try {
      await page.goto(`http://localhost:3000/preview/${t.slug}`, { waitUntil: 'networkidle0', timeout: 30000 });
      // Wait an extra 2 seconds for any animations/spline to settle
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const outPath = path.join(__dirname, '..', 'public', 'templates', t.slug, t.file);
      
      // Ensure dir exists
      fs.mkdirSync(path.dirname(outPath), { recursive: true });

      await page.screenshot({ 
        path: outPath, 
        type: t.file.endsWith('.jpg') ? 'jpeg' : 'png',
        quality: t.file.endsWith('.jpg') ? 90 : undefined,
        clip: { x: 0, y: 0, width: 900, height: 1200 }
      });
      console.log(`Saved ${outPath}`);
    } catch (e) {
      console.error(`Failed to capture ${t.slug}:`, e);
    }
  }

  await browser.close();
  console.log("Done!");
}

capture();
