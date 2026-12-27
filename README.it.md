<div align="center">

<a href="https://dannialima.github.io/dannia-game-corner/?lang=it"><img src="assets/img/compartilhar/inicio.jpg" alt="Dannia Game Corner: la mascotte di Dannia con un caffè in mano e le anteprime dei sei giochi" width="100%"></a>

<p><a href="README.md">English</a> · <b>Italiano</b> · <a href="README.pt-BR.md">Português</a></p>

<h3>Sei giochini per il browser con la mia mascotte, un caffè e tanto blu.</h3>

<a href="https://dannialima.github.io/dannia-game-corner/?lang=it"><img src="https://img.shields.io/badge/Gioca%20ora-3B66E5?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Gioca ora"></a>
<br><br>
<img src="https://img.shields.io/badge/HTML-22398A?style=for-the-badge&logo=html5&logoColor=white" alt="HTML">
<img src="https://img.shields.io/badge/CSS-22398A?style=for-the-badge&logo=css&logoColor=white" alt="CSS">
<img src="https://img.shields.io/badge/JavaScript-22398A?style=for-the-badge&logo=javascript&logoColor=white" alt="JavaScript">
<img src="https://img.shields.io/badge/GitHub%20Pages-22398A?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages">

</div>

Questo è il mio angolo dei giochi sul web. Ogni gioco è la mia versione di un classico, con la mia mascotte come protagonista. Apri il link e giochi, dal telefono o dal computer: niente da installare, nessuna registrazione, niente pubblicità.

## 🎮 I giochi

<table>
<tr>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/dannia-catch.html?lang=it"><img src="assets/img/jogos/dannia-catch.webp" alt="Dannia Catch" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/dannia-catch.html?lang=it"><b>Dannia Catch</b></a><br><sub>Prendi i caffè, schiva le bombe e riempi la barra TURBO per raddoppiare i punti.</sub></td>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/dannia-adventure.html?lang=it"><img src="assets/img/jogos/dannia-adventure.webp" alt="Dannia Adventure" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/dannia-adventure.html?lang=it"><b>Dannia Adventure</b></a><br><sub>Un platform in 3 livelli: corri, fai il doppio salto, raccogli monete e arriva alla bandiera.</sub></td>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/flappy-dannia.html?lang=it"><img src="assets/img/jogos/flappy-dannia.webp" alt="Flappy Dannia" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/flappy-dannia.html?lang=it"><b>Flappy Dannia</b></a><br><sub>Tocca per volare tra i tubi. Il caffè dorato vale punti extra.</sub></td>
</tr>
<tr>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/memoria-da-dannia.html?lang=it"><img src="assets/img/jogos/memoria-da-dannia.webp" alt="Memória da Dannia" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/memoria-da-dannia.html?lang=it"><b>Memória da Dannia</b></a><br><sub>Trova le coppie con le espressioni della mascotte, in tre livelli di difficoltà.</sub></td>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/cobrinha-do-cafe.html?lang=it"><img src="assets/img/jogos/cobrinha-do-cafe.webp" alt="Cobrinha do Café" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/cobrinha-do-cafe.html?lang=it"><b>Cobrinha do Café</b></a><br><sub>Il classico snake: mangia i caffè e non sbattere contro i muri né contro la tua coda.</sub></td>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/acerta-o-bichinho.html?lang=it"><img src="assets/img/jogos/acerta-o-bichinho.webp" alt="Acerta o Bichinho" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/acerta-o-bichinho.html?lang=it"><b>Acerta o Bichinho</b></a><br><sub>Colpisci gli animaletti che spuntano dal giardino, ma mai la mascotte.</sub></td>
</tr>
</table>

## ✨ Cosa trovi

- **Tre lingue.** Italiano, portoghese e inglese. Il sito segue la lingua del browser e ricorda la tua scelta.
- **Record salvati.** Ogni gioco conserva il tuo miglior risultato sul tuo dispositivo.
- **Tocco, mouse e tastiera.** Lo stesso gioco funziona sul telefono e sul computer.
- **Privacy.** Niente cookie, niente pubblicità, nessun tracciamento delle visite. I font sono salvati nel progetto, quindi le pagine non caricano file da altri siti.
- **Meno animazioni.** Se il tuo sistema chiede di ridurre il movimento, le pagine limitano quelle decorative.

## 🛠️ Come è fatto

