/* Modelos prontos do gerador: um esboço curto de cada tipo de sermão, para abrir no editor em blocos e mudar.
   Antes de abrir um modelo, o esboço que estava no editor vai para "Meus esboços guardados". Não usa IA nem internet.
   Usa as funções do gerador-esboco.html (blAbrir, blTrocar...). Para criar outro modelo, acrescente uma linha em MODELOS_PRONTOS. */
(() => {
  const K = 'esboco_guardados', MAX = 30;
  // [tipo, para que serve, título, texto bíblico, introdução, [[ponto, frase, versículo] x3], aplicação, conclusão e apelo, extras da introdução]
  const MODELOS_PRONTOS = [
    ['Temático', 'parte de um assunto', 'Fé que vence', 'Hebreus 11:1-6', 'Todo mundo passa por luta. A fé nos mantém de pé.',
      [['Fé é confiar no que não vemos', 'Deus age antes de a gente ver.', 'Hebreus 11:1'], ['Fé agrada a Deus', 'Sem fé não dá para agradar ao Senhor.', 'Hebreus 11:6'], ['Fé se mostra na atitude', 'Quem crê, obedece.', 'Tiago 2:17']],
      'Nesta semana, entregue a Deus a luta que mais preocupa você.', 'Deus é fiel. Vamos orar e entregar tudo a Ele.'],
    ['Personagem da Bíblia', 'a vida de uma pessoa', 'Raabe: a fé que mudou uma história', 'Josué 2:1-21', 'Raabe tinha um passado difícil. Mesmo assim, Deus escreveu com ela uma nova história.',
      [['Ela ouviu e creu', 'Reconheceu que o Senhor é Deus.', 'Josué 2:11'], ['Ela agiu', 'Mostrou a fé na atitude.', 'Tiago 2:25'], ['Ela pensou na família', 'Pediu pelos seus, e a casa foi salva.', 'Josué 6:25']],
      'Ore nesta semana por alguém da sua casa.', 'O passado de Raabe não foi o fim dela. Venha a Jesus como você está.'],
    ['Explicação de versículo', 'o que o versículo quer dizer', 'Não se turbe o vosso coração', 'João 14:1', 'Era a noite da traição. Os discípulos estavam tristes, e Jesus parou para consolar os seus.',
      [['Temos em quem confiar', 'Jesus nos chama a crer nele.', 'João 14:1'], ['Temos um lugar preparado', 'Jesus prometeu voltar para nos buscar.', 'João 14:2-3'], ['Temos companhia e paz', 'O Consolador está conosco.', 'João 14:16, 27']],
      'Quando a aflição vier, leia João 14 e ore.', 'Jesus não prometeu vida sem luta. Ele prometeu estar conosco. Vamos orar.'],
    ['Dúvida do povo', 'responde uma pergunta', 'Quem tem fé também chora?', 'João 11:32-36', 'Muita gente acha que chorar é falta de fé.',
      [['Jesus também chorou', 'Chorar não é pecado.', 'João 11:35'], ['Deus está perto de quem sofre', 'Ele não despreza o coração quebrantado.', 'Salmos 34:18'], ['O choro vai ter fim', 'Deus enxugará toda lágrima.', 'Apocalipse 21:4']],
      'Procure alguém que está triste e ore com essa pessoa.', 'Traga a sua dor a Jesus. Ele entende você.', [['Resposta curta', 'Sim. Quem tem fé também chora, mas não chora sozinho.']]],
    ['Fim dos tempos', 'a volta de Jesus', 'Jesus vem: esteja pronto', 'Mateus 24:36-44', 'Quem espera visita arruma a casa. Nós esperamos o Senhor.',
      [['Ninguém sabe o dia', 'Não siga quem marca data.', 'Mateus 24:36'], ['É preciso vigiar', 'Vigiar é viver perto de Deus.', 'Mateus 24:42'], ['É preciso estar pronto', 'O tempo de se acertar com Deus é hoje.', 'Mateus 24:44']],
      'Acerte hoje o que você está deixando para depois.', 'A volta de Jesus não é medo, é esperança. Você está pronto?'],
    ['Com ilustração', 'começa com uma cena', 'Luz que não se esconde', 'Mateus 5:14-16', 'Jesus disse que nós somos a luz do mundo.',
      [['A luz aparece', 'Quem é de Jesus não fica escondido.', 'Mateus 5:14'], ['A luz ajuda a casa', 'Ela ilumina todos os que estão perto.', 'Mateus 5:15'], ['A luz aponta para Deus', 'As boas obras dão glória ao Pai.', 'Mateus 5:16']],
      'Faça nesta semana uma boa obra, sem esperar elogio.', 'Mesmo pequena, a sua luz faz diferença. Peça a Jesus para acender você de novo.', [['Ilustração', 'Imagine a casa sem energia, tudo escuro. Alguém acende uma vela pequena, e todos conseguem se ver.']]],
    ['Expositivo', 'segue o texto na ordem', 'O Senhor é o meu pastor', 'Salmos 23:1-6', 'Davi cuidou de ovelhas. Ele sabia o que um bom pastor faz.',
      [['O Pastor cuida (v. 1 a 3)', 'Ele supre, dá descanso e guia.', 'Salmos 23:1-3'], ['O Pastor acompanha (v. 4)', 'No vale escuro, Ele está junto.', 'Salmos 23:4'], ['O Pastor recebe (v. 5 e 6)', 'Prepara a mesa e nos leva para a sua casa.', 'Salmos 23:5-6']],
      'Descanse no cuidado de Deus. Leia o Salmo 23 todos os dias desta semana.', 'O Senhor é o seu pastor? Venha para perto dele hoje.']
  ];
  const monta = m => ({ modelo: true, fs: 11, titulo: m[2], sub: '', ref: m[3], blocos: [
    ['Introdução', [['Comece assim', m[4]], ...(m[8] || [])]],
    ...m[5].map((p, i) => [(i + 1) + '. ' + p[0], [['Fale', p[1]], ['Versículo', p[2]]]]),
    ['Fim', [['Aplicação', m[6]], ['Conclusão e apelo', m[7]]]]
  ] });
  const branco = () => monta(['', '', '', '', '', [['', '', ''], ['', '', ''], ['', '', '']], '', '']);

  const DICA = { 'Comece assim': 'uma ou duas frases para abrir', 'Fale': 'uma frase curta', 'Versículo': 'ex.: João 3:16', 'Aplicação': 'o que fazer nesta semana', 'Conclusão e apelo': 'uma frase e o convite para orar' };
  const abre = blAbrir, novo = blNovoBloco, troca = blTrocar;
  blNovoBloco = () => BL && BL.modelo ? ['', [['Fale', ''], ['Versículo', '']]] : novo();
  blTrocar = (n, pergunta) => troca(BL && BL.modelo && !n.modelo && !n.titulo && n.blocos.length === 1 ? branco() : n, pergunta);
  blAbrir = () => {
    abre(); if (!BL.modelo) return;
    const f = $('edfolha'); f.querySelector('.ed-titulo').setAttribute('data-ph', 'Título do sermão');
    f.querySelector('.ed-tema').setAttribute('data-ph', 'Subtítulo (se quiser)');
    f.querySelectorAll('.bl-item').forEach((d, i) => d.querySelectorAll('.bl-campo').forEach((l, j) => l.querySelector('[contenteditable]').setAttribute('data-ph', DICA[BL.blocos[i][1][j][0]] || 'escreva aqui')));
  };

  /* ---------- Guardados: nada que o pastor escreveu se perde ao trocar de modelo ---------- */
  const lerLista = () => { try { const l = JSON.parse(localStorage.getItem(K)); return Array.isArray(l) ? l.filter(x => x && blValido(x.e)) : []; } catch (e) { return []; } };
  const texto = b => JSON.stringify([b.titulo, b.sub, b.ref, b.blocos]);
  const vazio = b => ![b.titulo, b.sub, b.ref, ...b.blocos.flatMap(x => x[1].map(c => c[1]))].some(t => (t || '').trim());
  const intactos = new Set(MODELOS_PRONTOS.map(m => texto(monta(m))));
  function atual() {
    if (BL) return BL;
    try { const o = JSON.parse(localStorage.getItem(BL_CHAVE)); return blValido(o) ? o : null; } catch (e) { return null; }
  }
  // true quando não há nada a perder ou quando ficou guardado de verdade
  function guardaAtual(l) {
    const a = atual();
    if (a && !vazio(a) && !intactos.has(texto(a)) && !l.some(x => texto(x.e) === texto(a))) {
      if (l.length >= MAX) { alert('Já há ' + MAX + ' esboços guardados. Apague um deles na lista, para eu não perder nenhum.'); return false; }
      l.unshift({ t: Date.now(), e: a });
    }
    try { localStorage.setItem(K, JSON.stringify(l)); return true; } catch (e) { alert('Este aparelho está sem espaço para guardar o esboço atual. Nada foi trocado.'); return false; }
  }
  function poe(e, l) {
    if (!guardaAtual(l)) return;
    blTrocar(JSON.parse(JSON.stringify(e))); lista();
    $('saida').scrollIntoView({ behavior: 'smooth' });
  }

  /* ---------- A caixa na tela ---------- */
  const css = document.createElement('style');
  css.textContent = `
#modelos{margin-bottom:24px}#modelos h2{font-size:26px;line-height:1.2;margin:0 0 6px;color:#0a2f7a}#modelos p{margin:0 0 12px}
#modelos .gd{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
html body #modelos .gd button{margin:0!important;width:100%;display:block;text-align:left;padding:12px 16px}#modelos .gd small{display:block;font-weight:500;font-size:16px;line-height:1.3}
#modelos .lst{margin-top:20px}#modelos .lst div{display:flex;gap:16px;align-items:center;padding:12px 4px;border-top:1px solid #9aa3ab}#modelos .lst span{flex:1;min-width:0;overflow-wrap:anywhere;font-weight:600}#modelos .lst button{margin:0!important;flex:none}
@media print{#modelos{display:none!important}}`;
  document.head.append(css);
  const cx = document.createElement('div'); cx.className = 'form'; cx.id = 'modelos';
  add(cx, 'h2', '', 'Modelos prontos para editar');
  add(cx, 'p', '', 'Toque em um modelo. Depois toque em qualquer texto dele para mudar. Tudo é salvo sozinho.');
  const gd = add(cx, 'div', 'gd'), ls = add(cx, 'div', 'lst');
  const botao = (nome, para, e) => { const b = add(gd, 'button', 'b s', nome); b.type = 'button'; add(b, 'small', '', para); b.onclick = () => poe(e(), lerLista()); };
  MODELOS_PRONTOS.forEach(m => botao(m[0], m[1], () => monta(m)));
  botao('Em branco', 'só a estrutura, para você escrever', branco);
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
})();
