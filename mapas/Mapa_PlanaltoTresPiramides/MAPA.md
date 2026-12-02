# Planalto das Três Pirâmides — id proposto `tp`

- **Nome:** Planalto das Três Pirâmides
- **Id:** `tp` (não está na lista dos ids usados)
- **Tamanho:** 150 × 120 tiles (2400 × 1920 px), área aberta padrão
- **Região:** Deserto (D), **ao norte da Cidade dos Mercadores** (`cm`), na mesma coluna.
- **Gerador:** `planalto.js`, função `pyramidPlateau()`. Feito sobre o gerador da Cidade dos Mercadores: o **pintor do chão**
  (com as paredes de areia altas que o Ricardo aprovou), o `ds5b` e o ajudante da arte são os mesmos; mudam a grade, as
  zonas, os objetos e as passagens.
- **Chão:** `tp_floor.gdshader` = `cm_floor.gdshader`. Conferido no Godot 4.7.2: **99,998 %** dos pixels com diferença ≤ 2,
  PSNR **64,8 dB**.
- **Efeitos:** `fx_tp.gd` = `fx_cm.gd` (`extends "res://scripts/fx_sand.gd"`): vento com areia, ar quente, redemoinhos
  (`fx.devil`) e o fogo dos braseiros e das fogueiras (`fx.fire`), **areia escorrendo pelos degraus das pirâmides** (`fx.sandfall`) e o **sol brilhando no topo de ouro** delas (`fx.glint`, só de dia). A **tempestade de areia** periódica vem do `fx_sand.gd`. Sem abutres.
- **Sem animais.** Áreas de caça com o meio livre; pedras pequenas bloqueiam; paredes de areia altas fechando o vale.

## Passagens

| Borda | Faixa | Leva para | Gatilho |
|---|---|---|---|
| **Sul** | colunas **71-79** | Cidade dos Mercadores (`cm`), na borda norte dela, mesma coluna | `{k:'edge', m:'cm', y:40, dx:0}` |

Na **Cidade dos Mercadores** foi aberta a passagem norte (colunas 71-79, `{k:'edge', m:'tp', y:1872, dx:0}`), no fim da
estrada que já subia para o norte, com uma placa "Planalto das Três Pirâmides".

## Áreas (zonas)

| # | Zona | Onde | O que tem |
|---|---|---|---|
| 0 | Planalto das Três Pirâmides | o resto | areia aberta entre as zonas, dunas altas soltas |
| 1 | Avenida dos Reis | x 71-79, da entrada até a Grande Pirâmide | estrada de lajes **inteira** (desenhada no `ov`) e uma **praça de lajes** na frente da Grande Pirâmide; dos dois lados, **estátuas de reis**, **obeliscos** e **braseiros acesos** alternados (uma estátua quebrada) |
| 2 | A Grande Pirâmide | (75, 24) | a pirâmide grande (aumentada: `tp_pyramid_big` em 1/1,35, 322 × 252 px, colisão de 19 × 11 tiles no pé) no fim da avenida, com a **escadaria e a entrada escura**; o **pé da escadaria** (x 74-76, linha 34, na praça) é a **porta** para o **Interior da Grande Pirâmide** (`gp`), campo `doors`, chegando lá em (82, 146). A pirâmide toda bloqueia (para o jogador não ficar escondido atrás do desenho na escada) |
| 3 | Pirâmide Menor | (28, 26) | a pirâmide inteira, com **dois braseiros acesos** dos lados |
| 4 | Pirâmide Desabada | (122, 26) | a pirâmide com o topo e um lado caídos e **blocos caídos** espalhados em volta (`tp_block1/2/3`, recortados da própria peça; bloqueiam) |
| 5 | Esfinge Enterrada | (92, 56) | a esfinge meio enterrada, ao lado da avenida, olhando para ela |
| 6 | Templo do Sol | (124, 64) | o **altar com o disco de ouro**, uma **escadinha de lajes** subindo até ele e colunas (inteiras e quebradas) em semicírculo atrás |
| 7 | Acampamento dos Arqueólogos | (50, 92) | tenda com mesa de mapas, **dois guindastes** levantando blocos, **pilhas de blocos** esperando, fogueira e jarros; dele sai o **rastro de um trenó** (dois sulcos na areia, no `ov`) que vai, pelo chão livre, até a Pirâmide Desabada |
| 8 | Posto dos Guardas | (75, 108) | na entrada: tenda, fogueira, estandartes e a placa "Cidade dos Mercadores" |
| 9 | Pátio das Tumbas | (32, 62), **caça** | **entradas de tumbas** escavadas nas paredes de areia em volta; a **tumba do leste** (44, 56) é a porta para a **Tumba do Sacerdote** (`tb`): o vão (x 43-45, linha 55), campo `doors`, chegando lá em (85, 134); as outras duas ainda sem porta (futuras masmorras); o meio livre |
| 10 | Campo dos Obeliscos | (22, 96), **caça** | obeliscos tombados e de pé na beirada |
| 11 | Mar de Dunas | (106, 100), **caça** | aberto, mato seco rolando, árvores mortas e redemoinhos na beirada |
| 12 | Oásis Seco | (136, 88), **caça** | a lagoa que secou, **ocupando o oásis inteiro** (lama rachada com a borda mais clara, no `ov`; anda-se por cima), o **barco encalhado** e **palmeiras mortas** |

## Caminhos

Além da Avenida, dois **caminhos de lajes quebradas** (no `ov`, meio cobertos de areia; anda-se por cima) saem dela: um
para o Templo do Sol (linha ~66) e outro para o Pátio das Tumbas (linha ~62).

## Colisão

- Pirâmides, esfinge, tumbas e altar: um retângulo no pé da peça (a frente da Grande Pirâmide bloqueia, a escadaria não leva
  a lugar nenhum por enquanto).
- Estátuas, obeliscos, braseiros e colunas: o tile do pé. Pedras pequenas e cascalho: bloqueiam. Mato seco: não bloqueia.

## Destinos sugeridos para o teleporte

- **Posto dos Guardas:** (75, 104)
- **Avenida dos Reis, na frente da Grande Pirâmide:** (75, 40)

## Arte

**Folha própria** `Assets_Planalto/folha_planalto.png` (gerada pelo Ricardo com `PROMPT_ASSETS_PLANALTO.md`), recortada em
1/2 (pirâmides), 1/2,6 (esfinge), 1/3 a 1/4 (o resto), 128 cores; registro em `pecas_folha_planalto.json`: `tp_pyramid_big`,
`tp_pyramid`, `tp_pyramid_ruin`, `tp_sphinx`, `tp_king`, `tp_king_broken`, `tp_obelisk`, `tp_obelisk_fallen`, `tp_tomb`,
`tp_altar`, `tp_column`, `tp_column_broken`, `tp_tent`, `tp_crane`, `tp_palm`, `tp_boat`, `tp_brazier`.
Do kit (como na Cidade): pedras, cascalho, mato seco, árvore morta, placa, fogueira, tenda, jarros e estandartes.
