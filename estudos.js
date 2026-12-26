// Estudos: 100 personagens, 100 perguntas difíceis e mapa dos 66 livros. Endereços: #personagens, #personagem-7, #pergunta-12, #livro-45
{
const {livros, pers, perg, atlas} = window.ESTUDOS, $ = i => document.getElementById(i);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const sem = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const T = {
  personagens: { u: 'personagem', g: pers, t: '100 personagens da Bíblia', c: 'Quem foi, o que fez e o que aprendemos.', nome: o => o.n, sub: o => o.q },
  perguntas: { u: 'pergunta', g: perg, t: '100 perguntas difíceis', c: 'Resposta curta e a passagem para conferir.', nome: o => o.p, sub: () => '' },
  livros: { u: 'livro', g: atlas, t: 'Atlas da Bíblia: os 66 livros', c: 'Toque num livro para ver o mapa dele: as ideias principais e o que há em cada parte.', nome: o => livros[o.b], sub: o => o.t }
};
for (const k in T) T[k].l = T[k].g.flatMap(g => g.i);
const UM = new Set([30, 56, 62, 63, 64]); // livros de um capítulo só
const nomeRef = ([b, c, a, z]) => livros[b] + ' ' + (UM.has(b) ? '' : c + '.') + a + (z > a ? '-' + z : '');
const arq = {}, pega = b => arq[b] || (arq[b] = fetch('biblia-livre/' + (b + 1) + '.json').then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { delete arq[b]; throw e; }));
const verso = async r => { const c = (await pega(r[0]))[r[1] - 1]; return c.slice(r[2] - 1, r[3]).map((t, i) => [r[2] + i, t]).filter(x => x[1]); };
const refs = l => '<div class="rs">' + l.map(r => '<button class="vr" type="button" aria-expanded="false" data-r="' + r.join() + '">' + nomeRef(r) + '</button>').join('') + '</div><div class="vs"></div>';
let volta = 'personagens', atual = null;

