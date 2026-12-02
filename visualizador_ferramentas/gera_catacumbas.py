"""Gera as Catacumbas do Sacerdote (id 'cb', função priestCatacombs), atrás do muro desabado da Tumba do Sacerdote (tb).
   Lê o mesmo código de paredes da pirâmide (como a gera_tumba.py). Antigo cabeçalho: Gera a Tumba do Sacerdote (id 'tb', função priestTomb): a cripta atrás da tumba do leste do Pátio das Tumbas, no Planalto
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
# a Tumba do Sacerdote usa as cores da pirâmide (pedido do Ricardo), mas com coisas diferentes: o tapete tem desenho de ondas
# (no lugar dos losangos), água ritual, névoa e nichos com velas.
RUG_OLD = """const u=((px-x0*T)%16)-8,v=((py-y0*T)%16)-8,d=Math.abs(u)+Math.abs(v);
    c=d<3?[206,164,66]:d<6?[96,110,140]:d<7?[206,164,66]:[64,72,100];"""
RUG_NEW = """const yy=((py-y0*T)+Math.round(Math.sin((px-x0*T)*.26)*3)+120)%12;
    c=yy<2?[206,164,66]:yy<6?[96,110,140]:yy<7?[206,164,66]:[64,72,100];"""
assert RUG_OLD in BASE
BASE = BASE.replace(RUG_OLD, RUG_NEW)

CB = dict(
 ID='cb', MS='tb', W=120, H=120, CH=115, FN='priestCatacombs', NOME='Catacumbas do Sacerdote',
 PORTA='do rombo do muro desabado do Salão das Colunas, na Tumba do Sacerdote (tb),',
 DESC='''   As catacumbas atrás do muro desabado da Tumba do Sacerdote: corredores estreitos de pedra com as paredes cheias de
   lóculos (gavetas funerárias) e velas, ligando SEIS criptas para caçar (três de cada lado) e, no fundo, a Cripta do
   Sacerdote Eterno. Mais escuro e apertado que a tumba.''',
 ZN="['Catacumbas do Sacerdote','Entrada das Catacumbas','Corredor dos Lóculos','Cripta das Velas','Cripta dos Vasos','Cripta Desabada','Cripta das Oferendas','Cripta dos Selos','Cripta Alagada','Cripta do Sacerdote Eterno']",
 HALLS="[[60,111,6,8,1,1],[60,60,2,44,2,1],[22,88,17,11,3,1],[22,60,17,11,4,1],[22,32,17,11,5,1],[98,88,17,11,6,1],[98,60,17,11,7,1],[98,32,17,11,8,1],[60,11,18,8,9,1]]",
 TUN="[[60,119,60,4],[38,88,82,88],[38,60,82,60],[38,32,82,32]]",
 PRE=""" for(let i=0;i<W*H;i++){TY[i]=3;Z[i]=0}
 const RM=(x0,y0,x1,y1,z,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){TY[y*W+x]=t;if(z>=0)Z[y*W+x]=z}};
 RM(54,103,66,H-1,1,2);RM(58,20,62,103,2,2);RM(42,3,78,19,9,2);
 [[78,99],[50,71],[22,43]].forEach(([a,b],k)=>{RM(5,a,39,b,3+k,2);RM(81,a,115,b,6+k,2);const c=(a+b)>>1;RM(39,c-1,58,c+1,-1,2);RM(62,c-1,81,c+1,-1,2)});
 for(const [a,b] of[[71,78],[43,50]]){RM(20,a,24,b,-1,2);RM(96,a,100,b,-1,2)}
 for(let x=0;x<W;x++)if(x<56||x>63)TY[(H-1)*W+x]=3;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]!=2||Z[i]<3)continue;let dw=9;for(let d=1;d<9;d++){if(TY[i-d]==3||TY[i+d]==3||TY[i-d*W]==3||TY[i+d*W]==3){dw=d;break}}
  if(vn(x*16,y*16,40,546)+(dw<2?.2:0)>.9)TY[i]=1}""",
 SD=540, R0='[130,92,62]', R1='[148,106,72]', R2='[110,78,54]', R3='[160,120,84]',
 SLR='id<.33?168:id<.66?156:178', SLG='id<.33?120:id<.66?110:130', SLB='id<.33?74:id<.66?66:82',
 FR=84, FG=62, FB=44, VX='161*16+8', VY='90*16+8',
 OBJ=BASE + """ fx.glint=[];fx.mist=[];fx.crystal=[];
 const ROOMS=[[5,78,39,99],[5,50,39,71],[5,22,39,43],[81,78,115,99],[81,50,115,71],[81,22,115,43]];
 const SALAS=[[54,103,66,119],[42,3,78,19],...ROOMS];
 /* ===== os lóculos: as paredes dos corredores (e das criptas) cheias de gavetas funerárias escavadas na rocha, em fileiras,
    com uma vela ou um jarro em algumas (no ov, sobre a rocha, de lado de quem anda) ===== */
 for(let ty=0;ty<H;ty++)for(let tx=0;tx<W;tx++){if(F[ty*W+tx])continue;let near=false;for(const d of[1,2])for(const s2 of[-1,1]){const n=ty*W+tx+s2*d;if(tx+s2*d>=0&&tx+s2*d<W&&F[n])near=true}
  if(!near)continue;for(let py=ty*T;py<ty*T+16;py++)for(let px=tx*T;px<tx*T+16;px++){const row=Math.floor(py/9),slot=Math.floor((px+(row&1)*7)/14),u=(px+(row&1)*7)%14,v=py%9;
   let c=[150,110,72].map(t=>t*(.85+.15*hq(px>>1,py>>1)));if(u<1||v<1)c=[86,60,40];else if(u>1&&u<13&&v>1&&v<8){const k=hq(slot,row);c=k<.6?[24,16,10]:[176,150,110].map(t=>t*(.85+.15*hq(px,py)))}
   P(c,px,py)}
  for(let q=0;q<2;q++){const row=Math.floor((ty*T+3+q*9)/9),slot=Math.floor((tx*T+8+(row&1)*7)/14);if(hq(slot,row)<.6&&hq(slot*3,row*7)<.25){const px=slot*14-(row&1)*7+7,py=row*9+5;
    P([200,200,190],px,py);P([200,200,190],px,py+1);P([255,210,110],px,py-1);fx.crystal.push([px,py-1,hq(px,py)*6.28])}}}
 /* em todas as salas: colunas na parede de cima e tochas */
 SALAS.forEach(([x0,y0,x1,y1])=>{for(let x=x0+4;x<=x1-4;x+=6)if(F[(y0)*W+x]&&!F[(y0-1)*W+x])col(x,y0)});
 for(const [x,y] of[[57,40],[63,40],[57,70],[63,70],[57,95],[63,95]])wtorch(x,y,x>60?1:0);
 /* ===== Entrada: os degraus (no ov) e dois incensários ===== */
 {for(let py=106*T;py<117*T;py++)for(let px=56*T;px<65*T;px++){const f=(py-106*T)%12;P((f<2?[226,186,124]:f<9?[190,146,92]:[120,84,52]).map(t=>t*(.94+.08*hq(px,py))),px,py)}
  for(const x of[55,65])if(free(x,104)){aPut('tb_incense',x,104,{bw:0,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+6;fx.fire.push([px,py]);dark.push([px,py,90,1])}}
 /* ===== as seis criptas de caça: o meio livre; sarcófagos de pé na parede de cima, um braseiro, e um tema cada ===== */
 ROOMS.forEach((r,k)=>{const [x0,y0,x1,y1]=r,cx=(x0+x1)>>1,cy=(y0+y1)>>1;
  for(let x=x0+3;x<=x1-3;x+=5)if(free(x,y0+1))aPut('tb_sarc_up',x,y0+1,{bw:0,res:0,flip:x>cx});
  braz(x0+3,cy);braz(x1-3,cy);fx.beam.push([cx*T+8,(cy-1)*T]);dark.push([cx*T+8,cy*T,70,.4]);
  if(k==0){for(let q=0;q<10;q++){const x=x0+2+q*3,y=y1-1;if(free(x,y)&&q%2==0){aPut('tb_incense',x,y,{bw:0,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+6;fx.fire.push([px,py]);dark.push([px,py,70,.9])}}}
  else if(k==1){for(let x=x0+2;x<=x1-2;x+=2){const y=y1-1;if(free(x,y))aPut(hq(x,y)<.35?'tb_canopic1':hq(x,y)<.6?'tb_canopic2':'jar',x,y,{bw:0,res:0})}}
  else if(k==2){for(const [n,dx,dy] of[['tp_block2',3,5],['tp_block3',29,6],['tp_block1',5,17],['tp_block3',30,17],['tp_block1',15,19],['tp_block2',22,4]])if(free(x0+dx,y0+dy))aPut(n,x0+dx,y0+dy,{bw:0,res:0,flip:hq(dx,dy)<.5});
   fx.sand.push([(x0+8)*T,(y0+2)*T,1]);fx.sand.push([(x1-8)*T,(y0+2)*T,2])}
  else if(k==3){for(const [x,y] of[[x0+5,y1-2],[x1-5,y1-2]])if(free(x,y))aPut('tb_table',x,y,{bw:2,res:0});for(const x of[x0+10,x1-10])if(free(x,y1-1))aPut('tb_canopic1',x,y1-1,{bw:0,res:0})}
  else if(k==4){for(const [x,y] of[[x0+3,y0+5],[x1-3,y0+5],[x0+3,y1-2],[x1-3,y1-2]])if(free(x,y))aPut('tp_obelisk',x,y,{bw:0,res:0});
   for(let py=(cy-3)*T;py<(cy+4)*T;py++)for(let px=(cx-6)*T;px<(cx+7)*T;px++){const u=Math.abs((px-(cx*T+8))/1.6),v=Math.abs(py-(cy*T+8)),m=u+v;
    if(Math.abs(m-40)<1||Math.abs(m-26)<.8||(m<40&&(u<.7||v<.7)))P([206,164,66],px,py)}}   /* um selo em losango (sem círculo) */
  else{for(const [a,b,c2,d2] of[[x0+2,y1-5,x0+9,y1-1],[x1-9,y1-5,x1-2,y1-1]]){for(let y=b;y<=d2;y++)for(let x=a;x<=c2;x++)if(F[y*W+x])S[y*W+x]=1;
     for(let py=b*T-2;py<(d2+1)*T+2;py++)for(let px=a*T-2;px<(c2+1)*T+2;px++){const e=Math.min(px-(a*T-2),(c2+1)*T+1-px,py-(b*T-2),(d2+1)*T+1-py);let c;
      if(e<2)c=[70,48,30];else if(e<4)c=[206,164,66];else{const dd=Math.min(1,(e-4)/14),n=vn(px,py,22,571)*.6+vn(px,py,7,575)*.4;c=[40-22*dd+8*n,78-36*dd+10*n,74-28*dd+10*n];if(e<6)c=c.map(t=>t*1.25)}P(c,px,py)}
     for(let q=0;q<6;q++)fx.glint.push([(a+.5+hq(q,a)*(c2-a))*T,(b+.5+hq(b,q)*(d2-b))*T,hq(q,b)*6.28])}}});
 /* ===== Cripta do Sacerdote Eterno (o fundo): o sarcófago do sacerdote no meio do estrado, sarcófagos abertos dos lados,
    vasos canópicos, incensários e o raio de luz; o meio livre (pronta para um chefão) ===== */
 {const [x0,y0,x1,y1]=[42,3,78,19];
  for(let py=(y0+1)*T;py<(y0+6)*T;py++)for(let px=52*T;px<69*T;px++){const u=px%24,v=py%16;let c=(u==0||v==0)?[120,84,52]:[214,170,110];if(px<52*T+3||px>=69*T-3)c=[206,164,66];P(c.map(t=>t*(.94+.08*hq(px,py))),px,py)}
  aPut('tb_sarc',60,y0+5,{bw:2,br:3,res:1});fx.beam.push([60*T+8,(y0+2)*T]);dark.push([60*T+8,(y0+3)*T,140,.95]);
  for(const [x,f] of[[47,false],[73,true]])if(free(x,y0+5))aPut('tb_sarc_open',x,y0+5,{bw:2,br:2,res:1,flip:f});
  for(const dx of[-5,5])if(free(60+dx,y0+6)){aPut('tb_incense',60+dx,y0+6,{bw:0,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+6;fx.fire.push([px,py]);dark.push([px,py,90,1])}
  for(const dx of[-7,7])if(free(60+dx,y0+3))aPut('tb_canopic2',60+dx,y0+3,{bw:0,res:0});
  for(let k=0;k<12;k++)fx.mist.push([(44+hq(k,581)*32)*T,(y0+4+hq(k,582)*12)*T,hq(k,583)*6.28])}
 /* névoa nos corredores, teias nos cantos das criptas, poeira no ar */
 for(const y of[30,50,80,98])fx.mist.push([60*T+8,y*T,hq(y,1)*6.28]);
 for(const [x0,y0,x1,y1] of SALAS)for(const [cxp,cyp,sx,sy] of[[x0*T,y0*T,1,1],[(x1+1)*T,y0*T,-1,1],[x0*T,(y1+1)*T,1,-1],[(x1+1)*T,(y1+1)*T,-1,-1]]){const R=22+hq(cxp,cyp)*10;
  for(let a=0;a<=5;a++){const an=a/5*Math.PI/2;for(let r=0;r<R;r++){og.fillStyle='rgba(240,236,228,.5)';og.fillRect(cxp+sx*Math.cos(an)*r|0,cyp+sy*Math.sin(an)*r|0,1,1)}}
  for(const rr of[R*.35,R*.6,R*.85])for(let a=0;a<30;a++){const an=a/29*Math.PI/2,sag=1-.12*Math.sin(an*4);og.fillStyle='rgba(240,236,228,.45)';og.fillRect(cxp+sx*Math.cos(an)*rr*sag|0,cyp+sy*Math.sin(an)*rr*sag|0,1,1)}}
 for(let k=0;k<50;k++)fx.dust.push([(6+hq(k,591)*108)*T,(6+hq(k,592)*108)*T,hq(k,593)*6.28]);
""" + GLIFOS)

d = dict(CB); d['HELPER'] = HELPER
pasta = 'Mapa_CatacumbasSacerdote'
os.makedirs(os.path.join(RAIZ, 'mapas', pasta), exist_ok=True)
open(os.path.join(RAIZ, 'mapas', pasta, 'catacumbas.js'), 'w', encoding='utf-8').write(MOLDE % d)
e = dict(CB)
for k in ('R0', 'R1', 'R2', 'R3'): e[k] = gl(CB[k])
for k in ('SLR', 'SLG', 'SLB'): e[k] = glx(CB[k])
open(os.path.join(RAIZ, 'mapas', pasta, 'cb_floor.gdshader'), 'w', encoding='utf-8').write(SHADER % e)
print('gerado', pasta)
