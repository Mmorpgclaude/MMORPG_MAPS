# Cisternas da Cidade — prompt de assets

O mesmo caminho que deu certo no portal do Templo da Água: o Ricardo gera a imagem, o Claude recorta as peças (reduz a 1/3,
128 cores) e coloca no mapa. Regras: **sem animais**, pouca poluição (as peças ficam encostadas nas paredes ou na beira da
água; o meio das salas de caça fica livre), o jogo é plano (as pontes são vistas de cima, sem rampa).

## Prompt 1: folha de peças (1536 × 1024)

> Folha de sprites em pixel art para um RPG 2D visto de cima em 3/4 (top-down levemente inclinado), no mesmo estilo e
> escala de um templo antigo de arenito no deserto. Tema: **cisternas antigas embaixo de uma cidade do deserto**: pedra de
> arenito, água esverdeada escura, ferro enferrujado, luz de tochas.
> Luz vinda do alto à esquerda, sombras curtas. Paleta quente de arenito e pedra (#5a4232, #7a5a44, #9a7458, #b8906c,
> #d4ac84), ferro escuro (#2a2420, #4a3e34, #7a5a3a ferrugem), água (#1c3a3a, #2a5a54, #4a8a7a) e limo (#4a5a2a, #6a7a3a).
> Contorno escuro de 1 px, sombreamento detalhado, sem anti-aliasing borrado.
> **Cada objeto desenhado sozinho, separado e bem afastado dos outros, sobre fundo cinza-escuro liso, sem chão, areia ou
> sombra grande embaixo.** **Nenhuma chama com brilho ou halo desenhado em volta.** **Nenhum animal, osso ou crânio.**
> Objetos:
> - **Tocha de parede** num suporte de ferro, acesa (2 variações);
> - **Coluna** de arenito com **marca de água** (faixa de limo e manchas na metade de baixo): inteira e quebrada ao meio;
> - **Comporta** de ferro enferrujado com roda de manivela, encaixada num arco de pedra, de frente (cerca de 4 tiles de largura);
> - **Grade de ferro** num arco de pedra, fechando um canal, de frente;
> - **Boca de cano** de pedra na parede, simples, com um aro de bronze e um fio de água caindo;
> - **Ponte de pedra** reta e baixa, vista de cima (plana, sem rampa): uma na horizontal e uma na vertical, com mureta baixa
>   nos lados;
> - **Estátua da Deusa da Água**: mulher de pé, de túnica, segurando um jarro inclinado de onde cai água, num pedestal,
>   grande (cerca de 5 tiles de largura e 8 de altura), de frente;
> - **Raízes** pendendo da parede (2 tamanhos);
> - **Acampamento de exploradores**: caixote de madeira aberto, saco de dormir enrolado, lampião, picareta e pá encostadas.

## Prompt 2 (opcional): cena de referência

> Mesma visão, mesmo estilo e paleta: **o salão da Grande Cisterna** visto de cima em 3/4: um reservatório de água escura
> esverdeada no meio, atravessado por pontes de pedra planas em cruz, colunas de arenito com marca de água em volta,
> tochas nas paredes, feixes de luz caindo de grelhas no teto sobre a água. Sem animais, sem pessoas.

## Como o Claude usa

- As peças entram fiéis à imagem (recorte, 1/3, 128 cores), colisão só no pé; tochas, raízes e bocas de cano encostadas
  na parede; comportas e grades nos canais; as pontes no lugar das lajes desenhadas hoje.
- A estátua vai para o Coração da Cisterna (sala final), com a água caindo na nascente.
- A cena do Prompt 2 só serve de referência de cor e de luz para o chão e a água.
- Guardar as imagens em `Mapa_Cisternas/Assets_Cisternas/` (`folha_cisternas` e `referencia_grande_cisterna`).
