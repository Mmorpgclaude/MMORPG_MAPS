# Catacumbas do Sacerdote — id proposto `cb` (masmorra, lugar de dentro)

- **Nome:** Catacumbas do Sacerdote
- **Id:** `cb` (não está na lista dos ids usados)
- **Tipo:** masmorra (lugar de dentro), atrás do **portal no muro de cima do Salão das Colunas** da **Tumba do Sacerdote** (`tb`),
  no Planalto das Três Pirâmides; aparece só como ícone no Mapa do Mundo.
- **Tamanho:** 120 × 120 tiles (o `preview.py` dá "AVISO tamanho": esperado em lugar de dentro).
- **Gerador:** `catacumbas.js`, função `priestCatacombs()`, gerado por `visualizador_ferramentas/gera_catacumbas.py` (o
  mesmo padrão da Tumba do Sacerdote: lê o código das paredes, do muro e do friso da pirâmide).
- **Chão:** `cb_floor.gdshader` (lajes um pouco mais escuras). Conferido no Godot 4.7.2: **100 %** dos pixels com diferença
  ≤ 2, PSNR **82,4 dB**.
- **Efeitos:** `fx_cb.gd` (o da Tumba): fogo dos braseiros e incensários, raios de luz, névoa, reflexos, velas, poeira.
- **Sem animais**, sem ossos. Mais escuro e apertado que a tumba (`escuro` 0,75 no visualizador).

## Entrada e saída

- **Entra:** pelo **portal do faraó no muro de cima do Salão das Colunas**, na Tumba do Sacerdote (`tb`), tiles (133-134, 72) de lá
  (campo `doors`). Chega aqui em **(60, 115)**, na Entrada.
- **Sai:** pela **borda sul, colunas 56-63**: `{k:'edge', m:'tb', x:2136, y:1208}` — volta para a Tumba, no tile (133, 75),
  dentro do Salão das Colunas, logo abaixo do portal.

## Áreas (zonas)

| # | Zona | Onde (tiles) | O que tem |
|---|---|---|---|
| 1 | Entrada das Catacumbas | x 54-66, y 103-119 | os degraus (no `ov`) e dois incensários |
| 2 | Corredor dos Lóculos | x 58-62, y 20-103, e os corredores laterais (3 tiles) | as paredes cheias de **lóculos** (gavetas funerárias escavadas na rocha, em fileiras, no `ov`), com **velas** acesas em algumas; tochas; névoa |
| 3 | Cripta das Velas, **caça** | x 5-39, y 78-99 | uma fileira de **incensários acesos** na parede de baixo |
| 4 | Cripta dos Vasos, **caça** | x 5-39, y 50-71 | **vasos canópicos** e jarros em fila |
| 5 | Cripta Desabada, **caça** | x 5-39, y 22-43 | **blocos caídos** e areia escorrendo do teto |
| 6 | Cripta das Oferendas, **caça** | x 81-115, y 78-99 | **mesas de oferendas** e vasos canópicos |
| 7 | Cripta dos Selos, **caça** | x 81-115, y 50-71 | quatro obeliscos e um **selo em losango** dourado no chão (no `ov`; sem círculo) |
| 8 | Cripta Alagada, **caça** | x 81-115, y 22-43 | duas **piscinas** de água parada nos cantos (bloqueiam) |
| 9 | Cripta do Sacerdote Eterno | x 42-78, y 3-19 | o **sarcófago do sacerdote** no estrado, **sarcófagos abertos** dos lados, vasos canópicos, incensários, raio de luz e névoa; o meio livre, **pronta para um chefão** |

Em todas as criptas de caça: **sarcófagos de pé** em fila na parede de cima, dois braseiros, um raio de luz, **teias** nos
cantos; o meio fica livre. As criptas de cada lado se ligam entre si e ao corredor.

## Chefão (para quem integrar)

- **Onde nasce:** no meio da Cripta do Sacerdote Eterno, tile **(60, 13)**.

## Arte

Peças da folha do sarcófago da Tumba (`tb_sarc`, `tb_sarc_open`, `tb_sarc_up`, `tb_canopic1/2`, `tb_table`, `tb_incense`),
da folha do Planalto (`tp_brazier`, `tp_column`, `tp_column_broken`, `tp_obelisk`, `tp_block1/2/3`), tochas das Cisternas
(`ci_torch1/2`) e `jar` do kit (`firepit` vem do molde).
