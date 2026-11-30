# Cisternas da Cidade — id proposto `ci` (masmorra, lugar de dentro)

- **Nome:** Cisternas da Cidade
- **Id:** `ci` (não está na lista dos ids usados)
- **Tipo:** **masmorra** (lugar de dentro), embaixo da Cidade dos Mercadores (`cm`); aparece só como ícone no Mapa do Mundo.
- **Tamanho:** 160 × 120 tiles (2560 × 1920 px). O `preview.py` dá "AVISO tamanho" (esperado: lugar de dentro).
- **Gerador:** `cisternas.js`, função `cityCisterns()` — feito sobre o gerador do Lago Subterrâneo (mesmo pintor, com a água
  tipo 4), com as cores de pedra do Templo Soterrado.
- **Chão:** `ci_floor.gdshader` (o shader do Lago com as cores do Templo). Conferido no Godot 4.7.2: **99,9996 %** dos pixels
  com diferença ≤ 2, PSNR **69,7 dB**.
- **`gen_data`:** R = andável, G = distância × 10, B = tipo × 40 (0 arenito, 1 areia, 2 lajes, 3 rocha, 4 água).
- **Efeitos:** `fx_ci.gd` (igual ao `fx_lg.gd`: ondinhas, gotas, névoa, feixes de luz, a luz da nascente vinda do fundo).
- **Sem animais.** Pouca poluição: enfeites nas paredes e na beira da água; o meio das salas de caça fica livre.

## Entrada e saída

- **Entra:** pelo **portal do Templo da Água**, perto da muralha sul da Cidade dos Mercadores: porta nos tiles (60-62, 84)
  da Cidade (campo `doors`). Chega aqui na **Chegada (60, 115)**.
- **Sai:** pela **borda sul, colunas 56-63**: `{k:'edge', m:'cm', x, y}` — volta para a Cidade, no tile (61, 89), na frente
  da boca.

## Áreas (zonas)

| # | Zona | O que tem |
|---|---|---|
| 0 | Cisternas da Cidade | túneis |
| 1 | Chegada (60, 110) | o acampamento dos exploradores (fogueira, mercadorias) |
| 2 | Galeria das Colunas (80, 92) | lajes, duas fileiras de colunas na beira de canais rasos (água: não se anda); o meio livre |
| 3 | Grande Cisterna (80, 52) | o reservatório de água funda no meio, com **pontes planas em cruz** (no `ov`); colunas em volta |
| 4 | Reservatório Seco Oeste (33, 90), **caça** | vazio no meio |
| 5 | Reservatório Seco Leste (127, 90), **caça** | vazio no meio |
| 6 | Canal Oeste (31, 40), **caça** | um canal atravessado por uma ponte plana |
| 7 | Câmara das Comportas (129, 40), **caça** | idem |
| 8 | Coração da Cisterna (80, 14) | a **sala final** (pronta para um chefão): a nascente, luz azulada vinda do fundo, colunas |

## Meio da Grande Cisterna

No cruzamento das pontes há uma **plataforma de pedra** (tiles x 77-82, y 49-54, andável, desenhada no `ov` com o piso e a
mureta das pontes) com o **pilar central da cisterna** (`ci_column`, bloqueia os tiles x 79-80, y 51-52; dá a volta pelos
lados) e o feixe de luz da grelha do teto caindo em cima. Na água, **três colunas quebradas afundadas** (`ci_column_broken`,
só a parte de cima, em (66, 47), (97, 58) e (70, 58)), com a água batendo nelas (`fx.sunk`). Na parede norte, **quatro canais estreitos** descem até o reservatório: duas **bocas de cano** (x 60-61 e 99-100) despejando
água (`fx.fall`), a **comporta** (x 69-70) e a **grade** (x 90-91); cada canal tem uma pontezinha de pedra perto da parede, para
dar a volta pela margem. Mais raízes nas paredes, mais feixes de luz das grelhas (4), e névoa e gotas mais fortes sobre a água.
Não há passagem para outro andar
(o Ricardo preferiu enfeites).

## Salas de caça (4 a 7)

Chão de **lajes** (areia só nas beiradas), **sem pilastras** (o Ricardo achou repetido). No meio de cada sala, um **mosaico
gasto** de pastilhas (desenhado no `ov`, plano, anda-se por cima; algumas pastilhas faltando), cada um com um desenho, e um
tema nas beiradas:

