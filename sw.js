// Guarda o app no aparelho para funcionar sem internet.
// Ao mudar qualquer arquivo do app, aumente a versão abaixo.
const VERSAO = "simulado-v1";
const ARQUIVOS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const fontes = url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com";
  if (url.origin !== location.origin && !fontes) return;
  // Responde do cache na hora e atualiza em segundo plano quando houver internet.
  e.respondWith(caches.open(VERSAO).then(async c => {
    const salvo = await c.match(req, { ignoreSearch: url.origin === location.origin });
    const rede = fetch(req).then(r => { if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone()); return r; }).catch(() => null);
    if (salvo) { e.waitUntil(rede); return salvo; }
    const r = await rede;
    if (r) return r;
    if (req.mode === "navigate") return c.match("./index.html");
    return new Response("", { status: 504 });
  }));
});
