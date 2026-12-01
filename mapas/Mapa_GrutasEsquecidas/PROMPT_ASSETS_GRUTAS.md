# Grutas Esquecidas — prompt de assets

O mesmo caminho das Cisternas: o Ricardo gera a imagem, o Claude recorta as peças (reduz a ~1/3, 128 cores) e coloca no
mapa. Regras: **sem animais, sem raízes**, pouca poluição (as peças ficam encostadas nas paredes; o meio dos salões de caça
fica livre), o jogo é plano.

## Prompt: folha de peças (1536 × 1024)

> Folha de sprites em pixel art para um RPG 2D visto de cima em 3/4 (top-down levemente inclinado), no mesmo estilo e
> escala de cisternas antigas de arenito no deserto. Tema: **grutas naturais esquecidas embaixo de uma cidade do deserto**:
> rocha de terra escura, cristais azulados, restos de uma mineração antiga e um santuário perdido, iluminados por tochas.
> Luz vinda do alto à esquerda, sombras curtas. Paleta: rocha (#3a2a20, #5a4232, #7a5a44, #96705a), madeira velha
> (#3a2414, #6a4628, #8a6038), ferro enferrujado (#2a2420, #4a3e34, #7a5a3a), cristal (#1e3c5a, #3c82b4, #6ec8e6, #dcfaff).
> Contorno escuro de 1 px, sombreamento detalhado, sem anti-aliasing borrado.
> **Cada objeto desenhado sozinho, separado e bem afastado dos outros, sobre fundo cinza-escuro liso, sem chão, areia ou
> sombra grande embaixo.** **Nenhuma chama com brilho ou halo desenhado em volta.** **Nenhum animal, osso, crânio ou raiz.**
> Objetos:
> - **Estalagmites** finas de rocha escura, em grupo de 2 ou 3 (3 variações, de 1 a 3 tiles de altura);
> - **Estalactites** penduradas, vistas de frente, como a borda de uma parede de caverna (2 tiras largas, cerca de 4 tiles);
> - **Cristais azulados** grandes brotando da rocha (2 tamanhos) e um aglomerado pequeno;
> - **Santuário antigo**: um altar de pedra baixo com relevos gastos e uma tigela de oferendas, de frente (cerca de 4 tiles
>   de largura), e dois pequenos obeliscos quebrados para ladear o altar;
> - **Mineração antiga**: carrinho de mina tombado, um pedaço de trilho quebrado, escora de madeira (dois postes e uma viga)
>   inteira e uma quebrada, lampião de mineiro pendurado num gancho, pilha de pedras de minério.

## Como o Claude usa

- **Estalactites e estalagmites** no Salão das Estalactites, no lugar das que hoje são desenhadas no código, só nas paredes.
- **Cristais** no Salão do Sudeste, encostados nas paredes, com o brilho que já existe.
- **Santuário** na Câmara Funda, atrás da estátua quebrada, pronto para um chefão.
- **Mineração** no Salão Oeste (junto do desabamento) e no Corredor Estreito, no lugar das escoras desenhadas hoje.
- Guardar a imagem em `Mapa_GrutasEsquecidas/Assets_Grutas/folha_grutas.png`.
