/* Parte comum aos seis jogos: idioma, recorde e botão de voltar.
   Os textos de cada jogo ficam no próprio arquivo do jogo, em Dannia.usar({ pt, it, en }).
   Ordem do idioma, igual à da página inicial: ?lang= no endereço, escolha salva, idioma do navegador, italiano. */
var Dannia = (function () {
  'use strict';
  var HTML_LANG = { it: 'it', pt: 'pt-BR', en: 'en' };
  var CHAVE = 'dannia-idioma';
  var COMUNS = {
    pt: { voltar: 'Voltar aos jogos' },
    it: { voltar: 'Torna ai giochi' },
    en: { voltar: 'Back to the games' }
  };

  function guardar(chave, valor) { try { localStorage.setItem(chave, valor); } catch (e) {} }
  function ler(chave) { try { return localStorage.getItem(chave); } catch (e) { return null; } }
  function valido(codigo) { return Object.prototype.hasOwnProperty.call(HTML_LANG, codigo) ? codigo : null; }

  var doEndereco = valido((new URLSearchParams(location.search).get('lang') || '').slice(0, 2).toLowerCase());
  if (doEndereco) guardar(CHAVE, doEndereco);
  var idioma = doEndereco || valido(ler(CHAVE)) || valido((navigator.language || '').slice(0, 2).toLowerCase()) || 'it';
  var textos = COMUNS[idioma];

  /* Devolve o texto no idioma atual. t('pontos', { n: 10 }) troca {n} por 10. */
  function t(chave, valores) {
    var texto = textos[chave];
    if (valores) Object.keys(valores).forEach(function (nome) { texto = texto.split('{' + nome + '}').join(valores[nome]); });
    return texto;
  }

  /* Recebe os textos do jogo e preenche a página. */
  function usar(doJogo) {
    textos = Object.assign({}, COMUNS[idioma], doJogo[idioma]);
    document.documentElement.lang = HTML_LANG[idioma];
    document.querySelectorAll('[data-t]').forEach(function (el) { el.innerHTML = t(el.dataset.t); });
    document.querySelectorAll('[data-t-alt]').forEach(function (el) { el.alt = t(el.dataset.tAlt); });
    document.querySelectorAll('[data-t-nome]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.tNome)); });
  }

  function lerRecorde(nome) {
    var valor = parseInt(ler(nome + '-best'), 10);
    return valor > 0 ? valor : 0;
  }
  function guardarRecorde(nome, valor) { guardar(nome + '-best', String(valor)); }

  /* O toque e a tecla Enter no botão de voltar não podem virar uma jogada. */
  document.querySelectorAll('a.voltar').forEach(function (link) {
    ['pointerdown', 'keydown'].forEach(function (evento) {
      link.addEventListener(evento, function (e) { if (e.key !== 'Escape') e.stopPropagation(); });
    });
  });

  return { idioma: idioma, usar: usar, t: t, lerRecorde: lerRecorde, guardarRecorde: guardarRecorde };
})();
