/* CHAVE DO GOOGLE (Gemini) do manual: uma só para todas as ferramentas, sem copiar e colar.
   Fica neste aparelho e, com a nuvem ligada, trancada na conta do Sérgio (manual-nuvem.js). Nunca fica no site.
   Se ainda não há chave aqui, aproveita a que já estava salva neste navegador. Só lê, não muda nada dos outros. */
window.MMChave = (function () {
  var N = 'mm-chave', L = window.localStorage;
  function pega(n) { try { return (L.getItem(n) || '').trim(); } catch (e) { return ''; } }
  function boa(x) { return !!x && typeof x.k === 'string' && x.k.trim().length > 20; }
  /* escolhe a chave do cofre: a do Gemini já testada, depois outra testada, depois qualquer uma */
  function doCofre(txt) {
    var D = {}; try { D = JSON.parse(txt) || {}; } catch (e) {}
    var o = ['gemini'].concat(Object.keys(D)), t = function (n) { return boa(D[n]) && (n === 'gemini' || /^AIza/.test(D[n].k.trim())); };
    var n = o.filter(function (n) { return t(n) && D[n].ok; })[0] || o.filter(t)[0];
    return n ? D[n].k.trim() : '';
  }
  function daqui() {
    var c = doCofre(pega('fcosta_chaves_google')); if (c) return c;
    return ['esboco_api_key', 'ak', 'esb_chave'].map(pega).filter(function (v) { return v.length > 20; })[0] || '';
  }
  function ler() { return pega(N); }
  function mostra() { ['chave', 'ak'].forEach(function (i) { var e = document.getElementById(i); if (e && e.type === 'password' && !e.value) e.value = ler(); }); }
  function guardar(v) { v = String(v || '').trim(); if (v === ler()) return; try { L.setItem(N, v); } catch (e) {} mostra(); }
  /* todas as chaves deste aparelho: se a primeira ficou sem limite, tenta a outra */
  function todas() { return [ler(), daqui()].filter(function (v, i, a) { return v && a.indexOf(v) === i; }); }
  if (!ler()) { var a = daqui(); if (a) guardar(a); }
  document.addEventListener('DOMContentLoaded', mostra);
  return { ler: ler, guardar: guardar, todas: todas, doCofre: doCofre };
})();
