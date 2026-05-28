const CACHE_NAME = "bukvik-static-v17";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=deploy-ready-1",
  "./product-core.js?v=deploy-ready-1",
  "./app.js?v=deploy-ready-1",
  "./lumi-3d.js",
  "./manifest.webmanifest",
  "./assets/model-viewer.min.js",
  "./assets/images/animal-lion.png",
  "./assets/models/animal-lion.glb",
  "./assets/models/Textures/colormap.png",
  "./assets/audio/scenes/companion-lion.mp3",
  "./assets/audio/scenes/companion-robot.mp3",
  "./assets/audio/scenes/companion-dino.mp3",
  "./assets/audio/scenes/companion-fox.mp3",
  "./assets/audio/scenes/module-letters.mp3",
  "./assets/audio/scenes/module-pictures.mp3",
  "./assets/audio/scenes/module-numbers.mp3",
  "./assets/audio/scenes/module-animals.mp3",
  "./assets/audio/scenes/module-family.mp3",
  "./assets/audio/scenes/module-syllables.mp3",
  "./assets/audio/scenes/module-words.mp3",
  "./assets/audio/scenes/module-logic.mp3",
  "./assets/audio/scenes/module-stories.mp3",
  "./assets/audio/scenes/lesson-letters.mp3",
  "./assets/audio/scenes/lesson-pictures.mp3",
  "./assets/audio/scenes/lesson-numbers.mp3",
  "./assets/audio/scenes/reward-complete.mp3",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key)),
      )),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put("./", responseClone);
          });
          return networkResponse;
        })
        .catch(() => caches.match("./")),
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request).then((networkResponse) => {
        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone);
        });
        return networkResponse;
      });
    }),
  );
});
