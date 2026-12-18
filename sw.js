// Service worker da casca Milestones.
// - Guarda a casca (página, ícones) para abrir rápido. O hub vem sempre ao vivo do Streamlit Cloud.
// - Recebe as notificações (push) e abre o app no dashboard certo ao tocar.

const CACHE = "milestones-shell-v2";
const SHELL = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Rede primeiro (casca sempre atualizada); cache só se estiver offline.
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((resp) => {
        const copy = resp.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return resp;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("index.html")))
  );
});

// ---------------- notificações ----------------
// Mensagem esperada (JSON): {"title": "...", "body": "...", "p": "insiders", "tag": "insiders"}
// "p" = id do dashboard (projects.toml); ao tocar, o app abre nesse dashboard.
self.addEventListener("push", (e) => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch (err) { data = { body: e.data && e.data.text() }; }
  const title = data.title || "Milestones";
  const scope = self.registration.scope; // .../milestones-app/
  const url = scope + (data.p ? "?p=" + encodeURIComponent(data.p) : "");
  e.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || "",
      icon: scope + "icons/icon-192.png",
      badge: scope + "icons/favicon-32.png",
      tag: data.tag || undefined,
      data: { url }
    })
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((wins) => {
      for (const w of wins) {
        if (w.url.startsWith(self.registration.scope) && "navigate" in w) {
          return w.navigate(url).then((c) => (c || w).focus());
        }
      }
      return self.clients.openWindow(url);
    })
  );
});
