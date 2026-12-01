# Lago Subterrâneo — id proposto `lg` (lugar de dentro)

- **Nome:** Lago Subterrâneo
- **Id:** `lg` (não está na lista dos ids usados)
- **Tipo:** **lugar de dentro**, embaixo da Gruta do Arco Vermelho (`ga`); aparece só como ícone no Mapa do Mundo.
- **Tamanho:** 180 × 140 tiles (2880 × 2240 px). O `preview.py` dá "AVISO tamanho" (esperado: lugar de dentro).
- **Gerador:** `lago_subterraneo.js`, função `lakeCave()` — o molde das cavernas do Acampamento (mesmo pintor, cores da
  Gruta) com um tipo de chão a mais: **4 = água funda** (não se anda).
- **Chão:** `lg_floor.gdshader` = o shader da Gruta + a água (porte linha a linha). Conferido no Godot 4.7.2:
  **99,9995 %** dos pixels com diferença ≤ 2, PSNR **71,0 dB**.
- **`gen_data`:** R = andável, G = distância × 10, B = tipo × 40 (0 arenito, 1 areia, 2 lajes, 3 rocha, 4 água, 5 areia escura).
- **Efeitos:** `fx_lg.gd` (igual ao `fx_ga.gd`: poeira, areia do teto, fogueira, lanternas).
- **Sem animais.** Pouca poluição: enfeites só nas paredes; o meio dos salões e da margem fica livre para caçar.

## Entrada e saída

- **Entra:** pela abertura na parede da **Câmara do Fundo da Gruta** (`ga`): porta nos tiles (77-79, 7), campo `doors` do
  gerador da Gruta. Chega aqui na **Chegada (60, 126)** (px: 968, 2016).
- **Sai:** pelo pé da escada, a **borda sul, colunas 56-63**: `{k:'edge', m:'ga', x, y}` — volta para a Câmara do Fundo
  da Gruta, no tile (78, 15).
- **Segunda entrada, das Grutas Esquecidas (`ge`):** uma abertura estreita e escura na parede norte do **Salão dos
  Cristais** (no `ov`, sobre a rocha); a porta são os tiles do pé dela (27-29, 25), campo `doors` (novo neste gerador),
  levando ao fim da fenda secreta da Câmara Funda das Grutas, tile (92, 6). Quem vem das Grutas chega aqui em (28, 28).
- A abertura é uma **porta**: o jogo é plano; no Lago, a chegada tem a escada de corda (provisória: o rolo de corda).

## Áreas (zonas)

| # | Zona | O que tem |
|---|---|---|
| 0 | Lago Subterrâneo | túneis e rocha |
| 1 | Chegada (60, 128) | o pé da escada e o acampamento dos exploradores |
| 2 | Margem Sul (90, 112) | a passarela para a ilhota |
| 3 | Gruta Oeste (36, 100), **caça** | salão grande, vazio no meio |
| 4 | Gruta Leste (146, 100), **caça** | idem |
| 5 | Salão dos Cristais (30, 40), **caça** | idem (vai receber os cristais âmbar) |
| 6 | Praia Escura (152, 36), **caça** | salão vazio no meio; na margem nordeste do lago, pedras lisas (com colisão) só na beira da água |
| 7 | Margem Norte (92, 14), **caça** | aberta; na margem do lago, um **píer velho de tábuas** (plano, x 91-92) com o **barco amarrado** ao lado e o poste de amarração |
| 8 | Margens do Lago, **caça** | **areia preta e brilhante** (tipo 5) numa faixa de 3 a 5 tiles em volta de toda a água, ilhas incluídas; o resto da margem larga em volta do lago, as duas ilhas e a ilhota |

O lago (água funda) fica no meio, com duas ilhas ligadas às margens leste e oeste por uma **passarela reta de tábuas**
(plana, no `ov`, por onde se anda) e uma ilhota ligada à Margem Sul.

## Vida no lago e o marco

- **Estátua antiga meio afundada** na água, ao lado da ilhota sul, em (99, 72) (provisória: a cabeça de estátua do kit;
  a arte certa vem na folha do Lago). Uma luz fraca (`dark`) nela.
- **Ruínas afundadas** em volta da estátua: um arco, duas colunas, uma coluna quebrada e um muro saindo da água (só a parte
  de cima das peças; provisório: peças de ruína do kit). Ficam na água: sem colisão. Ondinhas em volta (`fx.sunk`).
- **Luz vinda do fundo**: manchas âmbar e azuladas pulsando embaixo da água no meio do lago, como cristais no fundo (`fx.deep`).
- **Ossos de exploradores** (pedido do Ricardo: humanos, sem colisão, com história; desenhados no `ov`, provisórios até a
  folha do Lago): um esqueleto caído perto da Chegada com ossos soltos ao lado; a mochila dele largada na beira oeste do
  lago, com mais ossos; um crânio na ilha oeste, olhando as ruínas; e um esqueleto no canto do Salão dos Cristais, com um
  crânio perto. Tudo encostado nas paredes, fora do meio das áreas de caça.
- **Efeitos** (`fx_lg.gd`, desenhados na camada de luz, por cima do escuro da caverna): reflexos e ondinhas (`fx.ripple`),
  gotas pingando do teto e abrindo círculos na água (`fx.drop`), névoa fina sobre a água, mais forte à noite (`fx.mist`),
  feixes de luz de fendas do teto (`fx.beam`) e a água batendo na estátua (`fx.statue`).

## Destinos sugeridos para o teleporte

- **Chegada:** (60, 126)
- **Margens do Lago (ilha oeste):** (76, 56)

## Arte (provisória)

Peças do kit em `arte/` (`lamppost`, `firepit`, `goods`, `rock_m`, `rock_tall`, `rowboat`, `mooring`, `ropes`) até chegar
a folha do Lago (`../Mapa_GrutaArcoVermelho/PROMPT_ASSETS_LAGO.md`): as duas peças da escada de corda, cristais âmbar,
estalagmites, pedras da margem, barco, píer e tochas. A planta não muda quando a arte chegar.
