# Interior da Grande Pirâmide — id proposto `gp` (masmorra, lugar de dentro)

- **Nome:** Interior da Grande Pirâmide
- **Id:** `gp` (não está na lista dos ids usados)
- **Tipo:** masmorra (lugar de dentro) dentro da **Grande Pirâmide** do **Planalto das Três Pirâmides** (`tp`); aparece só
  como ícone no Mapa do Mundo.
- **Tamanho:** 160 × 120 tiles (o `preview.py` dá "AVISO tamanho": esperado em lugar de dentro).
- **Gerador:** `interior_piramide.js`, função `pyramidInterior()`, gerado por `visualizador_ferramentas/gera_piramide.py`
  a partir do molde das cavernas (`gera_cavernas.py`), com as cores e as lajes do Templo Soterrado. Como é uma construção,
  a planta é refeita em **retângulos** (salas e corredores retos) no `PRE`.
- **Chão:** `gp_floor.gdshader`. Conferido no Godot 4.7.2: **100 %** dos pixels com diferença ≤ 2, PSNR **81,6 dB**.
- **Efeitos:** `fx_gp.gd` (o `fx_ts.gd` do Templo Soterrado): poeira, areia escorrendo do teto, fogo dos braseiros
  (`fx.fire`), tochas de parede (`fx.lamp`) e o raio de luz sobre o altar do faraó (`fx.beam`).
- **Sem animais.** Salões de caça com o meio livre.

## Entrada e saída

- **Entra:** pelo **pé da escadaria** da Grande Pirâmide, no Planalto (`tp`), tiles (74-76, 34) de lá (campo `doors`).
  Chega aqui em **(60, 115)**, no Corredor de Entrada.
- **Sai:** pela **borda sul, colunas 56-63**: `{k:'edge', m:'tp', x:1208, y:600}` — volta para o Planalto, no tile (75, 37),
  na praça na frente da pirâmide.

## Áreas (zonas)

| # | Zona | Onde (tiles) | O que tem |
|---|---|---|---|
| 1 | Corredor de Entrada | x 56-63, y 90-119 | corredor de lajes descendo da porta; tochas |
| 2 | Galeria dos Reis | x 52-68, y 62-92 | lajes; **estátuas de reis e braseiros acesos** alternados nas duas paredes; o meio largo e livre |
| 3 | Câmara das Oferendas, **caça** | x 6-38, y 64-86 | jarros de oferenda e um obelisco tombado na beirada |
| 4 | Salão dos Sarcófagos, **caça** | x 82-118, y 64-86 | **nichos funerários** escavados na parede do fundo (`tp_tomb`) e estátuas quebradas |
| 5 | Salão dos Escribas, **caça** | x 10-42, y 24-44 | obeliscos com hieróglifos e jarros na beirada |
| 6 | Salão das Colunas, **caça** | x 78-114, y 22-42 | colunas inteiras e quebradas na beirada e blocos caídos |
| 7 | Antecâmara | x 50-70, y 40-48 | dois obeliscos guardando a passagem para a Câmara do Faraó |
| 8 | Câmara do Faraó | x 40-80, y 8-24 | o **altar de ouro do faraó** na parede do fundo com um raio de luz, estátuas dos reis dos lados, braseiros, **moedas de ouro** no chão (no `ov`); o meio livre, **pronta para um chefão** |

Os salões de caça têm chão de arenito com areia acumulada junto das paredes; os corredores e as salas do eixo, lajes.
Nas paredes do eixo, **hieróglifos** gastos (no `ov`). Todos os salões são ligados (dá para circular sem voltar à entrada).

## Chefão (para quem integrar)

- **Onde nasce:** no meio da Câmara do Faraó, tile **(60, 17)**.

## Destinos sugeridos para o teleporte

- **Corredor de Entrada:** (60, 112)
- **Galeria dos Reis:** (60, 76)

## Arte

Peças da folha do Planalto (`tp_king`, `tp_king_broken`, `tp_brazier`, `tp_obelisk`, `tp_obelisk_fallen`, `tp_column`,
`tp_column_broken`, `tp_altar`, `tp_tomb`, `tp_block1/2/3`), as tochas de parede das Cisternas (`ci_torch1/2`) e jarros do
kit (`jar`, `jar_broken`; `firepit` vem do molde). Um **sarcófago** de verdade e peças de dentro da pirâmide (frisos,
estátuas de deuses sem cabeça de animal, baús) pedem uma folha nova.
