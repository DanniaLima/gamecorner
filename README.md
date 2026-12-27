# Jogos da Dannia

Seis joguinhos de navegador com a minha mascote. Funcionam no celular e no computador, sem instalar nada.

**Jogar agora:** https://dannialima.github.io/jogos-dannia/

## Os jogos

| Jogo | O que fazer | Controles |
| --- | --- | --- |
| [Dannia Catch](https://dannialima.github.io/jogos-dannia/dannia-catch.html) | Pegar os cafés e fugir das bombas em 45 segundos | Arrastar o dedo, mouse ou setas ← → |
| [Dannia Adventure](https://dannialima.github.io/jogos-dannia/dannia-adventure.html) | Chegar à bandeira nas 3 fases | Setas e espaço, ou botões na tela |
| [Flappy Dannia](https://dannialima.github.io/jogos-dannia/flappy-dannia.html) | Voar entre os canos | Tocar, clicar ou espaço |
| [Memória da Dannia](https://dannialima.github.io/jogos-dannia/memoria-da-dannia.html) | Achar os pares, em 3 níveis | Tocar ou clicar nas cartas |
| [Cobrinha do Café](https://dannialima.github.io/jogos-dannia/cobrinha-do-cafe.html) | Comer os cafés sem bater nas paredes nem no próprio rabo | Setas, WASD, deslizar o dedo ou botões na tela |
| [Acerta o Bichinho](https://dannialima.github.io/jogos-dannia/acerta-o-bichinho.html) | Acertar os bichinhos e poupar a mascote | Tocar ou clicar |

## Como é feito

HTML, CSS e JavaScript puros, sem framework e sem build. Cada jogo é um arquivo HTML único, com as imagens embutidas. As fontes vêm do Google Fonts; sem internet, o jogo usa as fontes do aparelho.

O site é publicado pelo GitHub Pages a partir da branch `main`, pasta raiz. O arquivo `.nojekyll` faz o GitHub servir os arquivos como estão.

## Rodar no computador

Baixe o repositório e abra o `index.html` no navegador.

## Adicionar um jogo novo

1. Coloque o arquivo do jogo na raiz, com nome em minúsculas, sem acentos e com hífens. Exemplo: `meu-jogo.html`.
2. No `index.html`, copie um bloco `<a class="jogo">...</a>` inteiro e cole antes do `</div>` que fecha a lista.
3. No bloco novo, troque o `href`, o emoji, o título e a descrição.
4. Atualize o número de jogos no texto da página e nas descrições do topo do `index.html`.
5. Acrescente uma linha na tabela deste README.
6. Faça o commit na `main`. O site se atualiza sozinho em alguns minutos.

## Contato

Instagram: [@dannia_lima_](https://www.instagram.com/dannia_lima_/)
