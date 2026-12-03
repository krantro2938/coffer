// Service worker: makes Coffer installable as an app and shows a small offline page
// instead of the browser's error when there is no connection. Nothing else is cached:
// files and data always come fresh (and encrypted) from the server.
const CACHE = "coffer-offline-v1"
const ICON = "/icons/icon-192.png"

const TEXT = {
  en: ["Offline · Coffer", "You're offline", "Your drive opens as soon as the connection is back.", "Try again"],
  ru: ["Нет сети · Coffer", "Нет подключения к интернету", "Диск откроется, как только связь вернётся.", "Попробовать снова"],
}

const offline = () => {
  const lang = (self.navigator.language || "en").toLowerCase().startsWith("ru") ? "ru" : "en"
  const [title, heading, body, retry] = TEXT[lang]
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <style>
      :root { color-scheme: light dark; }
      body { margin: 0; min-height: 100dvh; display: grid; place-items: center; background: #f7f6f1; color: #1b2420;
        font: 16px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif; text-align: center; padding: 24px; box-sizing: border-box; }
      @media (prefers-color-scheme: dark) { body { background: #0e1612; color: #eef1ec; } p { color: #9aa59f; } }
      img { width: 72px; height: 72px; border-radius: 18px; }
      h1 { font-size: 22px; margin: 20px 0 6px; }
      p { margin: 0; color: #5f6b65; }
      button { margin-top: 24px; height: 44px; padding: 0 22px; border: 0; border-radius: 999px; background: #1f4d36; color: #f4f7f1;
        font: inherit; font-weight: 600; cursor: pointer; }
    </style>
  </head>
  <body>
    <main>
      <img src="${ICON}" alt="" />
      <h1>${heading}</h1>
      <p>${body}</p>
      <button type="button" onclick="location.reload()">${retry}</button>
    </main>
  </body>
</html>`
}

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.add(ICON)))
  self.skipWaiting()
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener("fetch", (event) => {
  const req = event.request
  if (req.mode === "navigate") {
    event.respondWith(fetch(req).catch(() => new Response(offline(), { headers: { "Content-Type": "text/html; charset=utf-8" } })))
  } else if (new URL(req.url).pathname === ICON) {
    event.respondWith(fetch(req).catch(() => caches.match(ICON)))
  }
})
