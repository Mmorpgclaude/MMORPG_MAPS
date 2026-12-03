# Catacumbas do Sacerdote — id proposto `cb` (masmorra, lugar de dentro)

- **Nome:** Catacumbas do Sacerdote
- **Id:** `cb` (não está na lista dos ids usados)
- **Tipo:** masmorra (lugar de dentro), atrás do **portal no muro de cima do Salão das Colunas** da **Tumba do Sacerdote** (`tb`),
  no Planalto das Três Pirâmides; aparece só como ícone no Mapa do Mundo.
- **Tamanho:** 120 × 150 tiles (aumentado para 10 áreas de caça) (o `preview.py` dá "AVISO tamanho": esperado em lugar de dentro).
- **Gerador:** `catacumbas.js`, função `priestCatacombs()`, gerado por `visualizador_ferramentas/gera_catacumbas.py` (o
  mesmo padrão da Tumba do Sacerdote: lê o código das paredes, do muro e do friso da pirâmide).
- **Chão:** `cb_floor.gdshader` (lajes um pouco mais escuras). Conferido no Godot 4.7.2: **100 %** dos pixels com diferença
  ≤ 2, PSNR **82,4 dB**.
- **Efeitos:** `fx_cb.gd` (o da Tumba): fogo dos braseiros e incensários, raios de luz, névoa, reflexos, velas, poeira.
- **Sem animais**, sem ossos. Mais escuro e apertado que a tumba (`escuro` 0,75 no visualizador).

## Entrada e saída

- **Entra:** pelo **portal do faraó no muro de cima do Salão das Colunas**, na Tumba do Sacerdote (`tb`), tiles (133-134, 72) de lá
  (campo `doors`). Chega aqui em **(60, 145)**, na Entrada.
- **Sai:** pela **borda sul, colunas 56-63**: `{k:'edge', m:'tb', x:2136, y:1208}` — volta para a Tumba, no tile (133, 75),
  dentro do Salão das Colunas, logo abaixo do portal.

## Áreas (zonas)

| # | Zona | Onde (tiles) | O que tem |
|---|---|---|---|
| 1 | Entrada das Catacumbas | x 54-66, y 131-149 | os degraus (no `ov`) e dois incensários |
| 2 | Corredor dos Lóculos | x 58-62, y 20-131, e os corredores laterais (3 tiles) | as paredes cheias de **lóculos** (gavetas funerárias escavadas na rocha, em fileiras, no `ov`), com **velas** acesas em algumas; tochas; névoa |
| 3 | Cripta das Velas, **caça** | x 5-39, y 78-99 | uma fileira de **incensários acesos** na parede de baixo |
| 4 | Cripta dos Vasos, **caça** | x 5-39, y 50-71 | **vasos canópicos** e jarros em fila |
| 5 | Cripta Desabada, **caça** | x 5-39, y 22-43 | o **teto caiu** na beirada de cima: um monte de entulho grande (no `ov`) com blocos, um **raio de luz** pelo buraco e **areia caindo** sem parar; blocos caídos nos cantos |
| 6 | Cripta das Oferendas, **caça** | x 81-115, y 78-99 | **mesas de oferendas** e vasos canópicos |
| 7 | Cripta dos Selos, **caça** | x 81-115, y 50-71 | quatro obeliscos e um **selo em losango** dourado no chão (no `ov`; sem círculo) |
| 8 | Cripta Alagada, **caça** | x 81-115, y 22-43 | a **água ocupa os dois lados** da sala (quatro tanques de água parada, bloqueiam), **chão encharcado** em volta e névoa; uma passarela seca atravessa pelo meio e o centro fica seco para caçar |
| 9 | Cripta do Sacerdote Eterno | x 42-78, y 3-19 | o **sarcófago do sacerdote** no estrado, **sarcófagos abertos** dos lados, vasos canópicos, incensários, raio de luz e névoa; o meio livre, **pronta para um chefão** |

