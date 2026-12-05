// Permite instalar la app. No guarda datos: todo se lee en línea desde la app del taller.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => new Response(
      '<meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:16px system-ui;padding:40px;text-align:center;background:#0f172a;color:#e5e7eb">Sin internet. Conéctate y vuelve a abrir el Taller.</body>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
  }
});
