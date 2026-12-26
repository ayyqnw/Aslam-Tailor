/* cache image requests for repeat visits */
const CACHE = "aslam-images-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("aslam-images-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== location.origin || !url.pathname.includes("/images/")) return;
  const cacheReady = caches.open(CACHE);
  const network = cacheReady.then(cache => fetch(event.request).then(res => {
    if (res.status !== 200) return res;
    return cache.put(event.request, res.clone()).catch(() => {}).then(() => res);
  }));
  /* serve cached image and refresh quietly */
  event.respondWith(cacheReady.then(cache => cache.match(event.request)).then(hit => hit || network));
  event.waitUntil(network.catch(() => {}));
});
