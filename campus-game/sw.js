const shellName = "jupas-campus-shell-1";
const url = new URL("./", self.location.href).href;
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(shellName)
      .then((c) => c.add(new Request(url, { cache: "reload" })))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const target = new URL(e.request.url),
    root = new URL(url);
  if (
    e.request.mode !== "navigate" ||
    target.origin !== root.origin ||
    target.pathname !== root.pathname
  )
    return;
  e.respondWith(
    fetch(e.request)
      .then(async (res) => {
        if (res.ok) {
          const cache = await caches.open(shellName);
          await cache.put(url, res.clone());
        }
        return res;
      })
      .catch(() => caches.match(url)),
  );
});