**São 10 criptas de caça** (pedido do Ricardo): quatro de cada lado em quatro faixas, e duas no alto, dos lados da Cripta do
Sacerdote Eterno (ligadas a ela e às criptas de baixo). **Cada cripta tem só o seu tema, sem repetir** (pedido do Ricardo): a fileira de sarcófagos de pé ficou só na Cripta dos
Sarcófagos, os braseiros só nas Criptas das Oferendas e dos Selos, e nada fica a menos de 3 tiles da boca de um corredor
(a frente das passagens é livre). Antes, em quase todas as criptas de caça: **sarcófagos de pé** em fila na parede de cima, dois braseiros, um raio de luz, **teias** nos
cantos; o meio fica livre. As criptas de cada lado se ligam entre si e ao corredor.

| 11 | Cripta dos Guardiões, **caça** | x 5-39, y 106-127 | **estátuas de reis em fila** na parede de baixo |
| 12 | Cripta dos Escribas, **caça** | x 81-115, y 106-127 | obeliscos e **pergaminhos e tábuas** espalhados no chão |
| 13 | Cripta das Colunas, **caça** | x 5-37, y 2-15 (no alto, a oeste da Cripta do Sacerdote) | **colunas** inteiras e quebradas na parede de baixo e blocos caídos |
| 14 | Cripta dos Sarcófagos, **caça** | x 83-115, y 2-15 (no alto, a leste) | **sarcófagos abertos** nos cantos |
| 10 | **Câmara Secreta** | x 12-32, y 132-142 | escondida atrás da **Cripta dos Guardiões**, por uma **fenda estreita** na parede de baixo (x 22-23): **baús de tesouro**, vasos canópicos, **moedas** no chão e um raio de luz — bom lugar para um baú de recompensa |

Também: **velas** acesas no chão dos corredores, encostadas nas paredes, com **poças de cera**, e **jarros quebrados**; as
Catacumbas são mais escuras (`escuro` 0,85 no visualizador), iluminadas pelas velas, incensários e braseiros.

## Chefão (para quem integrar)

- **Onde nasce:** no meio da Cripta do Sacerdote Eterno, tile **(60, 13)**.

## Arte

Peças da folha do sarcófago da Tumba (`tb_sarc`, `tb_sarc_open`, `tb_sarc_up`, `tb_canopic1/2`, `tb_table`, `tb_incense`),
da folha do Planalto (`tp_brazier`, `tp_column`, `tp_column_broken`, `tp_obelisk`, `tp_block1/2/3`), tochas das Cisternas
(`ci_torch1/2`) e `jar` do kit (`firepit` vem do molde).

## Formatos e itens únicos de cada cripta
- Velas: sala estreita, incensos no alto · Vasos: formato em L, colunas quebradas + lanterna
- Oferendas: octógono, mesa de oferendas + incensos · Selos: cruz, altar + feixe de luz
- Guardiões: degrau, estandartes + 2 lanternas · Escribas: nichos com baús e jarros + lanterna
- Colunas: lanterna · Sarcófagos: única com fileira de sarcófagos no alto, incensos
- Nada é colocado a até 3 tiles das passagens.

## Identidade das Catacumbas (diferente da Tumba e da Pirâmide)
- Nichos selados nas paredes: parte dos lóculos fechada com placa de reboco, lacre vermelho e hieróglifos azuis.
- Mesas de embalsamar (`cb_embalm`, feita a partir da tb_table por `visualizador_ferramentas/arte_gerada/cb_mesa_embalsamar.py`):
  duas, simétricas, nos cantos de baixo da Cripta do Sacerdote Eterno.
- Altar dos quatro vasos canópicos no alto da Cripta das Colunas, entre dois lampiões.
- Areia caindo de rachaduras do teto em 12 pontos (corredores e criptas), com luz pela rachadura e um monte de areia no chão.
