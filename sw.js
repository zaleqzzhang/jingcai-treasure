const CACHE_NAME = "jingcai-treasure-v7";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./art.js",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/icon.svg",
  "./assets/scenes/hero.webp",
  "./assets/scenes/palace.webp",
  "./assets/scenes/axis.webp",
  "./assets/scenes/wall.webp",
  "./assets/scenes/temple.webp",
  "./assets/scenes/hutong.webp",
  "./assets/scenes/swift.webp",
  "./assets/audio/audio-manifest.json"
];

async function cacheAudioAssets(cache) {
  try {
    const response = await fetch("./assets/audio/audio-manifest.json");
    if (!response.ok) return;
    const manifest = await response.json();
    const priority = [
      ...Object.values(manifest.ambience || {}).map((item) => item.file),
      ...Object.values(manifest.sfx || {}).map((item) => item.file)
    ];
    await Promise.allSettled(priority.map((file) => cache.add(file)));
    const voice = (manifest.all || []).filter((file) => file.includes("/voice/"));
    const batchSize = 8;
    for (let index = 0; index < voice.length; index += batchSize) {
      await Promise.allSettled(voice.slice(index, index + batchSize).map((file) => cache.add(file)));
    }
  } catch (error) {
    /* Core app remains playable even if an optional audio asset fails to cache. */
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async (cache) => {
        await cache.addAll(APP_SHELL);
        await self.skipWaiting();
        await cacheAudioAssets(cache);
      })
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
