# Grutas Esquecidas — id proposto `ge` (lugar de dentro)

- **Nome:** Grutas Esquecidas
- **Id:** `ge` (não está na lista dos ids usados)
- **Tipo:** lugar de dentro (caverna natural), atrás da parede desabada das **Cisternas da Cidade** (`ci`); aparece só como
  ícone no Mapa do Mundo.
- **Tamanho:** 160 × 120 tiles (o `preview.py` dá "AVISO tamanho": esperado em lugar de dentro).
- **Gerador:** `grutas_esquecidas.js`, função `forgottenGrottoes()`, gerado por `visualizador_ferramentas/gera_grutas.py` a
  partir do molde das cavernas (`gera_cavernas.py`: o mesmo pintor e o mesmo shader do Templo Soterrado, da Gruta do Arco
  Vermelho e da Tumba; mudam as cores — rocha de terra escura —, a planta e os objetos).
- **Chão:** `ge_floor.gdshader`. Conferido no Godot 4.7.2: **99,9999 %** dos pixels com diferença ≤ 2, PSNR **75,9 dB**.
- **Efeitos:** `fx_ge.gd` (o `fx_ga.gd` com o feixe de luz do teto `D.beam`, as gotas `D.drop` e o brilho dos cristais `D.crystal`).
- **Sem animais.** Salões de caça com o meio livre; enfeites só colados na parede.

## Entrada e saída

- **Entra:** pela **parede quebrada** da Câmara das Comportas das Cisternas (`ci`), tiles (128-131, 19) de lá (campo `doors`).
  Chega aqui em **(60, 115)**.
- **Sai:** pela **borda sul, colunas 56-63**: `{k:'edge', m:'ci', x:2088, y:504}` — volta para as Cisternas, no tile
  (130, 31), na frente da parede quebrada.

- **Passagem secreta para o Lago Subterrâneo (`lg`):** uma fenda estreita sai do canto leste da Câmara Funda e sobe na rocha
  (túnel `[78,12,92,5]`); o fundo dela escurece (no `ov`) e é a porta (tiles 91-93, 3, campo `doors`), chegando no Lago em
  (28, 28), na frente da abertura da parede do Salão dos Cristais. A volta chega aqui em (92, 6).

## Áreas (zonas)

| # | Zona | O que tem |
|---|---|---|
| 0 | Grutas Esquecidas | túneis |
| 1 | Entrada das Grutas (60, 110) | o acampamento de quem abriu a passagem: fogueira, baú aberto, saco de dormir, picareta |
| 2 | Corredor Estreito (46, 86) | duas tochas; **pegadas na areia** (no `ov`) saindo da Entrada para dentro das grutas |
| 3 | Salão do Eco (102, 84), **caça** | meio livre |
| 4 | Salão Oeste (22, 52), **caça** | idem |
| 5 | Grande Gruta (70, 50), **caça** | idem |
| 6 | Salão das Estalactites (130, 42), **caça** | idem |
| 7 | Salão do Sudeste (134, 98), **caça** | idem |
| 8 | Câmara Funda (70, 14) | o fundo: luz entrando por uma fenda do teto (`fx.beam`), tochas |

Nos salões de caça (menos o Oeste e o das Estalactites, que ficam **sem rochas e sem raízes**, pedido do Ricardo): estalagmites da folha só na beirada (colisão no pé) e duas tochas de parede no alto de cada um.

## Temas dos salões (o meio continua livre)

| Salão | Tema |
|---|---|
| Salão do Eco | um **lago subterrâneo** no canto sudeste (desenhado no `ov`; a água bloqueia), com gotas caindo do teto (`fx.drop`) |
| Salão Oeste | **desabamento** no canto noroeste: monte de areia (chão tipo 1, no `PRE`), **marcas de picareta** na parede, **escoras**, poste com lampião, carrinho de mina tombado, trilho quebrado e pilha de minério (peças da folha), feixe de luz e areia caindo do buraco no teto |
| Grande Gruta | **ruína antiga engolida pela rocha** na beirada norte: muro (`gr_ruin_wall`) e pilastras inteiras e quebradas (`gr_column`, `gr_column_broken`), retingidas na cor da rocha daqui |
| Salão das Estalactites | **tiras de estalactites** da folha penduradas na parede de cima (no `ov`) e gotas pingando do teto, cada uma com uma **poça** embaixo |
| Salão do Sudeste | **veios de cristal azulado** brotando da face das paredes (no `ov`), com brilho pulsando (`fx.crystal`) e luz à noite |
| Câmara Funda | **santuário antigo**: altar com a tigela de oferendas ladeado por obeliscos quebrados, e a **cabeça da estátua** caída ao lado, debaixo do feixe de luz |

Mais detalhes: na **Grande Gruta**, o terceiro obelisco da folha (`ge_obelisk3`) perto da ruína; no **Salão Oeste**, **veios de
minério azul** na face da parede (no `ov`, brilho em `fx.crystal`); um **trilho velho** desenhado no chão (no `ov`, com trechos
faltando) do Salão Oeste até o Corredor Estreito; no **Salão do Eco**, estalagmites em volta do lago e o **reflexo das tochas**
tremendo na água (`fx.glint`); no **Salão do Sudeste**, mais cristais (grandes); na **Entrada**, um poste com lampião e o
carrinho de mina perto do acampamento.

Em todo o mapa o chão tem **poças rasas** e **manchas de cascalho grosso** (no `ov`, anda-se por cima).

**Sem raízes** em todo o mapa (pedido do Ricardo).

## Luzes

Escura (no visualizador: `escuro` 0,7): tochas de parede (`ci_torch1/2`, da folha das Cisternas), a fogueira da Entrada e a
luz da fenda na Câmara Funda.

## Destinos sugeridos para o teleporte

- **Entrada das Grutas:** (60, 112)
- **Grande Gruta:** (70, 50)

## Arte

**Folha própria** `Assets_Grutas/folha_grutas.png` (gerada pelo Ricardo com o prompt de `PROMPT_ASSETS_GRUTAS.md`); as peças
foram recortadas dela em 1/4 e 128 cores (registro em `pecas_folha_grutas.json`):

| Peça | Onde | Colisão |
|---|---|---|
| `ge_stalag1/2/3` (estalagmites) | na beirada dos salões de caça (menos o Oeste e o das Estalactites) | no pé |
| `ge_stalac1/2` (tiras de estalactites) | no `ov`, penduradas na parede de cima do Salão das Estalactites | não |
| `ge_crystal_l/m/s` (cristais) | colados na parede do Salão do Sudeste, com brilho (`fx.crystal`) e luz | no pé |
| `ge_altar`, `ge_obelisk1/2` (santuário) | parede do fundo da Câmara Funda; a cabeça da estátua (`gr_statue_head`) caída ao lado | no pé |
| `ge_prop`, `ge_prop_broken`, `ge_lamppost` (escoras e poste com lampião aceso) | encostados na parede do Salão Oeste; outro poste no Corredor Estreito | não |
| `ge_cart`, `ge_ore` (carrinho tombado, pilha de minério) | na beirada do desabamento, no Salão Oeste | no pé |
| `ge_rail` (trilho quebrado) | no Salão Oeste e no Corredor Estreito | não (anda-se por cima) |

Não usados: `ge_stalag` no Salão das Estalactites (o Ricardo tirou as rochas de lá).
Também: da folha das Cisternas `ci_torch1`, `ci_torch2`, `ci_chest`, `ci_bedroll`, `ci_pickaxe`; do kit `firepit`; retingidas na
cor da rocha daqui `gr_column`, `gr_column_broken`, `gr_ruin_wall`, `gr_statue_head`.
