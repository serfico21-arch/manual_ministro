/* Tipo "Fácil" do gerador: uma frase, 3 pontos na ordem do texto que começam do mesmo jeito,
   explicar, mostrar e viver, primeira e última frase. Abre no editor em blocos, em uma página de 15 x 23 cm, e na tela do celular.
   Usa as funções do gerador-esboco.html (bibVersos, fatosDoLivro, blAbrir...) e do manual-ia.js. */
(() => {
  const sel = $('tipo'), op = document.createElement('option');
  op.value = 'facil'; op.textContent = 'Fácil — uma frase e 3 pontos (fácil de guardar e de explicar)';
  sel.prepend(op);
  if (localStorage.getItem('esboco_tipo') === 'facil') sel.value = 'facil';
  const br = document.createElement('button'); br.type = 'button'; br.className = 'sec'; br.textContent = 'Abrir o Fácil para eu escrever';
  $('abrirblocos').after(br);
  const ve = () => { br.hidden = sel.value !== 'facil'; };
  sel.addEventListener('change', ve); ve();

  const monta = d => ({ facil: true, fs: 11, titulo: d.titulo, sub: d.frase, ref: d.ref, blocos: [
    ['Começo', [['Primeira frase', d.ini]]],
    ...d.pontos.map((p, i) => [p.ponto && (i + 1) + '. ' + p.ponto, [['Bíblia', p.biblia], ['Explique', p.explique], ['Exemplo', p.exemplo], ['Viva', p.viva]]]),
    ['Fim', [['Última frase', d.fim]]]
  ] });
  const nada = () => ({ ponto: '', biblia: '', explique: '', exemplo: '', viva: '' });
  const branco = () => monta({ titulo: '', frase: '', ref: '', ini: '', pontos: [nada(), nada(), nada()], fim: '' });

  // o editor em blocos mostra a regra dentro de cada campo vazio e um resumo dos passos em cima (nada disso é impresso)
  const DICA = { 'Primeira frase': 'uma pergunta ou cena que prende a atenção', 'Bíblia': 'o versículo deste ponto', 'Explique': 'o que o texto diz, em palavras simples', 'Exemplo': 'mostre com uma cena do dia a dia', 'Viva': 'o que fazer nesta semana', 'Última frase': 'repita a frase principal de um jeito fácil de guardar' };
  const PONTO = ['1º ponto, tirado do texto. Ex.: Ele vê', '2º ponto, começa igual. Ex.: Ele ouve', '3º ponto, começa igual. Ex.: Ele desce'];
  const abre = blAbrir, novo = blNovoBloco, troca = blTrocar;
  blNovoBloco = () => BL && BL.facil ? ['', [['Bíblia', ''], ['Explique', ''], ['Exemplo', ''], ['Viva', '']]] : novo();
  blTrocar = (n, pergunta) => troca(BL && BL.facil && !n.facil && !n.titulo && n.blocos.length === 1 ? branco() : n, pergunta);
  blAbrir = () => {
    abre(); if (!BL.facil) return;
    const f = $('edfolha'), ph = (e, t) => e && e.setAttribute('data-ph', t);
    ph(f.querySelector('.ed-titulo'), 'Título do sermão'); ph(f.querySelector('.ed-tema'), 'Frase principal, com até 12 palavras'); ph(f.querySelector('.ed-ref'), 'Texto bíblico (leia cinco vezes)');
    let k = 0;
    f.querySelectorAll('.bl-item').forEach((d, i) => {
      const b = BL.blocos[i]; if (b[1].some(c => c[0] === 'Explique')) ph(d.querySelector('.bl-tit'), PONTO[k++] || 'outro ponto (3 é o melhor)');
      d.querySelectorAll('.bl-campo').forEach((l, j) => ph(l.querySelector('[contenteditable]'), DICA[b[1][j][0]] || 'escreva aqui'));
    });
    const r = document.createElement('div'); r.className = 'ed-dica'; r.style.cssText = 'text-align:left;font-size:16px;line-height:1.5;max-width:640px;margin:0 auto 12px';
    const mostra = () => { const p = BL.blocos.filter(b => b[1].some(c => c[0] === 'Explique')).map(b => limpa(b[0]).replace(/^\d+\.\s*/, '')).filter(Boolean), n = pals(BL.sub).length;
      const l = [[n && n <= 12, 'Frase principal com até 12 palavras' + (n ? ' (tem ' + n + ')' : '')], [p.length === 3, '3 pontos, na ordem do texto' + (p.length ? ' (tem ' + p.length + ')' : '')], [p.length > 1 && new Set(p.map(pri)).size === 1, 'Os pontos começam com a mesma palavra'], [BL.blocos.every(b => b[1].every(c => limpa(c[1]))), 'Cada ponto com explicação, exemplo e como viver; primeira e última frase prontas']];
      r.innerHTML = '<b>Regras do esboço fácil</b>' + l.map(x => '<br>' + (x[0] ? '✅ ' : '⬜ ') + x[1]).join(''); };
    f.before(r); f.addEventListener('input', mostra); mostra();
  };
  br.onclick = () => {
    blTrocar(branco(), 'Abrir o esboço fácil em branco? Salve o arquivo antes, se quiser guardar o atual.');
    $('saida').scrollIntoView({ behavior: 'smooth' });
  };

  const REGRA = 'Você prepara um sermão fácil de guardar na memória e fácil de explicar, para um pastor evangélico pentecostal brasileiro. Português do Brasil, palavras que uma criança de 10 anos entende, frases curtas, fiel ao texto bíblico. Responda só com JSON: ' +
    '{"titulo":"","referencia":"","frase":"","primeira_frase":"","pontos":[{"ponto":"","versiculo":"","explique":"","exemplo":"","viva":""}],"ultima_frase":""}. ' +
    'REGRAS: frase é a ideia única do sermão, com no máximo 12 palavras, a que o povo leva para casa. pontos: EXATAMENTE 3, tirados do próprio texto, na ordem em que aparecem; se o texto tiver mais ideias, junte em 3. ponto: 2 a 5 palavras; os 3 começam com a MESMA palavra e são diferentes entre si, como "Ele vê", "Ele ouve", "Ele desce". ' +
    'versiculo: UM só versículo da passagem que mostra o ponto, no formato "Êxodo 3:7". explique: até 18 palavras. exemplo: cena comum do dia a dia, começa com "Imagine", até 22 palavras, sem nomes nem números. viva: o que fazer nesta semana, até 12 palavras. ' +
    'primeira_frase: pergunta ou cena que prende a atenção, até 15 palavras. ultima_frase: até 12 palavras, retoma a frase principal. Não prometa o que o texto não promete.';
  const limpa = v => String(v == null ? '' : v).replace(/\*\*/g, '').trim();
  const pals = t => limpa(t).split(/\s+/).filter(Boolean), pri = t => semAcento((pals(t)[0] || '').toLowerCase());
  function falhas(d) {
    const p = Array.isArray(d.pontos) ? d.pontos : [], f = [];
    if (pals(d.frase).length > 12) f.push('a frase principal passou de 12 palavras');
    if (p.length !== 3) f.push('os pontos precisam ser exatamente 3');
    if (new Set(p.map(x => pri(x.ponto))).size > 1) f.push('os 3 pontos precisam começar com a mesma palavra');
    if (new Set(p.map(x => limpa(x.ponto).toLowerCase())).size < p.length) f.push('os pontos precisam ser diferentes entre si');
    return f;
  }
  async function gera() {
    const tema = $('tema').value.trim(), texto = $('texto').value.trim(), colado = $('passagem').value.trim(), chave = $('chave').value.trim(), msg = $('msg'), btn = $('gerar');
    const diz = (t, ruim) => { msg.className = ruim ? 'msg erro' : 'msg'; msg.textContent = t; };
    if (!tema && !texto) return diz('Escreva o texto bíblico ou o tema.', true);
    if (chave) MMChave.guardar(chave);
    btn.disabled = true;
    const sig = tradValida($('traducao').value), busca = async r => { try { return await bibVersos(sig, r); } catch (e) { return null; } };
    try {
      let vs = null;
      if (texto && !colado) { diz('Buscando o texto na ' + sig + '...'); vs = await busca(texto); }
      const fonte = colado || (vs ? vs.slice(0, 200).map(v => '[' + v.ref + '] ' + v.texto).join('\n') : '');
      const pedido = 'Texto bíblico: ' + (texto || '(escolha uma passagem curta e adequada ao tema)') + '\nTema: ' + (tema || '(crie a partir do texto)') + '\nTradução: ' + nomeTrad(sig) + (fonte ? '\nVersículos (única fonte do texto):\n' + fonte : '') + fatosDoLivro(texto);
      diz('Preparando o esboço fácil...');
      let d = await MMIA.json(REGRA, pedido, .6), f = falhas(d);
      if (f.length) { diz('Ajustando para ficar mais fácil...'); const n = await MMIA.json(REGRA, pedido + '\n\nSeu rascunho: ' + JSON.stringify(d) + '\nCorrija: ' + f.join('; ') + '.', .4); if (falhas(n).length <= f.length) { d = n; f = falhas(n); } }
      if (!limpa(d.titulo) || !Array.isArray(d.pontos) || !d.pontos.length) throw Error('FORMATO');
      diz('Conferindo os versículos...');
      const pontos = await Promise.all(d.pontos.slice(0, 4).map(async p => {
        const r = limpa(p.versiculo), v = colado ? null : r && await busca(r);
        return { ponto: limpa(p.ponto), biblia: v ? '“' + v.slice(0, 2).map(x => x.texto).join(' ') + '” (' + r + ')' : r, explique: limpa(p.explique), exemplo: cenaImaginada(limpa(p.exemplo)), viva: limpa(p.viva), ok: !!v || !!colado };
      }));
      BL = monta({ titulo: limpa(d.titulo), frase: limpa(d.frase), ref: texto || limpa(d.referencia), ini: limpa(d.primeira_frase), pontos, fim: limpa(d.ultima_frase) });
      blSalvar(); ULTIMO = null; blAbrir();
      diz('Esboço fácil pronto. Toque em qualquer parte para mudar.' + (pontos.every(p => p.ok) ? '' : ' Confira os versículos na sua Bíblia: não consegui buscar todos.') + (f.length ? ' Dica: ' + f.join('; ') + '.' : ''));
      $('saida').scrollIntoView({ behavior: 'smooth' });
    } catch (e) { diz(MMIA.erro(e), true); } finally { btn.disabled = false; }
  }
  // entra antes do gerador só quando o tipo é o fácil
  $('gerar').addEventListener('click', e => { if (sel.value === 'facil') { e.stopImmediatePropagation(); gera(); } }, true);
})();
