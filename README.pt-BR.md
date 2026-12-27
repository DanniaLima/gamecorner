<div align="center">

<a href="https://dannialima.github.io/dannia-game-corner/?lang=pt"><img src="assets/img/compartilhar/inicio.jpg" alt="Dannia Game Corner: a mascote da Dannia com um café na mão e miniaturas dos seis jogos" width="100%"></a>

<p><a href="README.md">English</a> · <a href="README.it.md">Italiano</a> · <b>Português</b></p>

<h3>Seis joguinhos de navegador com a minha mascote, um café e muito azul.</h3>

<a href="https://dannialima.github.io/dannia-game-corner/?lang=pt"><img src="https://img.shields.io/badge/Jogar%20agora-3B66E5?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Jogar agora"></a>
<br><br>
<img src="https://img.shields.io/badge/HTML-22398A?style=for-the-badge&logo=html5&logoColor=white" alt="HTML">
<img src="https://img.shields.io/badge/CSS-22398A?style=for-the-badge&logo=css&logoColor=white" alt="CSS">
<img src="https://img.shields.io/badge/JavaScript-22398A?style=for-the-badge&logo=javascript&logoColor=white" alt="JavaScript">
<img src="https://img.shields.io/badge/GitHub%20Pages-22398A?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages">

</div>

Este é o meu cantinho de jogos na web. Cada jogo é a minha versão de um clássico, com a minha mascote como personagem principal. É só abrir o link e jogar, no celular ou no computador: nada para instalar, sem cadastro e sem anúncios.

## 🎮 Os jogos

<table>
<tr>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/dannia-catch.html?lang=pt"><img src="assets/img/jogos/dannia-catch.webp" alt="Dannia Catch" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/dannia-catch.html?lang=pt"><b>Dannia Catch</b></a><br><sub>Pegue os cafés, fuja das bombas e encha a barra do TURBO para ganhar pontos em dobro.</sub></td>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/dannia-adventure.html?lang=pt"><img src="assets/img/jogos/dannia-adventure.webp" alt="Dannia Adventure" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/dannia-adventure.html?lang=pt"><b>Dannia Adventure</b></a><br><sub>Plataforma em 3 fases: corra, use o pulo duplo, pegue moedas e chegue à bandeira.</sub></td>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/flappy-dannia.html?lang=pt"><img src="assets/img/jogos/flappy-dannia.webp" alt="Flappy Dannia" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/flappy-dannia.html?lang=pt"><b>Flappy Dannia</b></a><br><sub>Toque para voar entre os canos. O café dourado vale pontos extras.</sub></td>
</tr>
<tr>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/memoria-da-dannia.html?lang=pt"><img src="assets/img/jogos/memoria-da-dannia.webp" alt="Memória da Dannia" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/memoria-da-dannia.html?lang=pt"><b>Memória da Dannia</b></a><br><sub>Ache os pares das expressões da mascote, em três níveis de dificuldade.</sub></td>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/cobrinha-do-cafe.html?lang=pt"><img src="assets/img/jogos/cobrinha-do-cafe.webp" alt="Cobrinha do Café" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/cobrinha-do-cafe.html?lang=pt"><b>Cobrinha do Café</b></a><br><sub>O jogo da cobrinha: coma os cafés e não bata na parede nem no próprio rabo.</sub></td>
<td width="33%" valign="top" align="center"><a href="https://dannialima.github.io/dannia-game-corner/acerta-o-bichinho.html?lang=pt"><img src="assets/img/jogos/acerta-o-bichinho.webp" alt="Acerta o Bichinho" width="100%"></a><br><a href="https://dannialima.github.io/dannia-game-corner/acerta-o-bichinho.html?lang=pt"><b>Acerta o Bichinho</b></a><br><sub>Acerte os bichinhos que saem do jardim, mas nunca a mascote.</sub></td>
</tr>
</table>

## ✨ O que você encontra

- **Três idiomas.** Italiano, português e inglês. O site segue o idioma do navegador e lembra a sua escolha.
- **Recorde salvo.** Cada jogo guarda o seu melhor resultado no seu próprio aparelho.
- **Toque, mouse e teclado.** O mesmo jogo funciona no celular e no computador.
- **Privacidade.** Sem cookies, sem anúncios e sem rastreamento de visitas. As fontes ficam no projeto, então as páginas não carregam arquivos de outros sites.
- **Menos animação.** Se o seu sistema pede menos movimento, as páginas reduzem as animações decorativas.

