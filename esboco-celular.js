/* Esboço na tela do celular: para o dia sem tempo de preparar.
   Gera um esboço curto, uma parte por tela, com letra grande. Fica guardado no aparelho e abre sem internet.
   Usa as funções do gerador-esboco.html (bibVersos, cenaImaginada...) e do manual-ia.js. */
(() => {
  const K = 'mm-celular', q = i => document.getElementById(i);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
  let G = []; try { G = JSON.parse(localStorage.getItem(K)) || []; } catch (e) {}
  if (!Array.isArray(G)) G = [];
  const guarda = () => { try { localStorage.setItem(K, JSON.stringify(G)); } catch (e) {} };
  const TEXTOS = ['Salmos 23', 'Mateus 11:28-30', 'Marcos 4:35-41', 'João 15:1-8', 'Isaías 41:10-13', 'Lucas 15:11-24', 'Romanos 8:31-39', 'Êxodo 14:13-16', 'Josué 1:6-9', 'Filipenses 4:4-7', 'Lucas 5:1-11', 'Marcos 10:46-52', '2 Reis 4:1-7', 'Atos 16:25-34', 'Salmos 121', 'João 4:7-14', 'Daniel 3:16-25', 'Lucas 19:1-10', 'Mateus 14:25-33', 'Gênesis 22:9-14', '1 Samuel 17:45-50', 'Atos 3:1-10', 'Salmos 46:1-7', 'Hebreus 12:1-3', 'João 11:38-44', 'Habacuque 3:17-19', 'Marcos 5:25-34', 'Lucas 24:28-35', 'Neemias 2:17-20', 'Efésios 6:10-18'];

  const css = document.createElement('style');
  css.textContent = `
#rapido{margin-bottom:24px}#rapido h2{font-size:26px;line-height:1.2;margin:0 0 6px;color:#0a2f7a}#rapido p{margin:0 0 12px}#rapido .lst{margin-top:20px}#rapido .lst div{display:flex;gap:16px;align-items:center;padding:12px 4px;border-top:1px solid #9aa3ab}#rapido .lst span{flex:1;min-width:0;overflow-wrap:anywhere;font-weight:600}#rapido .lst button{margin:0!important;flex:none}
#rapido .botoes{gap:18px;padding:0 4px}
#cel{position:fixed;inset:0;z-index:99;display:flex;flex-direction:column;background:#fffdf6;color:#0b1220;font:400 var(--cl,28px)/1.35 Figtree,Arial,sans-serif}
#cel .cb{display:flex;align-items:center;gap:14px;padding:12px 16px 14px;background:var(--esc),var(--alu);box-shadow:0 2px 6px rgba(0,0,0,.4);font-size:18px;font-weight:700}#cel .cb b{margin:0 auto;font-variant-numeric:tabular-nums;text-align:center;line-height:1.2}#cel .cb b span{display:block;font-size:15px;font-weight:600}
#cel .cb button,#cel .pe button{margin:0!important;padding:8px 14px}
#cel .tx{flex:1;overflow:auto;padding:22px 22px 30px;overscroll-behavior:contain}#cel .tx>div{max-width:820px;margin:auto}
#cel h3{margin:0 0 .5em;font-size:.72em;color:#0f4fc4;font-weight:800}#cel .gr{font-size:1.75em;line-height:1.08;font-weight:800;color:#0a2f7a;margin:0 0 .35em;overflow-wrap:anywhere}#cel p{margin:0 0 .7em}#cel .fr{font-weight:700;font-size:1.12em;line-height:1.25}
#cel .vs{padding:.5em .7em;background:#fff1bd;box-shadow:inset 6px 0 0 #f2b62e;border-radius:0 8px 8px 0}#cel .vs small,#cel .rt{display:block;font-size:.66em;font-weight:800;color:#5c4200}#cel .rt{color:#0f4fc4}#cel sup{font-size:.55em;font-weight:800;color:#0f4fc4}
#cel .pe{display:grid;grid-template-columns:1fr 1.6fr;gap:20px;padding:16px 20px calc(18px + env(safe-area-inset-bottom));background:var(--esc),var(--grafite)}html body #cel .pe button{min-height:64px;font-size:23px;justify-content:center}html body #cel .pe .px{--c:#1fbf5f}
#cel button:disabled{opacity:.45;cursor:default}
@media(max-height:480px){html body #cel .pe button{min-height:46px}#cel .pe{padding-block:8px 10px}#cel .cb{padding-block:6px 8px}}
body:has(#cel) #mm-nuvem{display:none!important}
@media print{#rapido,#cel{display:none!important}}`;
  document.head.append(css);

  const cx = document.createElement('div'); cx.className = 'form'; cx.id = 'rapido';
  cx.innerHTML = '<h2>Sem tempo de preparar?</h2><p>Escreva o texto ou o assunto. Em pouco tempo, você prega lendo no celular, com letra grande.</p><label for="rq">Texto bíblico ou assunto</label><input id="rq" type="text" placeholder="Ex.: Salmos 23, ou perdão" autocomplete="off"><div class="botoes"><button type="button" class="b" id="rg">Preparar no celular</button><button type="button" class="b s" id="re">Escolher um texto para mim</button></div><div class="msg" id="rm" role="status"></div><div class="lst" id="rl"></div>';
  document.querySelector('.folha').prepend(cx);
  const diz = (t, ruim) => { q('rm').className = ruim ? 'msg erro' : 'msg'; q('rm').textContent = t; };
  function lista() {
    q('rl').innerHTML = G.length ? '<b>Guardados neste aparelho (abrem sem internet)</b>' + G.map((g, i) => '<div><span>' + E(g.titulo) + '<br><small>' + E(g.ref) + '</small></span><button type="button" class="b" data-a="' + i + '">Abrir</button><button type="button" class="b s" data-x="' + i + '" aria-label="Apagar ' + E(g.titulo) + '">Apagar</button></div>').join('') : '';
  }
  q('rl').onclick = e => { const d = e.target.dataset; if (d.a) abre(G[d.a]); if (d.x && confirm('Apagar "' + G[d.x].titulo + '" deste aparelho?')) { G.splice(d.x, 1); guarda(); lista(); } };

  const REGRA = 'Você prepara um esboço de emergência para um pastor evangélico pentecostal brasileiro pregar lendo na tela do celular, sem ter tido tempo de preparar. Português do Brasil, palavras simples, fiel ao texto bíblico. Responda só com JSON: ' +
    '{"titulo":"","referencia":"","frase":"","abertura":"","pontos":[{"palavra":"","frase":"","versiculo":"","explique":"","exemplo":"","viva":""}],"convite":"","oracao":""}. ' +
    'titulo: até 6 palavras. referencia: a passagem lida, no formato "Salmos 23:1-6", com no máximo 12 versículos. frase: a ideia única do sermão, até 10 palavras. abertura: uma pergunta ou cena do dia a dia para começar, até 25 palavras; não invente caso real. ' +
    'pontos: exatamente 3, na ordem do texto, com frases DIFERENTES entre si que começam com a mesma palavra (exemplo: Deus vê, Deus ouve, Deus desce). palavra: UM objeto ou lugar concreto do texto, em maiúsculas, diferente em cada ponto (exemplo: BARCO, VENTO, TRAVESSEIRO); nunca DEUS, JESUS nem uma ideia abstrata. frase: até 8 palavras. versiculo: UM versículo de dentro da passagem, no formato "Salmos 23:4". explique: o que o versículo diz, até 20 palavras. exemplo: uma cena comum que começa com "Imagine", até 25 palavras, sem nomes nem números. viva: o que fazer nesta semana, até 12 palavras. ' +
    'convite: até 25 palavras, chamando a pessoa a Jesus. oracao: até 30 palavras. Não prometa o que o texto não promete. Não invente fatos históricos.';
  async function prepara(pedido) {
    const chave = $('chave').value.trim();
    if (!pedido) return diz('Escreva o texto ou o assunto, ou toque em "Escolher um texto para mim".', true);
    if (chave) MMChave.guardar(chave);
    const sig = tradValida($('traducao').value), bt = [q('rg'), q('re')]; bt.forEach(b => b.disabled = true);
    const busca = async r => { try { return await bibVersos(sig, r); } catch (e) { return null; } };
    try {
      let vs = null, ref = '';
      if (bibParse(pedido)) { diz('Buscando ' + pedido + ' na Bíblia...'); vs = await busca(pedido); if (vs) ref = pedido; }
      diz('Preparando o esboço...');
      const d = await MMIA.json(REGRA, vs ? 'Passagem: ' + ref + '\nTexto na ' + nomeTrad(sig) + ' (única fonte):\n' + vs.slice(0, 60).map(v => '[' + v.ref + '] ' + v.texto).join('\n') : 'Assunto ou texto: ' + pedido + '\nEscolha a passagem mais adequada e bem conhecida.', .6);
      if (!d.titulo || !Array.isArray(d.pontos) || !d.pontos.length) throw Error('FORMATO');
      const t = v => String(v == null ? '' : v).replace(/\*\*/g, '').trim();
      // o texto bíblico nunca vem da IA: é buscado na tradução escolhida
      diz('Conferindo os versículos...');
      const lida = t(d.referencia); if (lida && (!vs || vs.length > 14)) { const c = await busca(lida); if (c && (!vs || c.length < vs.length)) { vs = c; ref = lida; } }
      if (!ref) ref = lida || pedido;
      const pontos = [];
      for (const p of d.pontos.slice(0, 5)) { const r = t(p.versiculo), v = r ? await busca(r) : null; pontos.push({ palavra: t(p.palavra).toUpperCase(), frase: t(p.frase), vref: v ? r : '', vtxt: v ? v.slice(0, 3).map(x => x.texto).join(' ') : '', explique: t(p.explique), exemplo: cenaImaginada(t(p.exemplo)), viva: t(p.viva) }); }
      const g = { titulo: t(d.titulo), ref, sig, frase: t(d.frase), abertura: t(d.abertura), leitura: (vs || []).slice(0, 40).map(v => [v.v, v.texto]), pontos, convite: t(d.convite), oracao: t(d.oracao) };
      G.unshift(g); G = G.slice(0, 15); guarda(); lista();
      diz(vs && pontos.every(p => p.vtxt) ? 'Pronto e guardado neste aparelho.' : 'Pronto. Faltou o texto de algum versículo: abra na sua Bíblia.');
      abre(g);
    } catch (e) {
      diz(e.message === 'REDE' && G.length ? 'Sem internet. Abra um esboço guardado, aqui embaixo.' : MMIA.erro(e), true);
    } finally { bt.forEach(b => b.disabled = false); }
  }
  q('rg').onclick = () => prepara(q('rq').value.trim());
  q('rq').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); q('rg').click(); } };
  q('re').onclick = () => { const usados = G.map(g => g.ref), l = TEXTOS.filter(x => !usados.includes(x)), x = (l.length ? l : TEXTOS)[Math.floor(Math.random() * (l.length || TEXTOS.length))]; q('rq').value = x; prepara(x); };

  /* ---------- As telas ---------- */
  const li = (r, x) => x ? '<p><span class="rt">' + r + '</span>' + E(x) + '</p>' : '';
  function telas(g) {
    if (g.telas) return g.telas;
    return [
      '<h3>Começo</h3><p class="gr">' + E(g.titulo) + '</p>' + li('Comece assim', g.abertura) + '<p class="fr">' + E(g.frase) + '</p>',
      '<h3>Leitura: ' + E(g.ref) + '</h3>' + (g.leitura.length ? '<p>' + g.leitura.map(v => '<sup>' + v[0] + '</sup> ' + E(v[1])).join(' ') + '</p>' : '<p>Leia na sua Bíblia.</p>'),
      ...g.pontos.map((p, i) => '<h3>Ponto ' + (i + 1) + '</h3><p class="gr">' + E(p.palavra) + '</p><p class="fr">' + E(p.frase) + '</p>' + (p.vtxt ? '<p class="vs"><small>' + E(p.vref) + '</small>' + E(p.vtxt) + '</p>' : '') + li('Explique', p.explique) + li('Mostre', p.exemplo) + li('Viva', p.viva)),
      '<h3>Fim</h3><p class="fr">' + E(g.frase) + '</p>' + li('Convite', g.convite) + li('Oração', g.oracao)
    ];
  }
  let ab = null;
  function abre(g) {
    if (ab) return;
    const T = telas(g), c = document.createElement('div'); let n = 0, luz = null, rel = 0, xi = null; const t0 = Date.now();
    let tam = 28; try { tam = +localStorage.getItem('mm-cel-letra') || 28; } catch (e) {}
    c.id = 'cel'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', g.titulo);
    c.innerHTML = '<div class="cb"><button type="button" class="b s" data-c="sai">Sair</button><b><i style="font-style:normal"></i><span></span></b><button type="button" class="b s" data-c="-" aria-label="Diminuir a letra">A−</button><button type="button" class="b s" data-c="+" aria-label="Aumentar a letra">A+</button></div><div class="tx" tabindex="0"><div></div></div><div class="pe"><button type="button" class="b s" data-c="v">Voltar</button><button type="button" class="b px" data-c="p">Próxima</button></div>';
    const [cb, tx, pe] = c.children, letra = d => { tam = Math.min(54, Math.max(20, tam + d)); c.style.setProperty('--cl', tam + 'px'); try { localStorage.setItem('mm-cel-letra', tam); } catch (e) {} };
    const mostra = () => { tx.firstChild.innerHTML = T[n]; tx.scrollTop = 0; cb.querySelector('i').textContent = (n + 1) + ' de ' + T.length; pe.children[0].disabled = !n; pe.children[1].textContent = n < T.length - 1 ? 'Próxima' : 'Terminar'; };
    const anda = d => { const x = n + d; if (x < 0) return; if (x >= T.length) return fecha(); n = x; mostra(); };
    const hora = () => { const s = Math.floor((Date.now() - t0) / 60000); cb.querySelector('span').textContent = s + ' min'; };
    const acende = async () => { try { luz = await navigator.wakeLock.request('screen'); } catch (e) {} };
    const volta = () => { if (!document.hidden) acende(); };
    const tecla = e => { if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); anda(1); } if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); anda(-1); } if (e.key === 'Escape') fecha(); };
    const casca = on => { try { if (parent !== self) parent.document.body.classList.toggle('pregando', on); } catch (e) {} };
    const limpa = () => { if (!ab) return; ab = null; c.remove(); clearInterval(rel); document.body.style.overflow = ''; casca(false); if (luz) luz.release().catch(() => {}); document.removeEventListener('visibilitychange', volta); removeEventListener('keydown', tecla); removeEventListener('popstate', limpa); };
    const fecha = () => history.back(); // o botão voltar do celular também fecha as telas
    c.onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; const a = b.dataset.c; if (a === 'sai') { if (n === 0 || n === T.length - 1 || confirm('Sair do esboço?')) fecha(); } else if (a === 'p') anda(1); else if (a === 'v') anda(-1); else letra(a === '+' ? 3 : -3); };
    tx.addEventListener('touchstart', e => { const t = e.touches; xi = t.length === 1 ? [t[0].clientX, t[0].clientY] : null; }, { passive: true });
    tx.addEventListener('touchend', e => { if (!xi) return; const t = e.changedTouches[0], dx = t.clientX - xi[0], dy = t.clientY - xi[1]; xi = null; if (Math.abs(dx) > 80 && Math.abs(dx) > 2.5 * Math.abs(dy) && !(dx < 0 && n === T.length - 1)) anda(dx < 0 ? 1 : -1); }, { passive: true });
    ab = c; document.body.append(c); document.body.style.overflow = 'hidden'; casca(true); letra(0); mostra(); hora(); rel = setInterval(hora, 5000); acende();
    history.pushState({ cel: 1 }, ''); document.addEventListener('visibilitychange', volta); addEventListener('keydown', tecla); addEventListener('popstate', limpa); tx.focus();
  }
  /* o esboço em blocos que já está na tela também abre em letra grande */
  const rb = document.createElement('button'); rb.type = 'button'; rb.className = 'b'; rb.textContent = 'Abrir na tela do celular';
  const cor = t => E(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  rb.onclick = () => abre({ titulo: BL.titulo || 'Esboço', telas: [...(BL.titulo || BL.ref ? ['<p class="gr">' + E(BL.titulo) + '</p><p class="fr">' + E(BL.sub) + '</p><p>' + E(BL.ref) + '</p>'] : []), ...BL.blocos.map(b => '<h3>' + E(b[0]) + '</h3>' + b[1].filter(l => l[1]).map(l => '<p>' + (l[0] ? '<span class="rt">' + E(l[0]) + '</span>' : '') + cor(l[1]) + '</p>').join(''))] });
  const ro = q('rodape'); ro.append(rb);
  const ve = () => { rb.hidden = !(BL && [...$('saida').querySelectorAll('.ed-barra button')].some(b => /Bloco/.test(b.textContent))); };
  new MutationObserver(ve).observe($('saida'), { childList: true }); ve(); lista();
})();
