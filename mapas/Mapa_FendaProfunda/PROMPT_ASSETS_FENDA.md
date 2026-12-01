# Fenda Profunda — prompt da folha de peças

O Ricardo gera a imagem, o Claude recorta as peças (~1/4, 128 cores) e coloca no mapa. Regras: **sem animais, sem ossos,
sem raízes**, pouca poluição (peças na beirada; o meio dos salões de caça fica livre), o jogo é plano.

## Prompt (1536 × 1024)

> Folha de sprites em pixel art para um RPG 2D visto de cima em 3/4 (top-down levemente inclinado), no mesmo estilo e escala
> de uma caverna de cristal. Tema: **um abismo profundo de rocha cinza-azulada, com ruínas de uma civilização antiga
> esquecida e cristais azuis que brilham**.
> Luz vinda do alto à esquerda, sombras curtas. Paleta: rocha cinza-azulada (#2a2c36, #464a5a, #646a7c, #868c9c), cristal
> (#1e3c5a, #3c82b4, #6ec8e6, #dcfaff), pedra antiga clara (#8a8a90, #aeb0b6), símbolos brilhando (#6ec8e6, #dcfaff).
> Contorno escuro de 1 px, sombreamento detalhado, sem anti-aliasing borrado.
> **Cada objeto desenhado sozinho, separado e bem afastado dos outros, sobre fundo cinza-escuro liso, sem chão, areia ou
> sombra grande embaixo.** **Nenhum brilho ou halo desenhado em volta dos objetos** (o jogo faz o brilho). **Nenhum animal,
> osso, crânio ou raiz.**
> Objetos:
> - **Cristal gigante**: um aglomerado enorme de cristais azuis brotando de uma base de rocha, o maior no meio (cerca de
>   5 tiles de largura e 7 de altura), de frente;
> - **Pedras com símbolos**: 3 monólitos de pedra antiga, de tamanhos diferentes, com runas entalhadas (as runas na cor do
>   cristal), um deles rachado;
> - **Escada quebrada**: um lance curto de degraus de pedra antiga que sobe e termina no nada, quebrado no topo, de lado
>   (cerca de 4 tiles de largura e 3 de altura);
> - **Portal antigo apagado**: um arco de pedra antiga com runas, o vão vazio e escuro, de frente (cerca de 5 tiles de
>   largura e 5 de altura);
> - **Pedras flutuantes**: 4 pedras pequenas de rocha cinza-azulada com um pouco de cristal, de formatos diferentes (meio
>   tile a 1 tile), cada uma sozinha, sem sombra embaixo;
> - **Pilar de cristal**: uma coluna de cristal azul fina e alta saindo do chão (1 tile de largura e 3 de altura).

## Como o Claude usa

- **Cristal gigante**: no meio do selo do Coração do Abismo, no lugar dos dois cristais juntos; os raios saem dele.
- **Pedras flutuantes**: em volta do cristal gigante, subindo e descendo devagar (o movimento é feito no código).
- **Portal apagado**: na parede do fundo do Coração do Abismo.
- **Pedras com símbolos e escada quebrada**: na beirada dos salões de caça e no Salão da Descida, perto do abismo.
- **Pilares de cristal**: no Salão de Cristal e no Salão Azul, colados na parede.
- Guardar a imagem em `Mapa_FendaProfunda/Assets_Fenda/folha_fenda.png`.
