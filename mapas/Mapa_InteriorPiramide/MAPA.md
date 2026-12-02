# Interior da Grande Pirâmide — id proposto `gp` (masmorra, lugar de dentro)

- **Nome:** Interior da Grande Pirâmide
- **Id:** `gp` (não está na lista dos ids usados)
- **Tipo:** masmorra (lugar de dentro) dentro da **Grande Pirâmide** do **Planalto das Três Pirâmides** (`tp`); aparece só
  como ícone no Mapa do Mundo.
- **Tamanho:** 120 × 108 tiles (o `preview.py` dá "AVISO tamanho": esperado em lugar de dentro).
- **Gerador:** `interior_piramide.js`, função `pyramidInterior()`, gerado por `visualizador_ferramentas/gera_piramide.py`
  a partir do molde das cavernas (`gera_cavernas.py`), com lajes de arenito. Como é uma construção, a planta é refeita em
  **retângulos** no `PRE`, **no padrão da referência do Ricardo** (`Assets_Interior/referencia_interior.png`; a imagem não é
  copiada): um templo simétrico.
- **Chão:** `gp_floor.gdshader`. Conferido no Godot 4.7.2: **99,9999 %** dos pixels com diferença ≤ 2, PSNR **74,9 dB**.
- **Efeitos:** `fx_gp.gd` (o `fx_ts.gd` do Templo Soterrado): poeira, areia escorrendo do teto, fogo dos braseiros
  (`fx.fire`), tochas de parede (`fx.lamp`) e o raio de luz sobre o altar do faraó (`fx.beam`).
- **Sem animais.** Salões de caça com o meio livre.

## Entrada e saída

- **Entra:** pelo **pé da escadaria** da Grande Pirâmide, no Planalto (`tp`), tiles (74-76, 34) de lá (campo `doors`).
  Chega aqui em **(60, 104)**, na Escadaria de Entrada.
- **Sai:** pela **borda sul, colunas 56-63**: `{k:'edge', m:'tp', x:1208, y:600}` — volta para o Planalto, no tile (75, 37),
  na praça na frente da pirâmide.

## Áreas (zonas)

| # | Zona | Onde (tiles) | O que tem |
|---|---|---|---|
| 1 | Escadaria de Entrada | x 54-66, y 100-107 | os degraus (no `ov`), dois **reis de guarda**, estandartes e braseiros |
| 2 | Nave dos Reis | x 46-74, y 26-99 | o **tapete de mosaico** comprido no meio (losangos ouro e azul-ardósia, no `ov`; anda-se por cima), **fileiras de colunas** dos dois lados e braseiros; o meio largo e livre |
| 3 | Trono do Faraó | x 42-78, y 6-25 | o **estrado com a escadinha** (no `ov`) e o **faraó colossal** no alto (o rei da folha em tamanho grande, colisão 5 × 3), com o raio de luz; estandartes, braseiros e colunas |
| 4-7 | Câmara das Oferendas, Salão dos Escribas, Câmara dos Tesouros, Salão dos Sarcófagos (oeste, de cima para baixo), **caça** | x 4-32 | |
| 8-11 | Salão das Colunas, Câmara dos Jarros, Câmara das Joias, Salão dos Guardiões (leste, de cima para baixo), **caça** | x 88-116 | |

As **oito câmaras** (faixas y 8-26, 32-50, 56-74, 80-98): um **tapete de mosaico** no meio (anda-se por cima), colunas nos
cantos, um braseiro, duas tochas de parede, e jarros, baús e mercadorias encostados nas paredes; o meio fica livre para
caçar. Cada câmara liga à nave por um corredor com **colunas guardando a boca**, e às câmaras de cima e de baixo por
corredores curtos. Nas paredes, **blocos de arenito com um friso turquesa e ouro** (no `ov`). Em volta de todas as salas e corredores corre um
**muro de blocos** (no `ov`, pedido do Ricardo, para parecer uma barreira): o topo do muro em volta de tudo, a face com o friso
no lado norte e a face da frente no lado sul; fora dos muros é escuro. O muro cobre a borda do chão (uns 6 px), onde o
shader ondula a borda.

### Temas das câmaras (só na beirada)

| Câmara | Tema |
|---|---|
| Câmara dos Tesouros (oeste, 3ª) | **moedas de ouro** espalhadas junto das paredes (no `ov`) e **baús abertos** |
| Câmara das Joias (leste, 3ª) | moedas e **joias coloridas** junto das paredes, baús abertos |
| Câmara dos Jarros (leste, 2ª) | **fileiras de jarros** nas paredes de cima e de baixo |
| Salão das Colunas (leste, 1ª) | **mais colunas** (algumas quebradas) nas paredes e **blocos do teto** caídos |
| Salão dos Escribas (oeste, 2ª) | **pergaminhos e tábuas** espalhados no chão junto das paredes (no `ov`) e dois obeliscos |
| Salão dos Sarcófagos (oeste, 4ª) | **blocos caídos** e **poeira grossa** de areia nos cantos (no `ov`) |
| Salão dos Guardiões (leste, 4ª) | **estátuas de reis em fila** na parede de cima |

Também: **areia escorrendo** de frestas do teto em quatro câmaras (`fx.sand`), **poeira dourada** flutuando na nave
(`fx.dust`), o **raio de luz** caindo em quatro pontos do tapete da nave (`fx.beam`, com luz) e **hieróglifos** na face de
todos os muros, embaixo do friso (no `ov`).

## Chefão (para quem integrar)

- **Onde nasce:** na frente do trono, no alto da escadinha, tile **(60, 20)**.

## Destinos sugeridos para o teleporte

- **Escadaria de Entrada:** (60, 102)
- **Nave dos Reis:** (60, 60)

## Arte

Peças da folha do Planalto (`tp_king`, `tp_king_broken`, `tp_brazier`, `tp_column`, `tp_column_broken`, `tp_block1/2/3`),
as tochas de parede e o baú das Cisternas (`ci_torch1/2`, `ci_chest`) e do kit `jar`, `jar_broken`, `goods`, `banner`
(`firepit` vem do molde). O faraó do trono é o `tp_king` desenhado 1,9 vez maior. Um **trono com o faraó sentado**, um
**sarcófago** e estátuas de deuses (sem cabeça de animal) pedem uma folha nova.
