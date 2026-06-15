const http = require('http');

const SERVER_URL = process.env.SERVER_URL || 'http://127.0.0.1:3000';
const PATH_PREFIX = '/gplates-data';

function checkUrl(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed with status code: ${res.statusCode}`));
        return;
      }
      let rawData = '';
      res.on('data', (chunk) => { rawData += chunk; });
      res.on('end', () => {
        try {
          const parsedData = JSON.parse(rawData);
          resolve({ size: rawData.length, type: parsedData.type || 'unknown' });
        } catch (e) {
          reject(new Error(`JSON Parse Error: ${e.message}`));
        }
      });
    }).on('error', (e) => {
      reject(new Error(`Network Error: ${e.message}`));
    });
  });
}

async function verifyAll() {
  console.log(`Starting full GPlates static assets verification on ${SERVER_URL}...`);
  
  const times = [];
  for (let t = 250; t >= 0; t -= 2) {
    times.push(t);
  }

  let successCount = 0;
  let failCount = 0;
  const errors = [];

  const checkFile = async (category, t) => {
    const url = `${SERVER_URL}${PATH_PREFIX}/${category}/${t}.json`;
    try {
      const result = await checkUrl(url);
      successCount++;
      // Log occasionally to show progress
      if (successCount % 50 === 0) {
        console.log(`Verified ${successCount} files... (Current: ${category}/${t}.json, size: ${result.size} bytes)`);
      }
    } catch (err) {
      failCount++;
      errors.push({ file: `${category}/${t}.json`, error: err.message });
      console.error(`❌ Error verifying ${category}/${t}.json: ${err.message}`);
    }
  };

  const tasks = [];

  // 1. Coastlines
  for (const t of times) {
    if (t > 0) {
      tasks.push(() => checkFile('coastlines', t));
    }
  }

  // 2. Dinos
  for (const t of times) {
    if (t > 0) {
      tasks.push(() => checkFile('dinos', t));
    }
  }

  // 3. Plates
  for (const t of times) {
    if (t > 0) {
      tasks.push(() => checkFile('plates', t));
    }
  }

  console.log(`Queueing verification for ${tasks.length} files...`);

  // Run in chunks of 10 to simulate realistic client request cycles
  const chunkSize = 10;
  const start = Date.now();
  for (let i = 0; i < tasks.length; i += chunkSize) {
    const chunk = tasks.slice(i, i + chunkSize);
    await Promise.all(chunk.map(task => task()));
  }

  const elapsed = ((Date.now() - start) / 1000).toFixed(1);
  console.log('\n--- Verification Summary ---');
  console.log(`Total Files Checked: ${tasks.length}`);
  console.log(`Success Count: ${successCount}`);
  console.log(`Fail Count: ${failCount}`);
  console.log(`Time Elapsed: ${elapsed}s`);

  if (failCount > 0) {
    console.log('\n❌ Verification Failed! Errors encountered:');
    console.log(JSON.stringify(errors, null, 2));
    process.exit(1);
  } else {
    console.log('\n✅ Verification Passed! All static assets served correctly and parse as valid JSON.');
    process.exit(0);
  }
}

// Wait 1 second before starting to ensure server is stable
setTimeout(verifyAll, 1000);