| Sala | Mosaico | Tema |
|---|---|---|
| Canal Oeste | onda (azul e verde-água) | a grade + **duas bocas de cano** (x 26-27 e 38-39) despejando no canal por canais estreitos, com pontezinhas |
| Câmara das Comportas | roda (bronze e ferro) | **duas comportas** (x 118-119 e 139-140) e a **água correndo** no canal entre elas (`fx.flow`) |
| Reservatório Seco Oeste | sol (ouro e terracota) | **lama seca rachada** nas beiradas (no `ov`), a **linha da água antiga** na face da parede e **3 bocas de cano secas** (`ci_spout_dry`) |
| Reservatório Seco Leste | flor de água (verde-água) | o **desabamento** no canto nordeste: monte de areia (chão tipo 1), **blocos de pedra caídos** (`ci_rock_m`, `ci_rock_s`: as pedras do kit retingidas na cor do arenito; bloqueiam), **feixe de luz** e **areia caindo** do buraco no teto |

O meio de cada sala continua livre para caçar.

## Passagem para as Grutas Esquecidas (`ge`)

Entre as duas comportas da Câmara das Comportas a **parede da cisterna desmoronou** — feito a partir da referência do
Ricardo (`Assets_Cisternas/referencia_passagem.png`), sem copiar a imagem, só com o material da própria área:

- um **recuo** (x 123-136, linhas 21-28) com o **mesmo chão de lajes da sala** (pedido do Ricardo);
- **restos de muro quebrados** dos dois lados (dois altos ao lado das comportas, dois mais baixos lá dentro), feitos com os
  blocos de pedra das pontes (`ci_bridge_v`), topo quebrado em degraus e borda escura (objetos, bloqueiam o pé);
- no fundo, a **boca do túnel em arco** aberta na rocha, com borda de blocos e escura por dentro (no `ov`), e o túnel
  (x 128-131, linhas 19-20) escurecendo.

- **duas pilastras** da cisterna (`ci_column`) dos lados da boca (x 126 e 134, linha 22; bloqueiam o pé), com uma luz fraca
  entre elas;
- um **leque de areia** (chão tipo 1) que escorreu do túnel e se espalha na frente da entrada.

O caminho do meio (x 128-131) fica livre.

**Porta:** o fundo do túnel (128-131, 19), campo `doors`, levam às **Grutas Esquecidas** (`ge`), chegando lá em (60, 115).
A saída sul das Grutas volta para cá, na frente do desmoronamento: tile (130, 31).

## Luzes

Escura (no visualizador: `escuro` 0,62): tochas nas paredes, a fogueira da Chegada e luz entrando por grelhas do teto na
Galeria e na Grande Cisterna.

## Destinos sugeridos para o teleporte

- **Chegada:** (60, 113)
- **Grande Cisterna:** (80, 66)

## Arte

**Folha própria** `Assets_Cisternas/folha_cisternas.png` (gerada pelo Ricardo com o prompt de `PROMPT_ASSETS_CISTERNAS.md`).
As peças foram recortadas dela (reduzidas a 1/3–1/4,2 e a 128 cores); o registro (retângulo na folha, escala, tamanho)
está em `pecas_folha_cisternas.json`. Do kit só ficaram `firepit`, `jar_broken` e as pedras `rock_m`/`rock_s` (retingidas como `ci_rock_m`/`ci_rock_s`). `ci_spout_dry` é a boca de cano sem a água.

| Peça | Onde | Colisão |
|---|---|---|
| `ci_torch1`, `ci_torch2` (tochas de parede) | presas na face da parede norte das salas, com luz e brilho (`fx.lamp`) | não (estão na parede) |
| `ci_roots`, `ci_roots_s` (raízes) | na parede norte da Grande Cisterna e das salas de caça | não |
| `ci_column`, `ci_column_broken` (colunas com marca de água) | Galeria, Grande Cisterna, Coração; quebrada na beirada das salas de caça | no pé |
| `ci_spout` (boca de cano) | no alto dos canais da Galeria, despejando água (`fx.fall`) | a água já bloqueia |
| `ci_gate` (comporta) e `ci_grate` (grade) | na parede norte da Câmara das Comportas (x 139-140) e do Canal Oeste (x 20-21), no alto de um canal estreito novo que desce até o canal da sala | os pés do arco |
| `ci_bridge_v`, `ci_bridge_h` (pontes de pedra) | desenhadas no `ov` sobre as pontes (as pontas inteiras e o meio repetido); planas, andáveis | não |
| `ci_statue` (Deusa da Água) | Coração da Cisterna, tile (80, 13), despejando o jarro na nascente (`fx.fall` + `fx.deep`) | 5 × 2 tiles no pé |
| `ci_chest`, `ci_bedroll`, `ci_lantern`, `ci_pickaxe`, `ci_shovel` | o acampamento abandonado dos exploradores, na Chegada | no pé |

`fx.fall` (novo em `fx_ci.gd`): `[x, y0, y1]`, fios de água caindo com um respingo embaixo.
