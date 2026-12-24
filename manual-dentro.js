/* Páginas do manual: abrem como aba dentro de manual_ministro.html, mostram o número da versão e avisam quando há uma mais nova */
(function () {
  var eu = document.currentScript, V = +eu.dataset.v, dia = eu.dataset.d, aba = eu.dataset.aba, raiz = document.documentElement;
  var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); // no iPhone a impressão de aba embutida falha: abre a página inteira
  if (aba && self === top && !ios && /^http/.test(location.protocol)) {
    location.replace('manual_ministro.html#' + aba + (location.search || (location.hash ? '/' + location.hash.slice(1) : '')));
    return;
  }
  if (aba && self !== top) raiz.classList.add('mm-dentro');
  function pronto() {
    document.querySelectorAll('[data-versao]').forEach(function (e) { e.textContent = 'Versão ' + V + ', de ' + dia; });
    var topo = document.querySelector('.mm-topo div');
    if (topo) { var p = document.createElement('p'); p.className = 'versao'; p.textContent = 'Versão ' + V + ', de ' + dia; topo.appendChild(p); }
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href^="http"]'); if (a && self !== top && a.host !== location.host) a.target = '_blank'; });
    if (self !== top || !/^http/.test(location.protocol)) return;
    fetch('versao.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      if (!(j.versao > V)) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'mm-nova'; b.textContent = 'Há uma versão nova. Toque para atualizar.';
      b.onclick = function () { fetch(location.pathname, { cache: 'reload' }).finally(function () { location.reload(); }); };
      document.body.insertBefore(b, document.body.firstChild);
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pronto); else pronto();
})();
