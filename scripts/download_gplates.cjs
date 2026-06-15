const fs = require('fs');
const path = require('path');

// Dinosaur modern coordinates to match constants.tsx
const pointsString = '-103,44,-105,43,-105,40,30,29,105,44,39,-9,9,49,-106,36,-69,-39,162,-84';

const BASE_URL = 'https://gws.gplates.org';
const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'gplates-data');

// Setup directory structure
function setupDirs() {
  const dirs = [
    OUTPUT_DIR,
    path.join(OUTPUT_DIR, 'coastlines'),
    path.join(OUTPUT_DIR, 'dinos'),
    path.join(OUTPUT_DIR, 'plates')
  ];
  for (const d of dirs) {
    if (!fs.existsSync(d)) {
      fs.mkdirSync(d, { recursive: true });
    }
  }
}

// Fetch helper with retries and exponential backoff
async function fetchWithRetry(url, retries = 5, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      if (i === retries - 1) {
        throw err;
      }
      const waitTime = delay * Math.pow(2, i) + Math.random() * 500;
      console.warn(`Fetch failed for ${url}. Retrying in ${Math.round(waitTime)}ms... (Attempt ${i + 1}/${retries})`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
  }
}

// Batch worker to limit concurrency
async function processInBatches(tasks, limit) {
  const results = [];
  const executing = new Set();
  for (const task of tasks) {
    const p = Promise.resolve().then(() => task());
    results.push(p);
    executing.add(p);
    const clean = () => executing.delete(p);
    p.then(clean, clean);
    if (executing.size >= limit) {
      await Promise.race(executing);
    }
  }
  return Promise.all(results);
}

async function main() {
  console.log('Initializing GPlates Static Downloader...');
  setupDirs();

  const times = [];
  for (let t = 250; t >= 0; t -= 2) {
    times.push(t);
  }

  const tasks = [];

  // Queue Coastlines
  for (const t of times) {
    if (t > 0) {
      tasks.push(async () => {
        const dest = path.join(OUTPUT_DIR, 'coastlines', `${t}.json`);
        if (fs.existsSync(dest)) return;
        try {
          console.log(`Downloading coastlines: ${t} Ma...`);
          const data = await fetchWithRetry(`${BASE_URL}/reconstruct/coastlines/?time=${t}`);
          fs.writeFileSync(dest, JSON.stringify(data));
        } catch (e) {
          console.error(`❌ Failed to download coastlines for ${t} Ma:`, e.message);
        }
      });
    }
  }

  // Queue Dinosaur Positions
  for (const t of times) {
    if (t > 0) {
      tasks.push(async () => {
        const dest = path.join(OUTPUT_DIR, 'dinos', `${t}.json`);
        if (fs.existsSync(dest)) return;
        try {
          console.log(`Downloading dinosaur coordinates: ${t} Ma...`);
          const data = await fetchWithRetry(`${BASE_URL}/reconstruct/reconstruct_points/?points=${pointsString}&time=${t}`);
          fs.writeFileSync(dest, JSON.stringify(data));
        } catch (e) {
          console.error(`❌ Failed to download dinosaur coordinates for ${t} Ma:`, e.message);
        }
      });
    }
  }

  // Queue Plate Boundaries
  for (const t of times) {
    if (t > 0) {
      tasks.push(async () => {
        const dest = path.join(OUTPUT_DIR, 'plates', `${t}.json`);
        if (fs.existsSync(dest) && fs.statSync(dest).size > 100) return;
        try {
          console.log(`Downloading plate boundaries: ${t} Ma...`);
          const data = await fetchWithRetry(`${BASE_URL}/topology/plate_polygons/?time=${t}`);
          fs.writeFileSync(dest, JSON.stringify(data));
        } catch (e) {
          console.error(`❌ Failed to download plate boundaries for ${t} Ma:`, e.message);
        }
      });
    }
  }

  console.log(`Starting download of ${tasks.length} data files in batches of 5...`);
  const start = Date.now();
  await processInBatches(tasks, 5);
  const elapsed = ((Date.now() - start) / 1000).toFixed(1);
  console.log(`✅ Download complete! All files saved in public/gplates-data/ (Took ${elapsed}s).`);
}

main().catch(err => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
