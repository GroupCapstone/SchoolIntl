const CACHE = "snp-pwa-v6";
// No favicon precache: 512px logo PNG is 304KB and competed with first
// load/scroll. Runtime cache-first below still caches it when fetched.
const CORE = ["/offline", "/manifest.webmanifest"];
// Removed by owner: News, Kindergarten and Student Life pages. Never
// precache or runtime-cache them again; old caches holding them are
// deleted on activate below.
const REMOVED_PATHS = [/^\/news(?:\/|$)/, /^\/kindergarten-siem-reap(?:\/|$)/, /^\/student-life(?:-snp)?(?:\/|$)/];
const REMOVED_ASSETS = new Set(["/images/academics/academics-kindergarten.webp", "/images/news/news-reading-outreach.webp", "/images/student-life/student-life-sport.webp", "/images/student-life/student-life-skills.webp", "/images/student-life/student-life-awards.webp", "/images/student-life/playground-play.webp", "/images/student-life/playground-garden.webp", "/images/student-life/playground-sport.webp"]);
const isRemoved = (pathname) =>
  pathname.startsWith("/images/student-life/") ||
  REMOVED_ASSETS.has(pathname) ||
  REMOVED_PATHS.some((pattern) => pattern.test(pathname));

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => caches.open(CACHE))
      .then(async (cache) => {
        const requests = await cache.keys();
        await Promise.all(
          requests
            .filter((request) => isRemoved(new URL(request.url).pathname))
            .map((request) => cache.delete(request)),
        );
      })
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isRemoved(url.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || caches.match("/offline")),
    );
    return;
  }

  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/images/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/_next/image" ||
    url.pathname === "/favicon.png"
  ) {
    // Mobile scroll-lag fix: cache-first, no revalidate. Hashed static
    // files and images are immutable, so refetching + cache.put on every
    // scroll-triggered image only competed with scrolling.
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          }),
      ),
    );
  }
});
