// Plano de leitura em 365 dias: leitura do dia, texto na própria página e dias marcados (mm-plano = lista dos dias já lidos)
{
const {etapas, frases, livros, dias} = window.PLANO, K = 'mm-plano', $ = i => document.getElementById(i);
const ler = () => { try { const l = JSON.parse(localStorage.getItem(K)); return new Set((Array.isArray(l) ? l : []).filter(n => Number.isInteger(n) && n >= 0 && n < dias.length)); } catch (e) { return new Set(); } };
let lidos = ler(), dia = 0, aberto = false;
const proximo = () => { for (let i = 0; i < dias.length; i++) if (!lidos.has(i)) return i; return dias.length - 1; };
const guarda = () => { try { localStorage.setItem(K, JSON.stringify([...lidos].sort((a, b) => a - b))); } catch (e) { alert('Este aparelho está sem espaço. O dia não foi guardado.'); } };
const UM = new Set([30, 56, 62, 63, 64]); // livros de um capítulo só
const parte = ([b, a, z]) => livros[b] + (UM.has(b) ? '' : a === z ? ' ' + a : ' ' + a + (z === a + 1 ? ' e ' : ' a ') + z);
const nome = d => dias[d][2].map(parte).join('; ');
const livro = {};
const pega = b => livro[b] || (livro[b] = fetch('biblia-livre/' + (b + 1) + '.json').then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { delete livro[b]; throw e; }));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function hoje() {
  const feito = lidos.has(dia), n = lidos.size, fim = n === dias.length;
  $('d').innerHTML = '<h2>Dia ' + (dia + 1) + ' de 365</h2><p class="cap">' + etapas[dias[dia][0]] + '</p><p class="hoje">' + nome(dia) + '</p>'
    + dias[dia][1].map(f => '<p>' + frases[f] + '</p>').join('')
    + '<div class="barra" role="img" aria-label="' + n + ' de 365 dias lidos"><i style="width:' + n / 3.65 + '%"></i></div><p class="cap">' + (fim ? 'Você leu a Bíblia toda. Glória a Deus!' : n ? 'Você já leu ' + n + (n === 1 ? ' dia' : ' dias') + '. Faltam ' + (dias.length - n) + '.' : 'Toque em "Ler agora" para começar.') + '</p>'
    + '<div class="ac"><button class="b" type="button" id="abre">' + (aberto ? 'Fechar o texto' : 'Ler agora') + '</button><button class="b p" type="button" id="feito">' + (feito ? 'Desmarcar este dia' : 'Já li este dia') + '</button></div>'
    + '<div class="ac"><button class="b s p" type="button" id="ant"' + (dia ? '' : ' disabled') + '>Dia anterior</button><button class="b s p" type="button" id="seg"' + (dia < dias.length - 1 ? '' : ' disabled') + '>Dia seguinte</button></div><div id="texto" aria-live="polite"></div>';
  $('abre').onclick = () => { aberto = !aberto; hoje(); };
  $('feito').onclick = () => marca(dia, !feito, true);
  $('ant').onclick = () => vai(dia - 1); $('seg').onclick = () => vai(dia + 1);
  if (aberto) texto();
}
function vai(n) { dia = n; hoje(); $('d').scrollIntoView(); }
async function texto() {
  const d = dia, t = $('texto'); t.innerHTML = '<p>Abrindo o texto...</p>';
  try {
    const p = await Promise.all(dias[d][2].map(x => pega(x[0])));
    if (d !== dia || !aberto) return;
    $('texto').innerHTML = dias[d][2].map(([b, a, z], i) => { let h = ''; for (let c = a; c <= z; c++) h += '<h3>' + livros[b] + (UM.has(b) ? '' : ' ' + c) + '</h3>' + p[i][c - 1].map((v, k) => v ? '<p><sup>' + (k + 1) + '</sup>' + esc(v) + '</p>' : '').join(''); return h; }).join('')
      + '<div class="ac">' + (lidos.has(d) ? '' : '<button class="b p" type="button" id="feito2">Já li este dia</button>') + '<button class="b s p" type="button" id="alto">Voltar ao alto</button></div>';
    $('alto').onclick = () => $('d').scrollIntoView();
    if ($('feito2')) $('feito2').onclick = () => { marca(d, true, true); $('d').scrollIntoView(); };
  } catch (e) { if (d === dia && $('texto')) $('texto').innerHTML = '<p>Não deu para abrir o texto agora. Confira a internet e toque de novo em "Ler agora".</p>'; aberto = false; if ($('abre')) $('abre').textContent = 'Ler agora'; }
}
function marca(n, sim, segue) {
  lidos = ler(); sim ? lidos.add(n) : lidos.delete(n); guarda();
  if (segue && sim) { aberto = false; dia = proximo(); }
  hoje(); conta();
}
function conta() {
  document.querySelectorAll('#r input').forEach(i => { i.checked = lidos.has(+i.value); });
  etapas.forEach((e, k) => { const l = dias.map((d, i) => i).filter(i => dias[i][0] === k); $('et' + k).textContent = 'Dias ' + (l[0] + 1) + ' a ' + (l[l.length - 1] + 1) + ', ' + l.filter(i => lidos.has(i)).length + ' de ' + l.length + ' lidos'; });
  $('desfaz').hidden = !lidos.size;
}
$('r').innerHTML = '<h2>Todos os dias</h2><p class="cap">Toque em uma parte para ver os dias. Marque os que já leu.</p>'
  + etapas.map((e, k) => '<details><summary>' + e + '<small id="et' + k + '"></small></summary>' + dias.map((d, i) => d[0] !== k ? '' : '<div class="lin"><label><input type="checkbox" value="' + i + '"><span><b>Dia ' + (i + 1) + '</b> ' + nome(i) + '</span></label><button class="ver" type="button" data-n="' + i + '" aria-label="Abrir o dia ' + (i + 1) + '">Abrir</button></div>').join('') + '</details>').join('')
  + '<div class="ac"><button class="b s p" type="button" id="imp">Imprimir o plano</button><button class="b s p" type="button" id="desfaz">Começar de novo</button></div>';
$('r').addEventListener('change', e => { if (e.target.matches('input')) marca(+e.target.value, e.target.checked); });
$('r').addEventListener('click', e => { const b = e.target.closest('.ver'); if (b) { aberto = true; vai(+b.dataset.n); } });
$('imp').onclick = () => print();
let abertas = []; addEventListener('beforeprint', () => { abertas = [...document.querySelectorAll('#r details')].filter(d => !d.open); abertas.forEach(d => { d.open = true; }); }); addEventListener('afterprint', () => abertas.forEach(d => { d.open = false; }));
$('desfaz').onclick = () => { if (confirm('Desmarcar todos os dias e começar do dia 1?')) { lidos = new Set(); guarda(); aberto = false; dia = 0; conta(); vai(0); } };
addEventListener('storage', e => { if (e.key === K) { lidos = ler(); conta(); if (!aberto) { dia = proximo(); hoje(); } } });
dia = proximo(); hoje(); conta();
}
