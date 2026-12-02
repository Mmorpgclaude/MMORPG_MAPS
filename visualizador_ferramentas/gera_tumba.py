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
 ID='tb', MS='tp', W=120, H=84, CH=78, FN='priestTomb', NOME='Tumba do Sacerdote',
 PORTA='da tumba do leste do Pátio das Tumbas, no Planalto das Três Pirâmides (tp),',
 DESC='''   A cripta de um sumo-sacerdote, escavada atrás da tumba do leste do Pátio das Tumbas. Mesmo padrão do Interior da Grande
   Pirâmide: a Escadaria desce para a Sala das Oferendas; dos lados, a Câmara dos Vasos e a Câmara dos Ritos (para caçar),
   e ao norte a Câmara Funerária, com o altar do sacerdote.''',
 ZN="['Tumba do Sacerdote','Escadaria','Sala das Oferendas','Câmara dos Vasos','Câmara dos Ritos','Câmara Funerária']",
 HALLS="[[60,77,5,6,1,1],[60,61,16,9,2,1],[23,57,15,13,3,1],[97,57,15,13,4,1],[60,22,24,14,5,1]]",
 TUN="[[60,83,60,52],[38,61,82,61],[60,52,60,36],[23,44,23,28],[97,44,97,28]]",
 PRE=""" /* a planta em retângulos, simétrica (mesmo padrão do Interior da Grande Pirâmide) */
 for(let i=0;i<W*H;i++){TY[i]=3;Z[i]=0}
 const RM=(x0,y0,x1,y1,z,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){TY[y*W+x]=t;if(z>=0)Z[y*W+x]=z}};
 RM(55,71,65,H-1,1,2);RM(44,52,76,70,2,2);RM(8,44,38,70,3,2);RM(82,44,112,70,4,2);RM(36,8,84,36,5,2);
 RM(38,58,44,64,-1,2);RM(76,58,82,64,-1,2);RM(56,36,64,52,-1,2);RM(20,24,26,44,-1,2);RM(94,24,100,44,-1,2);RM(26,24,36,30,-1,2);RM(84,24,94,30,-1,2);
 for(let x=0;x<W;x++)if(x<56||x>63)TY[(H-1)*W+x]=3;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]!=2||Z[i]<3)continue;let dw=9;for(let d=1;d<9;d++){if(TY[i-d]==3||TY[i+d]==3||TY[i-d*W]==3||TY[i+d*W]==3){dw=d;break}}
  if(vn(x*16,y*16,40,446)+(dw<3?.3:0)>.8)TY[i]=1}""",
 SD=440, R0='[150,104,70]', R1='[170,124,84]', R2='[128,88,60]', R3='[184,140,96]',
 SLR='id<.33?196:id<.66?184:206', SLG='id<.33?142:id<.66?130:152', SLB='id<.33?84:id<.66?74:92',
 FR=92, FG=70, FB=50, VX='44*16+8', VY='58*16+8',
 OBJ=BASE + """ /* ===== a Escadaria: os degraus (no ov), braseiros e dois reis de guarda ===== */
 {for(let py=73*T;py<82*T;py++)for(let px=56*T;px<65*T;px++){const f=(py-73*T)%12;P((f<2?[226,186,124]:f<9?[190,146,92]:[120,84,52]).map(t=>t*(.94+.08*hq(px,py))),px,py)}
  braz(52,70);braz(68,70)}
 /* ===== Sala das Oferendas: o tapete no meio, colunas, estátuas e mesas de oferendas (jarros e mercadorias) ===== */
 rug(55,56,65,66);for(const x of[47,73])for(const y of[55,67])col(x,y);
 for(const [x,f] of[[50,false],[70,true]])aNear('tp_king',x,54,{m:0,bw:0,road:0,fit:0,flip:f});
 for(const [n,x,y] of[['jar',46,60],['goods',46,63],['jar_broken',74,60],['ci_chest',74,63]])if(free(x,y))aPut(n,x,y,{bw:0,res:0,flip:x>60});
 wtorch(52,52,0);wtorch(68,52,1);
 /* ===== Câmara dos Vasos (oeste, caça): fileiras de jarros nas paredes, tapete no meio ===== */
 {const [x0,y0,x1,y1]=[8,44,38,70];rug(19,54,27,60);for(let x=x0+3;x<=x1-3;x+=2)for(const y of[y0+2,y1-1])if(free(x,y)&&hq(x,y)>.2)aPut(hq(x,y*3)<.2?'jar_broken':'jar',x,y,{bw:0,res:0,flip:hq(y,x)<.5});
  braz(x0+4,57);col(x0+2,y0+4);col(x0+2,y1-4);wtorch(16,y0+1,0);wtorch(30,y0+1,1)}
 /* ===== Câmara dos Ritos (leste, caça): obeliscos e braseiros em volta, blocos caídos, tapete no meio ===== */
 {const [x0,y0,x1,y1]=[82,44,112,70];rug(93,54,101,60);for(const [x,y] of[[86,48],[108,48],[86,66],[108,66]])if(free(x,y))aPut('tp_obelisk',x,y,{bw:0,res:0});
  for(const [x,y] of[[97,47],[90,57],[104,57]])braz(x,y);for(const [n,x,y] of[['tp_block2',85,56],['tp_block1',110,60],['tp_block3',100,68]])if(free(x,y))aPut(n,x,y,{bw:0,res:0});
  wtorch(90,y0+1,0);wtorch(104,y0+1,1)}
 /* ===== Câmara Funerária: o altar do sacerdote na parede do fundo com o raio de luz, reis dos lados, colunas, braseiros,
    oferendas de ouro no chão; o meio livre (pronta para um chefão) ===== */
 {const [x0,y0,x1,y1]=[36,8,84,36];let wy=-1;for(let y=3;y<20;y++)if(F[y*W+60]&&!F[(y-1)*W+60]){wy=y;break}
  aPut('tp_altar',60,wy+2,{bw:2,br:2,res:1});fx.beam.push([60*T+8,(wy+1)*T]);dark.push([60*T+8,wy*T,130,.9]);
  for(const [x,f] of[[54,false],[66,true]])aNear('tp_king',x,wy+2,{bw:0,road:0,m:0,fit:0,flip:f});
  rug(54,wy+5,66,wy+7);for(let x=x0+4;x<=x1-4;x+=8){col(x,y0+2);col(x,y1-1,hq(x,3)<.3?'tp_column_broken':'tp_column')}
  braz(46,wy+4);braz(74,wy+4);braz(42,28);braz(78,28);wtorch(50,wy+1,0);wtorch(70,wy+1,1);
  for(let k=0;k<50;k++){const x=(44+hq(k,441)*32)*T,y=(wy+4+hq(k,442)*8)*T;if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;og.fillStyle=hq(k,443)<.5?'#e8c040':'#b08820';og.fillRect(x|0,y|0,3,2);og.fillStyle='#fff0a0';og.fillRect(x|0,y|0,1,1)}}
 /* corredores: tochas; areia escorrendo do teto; poeira dourada */
 wtorch(23,26,0);wtorch(97,26,1);for(const [x,y] of[[23,44],[97,44],[60,52],[30,57],[90,57]])fx.sand.push([x*T+8,y*T-4,hq(x,y)*6.28]);
 for(let k=0;k<30;k++)fx.dust.push([(40+hq(k,451)*40)*T,(10+hq(k,452)*60)*T,hq(k,453)*6.28]);
""" + GLIFOS)

d = dict(TB); d['HELPER'] = HELPER
pasta = 'Mapa_TumbaSacerdote'
os.makedirs(os.path.join(RAIZ, 'mapas', pasta), exist_ok=True)
open(os.path.join(RAIZ, 'mapas', pasta, 'tumba_sacerdote.js'), 'w', encoding='utf-8').write(MOLDE % d)
e = dict(TB)
for k in ('R0', 'R1', 'R2', 'R3'): e[k] = gl(TB[k])
for k in ('SLR', 'SLG', 'SLB'): e[k] = glx(TB[k])
open(os.path.join(RAIZ, 'mapas', pasta, 'tb_floor.gdshader'), 'w', encoding='utf-8').write(SHADER % e)
print('gerado', pasta)
