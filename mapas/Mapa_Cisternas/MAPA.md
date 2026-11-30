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

- **Entra:** pela **boca de pedra na face sul de uma ruína** perto da muralha sul da Cidade dos Mercadores (a mesma peça da
  passagem do Templo para a Tumba): porta nos tiles (59-63, 86) da Cidade (campo `doors`). Chega aqui na **Chegada (60, 115)**.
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

## Luzes

Escura (no visualizador: `escuro` 0,62): tochas nas paredes, a fogueira da Chegada e luz entrando por grelhas do teto na
Galeria e na Grande Cisterna.

## Destinos sugeridos para o teleporte

- **Chegada:** (60, 113)
- **Grande Cisterna:** (80, 66)

## Arte (provisória)

Peças do kit em `arte/` (`column`, `column_broken`, `jar`, `jar_broken`, `goods`, `firepit`, `lamppost`). Uma folha própria
(comportas, grades de ferro, tochas de parede, colunas com marcas de água) deixaria tudo no nível do resto.
