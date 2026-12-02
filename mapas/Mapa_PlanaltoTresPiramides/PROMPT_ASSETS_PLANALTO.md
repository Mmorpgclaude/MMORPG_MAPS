# Planalto das Três Pirâmides — prompt da folha de peças

O Ricardo gera a imagem, o Claude recorta as peças (~1/3–1/4, 128 cores) e coloca no mapa. Regras: **sem animais, sem ossos,
sem raízes**, pouca poluição (o meio das áreas de caça fica livre), o jogo é plano, pedras pequenas bloqueiam.

## Prompt (1536 × 1024)

> Folha de sprites em pixel art para um RPG 2D visto de cima em 3/4 (top-down levemente inclinado), no mesmo estilo e escala
> de um deserto com ruínas de arenito. Tema: **um planalto no deserto com três pirâmides antigas, um vale de reis
> esquecidos**, sol forte.
> Luz vinda do alto à esquerda, sombras curtas. Paleta: arenito (#7a5a3c, #a8804e, #c8a46a, #dcbc84, #f0d8a8), pedra calcária
> clara (#b0a48c, #d6ccb4, #eee6d2), ouro gasto (#a07820, #d4a838, #f0d070), turquesa gasta nos relevos (#2a8a80, #5cb4a8),
> sombra (#3a2814). Contorno escuro de 1 px, sombreamento detalhado, sem anti-aliasing borrado.
> **Cada objeto desenhado sozinho, separado e bem afastado dos outros, sobre fundo cinza-escuro liso, sem chão, areia ou
> sombra grande embaixo.** **Nenhuma chama com brilho ou halo desenhado em volta.** **Nenhum animal, osso, crânio ou raiz.**
> Objetos:
> - **A Grande Pirâmide**: pirâmide de degraus de arenito, de frente, com uma **escadaria no meio** subindo até uma
>   **entrada escura** e o topo de ouro (cerca de 14 tiles de largura e 10 de altura);
> - **Pirâmide menor inteira** (cerca de 8 tiles de largura e 6 de altura), mesmo estilo, sem escadaria;
> - **Pirâmide menor desabada**: a mesma, com o topo e um lado caídos, blocos soltos em volta;
> - **Esfinge enterrada**: estátua enorme com corpo de leão e cabeça de rei, **meio enterrada na areia**, só a cabeça, o peito
>   e as patas da frente para fora (cerca de 8 tiles de largura e 5 de altura);
> - **Estátua de rei** de pé, de pedra calcária, braços cruzados no peito (cerca de 2 tiles de largura e 4 de altura), inteira
>   e uma quebrada;
> - **Obelisco** de arenito com hieróglifos, inteiro, e um **obelisco tombado** no chão;
> - **Entrada de tumba** escavada numa parede de areia, com moldura de pedra e porta escura (cerca de 4 tiles de largura);
> - **Altar do Sol**: altar de pedra com um **grande disco de ouro** em pé (cerca de 4 tiles de largura);
> - **Coluna de templo** com capitel de papiro, inteira e quebrada;
> - **Acampamento de arqueólogos**: tenda de lona, mesa com mapas e pergaminhos, caixotes, pás e picaretas, e um **guindaste
>   de madeira** levantando um bloco de pedra;
> - **Palmeira morta** e um **barco de madeira encalhado** na areia (para o oásis seco);
> - **Braseiro de pedra** alto (aceso, sem brilho em volta).

## Como o Claude usa

- **As três pirâmides**: a Grande no fundo da Avenida dos Reis (a entrada escura pode virar a porta de uma masmorra depois);
  a inteira e a desabada nos cantos do norte.
- **Esfinge**: ao lado da Avenida dos Reis. **Estátuas de reis, obeliscos e braseiros**: dos dois lados da Avenida.
- **Entradas de tumba**: nas paredes de areia do Pátio das Tumbas (área de caça; o meio fica livre).
- **Altar do Sol e colunas**: no Templo do Sol. **Acampamento**: perto da entrada.
- **Obeliscos tombados**: na beirada do Campo dos Obeliscos. **Palmeiras mortas e barco**: no Oásis Seco.
- Guardar a imagem em `Mapa_PlanaltoTresPiramides/Assets_Planalto/folha_planalto.png`.
