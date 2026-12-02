extends "res://scripts/fx_base.gd"
## Tumba do Sacerdote (tb): poeira no ar parado, areia escorrendo das frestas do teto, as chamas rituais VERDES dos braseiros (D.fire),
## névoa verde (D.mist), reflexos na água ritual (D.glint) e as velas dos nichos (D.crystal),
## o brilho das tochas de parede (D.lamp) e o raio de luz caindo sobre o altar do faraó (D.beam).
## Listas do gerador: D.dust [x, y, fase], D.sand [x, y, fase], D.fire [x, y], D.lamp [x, y], D.beam [x, y] (raio de luz
## caindo do teto sobre o ídolo, desenhado na camada de luz).

func _flick(i: float) -> float:
	return 0.82 + 0.18 * sin(tt * 9.0 + i * 1.7) * sin(tt * 3.3 + i * 2.9)

func under() -> void:
	pass

func front() -> void:
	# poeira flutuando devagar
	for P in D.dust:
		var x: float = P[0] + sin(tt * 0.3 + P[2]) * 14.0; var y: float = P[1] + cos(tt * 0.23 + P[2] * 1.3) * 10.0
		if not inview(x, y, 10): continue
		var a := 0.25 + 0.25 * sin(tt * 1.1 + P[2] * 3.0)
		fr(Color(0.95, 0.85, 0.65, a), roundi(x), roundi(y), 1, 1)
	# areia escorrendo do teto em fios finos
	for P in D.sand:
		if not inview(P[0], P[1] + 20, 30): continue
		for k in 8:
			var u := fmod(tt * 0.9 + k / 8.0 + P[2], 1.0)
			fr(Color(0.85, 0.7, 0.46, 0.75 * (1.0 - u)), roundi(P[0] + sin(k * 1.7) * 1.5), roundi(P[1] + u * 34.0), 1, 2)
		var p := fmod(tt * 0.5 + P[2], 1.0)
		ell(P[0], P[1] + 36.0, 3.0 + p * 4.0, 1.5 + p * 1.5, Color(0.85, 0.7, 0.46, 0.25 * (1.0 - p)), false, 10)
	# fogo das fogueiras
	var n := 0
	for B in D.fire:
		n += 1
		if not inview(B[0], B[1], 30): continue
		for k in 5:
			var u := k / 4.0; var x: float = B[0] - 5 + u * 10
			var h: float = (4 + 5 * sin(u * PI)) * (0.7 + 0.3 * sin(tt * 7.0 + k * 1.9 + n))
			fr(Color("#1a7a3a"), roundi(x) - 1, roundi(B[1] - h), 3, roundi(h)); fr(Color("#3ad06a"), roundi(x), roundi(B[1] - h * 0.7), 2, roundi(h * 0.7)); fr(Color("#c0ffd0"), roundi(x), roundi(B[1] - h * 0.3), 1, roundi(h * 0.3))
		var u2 := fmod(tt * 0.6 + n * 0.3, 1.0)
		fr(Color(1, 0.6, 0.2, 1.0 - u2), roundi(B[0] + sin(n + tt * 2) * 3), roundi(B[1] - 10 - u2 * 18), 1, 1)

## brilho verde das chamas rituais (o lamp_glow do jogo tingido de verde)
func glg(t: Texture2D, x: float, y: float, r: float, al: float) -> void:
	if t == null or x + r < cx or y + r < cy or x - r > cx + VW or y - r > cy + VH: return
	draw_texture_rect(t, Rect2(ti(x - r), ti(y - r), r * 2, r * 2), false, Color(0.45, 1.0, 0.55, clampf(al, 0.0, 1.0)))

func glow(_a: float) -> void:
	var G: Texture2D = main.lamp_glow
	var n := 0
	for B in D.fire:
		n += 1
		if not inview(B[0], B[1], 90): continue
		glg(G, B[0], B[1] - 4, 54, 0.5 * _flick(n)); glg(G, B[0], B[1] - 4, 14, 0.6 * _flick(n))
	for L in D.lamp:
		n += 1
		if not inview(L[0], L[1], 60): continue
		glg(G, L[0], L[1], 30, 0.4 * _flick(n)); glg(G, L[0], L[1], 8, 0.6)
	# raio de luz caindo do teto sobre o ídolo, com poeira brilhando
	for B in D.get("beam", []):
		if not inview(B[0], B[1], 160): continue
		var p := 0.8 + 0.2 * sin(tt * 0.5)
		for i in 12:
			var w := 18.0 + i * 4.0
			fr(Color(1, 0.9, 0.65, 0.07 * p), roundi(B[0] - w * 0.5), roundi(B[1] - 150 + i * 13), int(w), 13)
		ell(B[0], B[1] + 8, 40, 14, Color(1, 0.85, 0.55, 0.12 * p), false, 24)
		for j in 10:
			var u := fmod(tt * 0.1 + j / 10.0, 1.0)
			fr(Color(1, 0.95, 0.75, 0.7 * sin(u * PI)), roundi(B[0] + sin(j * 2.1 + tt * 0.3) * 14.0), roundi(B[1] - 140 + u * 150), 1, 1)
	# névoa verde saindo do chão (D.mist [x, y, fase])
	for M in D.get("mist", []):
		if not inview(M[0], M[1], 80): continue
		var u := fmod(tt * 0.05 + M[2] * 0.159, 1.0)
		ell(M[0] + sin(tt * 0.2 + M[2]) * 10.0, M[1] - u * 26.0, 30.0, 8.0, Color(0.45, 1.0, 0.6, 0.12 * sin(u * PI)), false, 18)
	# reflexos tremendo na água ritual (D.glint [x, y, fase])
	for P in D.get("glint", []):
		if not inview(P[0], P[1], 30): continue
		var a := 0.5 + 0.5 * sin(tt * 2.1 + P[2] * 3.0)
		fr(Color(0.6, 1.0, 0.7, 0.45 * a), roundi(P[0] + sin(tt * 0.7 + P[2]) * 3.0), roundi(P[1]), 4 + int(a * 5.0), 1)
	# chamas das velas dos nichos piscando (D.crystal [x, y, fase])
	for C in D.get("crystal", []):
		if not inview(C[0], C[1], 20): continue
		var p := 0.6 + 0.4 * sin(tt * 5.0 + C[2])
		ell(C[0], C[1], 5.0, 4.0, Color(0.5, 1.0, 0.6, 0.25 * p), false, 10)
