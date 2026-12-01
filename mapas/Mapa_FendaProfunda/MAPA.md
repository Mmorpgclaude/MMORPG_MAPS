# Fenda Profunda — id proposto `fp` (lugar de dentro)

- **Nome:** Fenda Profunda
- **Id:** `fp` (não está na lista dos ids usados)
- **Tipo:** lugar de dentro (abismo de cristal), no fundo da **fenda secreta da Câmara Funda** das **Grutas Esquecidas**
  (`ge`); aparece só como ícone no Mapa do Mundo. É um lugar **novo e independente** (pedido do Ricardo).
- **Tamanho:** 160 × 120 tiles (o `preview.py` dá "AVISO tamanho": esperado em lugar de dentro).
- **Gerador:** `fenda_profunda.js`, função `deepRift()`, gerado por `visualizador_ferramentas/gera_fenda.py` a partir do
  molde das cavernas (`gera_cavernas.py`: o mesmo pintor e o mesmo shader; cores próprias — rocha **cinza-azulada**).
- **Chão:** `fp_floor.gdshader`. Conferido no Godot 4.7.2: **100 %** dos pixels com diferença ≤ 2, PSNR **79,7 dB**.
- **Efeitos:** `fx_fp.gd` (o mesmo do `fx_ge.gd`: poeira, areia do teto, tochas, gotas `D.drop`, brilho dos cristais
  `D.crystal`, reflexo das tochas `D.glint`, névoa azul `D.mist`, raios do cristal `D.rays`).
- **Sem animais, sem raízes.** Salões de caça com o meio livre; enfeites só na beirada.

## Entrada e saída

- **Entra:** pelo fundo da fenda secreta da Câmara Funda das Grutas Esquecidas (`ge`), tiles (91-93, 3) de lá (campo
  `doors`). Chega aqui em **(60, 115)**.
- **Sai:** pela **borda sul, colunas 56-63**: `{k:'edge', m:'ge', x:1480, y:104}` — volta para as Grutas, no tile (92, 6),
  dentro da fenda.

## Áreas (zonas)

| # | Zona | O que tem |
|---|---|---|
| 0 | Fenda Profunda | túneis |
| 1 | A Descida (60, 110) | o pé da fenda: uma tocha de cada lado, cristais pequenos brotando e o **rastro de quem desceu antes**: um lampião caído e uma picareta largada |
| 2 | Salão da Descida (60, 86) | **o abismo**: uma fenda funda e irregular corta o salão de lado a lado (linhas ~89-92, desenhada no `ov`; não se anda nela) com uma **ponte de pedra** no meio (x 59-61, `fp_bridge`: o piso das pontes das Cisternas retingido) e **névoa azul** subindo do fundo; estalactites e tochas |
| 3 | Floresta de Pedra (22, 72), **caça** | estalagmites em grupos na beirada e alguns veios de cristal no alto da parede |
| 4 | Salão de Cristal (104, 78), **caça** | cristais de todos os tamanhos na beirada, com brilho e luz |
| 5 | Salão das Agulhas (30, 32), **caça** | estalactites por toda a parede de cima, alguns veios de cristal, gotas pingando e poças no chão |
| 6 | Salão Azul (96, 36), **caça** | veios de cristal azul na face das paredes (no `ov`) e cristais médios |
| 7 | Salão do Eco Fundo (140, 62), **caça** | um poço de água escura num canto (bloqueia), com o reflexo das tochas, névoa e estalagmites em volta |
| 8 | Coração do Abismo (63, 15) — antessala do chefão | sala grande (~42 × 20 tiles) com o **meio livre** para a luta; no meio, um **grande selo antigo** desenhado no chão (três anéis, marcas e um hexagrama azul apagado; anda-se por cima). Na parede do fundo, o **portal antigo** (a porta para o Santuário do Guardião, `sg`) e, na frente dele, o **cristal gigante** com as **pedras flutuantes** e os **raios de luz**. Na beirada norte, pedras com símbolos e pilares de cristal alternados; 4 tochas na parede |

## Passagem para a área do chefão

O **portal antigo** da parede do fundo do Coração do Abismo é uma **porta** (vão nos tiles 62-64, linha 5; campo `doors`;
os pés do arco bloqueiam), com uma luz azul fraca no vão. Leva ao **Santuário do Guardião** (`sg`), a área só do chefão,
chegando lá em (60, 66). A volta chega aqui em (63, 7), na frente do portal.

## Destinos sugeridos para o teleporte

- **A Descida:** (60, 112)
- **Salão de Cristal:** (104, 78)

## Arte

**Folha própria** `Assets_Fenda/folha_fenda.png` (gerada pelo Ricardo com `PROMPT_ASSETS_FENDA.md`), recortada em 1/4 (o
cristal gigante e o portal em 1/3,6), 128 cores; registro em `pecas_folha_fenda.json`:

| Peça | Onde | Colisão |
|---|---|---|
| `fp_giant` (cristal gigante) | no meio do selo do Coração do Abismo | 5 × 2 tiles no pé |
| `fp_portal` (portal antigo apagado) | na parede do fundo do Coração do Abismo | não (na parede) |
| `fp_rune1/2/3` (pedras com símbolos) | em anel no Coração do Abismo; na beirada da Floresta de Pedra, do Salão das Agulhas e dos dois lados do abismo | no pé |
| `fp_stairs` (escada quebrada) | na beirada do Salão das Agulhas | no pé |
| `fp_pillar` (pilar de cristal) | colados na parede do Salão de Cristal e do Salão Azul, com brilho | no pé |
| `fp_float1-4` (pedras flutuantes) | **não são objetos**: o `fx` desenha (`fx.float [x, y, {"$i": nome}, fase]`), subindo e descendo; as imagens vão em `fx/` (o exportador grava a partir do campo extra `fxImg` do gerador) | não |

Também: da folha das Grutas Esquecidas `ge_crystal_l/m/s` e as estalagmites/estalactites retingidas (`fp_stalag*`,
`fp_stalac*`); da folha das Cisternas `ci_torch1/2`, `ci_lantern`, `ci_pickaxe` e o piso das pontes retingido (`fp_bridge`).
