# Tumba do Sacerdote — id proposto `tb` (masmorra, lugar de dentro)

- **Nome:** Tumba do Sacerdote
- **Id:** `tb` (não está na lista dos ids usados)
- **Tipo:** masmorra (lugar de dentro), atrás da **tumba do leste do Pátio das Tumbas**, no **Planalto das Três
  Pirâmides** (`tp`); aparece só como ícone no Mapa do Mundo.
- **Tamanho:** **170 × 140 tiles** (grande, pedido do Ricardo; eixo no x 85; o gerador troca as colunas fixas da saída do molde, 56-63, pelas do eixo, 81-88) (o `preview.py` dá "AVISO tamanho": esperado em lugar de dentro).
- **Gerador:** `tumba_sacerdote.js`, função `priestTomb()`, gerado por `visualizador_ferramentas/gera_tumba.py` a partir do
  molde das cavernas. **Mesmo padrão do Interior da Grande Pirâmide**: salas retas de lajes, muro de blocos em volta, friso
  turquesa e ouro, hieróglifos e tapetes de mosaico (esse código é lido do `gera_piramide.py`).
- **Chão:** `tb_floor.gdshader`. Conferido no Godot 4.7.2 (ver o comando de conferência).
- **Efeitos:** `fx_tb.gd`: poeira, areia do teto, fogo dos braseiros, raio de luz, névoa, reflexos na água e velas.
- **Sem animais.**

## Entrada e saída

- **Entra:** pelo vão escuro da tumba do leste do Pátio das Tumbas, no Planalto (`tp`), tiles (43-45, 55) de lá (campo
  `doors`). Chega aqui em **(85, 134)**, na Escadaria.
- **Sai:** pela **borda sul, colunas 81-88**: `{k:'edge', m:'tp', x:712, y:936}` — volta para o Planalto, no tile (44, 58),
  na frente da tumba.

## Áreas (zonas)

Planta simétrica (pedido do Ricardo: **8 áreas de caça com corredores médios**). No eixo (x 85): a Escadaria, a Sala das
Oferendas e a Câmara Funerária; dos dois lados, quatro áreas de caça de 41 × 25 tiles cada (faixas y 8-32, 40-64, 72-96,
104-128). Todos os corredores têm **5 tiles** de largura: cada área liga ao eixo (as de cima à Câmara Funerária, as da 3ª
faixa ao corredor central, as de baixo à Sala das Oferendas) e às áreas de cima e de baixo.

| # | Zona | Onde (tiles) | O que tem |
|---|---|---|---|
| 1 | Escadaria | x 78-92, y 124-139 | os degraus (no `ov`) e dois braseiros |
| 2 | Sala das Oferendas | x 62-108, y 92-123 | tapete, dois reis de guarda, estandartes, braseiros, jarros, mercadorias e um baú |
| 3 | Câmara Funerária | x 58-112, y 8-56 | o **altar do sacerdote** (1,6 vez maior) com o raio de luz, reis dos lados, **tapete comprido** até ele, braseiros, **ouro** no chão; o meio livre, **pronta para um chefão** |
| 4 | Galeria dos Escribas, **caça** | x 6-46, y 8-32 | obeliscos nos cantos, **pergaminhos e tábuas** no chão |
| 5 | Câmara dos Vasos, **caça** | x 6-46, y 40-64 | **fileiras de jarros** nas paredes |
| 6 | Câmara dos Ritos, **caça** | x 6-46, y 72-96 | obeliscos e blocos caídos |
| 7 | Salão dos Guardiões, **caça** | x 6-46, y 104-128 | **estátuas de reis em fila** na parede de cima |
| 8 | Câmara das Joias, **caça** | x 124-164, y 8-32 | moedas e **joias** junto das paredes, baús |
| 9 | Câmara dos Tesouros, **caça** | x 124-164, y 40-64 | **moedas de ouro** junto das paredes, baús |
| 10 | Salão das Colunas, **caça** | x 124-164, y 72-96 | **mais colunas** (algumas quebradas) e blocos caídos |
| 11 | Salão dos Sarcófagos, **caça** | x 124-164, y 104-128 | blocos caídos e **poeira grossa** nos cantos |

