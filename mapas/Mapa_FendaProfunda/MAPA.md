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
| 8 | Coração do Abismo (62, 10) | um **cristal gigante** (dois grandes juntos) no meio de um **anel de obeliscos quebrados**, com luz azul, **raios de luz azul girando** (`fx.rays`) e um **selo antigo** desenhado no chão em volta (círculos e marcas, no `ov`) — pronto para um chefão |

## Destinos sugeridos para o teleporte

- **A Descida:** (60, 112)
- **Salão de Cristal:** (104, 78)

## Arte

Só peças que já existem: da folha das Grutas Esquecidas (`ge_crystal_l/m/s`, `ge_obelisk1/2/3`) e da folha das Cisternas
(`ci_torch1/2`, `ci_lantern`, `ci_pickaxe`); o piso das pontes das Cisternas retingido (`fp_bridge`); as estalagmites e estalactites da folha das Grutas **retingidas na cor cinza-azulada da rocha daqui**
(`fp_stalag1/2/3`, `fp_stalac1/2`); `firepit` do kit (não usado no mapa, vem do molde).
