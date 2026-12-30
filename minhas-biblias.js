/* Minhas Bíblias: abre os PDFs do próprio leitor. Os arquivos ficam só neste aparelho (IndexedDB "mm-biblias"): nada é enviado para o site, para a nuvem nem para a IA. */
(() => {
  const $ = i => document.getElementById(i), D = window.MINHAS_BIBLIAS;
  const N = 'Gênesis,Êxodo,Levítico,Números,Deuteronômio,Josué,Juízes,Rute,1 Samuel,2 Samuel,1 Reis,2 Reis,1 Crônicas,2 Crônicas,Esdras,Neemias,Ester,Jó,Salmos,Provérbios,Eclesiastes,Cantares,Isaías,Jeremias,Lamentações,Ezequiel,Daniel,Oseias,Joel,Amós,Obadias,Jonas,Miqueias,Naum,Habacuque,Sofonias,Ageu,Zacarias,Malaquias,Mateus,Marcos,Lucas,João,Atos,Romanos,1 Coríntios,2 Coríntios,Gálatas,Efésios,Filipenses,Colossenses,1 Tessalonicenses,2 Tessalonicenses,1 Timóteo,2 Timóteo,Tito,Filemom,Hebreus,Tiago,1 Pedro,2 Pedro,1 João,2 João,3 João,Judas,Apocalipse'.split(',');
  D.forEach(b => { let s = 0; b.e = (b.e || []).map(x => s += x); });
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let mem = {}; try { mem = JSON.parse(localStorage.getItem('mm-biblias')) || {}; } catch {}
  const lembra = () => { try { localStorage.setItem('mm-biblias', JSON.stringify(mem)); } catch {} };
  const recado = (t, mal) => { $('recado').textContent = t; $('recado').classList.toggle('mal', !!mal); };

  // guardar no aparelho
  const banco = () => new Promise((ok, no) => { const r = indexedDB.open('mm-biblias', 1); r.onupgradeneeded = () => r.result.createObjectStore('b', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const faz = async (modo, f) => { const d = await banco(); try { return await new Promise((ok, no) => { const t = d.transaction('b', modo), q = f(t.objectStore('b')); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error || q.error); }); } finally { d.close(); } };

  // leitor de PDF: lê o arquivo aos pedaços, para não pesar no celular
  let lib;
  const leitor = () => lib = lib || import('./leitor-pdf/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = new URL('leitor-pdf/pdf.worker.min.mjs', location.href).href; return m; }).catch(e => { lib = null; throw e; });
  async function abrePdf(blob) {
    const m = await leitor(), t = new m.PDFDataRangeTransport(blob.size, null);
    let falha; const quebrou = new Promise((_, no) => falha = no); quebrou.catch(() => {});
    t.requestDataRange = (a, b) => blob.slice(a, b).arrayBuffer().then(x => t.onDataRange(a, new Uint8Array(x)), falha);
    const tarefa = m.getDocument({ range: t, rangeChunkSize: 262144, disableAutoFetch: true, disableStream: true, isEvalSupported: false, standardFontDataUrl: new URL('leitor-pdf/fontes/', location.href).href });
    try { return await Promise.race([tarefa.promise, quebrou]); } catch (e) { tarefa.destroy(); throw e; }
  }

  let tem = new Set(), B = null, pdf = null, pag = 1, vez = 0, busca = 0, desenho = null, volta = 0;
  async function estante() {
    try { tem = new Set(await faz('readonly', s => s.getAllKeys())); } catch { recado('Este navegador não deixa guardar arquivos. Saia da janela anônima e tente de novo.', true); }
    $('lista').innerHTML = D.map(b => '<div class="livro"><div><b>' + esc(b.n) + '</b><small>' + (tem.has(b.id) ? 'Pronta neste aparelho' : 'Falta escolher o arquivo') + '</small></div>' + (tem.has(b.id) ? '<div class="ac"><button class="b" type="button" data-abre="' + b.id + '">Abrir</button><button class="b s" type="button" data-tira="' + b.id + '">Retirar</button></div>' : '') + '</div>').join('');
    const todas = D.every(b => tem.has(b.id)); $('ajuda').hidden = $('pega').hidden = todas;
  }
  $('lista').onclick = async e => {
    const x = e.target.closest('button'); if (!x) return;
    if (x.dataset.abre) return abre(x.dataset.abre);
    // retirar pede um segundo toque
    if (!x.dataset.certo) { x.dataset.certo = 1; x.textContent = 'Toque de novo para retirar'; setTimeout(() => { if (x.isConnected) { delete x.dataset.certo; x.textContent = 'Retirar'; } }, 5000); return; }
    try { await faz('readwrite', s => s.delete(x.dataset.tira)); if (B && B.id === x.dataset.tira) fecha(); recado('Retirada deste aparelho. O seu arquivo original continua onde estava.'); } catch { recado('Não consegui retirar. Tente de novo.', true); }
    estante();
  };

  $('pega').onclick = () => { window.MMOcupado = true; recado('Esperando os arquivos...'); $('arq').value = ''; $('arq').click(); };
  $('arq').addEventListener('cancel', () => { window.MMOcupado = false; recado('Nenhum arquivo foi escolhido.'); });
  $('arq').onchange = async () => {
    const l = [...$('arq').files]; if (!l.length) { window.MMOcupado = false; return recado('Nenhum arquivo foi escolhido.'); }
    $('pega').disabled = true; const bons = [], ruins = [];
    for (const f of l) {
      recado('Guardando "' + f.name + '". Espere um pouco...');
      let p = null;
      try {
        // copia primeiro: o arquivo que vem do Drive ou do WhatsApp pode sumir depois
        const blob = new Blob([await f.arrayBuffer()], { type: 'application/pdf' });
        try { p = await abrePdf(blob); } catch (e) { ruins.push(lib ? '"' + f.name + '" não abriu como PDF.' : 'O leitor não carregou. Confira a internet e tente de novo.'); continue; }
        const b = D.find(x => x.t === p.numPages);
        if (!b) { ruins.push('"' + f.name + '" não é uma das três Bíblias (tem ' + p.numPages + ' páginas).'); continue; }
        await faz('readwrite', s => s.put({ id: b.id, blob, nome: f.name })); bons.push(b);
      } catch (e) { ruins.push(e && e.name === 'QuotaExceededError' ? 'Falta espaço no aparelho para "' + f.name + '".' : 'Não consegui guardar "' + f.name + '". Tente de novo.'); }
      finally { if (p) p.loadingTask.destroy(); }
    }
    window.MMOcupado = false; $('pega').disabled = false;
    if (bons.length && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    await estante();
    recado((bons.length ? 'Pronto: ' + bons.map(b => b.n).join(', ') + '. ' : '') + ruins.join(' '), ruins.length);
    if (bons.length === 1 && !ruins.length) abre(bons[0].id);
  };

  function fecha() { vez++; busca++; volta = 0; if (pdf) pdf.loadingTask.destroy(); pdf = B = null; $('painel').hidden = $('d').hidden = true; }
  async function abre(id, livro, cap) {
    const b = D.find(x => x.id === id);
    if (!tem.has(id)) return recado('Falta escolher o arquivo da ' + b.n + ' neste aparelho.', true);
    fecha(); const eu = vez; recado('Abrindo a ' + b.n + '...');
    let p;
    try { p = await abrePdf((await faz('readonly', s => s.get(id))).blob); } catch { if (eu === vez) recado('Não consegui abrir. Retire esta Bíblia e escolha o arquivo de novo.', true); return; }
    if (eu !== vez) return p.loadingTask.destroy();
    pdf = p; B = b; recado(''); $('qual').textContent = b.n; $('acertos').innerHTML = $('conta').textContent = ''; $('pal').value = '';
    $('sl').innerHTML = N.map((n, i) => '<option value="' + i + '">' + n + '</option>').join('');
    $('painel').hidden = $('d').hidden = false;
    const m = mem[id] || {}, l = b.l[livro];
    await vai(l ? l[cap] || l[0] : m.p || b.l[0][0], true);
  }
  // em que livro e capítulo está a página
  function onde(p) {
    if (p > B.f) return [-1, 0];
    let L = -1; B.l.forEach((l, i) => { if (l[0] <= p) L = i; }); if (L < 0) return [-1, 0];
    let c = 0; for (let i = 1; i < B.l[L].length; i++) if (B.l[L][i] <= p) c = i; return [L, c];
  }
  function capitulos(L, c) { const q = L < 0 ? 0 : L; $('sl').value = q; $('sc').innerHTML = B.l[q].map((_, i) => '<option value="' + i + '">' + (i || 'Introdução') + '</option>').join(''); $('sc').value = c; }
  async function vai(p, rola, L, c) {
    if (!pdf) return; const eu = ++vez, b = B; pag = Math.min(b.t, Math.max(1, p));
    if (L === undefined) [L, c] = onde(pag);
    if (B.e[0] > pag) volta = 0;
    capitulos(L, c); const m = mem[b.id] = { ...mem[b.id], p: pag }; lembra();
    $('tit').textContent = L < 0 ? b.e.length && pag >= b.e[0] ? 'Esboço de sermão' : b.n : N[L] + (c ? ' ' + c : ', introdução'); $('ond').textContent = 'Página ' + pag + ' de ' + b.t;
    document.querySelectorAll('[data-n]').forEach(x => x.disabled = x.dataset.n < 0 ? pag <= 1 : pag >= b.t);
    $('modo').textContent = m.tx ? 'Ver a página' : 'Ler só o texto';
    $('volta').hidden = !volta;
    if (rola) $('d').scrollIntoView({ block: 'start' });
    try {
      const g = await pdf.getPage(pag), es = b.e.length ? esbocos(await g.getAnnotations(), b) : []; if (eu !== vez) return;
      if (m.tx) {
        const t = paragrafos(await g.getTextContent()); if (eu !== vez) return;
        $('folha').hidden = true; $('texto').hidden = false; $('texto').style.fontSize = (m.fs || 22) + 'px';
        $('texto').innerHTML = t.length ? comEsbocos(t.map(x => '<p>' + esc(x) + '</p>').join(''), es) : '<p>Esta página não tem texto. Toque em "Ver a página".</p>'; return;
      }
      $('folha').hidden = false; $('texto').hidden = true;
      const v1 = g.getViewport({ scale: 1 }), larg = Math.min($('folha').clientWidth, 760) * (m.z || 1), dpr = Math.min(3, Math.max(1.5, devicePixelRatio || 1)), v = g.getViewport({ scale: larg / v1.width });
      const k = Math.min(dpr, Math.sqrt(12e6 / (v.width * v.height))), cv = document.createElement('canvas'); cv.width = v.width * k; cv.height = v.height * k; cv.style.width = v.width + 'px'; cv.style.height = v.height + 'px';
      cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Página ' + pag);
      if (desenho) desenho.cancel(); desenho = g.render({ canvas: cv, viewport: v, transform: [k, 0, 0, k, 0, 0] });
      await desenho.promise; if (eu !== vez) return; const q = document.createElement('div'); q.className = 'pg'; q.style.width = v.width + 'px'; q.append(cv);
      for (const x of es) { const [a, c1] = v.convertToViewportPoint(x.rect[0], x.rect[1]), [d, e] = v.convertToViewportPoint(x.rect[2], x.rect[3]), k = document.createElement('button'); k.type = 'button'; k.dataset.esb = x.p; k.setAttribute('aria-label', 'Ler o esboço'); k.style.cssText = 'left:' + (Math.min(a, d) - 8) + 'px;top:' + (Math.min(c1, e) - 6) + 'px;width:' + (Math.abs(d - a) + 16) + 'px;height:' + (Math.abs(e - c1) + 12) + 'px'; q.append(k); }
      $('folha').replaceChildren(q); $('folha').scrollLeft = 0;
    } catch (e) { if (eu === vez && e.name !== 'RenderingCancelledException') $('ond').textContent = 'Não consegui mostrar a página ' + pag + '. Tente a próxima.'; }
  }
  // "[Leia o esboço]" da Bíblia do Pregador: o vínculo do arquivo não funciona sozinho; aqui ele leva à página certa
  const esbocos = (l, b) => l.flatMap(a => { const m = /part(\d+)\.html$/.exec(a.unsafeUrl || a.url || ''), p = m && b.e[m[1] - b.e0]; return p ? [{ p, rect: a.rect }] : []; });
  const comEsbocos = (h, l) => { let i = 0; const n = (h.match(/\[Leia o esboço\]/g) || []).length; return n === l.length ? h.replace(/\[Leia o esboço\]/g, () => '<button type="button" class="esb" data-esb="' + l[i++].p + '">Leia o esboço</button>') : h; };
  $('d').addEventListener('click', e => { const x = e.target.closest('[data-esb]'); if (x) { volta = pag; vai(+x.dataset.esb, true); } });
  $('volta').onclick = () => { const p = volta; volta = 0; vai(p, true); };
  // junta as linhas do PDF em parágrafos
  function paragrafos(tc) {
    const l = []; let a = '', y = null, h = 0, u = null;
    const poe = () => { const t = a.replace(/\s+/g, ' ').trim(); if (t && !/^\d+\/\d+$/.test(t)) l.push({ t, y, h }); a = ''; };
    for (const i of tc.items) { if (i.str === undefined) continue; if (!a.trim() && i.str.trim()) { y = i.transform[5]; h = i.height || 10; } if (u && i.str.trim() && (Math.abs(i.transform[5] - u[1]) > 2 || i.transform[4] - u[0] > 1.5 || i.transform[4] < u[0] - 9)) a += ' '; if (i.str.trim()) u = [i.transform[4] + i.width, i.transform[5]]; a += i.str; if (i.hasEOL) { poe(); u = null; } } poe();
    const r = []; l.forEach((x, i) => {
      const o = l[i - 1], cola = o && o.y - x.y < Math.max(o.h, x.h) * 2.1 && !(/[.!?:”"\])]$/.test(o.t) && o.t.length < 45);
      const nota = /^\d{1,3}[.:]\d/.test(x.t) && /[.!?)]$/.test(o ? o.t : '');
      if (!cola || nota) r.push(x.t); else r[r.length - 1] = /[a-zà-ú]-$/.test(o.t) && /^[a-zà-ú]/.test(x.t) ? r[r.length - 1].slice(0, -1) + x.t : r[r.length - 1] + ' ' + x.t;
    }); return r;
  }
  $('sl').onchange = () => { const L = +$('sl').value; vai(B.l[L][0], false, L, 0); };
  $('sc').onchange = () => { const L = +$('sl').value, c = +$('sc').value; vai(B.l[L][c], true, L, c); };
  document.querySelectorAll('[data-n]').forEach(b => b.onclick = () => vai(pag + +b.dataset.n, true));
  const tam = s => { const m = mem[B.id]; if (m.tx) m.fs = Math.min(40, Math.max(16, (m.fs || 22) + 2 * s)); else m.z = Math.min(4, Math.max(1, (m.z || 1) + .35 * s)); vai(pag); };
  $('maior').onclick = () => tam(1); $('menor').onclick = () => tam(-1);
  $('modo').onclick = () => { mem[B.id].tx = !mem[B.id].tx; vai(pag); };

  // procurar uma palavra no arquivo, aqui no aparelho
  $('fa').onsubmit = async e => {
    e.preventDefault(); $('pal').blur();
    if ($('ba').dataset.para) { busca++; return; }
    const q = norm($('pal').value).replace(/\s+/g, ' ').trim(); if (q.length < 3) return $('conta').textContent = 'Escreva pelo menos 3 letras.';
    const acha = new RegExp('[^a-z0-9]' + q.replace(/[^a-z0-9 ]/g, '\\$&')), eu = ++busca, d = pdf, b = B; let n = 0, i = 1, fim = false; $('acertos').innerHTML = ''; $('ba').textContent = 'Parar'; $('ba').dataset.para = 1;
    const um = async p => {
      const t = (await (await d.getPage(p)).getTextContent()).items.map(x => (x.str || '') + (x.hasEOL ? ' ' : '')).join('').replace(/\s+/g, ' '), k = ' ' + norm(t), j = k.search(acha); return j < 0 ? null : { p, t: t.normalize('NFC').slice(Math.max(0, j - 50), j + q.length + 70) };
    };
    try {
      while (i <= b.t && eu === busca && n < 100) {
        const l = []; for (let k = 0; k < 24 && i <= b.t; k++) l.push(um(i++));
        for (const x of await Promise.all(l)) if (x && eu === busca && n < 100) { n++; const [L, c] = onde(x.p); $('acertos').insertAdjacentHTML('beforeend', '<button type="button" data-p="' + x.p + '"><b>' + (L < 0 ? 'Página ' + x.p : N[L] + (c ? ' ' + c : '') + ', página ' + x.p) + '</b><br>...' + esc(x.t) + '...</button>'); }
        if (eu === busca) $('conta').textContent = 'Procurando: ' + Math.round((i - 1) / b.t * 100) + '%. Achei ' + n + '.';
        if ((i - 1) % 480 === 0) await d.cleanup(true).catch(() => {});
      }
      fim = i > b.t;
    } catch { if (eu === busca) $('conta').textContent = 'A busca parou. Tente de novo.'; }
    if (B === b) $('conta').textContent = !n ? fim ? 'Não achei "' + $('pal').value + '".' : 'Busca parada.' : 'Achei ' + n + (n === 1 ? ' página.' : ' páginas.') + (n >= 100 ? ' Mostrei as 100 primeiras.' : fim ? '' : ' Busca parada.');
    $('ba').textContent = 'Procurar'; delete $('ba').dataset.para;
  };
  $('acertos').onclick = e => { const x = e.target.closest('[data-p]'); if (x) vai(+x.dataset.p, true); };

  // endereço: #pregador ou #pregador-43-3 (livro 43, capítulo 3)
  const doEndereco = () => { const m = location.hash.match(/^#(genebra|pentecostal|pregador)(?:-(\d+)(?:-(\d+))?)?$/); if (m) abre(m[1], m[2] ? m[2] - 1 : undefined, +m[3] || 0); };
  addEventListener('hashchange', doEndereco);
  window.MINHAS_PRONTO = estante().then(doEndereco);
})();
