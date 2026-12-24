/* Senha do gerador de esboço: pedida uma vez em cada aparelho. A senha não fica escrita aqui, só a conferência dela. */
(function () {
  var T = {"n":4000000,"s":"WOsEP6acbo+uXUhiC3WOCA==","h":"Xn9Zi7/j5govhEnKbQL4sGP52f6HuZimSvTBH1Awdw4="}, K = 'mm-esboco';
  try { if (localStorage.getItem(K) === T.h) return; } catch (e) {}
  var raiz = document.documentElement;
  raiz.classList.add('mm-trancado');
  var est = document.createElement('style');
  est.textContent = '.mm-trancado body>:not(.mm-topo):not(.mm-senha){display:none!important}@media print{.mm-trancado body{display:none!important}}' +
    '.mm-senha{max-width:440px;margin:0 auto;padding:0 20px}.mm-senha label{display:block;font-weight:700;font-size:20px;margin-bottom:8px}' +
    '.mm-senha input{display:block;width:100%;min-height:60px;padding:10px 16px;border:2px solid #0f4fc4;border-radius:12px;font-size:24px;letter-spacing:.3em;background:#fff;color:#14213d}.mm-senha p{font-size:18px;min-height:1.6em;margin:12px 0}';
  document.head.appendChild(est);
  function confere(q) {
    var b = Uint8Array.from(atob(T.s), function (c) { return c.charCodeAt(0); });
    return crypto.subtle.importKey('raw', new TextEncoder().encode(q), 'PBKDF2', false, ['deriveBits'])
      .then(function (k) { return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: b, iterations: T.n }, k, 256); })
      .then(function (r) { return btoa(String.fromCharCode.apply(null, new Uint8Array(r))) === T.h; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var d = document.createElement('div');
    d.className = 'mm-senha';
    d.innerHTML = '<label for="mm-s">Digite a senha</label><input id="mm-s" type="password" inputmode="numeric" maxlength="4" autocomplete="off"><p role="status">São 4 números. É só uma vez neste aparelho.</p>';
    var topo = document.querySelector('.mm-topo');
    topo.parentNode.insertBefore(d, topo.nextSibling);
    var e = d.querySelector('input'), p = d.querySelector('p');
    e.focus();
    e.oninput = function () {
      if (e.value.length < 4) return;
      e.disabled = true; p.textContent = 'Conferindo...';
      confere(e.value).then(function (ok) {
        if (!ok) { p.textContent = 'Senha errada. Tente de novo.'; e.disabled = false; e.value = ''; e.focus(); return; }
        try { localStorage.setItem(K, T.h); } catch (x) {}
        raiz.classList.remove('mm-trancado'); d.remove();
      }).catch(function () { p.textContent = 'Abra o gerador pelo site do manual.'; e.disabled = false; });
    };
  });
})();
