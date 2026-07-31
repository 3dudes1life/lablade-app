
const CACHE = "la-blade-v1-shell";
const SHELL = [
  "./",
  "./index.html",
  "./app-config.json",
  "./manifest.webmanifest",
  "./assets/styles.css",
  "./assets/app.js",
  "./assets/lab-wordmark.jpg",
  "./assets/icon-192.png",
  "./assets/icon-512.png"
];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    event.respondWith(caches.match(req).then(cached => cached || fetch(req).then(response => { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(req, copy)); return response; }).catch(() => caches.match("./index.html"))));
  }
});