Em cada área de caça: tapete de mosaico no meio, dois braseiros, um raio de luz do teto; o meio fica livre. Em todas as
salas, **colunas encostadas** nas paredes (nunca na boca dos corredores) e tochas; tochas nos corredores, areia escorrendo
do teto e poeira dourada.

## O que a diferencia da pirâmide (mesmas cores, pedido do Ricardo)

- **Tapetes de ondas** (ouro e azul) no lugar dos losangos.
- **Água ritual**: um **canal** atravessando a Câmara Funerária (y 44-46) com uma **ponte de arenito** no meio (x 82-88), e
  **piscinas sagradas** na parede de fora de quatro áreas de caça; **água parada e natural** (mais clara na beira, escura no meio, sem ondas), com brilhos discretos (`fx.glint`); a água bloqueia.
- **Névoa clara** saindo do chão em volta do altar e nos corredores (`fx.mist`).
- **Nichos** escavados na face dos muros, com um jarro e uma **vela acesa** dentro (`fx.crystal`).

- **Muro desabado** em duas áreas de caça (Câmara dos Vasos, a oeste, e Salão das Colunas, a leste): um rombo escuro no
  muro de fora (no `ov`), entulho espalhado e blocos caídos (bloqueiam); areia escorrendo do rombo; sem colunas nesse trecho.
  No Salão das Colunas, o muro de fora tem só o rombo, sem passagem.
- **Passagem para as Catacumbas do Sacerdote** (`cb`): no **muro de cima do Salão das Colunas**, um **portal** com a cabeça
  do faraó sobre o vão escuro, entre duas colunas (`tb_portal`, recortado da imagem do Ricardo,
  `Assets_Tumba/referencia_entrada_catacumbas.jpg`, em 0,6 e 128 cores; simétrico: a peça é refeita espelhando a metade direita em volta do eixo do rosto, então o rosto e as laterais ficam inteiros e iguais), com um **braseiro aceso** de cada lado. A porta são
  os tiles do vão, no pé da parede (133-134, 72), campo `doors`, chegando lá em (60, 145). Nada é posto na frente.
- **Teias** nos quatro cantos de todas as salas e **poeira grossa** acumulada nos cantos (no `ov`).

- **Peças da folha do sarcófago** (`Assets_Tumba/folha_tumba.png`, gerada pelo Ricardo com `PROMPT_ASSETS_TUMBA.md`;
  registro em `pecas_folha_tumba.json`): na Câmara Funerária, o **sarcófago do sacerdote** com a tampa dourada (`tb_sarc`) no
  fim do tapete, na frente do altar, com **vasos canópicos** (`tb_canopic1/2`) e **incensários acesos** (`tb_incense`) dos
  lados e **sarcófagos de pé** (`tb_sarc_up`) encostados na parede de cima; na Sala das Oferendas, **mesas de oferendas**
  (`tb_table`) e incensários; no Salão dos Sarcófagos, **sarcófagos abertos** (`tb_sarc_open`) na beirada e sarcófagos de pé
  na parede; vasos canópicos também na Câmara dos Vasos. Colisão no pé.

## Chefão (para quem integrar)

- **Onde nasce:** no meio da Câmara Funerária, tile **(85, 34)**.

## Arte

Peças da folha do Planalto (`tp_king`, `tp_king_broken`, `tp_brazier`, `tp_obelisk`, `tp_column`, `tp_column_broken`,
`tp_altar`, `tp_block1/2/3`), tochas e baú das Cisternas (`ci_torch1/2`, `ci_chest`) e do kit `jar`, `jar_broken`, `goods`
(`banner` e `firepit` vêm junto, não usados).