| Cosa | Come | Perché |
| --- | --- | --- |
| **Pagine** | HTML, CSS e JavaScript semplici | Il sito è piccolo, quindi non servono framework né build |
| **Disegno** | `canvas` in Adventure, Flappy e Cobrinha; HTML, CSS e SVG negli altri | Da una parte movimento continuo, dall'altra carte e pulsanti |
| **Suoni** | Web Audio API | Gli effetti sono generati dal codice, senza file audio da scaricare |
| **Record e lingua** | `localStorage` | Restano nel browser, senza server né account |
| **Immagini** | WebP, in un'unica cartella condivisa | I sei giochi usano le stesse immagini della mascotte |
| **Pubblicazione** | GitHub Pages | Il sito è statico: i file di questo repository sono il sito |

## 📁 Struttura

```text
dannia-game-corner
├── index.html                pagina iniziale, con i sei giochi
├── privacidade.html          privacy e note legali
├── dannia-catch.html         ogni gioco ha la sua pagina
├── dannia-adventure.html
├── flappy-dannia.html
├── memoria-da-dannia.html
├── cobrinha-do-cafe.html
├── acerta-o-bichinho.html
├── pt, en                    anteprime dei link in portoghese e inglese
└── assets
    ├── js
    │   ├── idiomas.js        iniziale e privacy: testi e scelta della lingua
    │   └── jogos.js          in comune tra i giochi: lingua, record e pulsante per tornare
    ├── img
    │   ├── mascote           la mascotte, in 8 pose
    │   ├── jogos             immagini dei giochi usate nella pagina iniziale
    │   ├── compartilhar      anteprime per i link condivisi
    │   └── favicon.png       icona della scheda
    └── fontes                font e relative licenze
```

Ogni gioco tiene regole, disegni e testi nel proprio file. Quello che si ripete in tutti sta in `jogos.js`: una correzione lì arriva a tutti e sei.

## 💻 Aprilo sul tuo computer

Non c'è niente da installare. Clona il repository e apri `index.html` nel browser:

```bash
git clone https://github.com/DanniaLima/dannia-game-corner.git
```

Per vedere un'altra lingua, usa il selettore nella pagina iniziale o aggiungi `?lang=it`, `?lang=pt` o `?lang=en` all'indirizzo.

## ➕ Aggiungere un gioco

1. Crea la pagina del gioco nella cartella principale, per esempio `nuovo-gioco.html`.
2. Carica `assets/js/jogos.js` e passa i testi nelle tre lingue a `Dannia.usar({ pt, it, en })`.
3. Metti un'immagine del gioco (720 × 450, WebP) in `assets/img/jogos` e l'anteprima (1200 × 630, JPG) in `assets/img/compartilhar`.
4. Copia una delle schede in `index.html`, cambia link, immagine e nome, e aggiungi la descrizione in `assets/js/idiomas.js` nelle tre lingue.

## 📄 Crediti e uso

I font sono open source: Luckiest Guy (Apache 2.0) e Outfit, Baloo 2, Fredoka, Nunito e Space Grotesk (SIL Open Font License). Ogni licenza è in `assets/fontes`.

Il codice si può leggere e studiare liberamente. **La mascotte è esclusa:** fa parte del mio marchio e non può essere usata, copiata o modificata senza la mia autorizzazione.

## 👋 Chi sono

Sono Dannia Lima, junior web developer in Italia, e studio Artificial Intelligence Developer & Data Analyst all'ITS Mario Volpato. Se i giochi ti sono piaciuti o vuoi parlare di un progetto, scrivimi:

<p align="center">
<a href="https://dannialima.netlify.app/"><img src="https://img.shields.io/badge/Portfolio-3B66E5?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio"></a>
<a href="https://www.linkedin.com/in/dannialima/"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge" alt="LinkedIn"></a>
<a href="https://dannia-tech-corner.vercel.app/"><img src="https://img.shields.io/badge/Tech%20Corner-0EA5E9?style=for-the-badge" alt="Tech Corner"></a>
<a href="https://dannia-bio.vercel.app/"><img src="https://img.shields.io/badge/Bio-22398A?style=for-the-badge" alt="Bio"></a>
<a href="https://www.instagram.com/dannia_lima_/"><img src="https://img.shields.io/badge/Instagram-22398A?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram"></a>
</p>

<p align="center"><i>Fatto con 💙 e caffè da Dannia Lima</i></p>
