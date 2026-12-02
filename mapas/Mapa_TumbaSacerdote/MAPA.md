# Tumba do Sacerdote — id proposto `tb` (masmorra, lugar de dentro)

- **Nome:** Tumba do Sacerdote
- **Id:** `tb` (não está na lista dos ids usados)
- **Tipo:** masmorra pequena (lugar de dentro), atrás da **tumba do leste do Pátio das Tumbas**, no **Planalto das Três
  Pirâmides** (`tp`); aparece só como ícone no Mapa do Mundo.
- **Tamanho:** 120 × 84 tiles (o `preview.py` dá "AVISO tamanho": esperado em lugar de dentro).
- **Gerador:** `tumba_sacerdote.js`, função `priestTomb()`, gerado por `visualizador_ferramentas/gera_tumba.py` a partir do
  molde das cavernas. **Mesmo padrão do Interior da Grande Pirâmide**: salas retas de lajes, muro de blocos em volta, friso
  turquesa e ouro, hieróglifos e tapetes de mosaico (esse código é lido do `gera_piramide.py`).
- **Chão:** `tb_floor.gdshader`. Conferido no Godot 4.7.2: **100 %** dos pixels com diferença ≤ 2, PSNR **93,1 dB**.
- **Efeitos:** `fx_tb.gd` (o mesmo do interior da pirâmide): poeira, areia do teto, braseiros, tochas e o raio de luz.
- **Sem animais.**

## Entrada e saída

- **Entra:** pelo vão escuro da tumba do leste do Pátio das Tumbas, no Planalto (`tp`), tiles (43-45, 55) de lá (campo
  `doors`). Chega aqui em **(60, 78)**, na Escadaria.
- **Sai:** pela **borda sul, colunas 56-63**: `{k:'edge', m:'tp', x:712, y:936}` — volta para o Planalto, no tile (44, 58),
  na frente da tumba.

## Áreas (zonas)

| # | Zona | Onde (tiles) | O que tem |
|---|---|---|---|
| 1 | Escadaria | x 55-65, y 71-83 | os degraus (no `ov`) e dois braseiros |
| 2 | Sala das Oferendas | x 44-76, y 52-70 | tapete de mosaico, colunas, dois reis de guarda, jarros, mercadorias e um baú |
| 3 | Câmara dos Vasos, **caça** | x 8-38, y 44-70 | **fileiras de jarros** nas paredes de cima e de baixo, tapete no meio |
| 4 | Câmara dos Ritos, **caça** | x 82-112, y 44-70 | quatro obeliscos nos cantos, braseiros, blocos caídos, tapete no meio |
| 5 | Câmara Funerária | x 36-84, y 8-36 | o **altar do sacerdote** na parede do fundo com o raio de luz, reis dos lados, colunas, braseiros, **oferendas de ouro** no chão; o meio livre, **pronta para um chefão** |

As câmaras dos lados também se ligam à Câmara Funerária por corredores (dá para circular sem voltar).

## Chefão (para quem integrar)

- **Onde nasce:** no meio da Câmara Funerária, tile **(60, 22)**.

## Arte

Peças da folha do Planalto (`tp_king`, `tp_king_broken`, `tp_brazier`, `tp_obelisk`, `tp_column`, `tp_column_broken`,
`tp_altar`, `tp_block1/2/3`), tochas e baú das Cisternas (`ci_torch1/2`, `ci_chest`) e do kit `jar`, `jar_broken`, `goods`
(`banner` e `firepit` vêm junto, não usados).
