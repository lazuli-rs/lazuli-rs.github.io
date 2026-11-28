// lazuli's service worker for an app that is not installed in the browser (lazuli-cli, src/install.rs): another
// app's worker was here (a service worker belongs to the origin); this one removes it, and itself
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("lazuli-")) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
})()));
