# Gruta do Arco Vermelho — prompt da folha de peças

O mesmo caminho das Cisternas e das Grutas Esquecidas: o Ricardo gera a imagem, o Claude recorta as peças (~1/4, 128
cores) e coloca no mapa. Regras: **sem animais, sem ossos, sem raízes**, pouca poluição (peças encostadas nas paredes; o
meio dos salões de caça fica livre), o jogo é plano. Cores próprias (arenito **vermelho**), para não repetir as Grutas.

## Prompt (1536 × 1024)

> Folha de sprites em pixel art para um RPG 2D visto de cima em 3/4 (top-down levemente inclinado), no mesmo estilo e
> escala de uma caverna de arenito no deserto. Tema: **gruta natural de arenito vermelho, esculpida pelo vento e pela
> água**, com camadas de rocha listradas, iluminada por tochas.
> Luz vinda do alto à esquerda, sombras curtas. Paleta: arenito vermelho (#5a2a1c, #8c3e28, #b4583a, #d27a52, #e8a07a),
> areia vermelha (#a85a3c, #c87a54), pedra escura (#2a1812, #3e2418), madeira velha (#3a2414, #6a4628, #8a6038), ferro
> (#2a2420, #4a3e34), luz de fogo só na chama (#f0a040, #ffd070). Contorno escuro de 1 px, sombreamento detalhado, sem
> anti-aliasing borrado.
> **Cada objeto desenhado sozinho, separado e bem afastado dos outros, sobre fundo cinza-escuro liso, sem chão, areia ou
> sombra grande embaixo.** **Nenhuma chama com brilho ou halo desenhado em volta.** **Nenhum animal, osso, crânio ou raiz.**
> Objetos:
> - **Formação de rocha** de arenito vermelho em camadas listradas, de costas retas para encostar na parede (3 tamanhos:
>   1, 2 e 3 tiles de altura);
> - **Coluna natural** fina, onde a estalactite encontrou a estalagmite, listrada (cerca de 1 tile de largura e 3 de altura);
> - **Arco de pedra natural** pequeno, esculpido pelo vento, vermelho e listrado (cerca de 4 tiles de largura e 3 de
>   altura), aberto no meio;
> - **O grande arco vermelho**: a face de uma parede de rocha listrada com uma **abertura escura em arco** no meio, com
>   degraus naturais de pedra descendo para o escuro (cerca de 8 tiles de largura e 5 de altura), de frente;
> - **Duna de areia vermelha** pequena, escorrendo de uma fenda da parede (2 variações);
> - **Tocha de parede** de ferro presa num suporte, acesa (2 variações);
> - **Acampamento de exploradores**: tenda pequena de lona, caixotes, rolo de corda, lampião, mapa aberto sobre um caixote.

## Como o Claude usa

- **Formações de rocha e colunas naturais**: na beirada dos 5 salões de caça (meio livre), no lugar das rochas do kit.
- **Arco natural pequeno**: um em cada salão grande, colado na parede.
- **Grande arco vermelho**: na Câmara do Fundo, no lugar da abertura pintada no código — é a passagem para o Lago
  Subterrâneo (a porta continua no vão).
- **Dunas de areia vermelha**: nos cantos, escorrendo das paredes.
- **Tochas**: nas paredes dos salões, no lugar dos postes do kit.
- **Acampamento**: na Entrada da Gruta.
- Guardar a imagem em `Mapa_GrutaArcoVermelho/Assets_Gruta/folha_gruta_arco.png`.
