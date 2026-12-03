const C = "mm68-v19", A = "mm68-audio";
const CORE = ["./", "index.html", "book.json", "config.json", "mevabe.jpg", "manifest.webmanifest", "icon-192.png", "icon-512.png", "tro-choi/68-ngo-nhan/", "tro-choi/68-ngo-nhan/ban-dong-hanh.png", "tac-gia.jpg", "huy-hieu-tafe.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(CORE))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && k !== A).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(C).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  if (/\.mp3$/.test(u.pathname)) {
    e.respondWith(caches.open(A).then(c => c.match(u.origin + u.pathname)).then(hit => {
      if (!hit) return fetch(e.request);
      const rg = e.request.headers.get("range");
      if (!rg) return hit;
      return hit.blob().then(b => {
        const m = /bytes=(\d*)-(\d*)/.exec(rg) || [];
        let s = m[1] ? +m[1] : 0, en = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
        if (!m[1] && m[2]) { s = Math.max(0, b.size - +m[2]); en = b.size - 1; }
        return new Response(b.slice(s, en + 1), { status: 206, headers: { "Content-Type": "audio/mpeg", "Content-Range": `bytes ${s}-${en}/${b.size}`, "Content-Length": String(en - s + 1), "Accept-Ranges": "bytes" } });
      });
    }));
    return;
  }
  e.respondWith(fetch(e.request).then(r => { if (r.status === 200) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
