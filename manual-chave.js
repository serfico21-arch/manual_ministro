/* CHAVE DO GOOGLE (Gemini) do manual: uma só para o gerador de esboço e a Bíblia explicada.
   Fica guardada só neste aparelho. Na primeira vez, aproveita a que já estava salva aqui. */
window.MMChave = (function () {
  var N = 'mm-chave', L = window.localStorage;
  function ler() { try { return L.getItem(N) || ''; } catch (e) { return ''; } }
  function guardar(v) { try { L.setItem(N, String(v || '').trim()); } catch (e) {} }
  if (!ler()) {
    var achada = '';
    ['esboco_api_key', 'ak', 'esb_chave'].forEach(function (n) { var v = ''; try { v = L.getItem(n) || ''; } catch (e) {} if (!achada && v.length > 20) achada = v; });
    if (!achada) try {
      var D = JSON.parse(L.getItem('fcosta_chaves_google')) || {};
      ['gemini'].concat(Object.keys(D)).forEach(function (n) { var x = D[n]; if (!achada && x && /^AIza.{20}/.test(x.k || '')) achada = x.k; });
    } catch (e) {}
    if (achada) guardar(achada);
  }
  return { ler: ler, guardar: guardar };
})();
