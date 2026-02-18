self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("lifeos").then(cache => {
      return cache.addAll(["index.html"]);
    })
  );
});
