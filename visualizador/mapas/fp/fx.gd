extends "res://scripts/fx_base.gd"
## Fenda Profunda (fp), o abismo de cristal no fundo da fenda secreta das Grutas Esquecidas: poeira flutuando no ar parado, areia escorrendo das frestas do teto,
## o fogo das fogueiras dos exploradores (D.fire, como no fx_dx.gd do kit) e o brilho das lanternas (D.lamp).
## Listas do gerador: D.dust [x, y, fase], D.sand [x, y, fase], D.fire [x, y], D.lamp [x, y], D.beam [x, y] (feixe de luz do teto), D.drop [x, y, fase] (gotas), D.crystal [x, y, fase] (brilho dos cristais e do minério), D.glint [x, y, fase] (reflexo das tochas no poço), D.mist [x, y, fase] (névoa azul), D.rays [x, y] (raios do cristal gigante).

func _flick(i: float) -> float:
	return 0.82 + 0.18 * sin(tt * 9.0 + i * 1.7) * sin(tt * 3.3 + i * 2.9)

func under() -> void:
	pass

func front() -> void:
	# pedras flutuantes em volta do cristal gigante, subindo e descendo devagar, com sombra no chão (D.float [x, y, textura, fase])
	for P in D.get("float", []):
		if not inview(P[0], P[1], 60): continue
		var t: Texture2D = P[2]
		if t == null: continue
		var dy := sin(tt * 0.9 + P[3]) * 5.0 - 14.0
		ell(P[0], P[1] + 4.0, t.get_width() * 0.35, 3.0, Color(0.1, 0.15, 0.25, 0.35), false, 12)
		im(t, P[0] - t.get_width() * 0.5, P[1] - t.get_height() + dy)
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
			fr(Color("#c8341a"), roundi(x) - 1, roundi(B[1] - h), 3, roundi(h)); fr(Color("#ff8a2a"), roundi(x), roundi(B[1] - h * 0.7), 2, roundi(h * 0.7)); fr(Color("#ffd86a"), roundi(x), roundi(B[1] - h * 0.3), 1, roundi(h * 0.3))
		var u2 := fmod(tt * 0.6 + n * 0.3, 1.0)
		fr(Color(1, 0.6, 0.2, 1.0 - u2), roundi(B[0] + sin(n + tt * 2) * 3), roundi(B[1] - 10 - u2 * 18), 1, 1)

func glow(_a: float) -> void:
	var G: Texture2D = main.lamp_glow
	var n := 0
	for B in D.fire:
		n += 1
		if not inview(B[0], B[1], 90): continue
		gl(G, B[0], B[1] - 4, 54, 0.5 * _flick(n), 1.0, false); gl(G, B[0], B[1] - 4, 14, 0.6 * _flick(n), 1.0, false)
	for L in D.lamp:
		n += 1
		if not inview(L[0], L[1], 60): continue
		gl(G, L[0], L[1], 30, 0.4 * _flick(n), 1.0, false); gl(G, L[0], L[1], 8, 0.6, 1.0, false)
	# feixe de luz fraca descendo da fenda do teto da Câmara Funda, com poeira brilhando (D.beam)
	for B in D.get("beam", []):
		if not inview(B[0], B[1], 120): continue
		var p := 0.75 + 0.25 * sin(tt * 0.5 + B[0] * 0.01)
		for i in 10:
			var w := 10.0 + i * 3.0
			fr(Color(1, 0.92, 0.7, 0.045 * p), roundi(B[0] - w * 0.5 + i * 4.0), roundi(B[1] - 120 + i * 12), int(w), 12)
		for j in 6:
			var u := fmod(tt * 0.12 + j / 6.0, 1.0)
			fr(Color(1, 0.95, 0.75, 0.6 * sin(u * PI)), roundi(B[0] + sin(j * 2.1 + tt * 0.3) * 8.0 + u * 20.0), roundi(B[1] - 110 + u * 110), 1, 1)
	# gotas pingando do teto e abrindo círculos (no lago do Salão do Eco e no chão do Salão das Estalactites) (D.drop [x, y, fase])
	for P in D.get("drop", []):
		if not inview(P[0], P[1], 40): continue
		var u := fmod(tt * 0.35 + P[2] * 0.137, 1.0)
		if u < 0.15:
			fr(Color(0.75, 0.9, 1.0, 0.8), roundi(P[0]), roundi(P[1] - 40.0 * (1.0 - u / 0.15)), 1, 2)
		else:
			var v := (u - 0.15) / 0.85
			ell(P[0], P[1], 2.0 + v * 12.0, 1.0 + v * 5.0, Color(0.75, 0.92, 1.0, 0.6 * (1.0 - v)), true, 18)
	# brilho azulado dos veios de cristal, pulsando devagar (D.crystal [x, y, fase])
	for C in D.get("crystal", []):
		if not inview(C[0], C[1], 40): continue
		var p := 0.6 + 0.4 * sin(tt * 1.2 + C[2])
		ell(C[0], C[1], 16.0, 10.0, Color(0.4, 0.8, 1.0, 0.10 * p), false, 18)
		ell(C[0], C[1], 7.0, 5.0, Color(0.6, 0.9, 1.0, 0.16 * p), false, 14)
		if p > 0.95: fr(Color(1, 1, 1, 0.8), roundi(C[0] + sin(C[2] * 5.0) * 4.0), roundi(C[1] - 3), 1, 1)
	# reflexo das tochas tremendo na água do lago (D.glint [x, y, fase])
	for P in D.get("glint", []):
		if not inview(P[0], P[1], 30): continue
		var a := 0.5 + 0.5 * sin(tt * 2.1 + P[2] * 3.0)
		fr(Color(1.0, 0.72, 0.38, 0.75 * a), roundi(P[0] + sin(tt * 0.7 + P[2]) * 3.0), roundi(P[1]), 5 + int(a * 6.0), 1)
	# névoa azul subindo do abismo e do poço (D.mist [x, y, fase])
	for M in D.get("mist", []):
		if not inview(M[0], M[1], 80): continue
		var u := fmod(tt * 0.05 + M[2] * 0.159, 1.0)
		ell(M[0] + sin(tt * 0.2 + M[2]) * 10.0, M[1] - u * 30.0, 34.0, 9.0, Color(0.6, 0.78, 1.0, 0.16 * sin(u * PI)), false, 18)
	# raios de luz azul girando devagar a partir do cristal gigante (D.rays [x, y])
	for R in D.get("rays", []):
		if not inview(R[0], R[1], 160): continue
		for i in 6:
			var an := tt * 0.15 + i * TAU / 6.0
			var p := 0.6 + 0.4 * sin(tt * 0.8 + i)
			for s in 14:
				var d := 10.0 + s * 9.0
				var w := 2.0 + s * 0.8
				ell(R[0] + cos(an) * d * 1.4, R[1] + sin(an) * d * 0.7, w, w * 0.6, Color(0.5, 0.8, 1.0, 0.05 * p * (1.0 - s / 14.0)), false, 10)
		ell(R[0], R[1], 26.0, 18.0, Color(0.5, 0.85, 1.0, 0.12 + 0.06 * sin(tt * 1.3)), false, 20)
