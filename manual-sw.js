/* Manual do Ministro Sérgio Costa no celular: com internet, sempre a versão nova; sem internet, a cópia guardada. Só cuida da pasta do manual. */
const VERSAO = 47, CACHE = 'mm-manual-' + VERSAO, FONTES = 'mm-fontes', LEITOR = 'mm-leitor-pdf-6.5.438';
const LISTA = ["agenda-base.js", "agenda.html", "agenda.js", "apple-touch-icon.png", "biblia-explicada.html", "capa.webp", "cartas-fonte.js", "conselhos.html", "conselhos.js", "curiosidades.html", "curiosidades.js", "esboco-adaptar.js", "esboco-celular.js", "esboco-facil.js", "esboco-modelos.js", "estudos-dados.js", "estudos.html", "estudos.js", "favicon.png", "ferramentas.css", "gerador-esboco.html", "icone-192.png", "icone-512.png", "icone-cheio-192.png", "icone-cheio-512.png", "index.html", "jspdf.umd.min.js", "manual-chave.js", "manual-copias.js", "manual-dentro.js", "manual-ia.js", "manual-nuvem.js", "manual.webmanifest", "manual_ministro.html", "mesa.webp", "minhas-biblias-indice.js", "minhas-biblias.html", "minhas-biblias.js", "palavra-ia.js", "pedidos-oracao.html", "pergunta-biblia.js", "plano-dados.js", "plano-leitura.html", "plano-leitura.js", "postura-boa.webp", "postura-curvado.webp", "postura-escondido.webp", "postura-sentado.webp", "resumo-biblia.html", "resumo-biblia.js", "senha-esboco.js", "visitas-pastorais.html"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(LISTA.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => /^mm-manual-/.test(n) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
async function rede(r) {
  const c = await caches.open(CACHE), guardada = () => c.match(r, { ignoreSearch: true });
  // internet fraca: depois de 6 segundos usa a cópia, se houver
  // páginas: sempre conferir com o site, porque o navegador guarda a antiga por 10 minutos
  const busca = (r.mode === 'navigate' ? fetch(r.url, { cache: 'no-cache', redirect: 'manual' }) : fetch(r)).then(x => { if (x.ok && x.status === 200) c.put(new URL(r.url).pathname, x.clone()); return x; });
  busca.catch(() => {});
  try {
    const x = await Promise.race([busca, new Promise(ok => setTimeout(ok, 6000))]);
    return x || await guardada() || await busca;
  } catch (e) { const g = await guardada(); if (g) return g; throw e; }
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)) {
    e.respondWith(caches.open(FONTES).then(async c => await c.match(r) || fetch(r).then(x => { if (x.ok || x.type === 'opaque') c.put(r, x.clone()); return x; })));
    return;
  }
  // leitor de PDF: não muda, fica guardado de uma versão para a outra
  if (u.origin === location.origin && u.pathname.startsWith(new URL('./leitor-pdf/', location).pathname)) {
    e.respondWith(caches.open(LEITOR).then(async c => await c.match(r, { ignoreSearch: true }) || fetch(r).then(x => { if (x.ok && x.status === 200) c.put(r, x.clone()); return x; })));
    return;
  }
  if (u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location).pathname) || /versao\.json$/.test(u.pathname)) return;
  e.respondWith(rede(r));
});
// toque no aviso da agenda: abre o manual na agenda
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const alvo = new URL('manual_ministro.html#agenda', location).href;
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(async l => { const c = l.find(x => x.url.includes('manual_ministro.html')); if (c) { await c.focus(); return c.navigate(alvo).catch(() => {}); } return self.clients.openWindow(alvo); }));
});
