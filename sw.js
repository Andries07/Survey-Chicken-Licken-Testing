// ════════════════════════════════════════════════════════════════════════
// sw.js — ONE service worker for the combined tablet app.
//
// WHY THIS FILE IS DIFFERENT FROM BOTH OF THE OLD ONES
//
// The two apps took opposite positions and could not both be right once
// they shared an origin:
//
//   The review app registered a cache-first worker, then its index.html
//   unregistered every service worker and deleted every cache on load.
//   The second part existed because the first part had served a stale app
//   to a store at some point. The net effect was no caching at all, plus a
//   worker that fought itself on every page view.
//
//   Soul Spin registered a cache-first worker so Android would offer
//   "install app" and so a dropped mall wi-fi connection did not leave a
//   blank screen.
//
// Combined, the review page would have deleted Soul Spin's worker every
// time a customer rated their visit.
//
// Rather than pick a side, this takes the one position that satisfies both
// concerns: NETWORK-FIRST FOR PAGES, cache-first only for images and fonts.
//
//   - A page is always fetched fresh when there is a connection, so a
//     tablet can never be stuck on yesterday's app. That is what the
//     review app's delete-everything script was actually protecting
//     against, and it is handled here properly instead.
//   - The cached copy is used only when the network fails, so a wi-fi blip
//     shows the app instead of a dinosaur.
//   - Having a worker at all is what makes the thing installable.
//
// It NEVER caches anything from an API. A cached spin result or a
// swallowed review submission would be far worse than an error message.
// ════════════════════════════════════════════════════════════════════════

const VERSION = 'cl-tablet-v1';
const SHELL = [
  './',
  './index.html',
  './review.html',
  './privacy.html',
  './manifest.json',
  './background.jpg',
  './soul-pattern.svg',
  './icon-192.png',
  './icon-512.png',
  // The home screen's logo. It lives in the wheel's folder because that is
  // where it already was; copying it would mean two files to keep in step.
  './01-wheel/assets/logo-hub.png'
];

self.addEventListener('install', e => {
  // addAll rejects the whole install if any single file 404s, which would
  // leave the app with no worker at all. Each file is added on its own so
  // one missing asset cannot take the rest down with it.
  e.waitUntil(
    caches.open(VERSION)
      .then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Anything that is not this origin is somebody's API — the Apps Script
// endpoint, the Soul Spin engine, Google Fonts' stylesheet. Left entirely
// alone.
function isOurs(url){
  try { return new URL(url).origin === self.location.origin; } catch (_) { return false; }
}
function isPage(req){
  return req.mode === 'navigate' ||
         (req.headers.get('accept') || '').includes('text/html');
}
// features.json decides which products a store sees. Serving a stale copy
// would mean a store that just bought Spin does not get the button, so it
// is treated as live data, not as part of the shell.
function isConfig(url){
  return /\/(features|status|version)\.json(\?|$)/.test(url);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (!isOurs(req.url)) return;
  if (isConfig(req.url)) return;          // straight to the network, always

  if (isPage(req)) {
    // Network first. Cache only as the fallback for a lost connection.
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // Images, icons, the background tile: cache first, they never change
  // without a filename change.
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }))
  );
});
