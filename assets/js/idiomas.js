/* Idiomas do site: italiano, português e inglês.
   Ordem de escolha: ?lang= no endereço, última escolha salva, idioma do navegador. */
(function () {
  var TEXTOS = {
    pt: {
      inicioTitulo: 'Dannia Game Corner',
      inicioDescricao: 'Seis joguinhos com a mascote da Dannia: café, plataforma, memória e muito mais. Grátis, direto no navegador, no celular ou no computador.',
      privacidadeTitulo: 'Privacidade | Dannia Game Corner',
      privacidadeDescricao: 'Quais dados o Dannia Game Corner trata, por quê e como falar comigo.',
      idioma: 'Idioma',
      pular: 'Pular para os jogos',
      rotulo: 'PAUSA PARA O CAFÉ',
      sub: 'Seis joguinhos com a minha mascote. Escolha um e jogue!',
      mascote: 'Mascote da Dannia segurando um café',
      jogos: 'Jogos',
      jogar: 'JOGAR',
      catch: 'Pegue os cafés, fuja das bombas e encha a barra do TURBO para ganhar pontos em dobro.',
      adventure: 'Corra, pule, pegue moedas e cafés, pise nos bichinhos e chegue à bandeira em 3 fases.',
      flappy: 'Toque para voar entre os canos e pegue o café dourado para ganhar pontos extras.',
      memoria: 'Vire as cartas e ache os pares das expressões da mascote.',
      cobrinha: 'Guie a mascote, coma os cafés e cresça sem bater nas paredes.',
      acerta: 'Acerte os bichinhos que sobem dos buracos, mas não acerte a mascote!',
      instagram: 'Instagram @dannia_lima_ (abre em outra aba)',
      portfolio: 'Portfólio',
      aviso: 'Sem cookies, sem anúncios e sem cadastro. O recorde e o idioma ficam só no seu aparelho.',
      legal: 'Privacidade e informações legais',
      voltar: 'Voltar aos jogos',
      erroTitulo: 'Página não encontrada | Dannia Game Corner',
      erroDescricao: 'Esta página não existe. Volte aos jogos do Dannia Game Corner.',
      erroRotulo: 'Erro 404: página não encontrada',
      erroSub: 'A mascote procurou tanto que ficou tonta, mas esta página não existe ou mudou de lugar.',
      erroMascote: 'Mascote da Dannia tonta, com estrelas em volta da cabeça'
    },
    it: {
      inicioTitulo: 'Dannia Game Corner',
      inicioDescricao: 'Sei giochini con la mascotte di Dannia: caffè, piattaforme, memory e altro. Gratis, nel browser, dal telefono o dal computer.',
      privacidadeTitulo: 'Privacy | Dannia Game Corner',
      privacidadeDescricao: 'Quali dati tratta Dannia Game Corner, perché e come contattarmi.',
      idioma: 'Lingua',
      pular: 'Vai ai giochi',
      rotulo: 'PAUSA CAFFÈ',
      sub: 'Sei giochini con la mia mascotte. Scegline uno e gioca!',
      mascote: 'La mascotte di Dannia con un caffè in mano',
      jogos: 'Giochi',
      jogar: 'GIOCA',
      catch: 'Prendi i caffè, schiva le bombe e riempi la barra TURBO per raddoppiare i punti.',
      adventure: 'Corri, salta, raccogli monete e caffè, schiaccia i mostriciattoli e arriva alla bandiera in 3 livelli.',
      flappy: 'Tocca per volare tra i tubi e prendi il caffè dorato per avere punti extra.',
      memoria: 'Gira le carte e trova le coppie con le espressioni della mascotte.',
      cobrinha: 'Guida la mascotte, mangia i caffè e cresci senza sbattere contro i muri.',
      acerta: 'Colpisci gli animaletti che spuntano dalle buche, ma non la mascotte!',
      instagram: 'Instagram @dannia_lima_ (si apre in un\'altra scheda)',
      portfolio: 'Portfolio',
      aviso: 'Niente cookie, niente pubblicità e nessuna registrazione. Il record e la lingua restano solo sul tuo dispositivo.',
      legal: 'Privacy e note legali',
      voltar: 'Torna ai giochi',
      erroTitulo: 'Pagina non trovata | Dannia Game Corner',
      erroDescricao: 'Questa pagina non esiste. Torna ai giochi di Dannia Game Corner.',
      erroRotulo: 'Errore 404: pagina non trovata',
      erroSub: 'La mascotte ha cercato così tanto che le gira la testa, ma questa pagina non esiste o è stata spostata.',
      erroMascote: 'La mascotte di Dannia stordita, con le stelline intorno alla testa'
    },
    en: {
      inicioTitulo: 'Dannia Game Corner',
      inicioDescricao: 'Six little games starring Dannia\'s mascot: coffee, platforms, memory and more. Free, right in your browser, on your phone or computer.',
      privacidadeTitulo: 'Privacy | Dannia Game Corner',
      privacidadeDescricao: 'What data Dannia Game Corner handles, why, and how to contact me.',
      idioma: 'Language',
      pular: 'Skip to the games',
      rotulo: 'COFFEE BREAK',
      sub: 'Six little games starring my mascot. Pick one and play!',
      mascote: 'Dannia\'s mascot holding a coffee',
      jogos: 'Games',
      jogar: 'PLAY',
      catch: 'Catch the coffees, dodge the bombs and fill the TURBO bar for double points.',
      adventure: 'Run, jump, grab coins and coffees, stomp on the critters and reach the flag in 3 levels.',
      flappy: 'Tap to fly between the pipes and grab the golden coffee for extra points.',
      memoria: 'Flip the cards and match the mascot\'s expressions.',
      cobrinha: 'Guide the mascot, eat the coffees and grow without hitting the walls.',
      acerta: 'Whack the critters that pop out of the holes, but don\'t hit the mascot!',
      instagram: 'Instagram @dannia_lima_ (opens in a new tab)',
      portfolio: 'Portfolio',
      aviso: 'No cookies, no ads and no sign-up. Your high score and language stay on your device.',
      legal: 'Privacy and legal information',
      voltar: 'Back to the games',
      erroTitulo: 'Page not found | Dannia Game Corner',
      erroDescricao: 'This page doesn\'t exist. Head back to the games at Dannia Game Corner.',
      erroRotulo: 'Error 404: page not found',
      erroSub: 'The mascot searched so hard she got dizzy, but this page doesn\'t exist or has moved.',
      erroMascote: 'Dannia\'s mascot looking dizzy, with stars around her head'
    }
  };
  var HTML_LANG = { it: 'it', pt: 'pt-BR', en: 'en' };
  var CHAVE = 'dannia-idioma';
  var pagina = document.body.dataset.pagina;
  var seletor = document.getElementById('idiomas');

  function mostrar(codigo) {
    var t = TEXTOS[codigo];
    document.documentElement.lang = HTML_LANG[codigo];
    document.title = t[pagina + 'Titulo'];
    document.querySelector('meta[name="description"]').setAttribute('content', t[pagina + 'Descricao']);
    document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t[el.dataset.t]; });
    document.querySelectorAll('[data-t-alt]').forEach(function (el) { el.alt = t[el.dataset.tAlt]; });
    document.querySelectorAll('[data-t-nome]').forEach(function (el) { el.setAttribute('aria-label', t[el.dataset.tNome]); });
    document.querySelectorAll('[data-texto]').forEach(function (el) { el.hidden = el.dataset.texto !== codigo; });
    seletor.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === codigo)); });
  }
  function salvar(codigo) { try { localStorage.setItem(CHAVE, codigo); } catch (e) {} }
  function salvo() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function valido(codigo) { return Object.prototype.hasOwnProperty.call(TEXTOS, codigo) ? codigo : null; }

  seletor.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () { salvar(b.dataset.lang); mostrar(b.dataset.lang); });
  });

  // Ano do rodapé: sempre o ano atual. Sem JavaScript, fica o que está escrito na página.
  document.querySelectorAll('[data-ano]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  var doEndereco = valido((new URLSearchParams(location.search).get('lang') || '').slice(0, 2).toLowerCase());
  if (doEndereco) salvar(doEndereco);
  mostrar(doEndereco || valido(salvo()) || valido((navigator.language || '').slice(0, 2).toLowerCase()) || 'it');
  seletor.hidden = false;
})();
