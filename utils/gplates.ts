const CACHE_NAME = 'gplates-cache-v2';

// Clean up old caches on load
if (typeof window !== 'undefined' && 'caches' in window) {
  caches.keys().then((keys) => {
    return Promise.all(
      keys.map((key) => {
        if (key !== CACHE_NAME) {
          console.log(`[Cache Service] Deleting legacy cache: ${key}`);
          return caches.delete(key);
        }
      })
    );
  }).catch(err => console.warn('Failed to clear legacy GPlates caches', err));
}

/**
 * Helper to fetch data with automatic retries, exponential backoff, and Cache API caching.
 * This helps prevent rate limits and empty globes when querying the public GPlates Web Service.
 */
export async function fetchWithRetryAndCache(url: string, retries = 4, delay = 1000): Promise<any> {
  // 1. Attempt to load from browser Cache API first
  try {
    if (typeof window !== 'undefined' && 'caches' in window) {
      const cache = await caches.open(CACHE_NAME);
      const cachedResponse = await cache.match(url);
      if (cachedResponse) {
        const data = await cachedResponse.json();
        return data;
      }
    }
  } catch (e) {
    console.warn('GPlates Cache API matching failed, proceeding to fetch', e);
  }

  // 2. Network fetch with retry loop & backoff
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();

      // Save to Cache API for future instant loads
      try {
        if (typeof window !== 'undefined' && 'caches' in window) {
          const cache = await caches.open(CACHE_NAME);
          const cacheResponse = new Response(JSON.stringify(data), {
            headers: { 'Content-Type': 'application/json' }
          });
          await cache.put(url, cacheResponse);
        }
      } catch (cacheErr) {
        console.warn('Failed to store response in GPlates Cache API', cacheErr);
      }

      return data;
    } catch (err) {
      const isLastAttempt = i === retries - 1;
      if (isLastAttempt) {
        throw err;
      }
      
      // Calculate delay with backoff and randomized jitter
      const waitTime = delay * Math.pow(2, i) + Math.random() * 500;
      console.warn(`GPlates fetch failed. Retrying in ${Math.round(waitTime)}ms... (Attempt ${i + 1}/${retries})`, err);
      await new Promise((resolve) => setTimeout(resolve, waitTime));
    }
  }
}
