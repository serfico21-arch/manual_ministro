/* Modelos de esboço do gerador: a lista única de tipos, com estrelas (5 = o mais fácil), e o editor em branco de cada um.
   Os modelos não trazem texto pronto: só a estrutura e a dica dentro de cada campo vazio. Não usa IA nem internet para abrir.
   Antes de abrir um modelo, o que o pastor escreveu vai para "Meus esboços guardados".
   Usa as funções do gerador-esboco.html (blAbrir, blTrocar, abrirEditor...) e o tipo do esboco-facil.js.
   Para criar outro modelo, acrescente uma linha em TIPO (do mais fácil para o mais difícil). */
(() => {
  const K = 'esboco_guardados', MAX = 30;
  const ini = ['Introdução', ['Comece assim']], fim = ['Fim', ['Aplicação', 'Conclusão e apelo']], tres = (...c) => [1, 2, 3].map(n => [n + '. ', c]);
  const simples = (...extra) => [['Introdução', ['Comece assim', ...extra]], ...tres('Fale', 'Versículo'), fim];
  // código: [estrelas, nome, para que serve, blocos do editor em branco, marcas do editor, regra para a IA (só nos tipos novos)]
  const TIPO = {
    facil: [5, 'Fácil', 'uma frase e 3 pontos', [['Começo', ['Primeira frase']], ...[1, 2, 3].map(() => ['', ['Bíblia', 'Explique', 'Exemplo', 'Viva']]), ['Fim', ['Última frase']]], { facil: true }],
    tematico: [4, 'Temático', 'parte de um assunto', simples()],
    personagem: [4, 'Personagem da Bíblia', 'a vida de uma pessoa', [['Introdução', ['Comece assim', 'Quem foi']], ...tres('O que fez', 'Versículo', 'Lição'), fim], {},
      'PERSONAGEM DA BÍBLIA: conte a vida da pessoa do texto em 3 a 4 tópicos, na ordem dos fatos. Cada tópico mostra o que ela fez ou o que Deus fez com ela, e a lição para hoje. Só use fatos que estão na Bíblia. Uma única parte.'],
    ilustrado: [4, 'Com ilustração', 'começa com uma cena', simples('Ilustração'), {},
      'COM ILUSTRAÇÃO: o sermão nasce de uma cena comum do dia a dia, escrita em ilustracao, que começa com "Imagine". 3 tópicos tirados do texto, na ordem, e cada direcao retoma essa mesma cena. Uma única parte.'],
    limpo: [4, 'Limpo e objetivo', '2 subtópicos por ponto', [ini, ...tres('Subtópico 1', 'Subtópico 2', 'Versículo'), fim]],
    versiculo: [3, 'Explicação de versículo', 'o que o versículo quer dizer', [['Introdução', ['Comece assim', 'Quem falou e para quem']], ...tres('Parte do versículo', 'O que quer dizer'), fim], {},
      'EXPLICAÇÃO DE VERSÍCULO: explique um só versículo (se o texto tiver vários, o principal). 3 tópicos, cada um com uma parte do versículo, na ordem das palavras: chave tirada dele, e direcao com o que quer dizer, em palavras simples. Na introducao, quem falou, para quem e em que momento. Uma única parte.'],
    duvida: [3, 'Dúvida do povo', 'responde uma pergunta', [['Introdução', ['A pergunta', 'Resposta curta']], ...tres('Fale', 'Versículo'), fim], {},
      'DÚVIDA DO POVO: o tema é uma pergunta. Escreva a pergunta em tema e a resposta curta em introducao. 3 tópicos, cada um com uma razão bíblica e seu versículo, que pode ser de outro livro. Se a Bíblia não responde diretamente, diga isso com humildade. Uma única parte.'],
    textual: [3, 'Textual', 'só as ideias principais do texto', [ini, ...tres('Ideia do texto', 'Versículo'), fim]],
    blocos: [3, 'Em blocos', 'gancho, processo e fechamento', [['Bloco 1 — O Gancho (Abertura)', ['Quebra-gelo', 'Curiosidade', 'Ilustração', 'Ideia', 'Texto']], ...[2, 3, 4].map(n => ['Bloco ' + n + ' — ', ['Foco', 'Ilustração', 'Aplicação']]), ['Bloco 5 — Fechamento (O Resultado)', ['Resumo', 'Oração final']]], { fs: 10 }],
    mentais: [3, 'Palavras mentais', 'só as palavras para lembrar', [['1. Gancho', ['']], ...[2, 3, 4].map(n => [n + '. ', ['']]), ['5. Fechamento', ['']]], { mentais: true, sub: 'Palavras mentais' }],
    tempos: [2, 'Fim dos tempos', 'a volta de Jesus', [ini, ...tres('O que a Bíblia diz', 'Versículo', 'Como viver hoje'), ['Fim', ['Esperança', 'Conclusão e apelo']]], {},
      'FIM DOS TEMPOS: 3 a 4 tópicos sobre o que o texto diz da volta de Jesus ou do futuro, na ordem. Não marque datas, não ligue o texto a notícias, países ou pessoas de hoje e não trate como certo o que os cristãos discutem. Em pratica, como viver hoje. Termine com esperança, não com medo. Uma única parte.'],
    talking: [2, 'Talking Points', 'fichas para bater o olho no púlpito', ['Introdução/Gancho', 'Contexto Bíblico', 'Ponto 1', 'Ponto 2', 'Ponto 3', 'Apelo/Conclusão'].map((t, i) => ['FICHA 0' + (i + 1) + ' — ' + t, ['', '', '']]), { tp: true, fs: 12 }],
    tonicas: [2, 'Palavras tônicas', 'uma palavra por versículo', [ini, ...tres('Palavra', 'Versículo', 'Frase', 'Ligação'), fim]],
    folha: [2, 'Palavras tônicas em 1 folha', 'verbo e palavra forte', null],
    expositivo: [1, 'Expositivo', 'segue o texto versículo por versículo', [ini, ...tres('Versículos', 'O que o texto diz', 'O que aprendemos', 'Aplicação'), ['Fim', ['Resumo', 'Conclusão e apelo']]]]
  };
  const estrelas = n => '★'.repeat(n);
  const blocos = l => l.map(b => [b[0], b[1].map(c => [c, ''])]);
  const branco = k => ({ modelo: k, fs: 11, titulo: '', sub: '', ref: '', ...TIPO[k][4], blocos: blocos(TIPO[k][3]) });
  const folhaVazia = () => ({ fs: 10, traducao: tradValida($('traducao').value), titulo: '', ref: '', tema: '', quebra: '', curio: '', ilus: '', fech: '', apelo: '', itens: [edVazio(), edVazio(), edVazio()] });

  /* ---------- A lista "Tipo de esboço": os tipos novos entram, com estrelas, do mais fácil para o mais difícil ---------- */
  const sel = $('tipo'), era = localStorage.getItem('esboco_tipo'), marcado = TIPO[era] ? era : sel.value;
  Object.keys(TIPO).forEach(k => {
    const t = TIPO[k]; if (t[5]) TIPOS[k] = { nome: t[1], regra: t[5] };
    const o = [...sel.options].find(x => x.value === k) || document.createElement('option');
    o.value = k; o.textContent = estrelas(t[0]) + ' ' + t[1] + ' — ' + t[2]; sel.append(o);
  });
  sel.value = marcado;

  /* ---------- Dica dentro de cada campo vazio (não é impressa) ---------- */
  const DICA = { 'Comece assim': 'uma ou duas frases para abrir', 'Fale': 'uma frase curta', 'Versículo': 'ex.: João 3:16', 'Aplicação': 'o que fazer nesta semana', 'Conclusão e apelo': 'uma frase e o convite para orar',
    'Quem foi': 'quem era essa pessoa', 'O que fez': 'o que aconteceu na vida dela', 'Lição': 'o que aprendemos', 'Ilustração': 'uma cena do dia a dia', 'Quem falou e para quem': 'o momento em que foi dito', 'Parte do versículo': 'copie um pedaço do versículo', 'O que quer dizer': 'em palavras simples',
    'A pergunta': 'a dúvida do povo', 'Resposta curta': 'sim, não ou uma frase', 'O que a Bíblia diz': 'uma frase curta', 'Como viver hoje': 'o que fazer enquanto esperamos', 'Esperança': 'termine com esperança, não com medo', 'Palavra': 'a palavra mais forte do versículo', 'Frase': 'liga a palavra ao tema', 'Ligação': 'leva para o próximo ponto', 'Versículos': 'ex.: v. 1 a 3', 'O que o texto diz': 'explique com simplicidade', 'O que aprendemos': 'a lição desse trecho' };
  const abre = blAbrir, novo = blNovoBloco, troca = blTrocar;
  const tipoDe = b => b && b.modelo ? (TIPO[b.modelo] && TIPO[b.modelo][3] ? b.modelo : 'tematico') : '';
  blNovoBloco = () => { const k = tipoDe(BL); return k ? blocos([['', TIPO[k][3][1][1]]])[0] : novo(); };
  blTrocar = (n, pergunta) => { const k = tipoDe(BL); return troca(k && k !== 'facil' && !n.modelo && !n.titulo && n.blocos.length === 1 ? branco(k) : n, pergunta); };
  blAbrir = () => {
    abre(); const k = tipoDe(BL); if (!k || k === 'facil') return;
    const f = $('edfolha'); f.querySelector('.ed-titulo').setAttribute('data-ph', 'Título do sermão');
    f.querySelector('.ed-tema').setAttribute('data-ph', 'Subtítulo (se quiser)');
    f.querySelectorAll('.bl-item').forEach((d, i) => d.querySelectorAll('.bl-campo').forEach((l, j) => l.querySelector('[contenteditable]').setAttribute('data-ph', DICA[BL.blocos[i][1][j][0]] || 'escreva aqui')));
  };

  /* ---------- Guardados: nada que o pastor escreveu se perde ao trocar de modelo ---------- */
  const folhaOk = o => !!o && Array.isArray(o.itens) && o.itens.length > 0 && o.itens.every(x => x && typeof x === 'object');
  const lerLista = () => { try { const l = JSON.parse(localStorage.getItem(K)); return Array.isArray(l) ? l.filter(x => x && (x.f ? folhaOk(x.e) : blValido(x.e))) : []; } catch (e) { return []; } };
  const texto = b => JSON.stringify(b.itens ? [b.titulo, b.ref, b.tema, b.quebra, b.curio, b.ilus, b.fech, b.apelo, b.itens] : [b.titulo, b.sub, b.ref, b.blocos]);
  // os modelos que vinham preenchidos na versão 26: se o pastor não mudou nada neles, não são guardados
  const soma = t => { let n = 5381; for (let i = 0; i < t.length; i++) n = (n * 33 ^ t.charCodeAt(i)) >>> 0; return n; };
  const PRONTOS_V26 = [3426072154,2887684989,4046796757,792074809,1430732846,3778341708,104322244];
  const preenchido = b => !b.itens && PRONTOS_V26.includes(soma(texto(b)));
  const semTexto = Object.keys(TIPO).filter(k => TIPO[k][3]).map(k => texto(branco(k)));
  const nadaEscrito = b => {
    if (b.itens) return texto(b) === texto(ED_EXEMPLO) || ![b.titulo, b.ref, b.tema, b.quebra, b.curio, b.ilus, b.fech, b.apelo, ...b.itens.flatMap(x => Object.values(x))].some(t => String(t || '').trim());
    return semTexto.includes(texto(b)) || preenchido(b) || ![b.titulo, b.sub === 'Palavras mentais' ? '' : b.sub, b.ref, ...b.blocos.flatMap(x => [x[0], ...x[1].map(c => c[1])])].some(t => (t || '').trim());
  };
  function atual(folha) {
    if (folha ? ED : BL) return folha ? ED : BL;
    try { const o = JSON.parse(localStorage.getItem(folha ? ED_CHAVE : BL_CHAVE)); return (folha ? folhaOk(o) : blValido(o)) ? o : null; } catch (e) { return null; }
  }
  { const a = atual(false); if (a && preenchido(a)) { BL = branco('tematico'); } } // só na tela: gravar aqui poderia passar por cima de algo mais novo na nuvem
  // true quando não há nada a perder ou quando ficou guardado de verdade
  function guardaAtual(l, folha) {
    const a = atual(folha);
    if (a && !nadaEscrito(a) && !l.some(x => texto(x.e) === texto(a))) {
      if (l.length >= MAX) { alert('Já há ' + MAX + ' esboços guardados. Apague um deles na lista, para eu não perder nenhum.'); return false; }
      l.unshift({ t: Date.now(), f: folha ? 1 : 0, e: a });
    }
    try { localStorage.setItem(K, JSON.stringify(l)); return true; } catch (e) { alert('Este aparelho está sem espaço para guardar o esboço atual. Nada foi trocado.'); return false; }
  }
  function poe(e, l) {
    const folha = !!e.itens; if (!guardaAtual(l, folha)) return false;
    e = JSON.parse(JSON.stringify(e));
    if (folha) { ED = e; edSalvar(); abrirEditor(ED); } else blTrocar(e);
    lista(); $('saida').scrollIntoView({ behavior: 'smooth' });
    return true;
  }

  /* ---------- A caixa na tela ---------- */
  const css = document.createElement('style');
  css.textContent = `
#modelos{margin-bottom:24px}#modelos h2{font-size:26px;line-height:1.2;margin:0 0 6px;color:#0a2f7a}#modelos p{margin:0 0 12px}
#modelos .gd{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
html body #modelos .gd button{margin:0!important;width:100%;display:block;text-align:left;padding:12px 16px}#modelos .gd b{display:block}#modelos .gd .est{display:block;font-size:22px;line-height:1.1;letter-spacing:2px;color:#8a4b00}#modelos .gd small{display:block;font-weight:500;font-size:16px;line-height:1.3}
#modelos .lst{margin-top:20px}#modelos .lst div{display:flex;gap:16px;align-items:center;padding:12px 4px;border-top:1px solid #9aa3ab}#modelos .lst span{flex:1;min-width:0;overflow-wrap:anywhere;font-weight:600}#modelos .lst button{margin:0!important;flex:none}
@media print{#modelos{display:none!important}}`;
  document.head.append(css);
  const cx = document.createElement('div'); cx.className = 'form'; cx.id = 'modelos';
  add(cx, 'h2', '', 'Modelos de esboço');
  add(cx, 'p', '', 'Toque em um modelo para abrir o editor em branco. 5 estrelas é o mais fácil. Tudo o que você escreve é salvo sozinho.');
  const gd = add(cx, 'div', 'gd'), ls = add(cx, 'div', 'lst');
  Object.keys(TIPO).forEach(k => {
    const t = TIPO[k], b = add(gd, 'button', 'b s'); b.type = 'button';
    const e = add(b, 'span', 'est', estrelas(t[0])); e.setAttribute('role', 'img'); e.setAttribute('aria-label', t[0] + (t[0] > 1 ? ' estrelas' : ' estrela'));
    add(b, 'b', '', t[1]); add(b, 'small', '', t[2]);
    b.onclick = () => poe(k === 'folha' ? folhaVazia() : branco(k), lerLista());
  });
  function lista() {
    const l = lerLista(); ls.textContent = ''; if (!l.length) return;
    add(ls, 'b', '', 'Meus esboços guardados');
    l.forEach((x, i) => {
      const d = add(ls, 'div'), s = add(d, 'span', '', x.e.titulo || x.e.ref || 'Sem título'); add(s, 'br');
      add(s, 'small', '', new Date(x.t).toLocaleDateString('pt-BR'));
      const a = add(d, 'button', 'b', 'Abrir'), p = add(d, 'button', 'b s', 'Apagar'); a.type = p.type = 'button';
      const igual = y => y.t === x.t && texto(y.e) === texto(x.e);
      a.onclick = () => { const n = lerLista(); poe(x.e, n.filter(y => !igual(y))); };
      p.onclick = () => { if (!confirm('Apagar "' + (x.e.titulo || 'Sem título') + '"?')) return; localStorage.setItem(K, JSON.stringify(lerLista().filter(y => !igual(y)))); lista(); };
    });
  }
  const rapido = document.getElementById('rapido');
  if (rapido) rapido.after(cx); else document.querySelector('.folha').prepend(cx);
  lista();
  window.MMModelos = { TIPO, DICA, estrelas, poe, lerLista, caixa: cx }; // usado pelo esboco-adaptar.js
})();
