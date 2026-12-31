import { PORTFOLIO } from '../config/portfolio';

const imageCache = new Map<string, HTMLImageElement>();
const inFlight = new Map<string, Promise<HTMLImageElement>>();

let backgroundStarted = false;

const CRITICAL_IMAGES = [
  '/portfolio/hd-150.jpg',
  '/portfolio/3.jpg',
  '/portfolio/hd-160.jpg',
  '/portfolio/hd-13.jpg',
  '/portfolio/18.jpg',
  '/portfolio/9.jpg',
  '/portfolio/12.jpg',
  '/portfolio/hd-64.jpg',
  '/portfolio/60.jpg',
  '/portfolio/apartment.jpg',
];

export const PANO_FILES = [
  'living',
  'kitchen',
  'dining',
  'bedroom',
  'washroom',
  'garden',
  'parking',
] as const;

export function getCachedImage(url: string): HTMLImageElement | undefined {
  return imageCache.get(url);
}

/**
 * Loads and decodes an image into memory once, returning the cached instance
 * on subsequent calls so switching gallery tabs or 360° rooms never re-buffers.
 */
export function preloadImage(url: string): Promise<HTMLImageElement> {
  const cached = imageCache.get(url);
  if (cached && cached.complete && cached.naturalWidth > 0) {
    return Promise.resolve(cached);
  }

  const pending = inFlight.get(url);
  if (pending) return pending;

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = async () => {
      try {
        if (typeof img.decode === 'function') {
          await img.decode();
        }
      } catch {
        // decode() can reject on aborted or already-decoded images; safe to ignore.
      }
      imageCache.set(url, img);
      inFlight.delete(url);
      resolve(img);
    };
    img.onerror = (err) => {
      inFlight.delete(url);
      reject(err);
    };
    img.src = url;
  });

  inFlight.set(url, promise);
  return promise;
}

/**
 * Preloads a list of image URLs with bounded concurrency so background warming
 * stays smooth and never starves the user's current view.
 */
export async function preloadBatch(urls: string[], concurrency = 4): Promise<void> {
  const queue = urls.filter((url) => !imageCache.has(url));
  if (queue.length === 0) return;

  let index = 0;
  const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (index < queue.length) {
      const current = queue[index++];
      try {
        await preloadImage(current);
      } catch {
        // Ignore individual asset failures so the rest continue warming.
      }
    }
  });

  await Promise.all(workers);
}

function runWhenIdle(task: () => void, timeout = 1500): void {
  if (typeof window === 'undefined') return;
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(task, { timeout });
  } else {
    window.setTimeout(task, 250);
  }
}

/**
 * Quietly warms all critical visuals, 360° panoramas, and showroom images in
 * priority order so customers experience instant image display as they browse.
 * Respects Save-Data / very slow 2G connections.
 */
export function startBackgroundPreload(): void {
  if (backgroundStarted || typeof window === 'undefined') return;

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData) return;

  backgroundStarted = true;

  // Tier 1: Critical hero & homepage cards immediately
  void preloadBatch(CRITICAL_IMAGES, 5);

  const isSlowConnection =
    nav.connection?.effectiveType === 'slow-2g' || nav.connection?.effectiveType === '2g';
  if (isSlowConnection) return;

  // Tier 2: 360° panoramas + first 9 images of every domain's default category
  runWhenIdle(() => {
    const panoUrls = PANO_FILES.map((id) => `/portfolio/pano-${id}.jpg`);
    const firstPageUrls = Object.values(PORTFOLIO).flatMap((categories) => {
      const firstCategory = Object.values(categories)[0] ?? [];
      return firstCategory.slice(0, 9).map((n) => `/portfolio/${n}.jpg`);
    });

    void preloadBatch([...firstPageUrls, ...panoUrls], 4).then(() => {
      // Tier 3: Remaining portfolio photos in gentle background batches
      runWhenIdle(() => {
        const allIds = new Set<number>();
        Object.values(PORTFOLIO).forEach((categories) => {
          Object.values(categories).forEach((ids) => {
            ids.forEach((n) => allIds.add(n));
          });
        });
        const remainingUrls = Array.from(allIds).map((n) => `/portfolio/${n}.jpg`);
        void preloadBatch(remainingUrls, 3);
      }, 3000);
    });
  }, 1200);
}
