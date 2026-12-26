/* CÓPIAS DO MANUAL: guarda neste aparelho as últimas versões dos pedidos de oração, das visitas, do esboço e da agenda,
   e deixa voltar uma delas. Uma cópia por dia, até 30, só quando algo mudou.
   Uso: <script src="manual-copias.js"></script>; onde houver <div data-copias="nome do dado"></div> aparece o botão. */
window.MMCopias = (function () {
  var DADOS = ['fc_oracao', 'fc_visitas', 'esboco_editor_v1', 'mm-agenda', 'mm-plano'], MAX = 30, L = window.localStorage;
  function abrir() {
    return new Promise(function (ok, erro) {
      var r = indexedDB.open('mm-copias', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('c', { keyPath: 'id' }); };
      r.onsuccess = function () { ok(r.result); }; r.onerror = function () { erro(r.error); };
    });
  }
  function lista(k) {
    return abrir().then(function (d) {
      return new Promise(function (ok, erro) {
        var q = d.transaction('c').objectStore('c').getAll();
        q.onsuccess = function () { d.close(); ok(q.result.filter(function (x) { return x.k === k; }).sort(function (a, b) { return b.t - a.t; })); };
        q.onerror = function () { d.close(); erro(q.error); };
      });
    });
  }
  // agora=true guarda sempre uma cópia nova; sem isso, a do dia é trocada
  function guardarUm(k, agora) {
    var v = L.getItem(k);
    if (!v || v === '[]') return Promise.resolve();
    return lista(k).then(function (l) {
      if (l[0] && l[0].v === v) return;
      var t = Date.now(), dia = new Date().toLocaleDateString('sv');
      return abrir().then(function (d) {
        return new Promise(function (ok) {
          var tx = d.transaction('c', 'readwrite'), s = tx.objectStore('c');
          s.put({ id: k + '|' + (agora ? t : dia), k: k, v: v, t: t });
          l.slice(MAX - 1).forEach(function (x) { s.delete(x.id); });
          tx.oncomplete = tx.onerror = function () { d.close(); ok(); };
        });
      });
    });
  }
  function guardar(agora) { return Promise.all(DADOS.map(function (k) { return guardarUm(k, agora).catch(function () {}); })); }
  function quantos(v) { try { var a = JSON.parse(v); return Array.isArray(a) ? a.length + (a.length === 1 ? ' registro' : ' registros') : 'esboço'; } catch (e) { return ''; } }
  function botoes() {
    [].forEach.call(document.querySelectorAll('[data-copias]'), function (c) {
      var k = c.getAttribute('data-copias'), b = document.createElement('button'), p = document.createElement('div');
      b.type = 'button'; b.className = 'b s p'; b.textContent = 'Voltar uma cópia antiga'; b.setAttribute('aria-expanded', 'false');
      p.className = 'ac'; p.hidden = true; c.appendChild(b); c.appendChild(p);
      b.onclick = function () {
        p.hidden = !p.hidden; b.setAttribute('aria-expanded', String(!p.hidden)); p.textContent = '';
        if (p.hidden) return;
        lista(k).then(function (l) {
          if (!l.length) { p.textContent = 'Ainda não há cópia guardada neste aparelho.'; return; }
          l.forEach(function (x) {
            var i = document.createElement('button'), q = new Date(x.t).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
            i.type = 'button'; i.className = 'b s p'; i.textContent = q + ' · ' + quantos(x.v);
            i.onclick = function () {
              if (!confirm('Voltar tudo como estava em ' + q + '?\n\nO que está aqui agora fica guardado em outra cópia.')) return;
              guardarUm(k, true).then(function () { L.setItem(k, x.v); setTimeout(function () { location.reload(); }, 1800); b.textContent = 'Pronto, voltando...'; p.hidden = true; });
            };
            p.appendChild(i);
          });
        }).catch(function () { p.textContent = 'Este aparelho não deixou guardar cópias.'; });
      };
    });
  }
  // a cópia é tirada ao abrir, antes de qualquer mudança
  guardar();
  document.addEventListener('DOMContentLoaded', botoes);
  return { guardar: function () { return guardar(true); } };
})();
