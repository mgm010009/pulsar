// Guarda la app en el móvil para abrirla sin conexión. Los datos no pasan por aquí: viven en IndexedDB.
const CACHE = 'pulsar-bf0f07c708';
const FILES = ["./","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","assets/index-9S_AMs5N.js","assets/node.browser-BupAn2ZQ.js","assets/node.browser-cCqT0U42.js","assets/sdk-HFXQkW3W.js","assets/index-lbNxj3fW.css","assets/jetbrains-mono-latin-ext-wght-normal-DBQx-q_a.woff2","assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2","assets/onest-latin-ext-wght-normal-QAhDxQuo.woff2","assets/onest-latin-wght-normal-Dun_Rd-l.woff2","assets/sora-latin-ext-wght-normal-CawQDOvP.woff2","assets/sora-latin-wght-normal-DdqRvwsR.woff2"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
// En github.io comparten dominio varias apps: solo se borran las cachés de Púlsar.
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('pulsar-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    // Con conexión, siempre la última versión; sin ella (o si tarda), la guardada.
    e.respondWith((async () => {
      const guardada = await (await caches.open(CACHE)).match('./');
      const red = fetch(e.request);
      try { return await (guardada ? Promise.race([red, new Promise((_, no) => setTimeout(no, 3000))]) : red); } catch { return guardada || red; }
    })());
    return;
  }
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
