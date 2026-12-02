"""Gera a Tumba do Sacerdote (id 'tb', função priestTomb): a cripta atrás da tumba do leste do Pátio das Tumbas, no Planalto
   das Três Pirâmides (tp). Mesmo padrão do Interior da Grande Pirâmide (gera_piramide.py): salas retas de lajes, muro de
   blocos em volta, friso turquesa e ouro, tapetes de mosaico — o código das paredes e dos tapetes é lido de lá."""
import os
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py'), encoding='utf-8').read()
G = {'__file__': os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py')}
a = src.index('for d, pasta, arq in'); b = src.index('# ----------------------------------------------------------------'); c = src.index('for d, pasta in')
exec(src[:a], G); exec(src[b:c], G)
MOLDE, SHADER, gl, glx, HELPER = G['MOLDE'], G['SHADER'], G['gl'], G['glx'], G['HELPER']
gp = open(os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_piramide.py'), encoding='utf-8').read()
i = gp.index(' OBJ=""" const og'); j = gp.index(' rug(78,42,86,134)', i)
BASE = gp[i + len(' OBJ="""'):j]          # tochas, braseiros, colunas, paredes com friso, o muro e os tapetes
k = gp.index(' /* hieróglifos na face de todos os muros'); l = gp.index('""")', k)
GLIFOS = gp[k:l]

TB = dict(
 ID='tb', MS='tp', W=170, H=140, CH=134, FN='priestTomb', NOME='Tumba do Sacerdote',
 PORTA='da tumba do leste do Pátio das Tumbas, no Planalto das Três Pirâmides (tp),',
 DESC='''   A cripta de um sumo-sacerdote, escavada atrás da tumba do leste do Pátio das Tumbas. Mesmo padrão do Interior da Grande
   Pirâmide, e grande (pedido do Ricardo): a Escadaria desce para a Sala das Oferendas; dos lados, a Câmara dos Vasos e a
   Câmara dos Ritos; acima delas, a Galeria dos Escribas e a Galeria dos Sacerdotes (todas para caçar); e ao norte, no meio,
   a Câmara Funerária, com o altar do sacerdote. Eixo no x 85.''',
 ZN="['Tumba do Sacerdote','Escadaria','Sala das Oferendas','Câmara dos Vasos','Câmara dos Ritos','Câmara Funerária','Galeria dos Escribas','Galeria dos Sacerdotes']",
 HALLS="[[85,131,7,8,1,1],[85,107,23,16,2,1],[30,101,24,21,3,1],[140,101,24,21,4,1],[85,33,33,25,5,1],[26,21,20,13,6,1],[144,21,20,13,7,1]]",
 TUN="[[85,139,85,58],[54,107,116,107],[30,80,30,34],[140,80,140,34],[46,22,124,22]]",
 PRE=""" /* a planta em retângulos, simétrica, grande */
 for(let i=0;i<W*H;i++){TY[i]=3;Z[i]=0}
 const RM=(x0,y0,x1,y1,z,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){TY[y*W+x]=t;if(z>=0)Z[y*W+x]=z}};
 RM(78,124,92,H-1,1,2);RM(62,92,108,123,2,2);RM(6,80,54,122,3,2);RM(116,80,164,122,4,2);RM(52,8,118,58,5,2);RM(6,8,46,34,6,2);RM(124,8,164,34,7,2);
 RM(54,103,62,111,-1,2);RM(108,103,116,111,-1,2);RM(80,58,90,92,-1,2);RM(26,34,34,80,-1,2);RM(136,34,144,80,-1,2);RM(46,18,52,26,-1,2);RM(118,18,124,26,-1,2);
 for(let x=0;x<W;x++)if(x<81||x>88)TY[(H-1)*W+x]=3;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]!=2||Z[i]<3)continue;let dw=9;for(let d=1;d<9;d++){if(TY[i-d]==3||TY[i+d]==3||TY[i-d*W]==3||TY[i+d*W]==3){dw=d;break}}
  if(vn(x*16,y*16,40,446)+(dw<3?.3:0)>.8)TY[i]=1}""",
 SD=440, R0='[150,104,70]', R1='[170,124,84]', R2='[128,88,60]', R3='[184,140,96]',
 SLR='id<.33?196:id<.66?184:206', SLG='id<.33?142:id<.66?130:152', SLB='id<.33?84:id<.66?74:92',
 FR=92, FG=70, FB=50, VX='44*16+8', VY='58*16+8',
 OBJ=BASE + """ /* ===== a Escadaria: os degraus (no ov), braseiros e estandartes ===== */
 {for(let py=126*T;py<137*T;py++)for(let px=80*T;px<91*T;px++){const f=(py-126*T)%12;P((f<2?[226,186,124]:f<9?[190,146,92]:[120,84,52]).map(t=>t*(.94+.08*hq(px,py))),px,py)}
  braz(76,122);braz(94,122)}
 /* paredes de todas as salas: colunas encostadas (nunca na boca dos corredores) */
 const wallN=(x,y)=>!F[(y-2)*W+x]&&!F[(y-2)*W+x-1]&&!F[(y-2)*W+x+1],wallS=(x,y)=>!F[(y+1)*W+x]&&!F[(y+1)*W+x-1]&&!F[(y+1)*W+x+1];
 const wallW=(x,y)=>!F[y*W+x-1]&&!F[(y-1)*W+x-1]&&!F[(y+1)*W+x-1],wallE=(x,y)=>!F[y*W+x+1]&&!F[(y-1)*W+x+1]&&!F[(y+1)*W+x+1];
 const SALAS=[[62,92,108,123],[6,80,54,122],[116,80,164,122],[52,8,118,58],[6,8,46,34],[124,8,164,34]];
 SALAS.forEach(([x0,y0,x1,y1],k)=>{for(let x=x0+5;x<=x1-5;x+=7){if(wallN(x,y0+1))col(x,y0+1);if(wallS(x,y1))col(x,y1,hq(x,k)<.25?'tp_column_broken':'tp_column')}
  for(let y=y0+6;y<=y1-4;y+=7){if(wallW(x0,y))col(x0,y);if(wallE(x1,y))col(x1,y)}
  const cx=(x0+x1)>>1;wtorch(cx-8,y0+1,0);wtorch(cx+8,y0+1,1)});
 /* ===== Sala das Oferendas: o tapete no meio, dois reis de guarda, mesas de oferendas (jarros, mercadorias, baús) ===== */
 rug(78,100,92,116);for(const [x,f] of[[70,false],[100,true]])aNear('tp_king',x,96,{m:0,bw:0,road:0,fit:0,flip:f});
 for(const [x,y] of[[68,102],[102,102],[68,116],[102,116]])braz(x,y);
 for(const [n,x,y] of[['jar',65,98],['goods',65,108],['jar_broken',65,113],['ci_chest',105,98],['jar',105,108],['goods',105,113]])if(free(x,y))aPut(n,x,y,{bw:0,res:0,flip:x>85});
 /* ===== Câmara dos Vasos (oeste, caça): fileiras de jarros nas paredes, tapete no meio ===== */
 {const [x0,y0,x1,y1]=[6,80,54,122];rug(23,96,37,106);for(let x=x0+3;x<=x1-3;x+=2)for(const y of[y0+3,y1-2])if(free(x,y)&&hq(x,y)>.2)aPut(hq(x,y*3)<.2?'jar_broken':'jar',x,y,{bw:0,res:0,flip:hq(y,x)<.5});
  braz(x0+5,101);braz(x1-5,92);braz(x1-5,114)}
 /* ===== Câmara dos Ritos (leste, caça): obeliscos nos cantos, braseiros, blocos caídos, tapete no meio ===== */
 {const [x0,y0,x1,y1]=[116,80,164,122];rug(133,96,147,106);for(const [x,y] of[[121,85],[159,85],[121,117],[159,117],[140,85]])if(free(x,y))aPut('tp_obelisk',x,y,{bw:0,res:0});
  for(const [x,y] of[[128,92],[152,92],[128,112],[152,112]])braz(x,y);for(const [n,x,y] of[['tp_block2',120,100],['tp_block1',160,104],['tp_block3',145,119],['tp_block2',125,119]])if(free(x,y))aPut(n,x,y,{bw:0,res:0})}
 /* ===== Galeria dos Escribas (noroeste, caça): obeliscos com hieróglifos, pergaminhos e tábuas no chão (no ov) ===== */
 {const [x0,y0,x1,y1]=[6,8,46,34];rug(20,17,32,24);for(const [x,y] of[[11,12],[41,12],[11,30],[41,30]])if(free(x,y))aPut('tp_obelisk',x,y,{bw:0,res:0});braz(26,11);
  for(let q=0;q<30;q++){const x=(x0+2+hq(q,461)*(x1-x0-4))*T,y=(y0+2+hq(462,q)*(y1-y0-4))*T;if(Math.abs(x/T-26)<9&&Math.abs(y/T-21)<6)continue;if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;
   og.fillStyle='rgb(70,46,26)';og.fillRect(x-1,y-1,9,5);og.fillStyle='rgb(226,206,160)';og.fillRect(x,y,7,3);og.fillStyle='rgb(150,120,80)';og.fillRect(x,y,1,3);og.fillRect(x+6,y,1,3)}}
 /* ===== Galeria dos Sacerdotes (nordeste, caça): estátuas de reis em fila na parede de cima, jarros e baús ===== */
 {const [x0,y0,x1,y1]=[124,8,164,34];rug(138,17,150,24);for(let x=x0+4;x<=x1-4;x+=5){const y=y0+2;if(free(x,y))aPut(hq(x,7)<.25?'tp_king_broken':'tp_king',x,y,{bw:0,res:0,flip:x>144})}
  for(const [n,x,y] of[['ci_chest',127,28],['jar',161,28],['jar',127,22],['goods',161,22]])if(free(x,y))aPut(n,x,y,{bw:0,res:0});braz(144,31)}
 /* ===== Câmara Funerária: o altar do sacerdote na parede do fundo com o raio de luz, reis dos lados, um tapete comprido até
    ele, braseiros, oferendas de ouro no chão; o meio livre (pronta para um chefão) ===== */
 {let wy=-1;for(let y=3;y<20;y++)if(F[y*W+85]&&!F[(y-1)*W+85]){wy=y;break}
  const a0=ART.tp_altar,K=1.6,ca=mk(a0.width*K|0,a0.height*K|0),qa=ca.getContext('2d');qa.imageSmoothingEnabled=false;qa.drawImage(a0,0,0,ca.width,ca.height);
  put(ca,85*T+8-(ca.width>>1),(wy+4)*T);for(let y=wy+1;y<=wy+3;y++)for(let x=81;x<=89;x++)S[y*W+x]=1;aRes(78,wy,92,wy+5);
  fx.beam.push([85*T+8,(wy+2)*T]);dark.push([85*T+8,(wy+1)*T,160,.95]);
  for(const [x,f] of[[76,false],[94,true]])aNear('tp_king',x,wy+3,{bw:0,road:0,m:0,fit:0,flip:f});
  rug(82,wy+7,88,56);for(const [x,y] of[[72,wy+7],[98,wy+7],[66,30],[104,30],[66,48],[104,48]])braz(x,y);
  for(let k=0;k<120;k++){const x=(62+hq(k,441)*46)*T,y=(wy+6+hq(k,442)*12)*T;if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;if(Math.abs(x/T-85)<4)continue;og.fillStyle=hq(k,443)<.5?'#e8c040':'#b08820';og.fillRect(x|0,y|0,3,2);og.fillStyle='#fff0a0';og.fillRect(x|0,y|0,1,1)}}
 /* corredores: tochas e estandartes; areia escorrendo do teto; poeira dourada */
 wtorch(30,36,0);wtorch(140,36,1);wtorch(58,103,0);wtorch(112,103,1);
 for(const [x,f] of[[79,false],[91,true]])aNear('banner',x,90,{m:0,bw:0,road:0,fit:0,flip:f});
 for(const [x,y] of[[30,50],[140,50],[85,70],[40,90],[130,90],[20,20],[150,20]])fx.sand.push([x*T+8,y*T-4,hq(x,y)*6.28]);
 for(let k=0;k<60;k++)fx.dust.push([(56+hq(k,451)*58)*T,(10+hq(k,452)*110)*T,hq(k,453)*6.28]);
""" + GLIFOS)

d = dict(TB); d['HELPER'] = HELPER
pasta = 'Mapa_TumbaSacerdote'
os.makedirs(os.path.join(RAIZ, 'mapas', pasta), exist_ok=True)
js = MOLDE % d
for a_, b_ in [('for(let x=55;x<=64;x++){if(y==H-1&&(x<56||x>63))continue;', 'for(let x=80;x<=89;x++){if(y==H-1&&(x<81||x>88))continue;'),
               ('if(x<56||x>63)TY[(H-1)*W+x]=3', 'if(x<81||x>88)TY[(H-1)*W+x]=3'), ('q=[(H-2)*W+60]', 'q=[(H-2)*W+85]'),
               ('aRes(54,H-10,65,H-1)', 'aRes(79,H-10,90,H-1)'), ('[56,57,58,59,60,61,62,63].flatMap', '[81,82,83,84,85,86,87,88].flatMap'),
               ('a borda sul (colunas 56-63)', 'a borda sul (colunas 81-88)')]:
    assert a_ in js, a_
    js = js.replace(a_, b_)
open(os.path.join(RAIZ, 'mapas', pasta, 'tumba_sacerdote.js'), 'w', encoding='utf-8').write(js)
e = dict(TB)
for k in ('R0', 'R1', 'R2', 'R3'): e[k] = gl(TB[k])
for k in ('SLR', 'SLG', 'SLB'): e[k] = glx(TB[k])
open(os.path.join(RAIZ, 'mapas', pasta, 'tb_floor.gdshader'), 'w', encoding='utf-8').write(SHADER % e)
print('gerado', pasta)
