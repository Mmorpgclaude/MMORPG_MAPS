# Tumba do Sacerdote — prompt da folha de peças (sarcófago e peças do sacerdote)

O Ricardo gera a imagem, o Claude recorta as peças e coloca no mapa. Regras: **sem animais** (nem cabeças de animal nas
estátuas), **sem ossos, sem raízes**; as peças ficam na beirada ou no fundo das salas; o jogo é plano.

## Prompt (1536 × 1024)

> Folha de sprites em pixel art para um RPG 2D visto de cima em 3/4 (top-down levemente inclinado), no mesmo estilo e escala
> de um templo de arenito dentro de uma pirâmide. Tema: **a tumba de um sumo-sacerdote do deserto**.
> Luz vinda do alto à esquerda, sombras curtas. Paleta: arenito (#7a5a3c, #a8804e, #c8a46a, #dcbc84), ouro (#a07820, #d4a838,
> #f0d070), turquesa e lápis-lazúli nos relevos (#2a8a80, #5cb4a8, #2a3a8a, #4a64b4), madeira escura (#3a2414, #6a4628),
> sombra (#3a2814). Contorno escuro de 1 px, sombreamento detalhado, sem anti-aliasing borrado.
> **Cada objeto desenhado sozinho, separado e bem afastado dos outros, sobre fundo cinza-escuro liso, sem chão, areia ou
> sombra grande embaixo.** **Nenhuma chama com brilho ou halo desenhado em volta.** **Nenhum animal, cabeça de animal, osso,
> crânio ou raiz.**
> Objetos:
> - **Sarcófago do sacerdote** deitado, de pedra, com a **tampa dourada** esculpida com o rosto e os braços cruzados do
>   sacerdote, sobre um estrado baixo (cerca de 3 tiles de largura e 5 de comprimento), visto de cima em 3/4;
> - o **mesmo sarcófago com a tampa aberta e caída ao lado** (vazio por dentro, só escuro);
> - **sarcófago de pé**, dourado, encostado na parede (cerca de 2 tiles de largura e 4 de altura), inteiro e um rachado;
> - **dois vasos canópicos** com tampas de cabeças humanas (sem animais);
> - **mesa de oferendas** de pedra com taças de ouro, pães e flores secas;
> - **incensário** de bronze alto (aceso, sem fumaça desenhada).

## Como o Claude usa

- **Sarcófago deitado (tampa fechada)**: na Câmara Funerária, na frente do altar, no fim do tapete.
- **Sarcófago aberto**: no Salão dos Sarcófagos (área de caça), na beirada.
- **Sarcófagos de pé**: encostados nas paredes da Câmara Funerária e do Salão dos Sarcófagos.
- **Vasos canópicos, mesa de oferendas e incensários**: dos lados do sarcófago e na Sala das Oferendas.
- Guardar a imagem em `Mapa_TumbaSacerdote/Assets_Tumba/folha_tumba.png`.
