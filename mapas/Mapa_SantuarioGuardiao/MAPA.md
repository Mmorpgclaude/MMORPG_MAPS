# Santuário do Guardião — id proposto `sg` (lugar de dentro, área do chefão)

- **Nome:** Santuário do Guardião
- **Id:** `sg` (não está na lista dos ids usados)
- **Tipo:** lugar de dentro, **só para o chefão** (pedido do Ricardo): atrás do portal antigo do **Coração do Abismo**, na
  **Fenda Profunda** (`fp`); aparece só como ícone no Mapa do Mundo.
- **Tamanho:** 120 × 72 tiles (o `preview.py` dá "AVISO tamanho": esperado em lugar de dentro).
- **Gerador:** `santuario_guardiao.js`, função `guardianSanctum()`, gerado por `visualizador_ferramentas/gera_guardiao.py`
  a partir do molde das cavernas (`gera_cavernas.py`), com as cores da Fenda (rocha cinza-azulada).
- **Chão:** `sg_floor.gdshader`. Conferido no Godot 4.7.2: **99,9993 %** dos pixels com diferença ≤ 2, PSNR **73,0 dB**.
- **Efeitos:** `fx_sg.gd` (o mesmo da Fenda: brilho dos cristais, raios do cristal gigante, pedras flutuantes `fx.float`
  com as imagens em `fx/`, névoa azul, tochas).
- **Sem animais, sem raízes.**

## Entrada e saída

- **Entra:** pelo vão do portal antigo do Coração do Abismo (`fp`), tiles (62-64, 5) de lá (campo `doors`). Chega aqui em
  **(60, 66)**, no Limiar.
- **Sai:** pela **borda sul, colunas 56-63**: `{k:'edge', m:'fp', x:1016, y:120}` — volta para a Fenda, no tile (63, 7),
  na frente do portal.

## Áreas (zonas)

| # | Zona | O que tem |
|---|---|---|
| 1 | O Limiar (60, 64) | corredor curto da entrada; duas pedras com símbolos guardando a passagem para a arena, névoa e tochas |
| 2 | Santuário (60, 30) — **arena do chefão** | arena redonda (~52 × 38 tiles) com o **meio livre**; o **grande selo** desenhado no chão (anda-se por cima); na parede do fundo o **cristal gigante** com 6 pedras flutuantes e raios de luz; em volta, na beirada, pedras com símbolos e pilares de cristal alternados (menos na entrada, ao sul); 4 tochas e névoa azul |

## Chefão (para quem integrar)

- **Onde nasce:** no centro do selo, tile **(60, 32)** (px 968, 520).
- **A arena:** zona 2; nada no meio (os objetos ficam a mais de ~0,8 do raio, colados na beirada).
- **Só uma entrada:** o Limiar, ao sul.

## Arte

Só peças da folha da Fenda (`fp_giant`, `fp_rune1/2/3`, `fp_pillar`, `fp_float1-4`) e as tochas das Cisternas
(`ci_torch1/2`); `firepit` vem do molde e não é usado.