async function abre(b) {
  const r = b.dataset.r.split(',').map(Number), id = 'v' + r.join('-'), cx = b.parentNode.nextElementSibling, ja = [...cx.children].find(x => x.dataset.i === id);
  if (ja) { ja.remove(); b.setAttribute('aria-expanded', 'false'); return; }
  const q = document.createElement('blockquote'); q.dataset.i = id; q.textContent = 'Abrindo...'; cx.appendChild(q); b.setAttribute('aria-expanded', 'true');
  try { const v = await verso(r); q.innerHTML = '<b>' + nomeRef(r) + '</b>' + v.map(([n, t]) => (v.length > 1 ? '<sup>' + n + '</sup>' : '') + esc(t)).join(' '); }
  catch (e) { q.textContent = 'Não deu para abrir o texto. Confira a internet e toque de novo.'; }
}
const item = (k, i) => { const x = T[k], o = x.l[i], s = x.sub(o); return '<li><a href="#' + x.u + '-' + (i + 1) + '">' + (k === 'perguntas' ? (i + 1) + '. ' : '') + esc(x.nome(o)) + (s ? '<small>' + esc(s) + '</small>' : '') + '</a></li>'; };
const dica = '<h3>Por que a Bíblia parece difícil?</h3><p><b>O tempo:</b> os livros não estão todos na ordem dos fatos. O Plano de leitura e o Resumo da Bíblia ajudam nisso.</p><p><b>Os costumes:</b> era outro povo e outra vida. Pergunte: o que isso queria dizer para eles?</p><p><b>As palavras:</b> aliança, graça e justificação se explicam com o uso no próprio texto.</p><p><b>O tamanho:</b> são 66 livros. Veja primeiro o mapa do livro, e depois leia.</p>';
function lista(k) {
  const x = T[k]; let n = 0; atual = null; volta = k;
  $('d').innerHTML = '<h2>' + x.t + '</h2><p class="cap">' + x.c + '</p>' + (k === 'livros' ? dica : '') + x.g.map(g => '<h3>' + g.t + '</h3><ul class="nl">' + g.i.map(() => item(k, n++)).join('') + '</ul>').join('');
  document.title = x.t;
}
const capr = ([a, z]) => a === z ? 'Cap. ' + a : a + ' a ' + z;
const CORPO = {
  personagens: o => ({ h: '<h2>' + esc(o.n) + '</h2><p class="cap">' + esc(o.q) + '</p><p>' + esc(o.h) + '</p><p class="li">' + esc(o.l) + '</p><h3>Versículo</h3>' + refs([o.k]) + '<h3>Onde ler</h3><p>' + esc(o.o) + '</p>',
    p: '*' + o.n + '*\n' + o.q + '\n\n' + o.h + '\n\n*Lição:* ' + o.l + '\n\nVersículo: ' + nomeRef(o.k) + '\nOnde ler: ' + o.o, r: o.k }),
  perguntas: o => ({ h: '<h2>' + esc(o.p) + '</h2><p style="margin-top:14px">' + esc(o.r) + '</p><h3>Confira na Bíblia</h3>' + refs(o.k),
    p: '*' + o.p + '*\n\n' + o.r + '\n\nNa Bíblia: ' + o.k.map(nomeRef).join('; '), r: o.k[0] }),
  livros: o => ({ h: '<h2>' + livros[o.b] + '</h2><p class="cap">Atlas da Bíblia. ' + esc(o.t) + '</p><ul class="mapa"><li class="pl">' + livros[o.b] + '</li>' + o.m.map((m, i) => '<li class="id"><i>' + (i + 1) + '</i><b>' + esc(m[0]) + '</b>' + esc(m[1]) + '</li>').join('') + '</ul><h3>Ficha do livro</h3><dl class="ficha">'
      + [['Nome', o.s], ['Autor', o.a], ['Data', o.dt], ['Tamanho', o.cv[0] + (o.cv[0] === 1 ? ' capítulo, ' : ' capítulos, ') + o.cv[1].toLocaleString('pt-BR') + ' versículos'], ['Quem aparece', o.p]].map(x => '<dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd>').join('') + '</dl><h3>' + (o.cv[0] === 1 ? 'O conteúdo' : 'Parte por parte') + '</h3><ul class="caps">' + o.c.map(c => '<li><b>' + capr(c) + '</b>' + esc(c[2]) + '</li>').join('') + '</ul><h3>O que o livro mostra sobre Deus</h3><p>' + esc(o.d) + '</p><p class="li">' + esc(o.v) + '</p><h3>Versículo principal</h3>' + refs([o.k]),
    p: '*' + livros[o.b] + '*\n' + o.t + '\n\n' + o.m.map(m => '- ' + m[0] + ': ' + m[1]).join('\n') + '\n\n*Parte por parte*\n' + o.c.map(c => '- ' + capr(c) + ': ' + c[2]).join('\n') + '\n\n*Sobre Deus:* ' + o.d + '\n*Para viver:* ' + o.v + '\n\nVersículo: ' + nomeRef(o.k), r: o.k })
};
function mostra(k, i) {
  const x = T[k], o = x.l[i], c = CORPO[k](o); atual = [k, i]; volta = k;
  const gr = nomeRef(c.r).replace(/ (\d+)\.(\d)/, ' $1:$2');
  $('d').innerHTML = c.h + '<div class="ac"><button class="b" type="button" id="cp">Copiar</button><a class="b p" id="zap" target="_blank" rel="noopener">WhatsApp</a><button class="b s p" type="button" id="im">Imprimir</button><a class="b s p esb" href="gerador-esboco.html?ref=' + encodeURIComponent(gr) + '">Fazer esboço</a></div><div class="ac">'
    + (i ? '<a class="b s p ant" href="#' + x.u + '-' + i + '">Anterior</a>' : '') + (i < x.l.length - 1 ? '<a class="b s p ant" href="#' + x.u + '-' + (i + 2) + '">Próximo</a>' : '') + '<a class="b s p ant" href="#' + k + '">Ver a lista</a></div>';
  $('zap').href = 'https://wa.me/?text=' + encodeURIComponent(c.p); $('im').onclick = () => print();
  $('cp').onclick = async e => { const b = e.target; try { await navigator.clipboard.writeText(c.p); b.textContent = 'Copiado'; } catch { b.textContent = 'Não deu para copiar'; } setTimeout(() => { b.textContent = 'Copiar'; }, 2000); };
  if (k !== 'perguntas') abre($('d').querySelector('.vr'));
  document.title = x.nome(o);
}
const indice = Object.keys(T).flatMap(k => T[k].l.map((o, i) => [k, i, sem(T[k].nome(o)), sem(Object.values(o).filter(v => typeof v === 'string').join(' ') + (o.m ? o.m.flat().join(' ') + o.c.map(c => c[2]).join(' ') : ''))]));
function procura() {
  const q = sem($('busca').value.trim()); if (q.length < 2) { rota(); return; }
  if (/^(o )?(atlas|mapas?)\b/.test(q)) { lista('livros'); return; }
  const w = q.split(/\s+/), a = indice.filter(x => w.every(p => x[2].includes(p))), b = indice.filter(x => !a.includes(x) && w.every(p => x[3].includes(p))), r = [...a, ...b].slice(0, 40);
  $('d').innerHTML = '<h2>' + (r.length ? 'O que achei' : 'Nada encontrado') + '</h2>' + (r.length ? Object.keys(T).map(k => { const l = r.filter(x => x[0] === k); return l.length ? '<h3>' + T[k].t + '</h3><ul class="nl">' + l.map(x => item(k, x[1])).join('') + '</ul>' : ''; }).join('') : '<p>Tente uma palavra só. Para perguntar com as suas palavras, use a aba Perguntas.</p>');
}
function rota() {
  const h = location.hash.slice(1), m = h.match(/^(personagem|pergunta|livro)-(\d+)$/), k = m && Object.keys(T).find(x => T[x].u === m[1]);
  if (k && T[k].l[m[2] - 1]) mostra(k, m[2] - 1); else lista(T[h] ? h : 'personagens');
  for (const b of document.querySelectorAll('[data-s]')) { const s = b.dataset.s === volta; b.classList.toggle('on', s); b.setAttribute('aria-pressed', s); }
}
for (const b of document.querySelectorAll('[data-s]')) b.onclick = () => { $('busca').value = ''; if (location.hash === '#' + b.dataset.s) rota(); else location.hash = b.dataset.s; };
$('busca').addEventListener('input', procura);
$('d').addEventListener('click', e => { const b = e.target.closest('.vr'); if (b) abre(b); const a = e.target.closest('.nl a'); if (a) { if (a.getAttribute('href') === location.hash) { rota(); $('d').scrollIntoView(); } } });
addEventListener('hashchange', () => { rota(); $('d').scrollIntoView(); });
rota();
}
