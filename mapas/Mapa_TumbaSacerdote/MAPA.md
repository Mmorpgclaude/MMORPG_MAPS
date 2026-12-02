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
- **Efeitos:** `fx_tb.gd` (o mesmo do interior da pirâmide): poeira, areia do teto, braseiros, tochas e o raio de luz.
- **Sem animais.**

## Entrada e saída

- **Entra:** pelo vão escuro da tumba do leste do Pátio das Tumbas, no Planalto (`tp`), tiles (43-45, 55) de lá (campo
  `doors`). Chega aqui em **(85, 134)**, na Escadaria.
- **Sai:** pela **borda sul, colunas 81-88**: `{k:'edge', m:'tp', x:712, y:936}` — volta para o Planalto, no tile (44, 58),
  na frente da tumba.

## Áreas (zonas)

| # | Zona | Onde (tiles) | O que tem |
|---|---|---|---|
| 1 | Escadaria | x 78-92, y 124-139 | os degraus (no `ov`) e dois braseiros |
| 2 | Sala das Oferendas | x 62-108, y 92-123 | tapete de mosaico, dois reis de guarda, quatro braseiros, jarros, mercadorias e um baú |
| 3 | Câmara dos Vasos, **caça** | x 6-54, y 80-122 | **fileiras de jarros** nas paredes de cima e de baixo, tapete no meio |
| 4 | Câmara dos Ritos, **caça** | x 116-164, y 80-122 | obeliscos nos cantos, braseiros, blocos caídos, tapete no meio |
| 5 | Câmara Funerária | x 52-118, y 8-58 | o **altar do sacerdote** (1,6 vez maior) na parede do fundo com o raio de luz, reis dos lados, um **tapete comprido** até ele, braseiros, **oferendas de ouro** no chão; o meio livre, **pronta para um chefão** |
| 6 | Galeria dos Escribas, **caça** | x 6-46, y 8-34 | obeliscos com hieróglifos, **pergaminhos e tábuas** no chão (no `ov`), tapete |
| 7 | Galeria dos Sacerdotes, **caça** | x 124-164, y 8-34 | **estátuas de reis em fila** na parede de cima, jarros e baús, tapete |

Corredores largos ligam tudo (Oferendas ↔ Vasos e Ritos; Oferendas ↔ Funerária; Vasos ↔ Escribas e Ritos ↔ Sacerdotes;
Escribas e Sacerdotes ↔ Funerária): dá para dar a volta sem voltar à entrada. Em todas as salas, **colunas encostadas** nas
paredes (nunca na boca dos corredores) e tochas; areia escorrendo do teto e poeira dourada.

## Chefão (para quem integrar)

- **Onde nasce:** no meio da Câmara Funerária, tile **(85, 34)**.

## Arte

Peças da folha do Planalto (`tp_king`, `tp_king_broken`, `tp_brazier`, `tp_obelisk`, `tp_column`, `tp_column_broken`,
`tp_altar`, `tp_block1/2/3`), tochas e baú das Cisternas (`ci_torch1/2`, `ci_chest`) e do kit `jar`, `jar_broken`, `goods`
(`banner` e `firepit` vêm junto, não usados).
