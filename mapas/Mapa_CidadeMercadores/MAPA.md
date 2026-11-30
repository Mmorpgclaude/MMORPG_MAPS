# Cidade dos Mercadores — id proposto `cm`

- **Nome:** Cidade dos Mercadores
- **Id:** `cm` (não está na lista dos ids usados)
- **Tamanho:** 150 × 120 tiles (2400 × 1920 px), área aberta padrão
- **Região:** Deserto (D)
- **Onde encaixa:** **a oeste do Acampamento dos Nômades (`nd`)**, posição **(-280, 640)** no Mapa do Mundo.
- **História:** as ruínas da cidade de caravanas de onde a tribo nômade do Acampamento veio.
- **Gerador:** `cidade_mercadores.js`, função `merchantCity()`. Feito sobre o gerador do Acampamento (que é o exemplo do
  Deserto do kit): o pintor do chão, o `ds5b` e o ajudante da arte são os mesmos; mudam a grade, as zonas e os objetos.
- **Chão:** `cm_floor.gdshader` = `nd_floor.gdshader` (o `dx_floor.gdshader` do kit com as paredes de areia mais altas que o
  Ricardo aprovou no Acampamento). A muralha e as casas usam o **muro de arenito** do kit (`M = 3`). Conferido no Godot
  4.7.2: **99,99 %** dos pixels com diferença ≤ 2, PSNR **60,8 dB**.
- **Efeitos:** `fx_cm.gd` = `fx_nd.gd` (vento com areia, redemoinhos, fogo). Sem abutres.
- **Sem animais.**

## Passagens

| Borda | Faixa | Leva para | Gatilho |
|---|---|---|---|
| **Leste** | linhas **46-54** | Acampamento dos Nômades (`nd`) | `{k:'edge', m:'nd', x:24, dy:0}` |

**O Acampamento dos Nômades já foi atualizado** com a passagem oeste nas mesmas linhas 46-54 (`{k:'edge', m:'cm', x:2360, dy:0}`),
com a estrada de areia até a borda e uma placa "Cidade dos Mercadores". Norte, sul e oeste da Cidade são fechados (dunas).

## Áreas (zonas)

| # | Zona | O que tem |
|---|---|---|
| 0 | Arredores da Cidade | dunas fora dos muros |
| 1 | Estrada das Caravanas | a estrada de lajes do portão até a passagem leste; tenda, fogueira e placa do posto de batedores da tribo |
| 2 | Grande Mercado | no meio da cidade: duas barracas, carroças, tenda e mercadorias abandonadas na beirada; o meio livre |
| 3 | Praça do Poço | o poço com colunas quebradas em volta |
| 4 | Ruas da Cidade | ruas de lajes em cruz, quarteirões de casas sem teto (muro de arenito), muros e colunas caídos, a cabeça de estátua e um obelisco |
| 5 | Portão Leste | a passagem pela muralha, com colunas e estandartes rasgados |
| 6 | Pátio dos Caravaneiros, **caça** | dentro dos muros, nordeste |
| 7 | Pátio das Tecelãs, **caça** | dentro dos muros, sudoeste |
| 8 | Campos do Norte, **caça** | fora dos muros, ao norte (pela brecha da muralha norte) |
| 9 | Campos do Sul, **caça** | fora dos muros, ao sul |
| 10 | Dunas do Oeste, **caça** | fora dos muros, a oeste (pela brecha da muralha oeste) |
| 11 | Ruínas do Sudeste, **caça** | fora dos muros, a sudeste |

As quatro áreas de caça de fora (Norte, Oeste, Sul e Sudeste) são ligadas por **caminhos de areia por fora da muralha**
(Oeste ↔ Norte, Oeste ↔ Sul, Sul ↔ Sudeste), formando um anel em volta da cidade.

Seis áreas de caça: o meio de cada uma fica livre; enfeites (pedras com colisão, mato seco sem colisão, colunas e
cactos) só na beirada. Ruas e brechas na muralha ligam tudo.

## Masmorra

Perto da muralha sul, por dentro, fica o **Templo da Água**: um prédio de arenito (tiles x 53-69, y 78-83) com o **portal antigo
esculpido** (`ruin_gate_open`: o `ruin_gate` do kit com o vão limpo, sem a areia) na fachada sul, com uma **escada descendo
para o escuro** desenhada no vão (no `ov`; é só desenho, a porta é plana), duas colunas e dois obeliscos dos lados, dois braseiros
acesos e uma rua de lajes ligando à rua central. A porta são os tiles do vão (60-62, 84), campo `doors`, e leva às
**Cisternas da Cidade** (`ci`), chegando lá em (60, 115).

## Luzes (`dark`) e efeitos (`fx`)

- **Luz:** a fogueira do posto de batedores na estrada (raio 110).
- **`fx.fire`:** essa fogueira. **`fx.devil`:** 4 redemoinhos nos campos de caça de fora. **`fx.bird`:** vazio.

## Destinos sugeridos para o teleporte (tiles, livres)

- **Portão Leste:** (126, 50)
- **Grande Mercado:** (75, 50)

## Arte

Só peças prontas do kit (`exemplo_deserto/arte/`), em `arte/`. Registro: `pecas_folha_ruinas.json` e
`pecas_folha_caravanas.json` (copiados do kit). Nenhuma folha nova.
