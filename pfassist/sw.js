// Service worker PF'Assist : tout est mis en cache à l'installation, l'application fonctionne ensuite hors ligne.
var CACHE = "pfassist-1.0-6ef8340dce";
var FILES = ["./", "index.html", "manifest.webmanifest", "css/style.css", "fonts/figtree-latin-ext.woff2", "fonts/figtree-latin.woff2", "fonts/jost-brand.woff2", "fonts/lexend-name.woff2", "img/apple-touch-icon.png", "img/icon-192.png", "img/icon-512.png", "img/icon-maskable-512.png", "img/icon.png", "img/jawadev-bust.jpg", "js/app.js", "js/content.js", "js/mec.js", "js/methods.js"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("pfassist-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("message", function (e) { if (e.data === "skipWaiting") self.skipWaiting(); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (r) {
    return r || fetch(e.request).catch(function () { return caches.match("./"); });
  }));
});