## 🛠️ Como é feito

| O quê | Como | Por quê |
| --- | --- | --- |
| **Páginas** | HTML, CSS e JavaScript puros | O site é pequeno, então não precisa de framework nem de build |
| **Desenho** | `canvas` no Adventure, no Flappy e na Cobrinha; HTML, CSS e SVG nos outros | De um lado, movimento o tempo todo; do outro, cartas e botões |
| **Sons** | Web Audio API | Os efeitos são gerados pelo código, sem arquivos de áudio para baixar |
| **Recorde e idioma** | `localStorage` | Ficam no navegador, sem servidor e sem conta |
| **Imagens** | WebP, em uma pasta comum | Os seis jogos usam as mesmas imagens da mascote |
| **Publicação** | GitHub Pages | O site é estático: os arquivos deste repositório são o site |

## 📁 Estrutura

```text
dannia-game-corner
├── index.html                página inicial, com os seis jogos
├── privacidade.html          privacidade e informações legais
├── dannia-catch.html         cada jogo tem a sua página
├── dannia-adventure.html
├── flappy-dannia.html
├── memoria-da-dannia.html
├── cobrinha-do-cafe.html
├── acerta-o-bichinho.html
├── pt, en                    prévia do link em português e em inglês
└── assets
    ├── js
    │   ├── idiomas.js        inicial e privacidade: textos e seletor de idioma
    │   └── jogos.js          comum aos jogos: idioma, recorde e botão de voltar
    ├── img
    │   ├── mascote           a mascote, em 8 poses
    │   ├── jogos             imagens dos jogos usadas na página inicial
    │   ├── compartilhar      imagens que aparecem ao compartilhar um link
    │   └── favicon.png       ícone da aba
    └── fontes                fontes e as licenças delas
```

Cada jogo guarda as regras, os desenhos e os textos no próprio arquivo. O que se repete em todos fica no `jogos.js`: uma correção ali chega aos seis.

## 💻 Abrir no seu computador

Não precisa instalar nada. Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/DanniaLima/dannia-game-corner.git
```

Para ver em outro idioma, use o seletor da página inicial ou coloque `?lang=it`, `?lang=pt` ou `?lang=en` no fim do endereço.

## ➕ Adicionar um jogo

1. Crie a página do jogo na pasta principal, por exemplo `novo-jogo.html`.
2. Carregue o `assets/js/jogos.js` e passe os textos nos três idiomas para `Dannia.usar({ pt, it, en })`.
3. Coloque uma imagem do jogo (720 × 450, WebP) em `assets/img/jogos` e a de compartilhamento (1200 × 630, JPG) em `assets/img/compartilhar`.
4. Copie um dos cartões do `index.html`, troque o link, a imagem e o nome, e coloque a descrição no `assets/js/idiomas.js` nos três idiomas.

## 📄 Créditos e uso

As fontes são de código aberto: Luckiest Guy (Apache 2.0) e Outfit, Baloo 2, Fredoka, Nunito e Space Grotesk (SIL Open Font License). Cada licença está em `assets/fontes`.

O código pode ser lido e estudado à vontade. **A mascote não está incluída:** ela faz parte da minha marca e não pode ser usada, copiada ou modificada sem a minha autorização.

## 👋 Quem sou eu

Sou a Dannia Lima, desenvolvedora web júnior na Itália, e estudo Artificial Intelligence Developer & Data Analyst no ITS Mario Volpato. Se gostou dos jogos ou quer conversar sobre um projeto, fale comigo:

<p align="center">
<a href="https://dannialima.netlify.app/"><img src="https://img.shields.io/badge/Portf%C3%B3lio-3B66E5?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfólio"></a>
<a href="https://www.linkedin.com/in/dannialima/"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge" alt="LinkedIn"></a>
<a href="https://dannia-tech-corner.vercel.app/"><img src="https://img.shields.io/badge/Tech%20Corner-0EA5E9?style=for-the-badge" alt="Tech Corner"></a>
<a href="https://dannia-bio.vercel.app/"><img src="https://img.shields.io/badge/Bio-22398A?style=for-the-badge" alt="Bio"></a>
<a href="https://www.instagram.com/dannia_lima_/"><img src="https://img.shields.io/badge/Instagram-22398A?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram"></a>
</p>

<p align="center"><i>Feito com 💙 e café por Dannia Lima</i></p>
