// Betibuti SW: mở nhanh = lấy bản trong máy ngay (cache), rồi lặng lẽ tải bản mới cho lần sau.
// Đổi số phiên bản C mỗi lần cập nhật app để máy người dùng nhận bản mới.
const C = "betibuti-v26";
const TRUOC = ["./", "index.html", "du-lieu.js", "ca-cua-toi.js", "goi-pro.js", "manifest.webmanifest",
  "logo-betibuti.png", "logo-vuon-game-hoc.png", "logo-we-are-one.png", "logo-sieu-thi.png", "logo-easy.png",
  "bia-68.jpg", "bt/giot-do-tuoi.png", "icon-192.png", "sach-doc.html", "sach-nghe.html", "68-ngo-nhan.html", "ncsm.html", "huy-chuong.html", "bai-giang.html", "bao-cao-qc.html", "massage.html", "voucher-hub.html", "bt/voucher-hong.png", "bt/giot-vang.png", "bt/ghim-ngoc.png", "bt/giot-tim.png", "icon-ncsm.webp", "icon-bai-giang.webp", "icon-huy-chuong.webp", "icon-quat-than.webp", "icon-me-sua.webp", "icon-pro-sua-me.webp", "logo-mmt/fhi.webp", "logo-mmt/incubator.webp", "logo-mmt/alive-thrive.webp", "logo-mmt/anu.webp"];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => Promise.all(TRUOC.map(u => c.add(new Request(u, { cache: "reload" })).catch(() => {})))));
});
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || e.request.headers.has("range") || u.pathname.indexOf("/sach-noi/") >= 0) return;
  e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }).then(cu => {
    const moi = fetch(new Request(e.request, { cache: "no-cache" })).then(r => { if (r.ok && r.type === "basic") c.put(e.request, r.clone()); return r; });
    if (cu) { e.waitUntil(moi.catch(() => {})); return cu; }
    return moi.catch(() => c.match("index.html"));
  })));
});
