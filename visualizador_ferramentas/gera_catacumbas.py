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

# lugares onde nada é posto (preenchido no OBJ: a frente das passagens)
BASE = BASE.replace("const free=(x,y)=>F[y*W+x]&&!S[y*W+x];", "const NOPUT=new Set();const free=(x,y)=>F[y*W+x]&&!S[y*W+x]&&!NOPUT.has(x+','+y);")
assert 'NOPUT' in BASE
CB = dict(
 ID='cb', MS='tb', W=120, H=150, CH=145, FN='priestCatacombs', NOME='Catacumbas do Sacerdote',
 PORTA='do rombo do muro de cima do Salão das Colunas, na Tumba do Sacerdote (tb),',
 DESC='''   As catacumbas atrás do muro desabado da Tumba do Sacerdote: corredores estreitos de pedra com as paredes cheias de
   lóculos (gavetas funerárias) e velas, ligando SEIS criptas para caçar (três de cada lado) e, no fundo, a Cripta do
   Sacerdote Eterno. Mais escuro e apertado que a tumba.''',
 ZN="['Catacumbas do Sacerdote','Entrada das Catacumbas','Corredor dos Lóculos','Cripta das Velas','Cripta dos Vasos','Cripta Desabada','Cripta das Oferendas','Cripta dos Selos','Cripta Alagada','Cripta do Sacerdote Eterno','Câmara Secreta','Cripta dos Guardiões','Cripta dos Escribas','Cripta das Colunas','Cripta dos Sarcófagos']",
 HALLS="[[60,111,6,8,1,1],[60,60,2,44,2,1],[22,88,17,11,3,1],[22,60,17,11,4,1],[22,32,17,11,5,1],[98,88,17,11,6,1],[98,60,17,11,7,1],[98,32,17,11,8,1],[60,11,18,8,9,1]]",
 TUN="[[60,149,60,4],[38,116,82,116],[38,88,82,88],[38,60,82,60],[38,32,82,32]]",
 PRE=""" for(let i=0;i<W*H;i++){TY[i]=3;Z[i]=0}
 const RM=(x0,y0,x1,y1,z,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){TY[y*W+x]=t;if(z>=0)Z[y*W+x]=z}};
 RM(54,131,66,H-1,1,2);RM(58,20,62,131,2,2);RM(42,3,78,19,9,2);
 [[78,99],[50,71],[22,43],[106,127]].forEach(([a,b],k)=>{const z=k<3?[3+k,6+k]:[11,12];RM(5,a,39,b,z[0],2);RM(81,a,115,b,z[1],2);const c=(a+b)>>1;RM(39,c-1,58,c+1,-1,2);RM(62,c-1,81,c+1,-1,2)});
 for(const [a,b] of[[71,78],[43,50],[99,106],[15,22]]){RM(20,a,24,b,-1,2);RM(96,a,100,b,-1,2)}
 /* as duas criptas do alto, dos lados da Cripta do Sacerdote Eterno, ligadas a ela e às criptas de baixo */
 RM(5,2,37,15,13,2);RM(83,2,115,15,14,2);RM(37,8,42,10,-1,2);RM(78,8,83,10,-1,2);
 RM(12,132,32,142,10,2);RM(22,127,23,132,-1,2);   /* a Câmara Secreta, atrás da Cripta dos Guardiões, por uma fenda estreita */
 /* cada cripta com um formato (pedido do Ricardo: não todas retângulos iguais); as passagens ficam abertas */
 const ROCK=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)TY[y*W+x]=3};
 ROCK(5,78,10,99);                                                          /* Cripta das Velas: mais estreita, uma galeria */
 ROCK(5,64,16,71);                                                          /* Cripta dos Vasos: em L */
 for(let d=0;d<7;d++){ROCK(81,78+d,87-d,78+d);ROCK(109+d,78+d,115,78+d);ROCK(81,99-d,87-d,99-d);ROCK(109+d,99-d,115,99-d)}   /* Oferendas: octógono */
 ROCK(81,50,89,55);ROCK(107,50,115,55);ROCK(81,66,89,71);ROCK(107,66,115,71);  /* Cripta dos Selos: em cruz */
 ROCK(5,106,15,109);ROCK(29,106,39,109);                                    /* Cripta dos Guardiões: degrau no alto, dos lados */
 for(const x of[84,109])for(let y=103;y<=105;y++)for(let q=0;q<4;q++)TY[y*W+x+q]=2;   /* Cripta dos Escribas: nichos (estantes) na parede de cima */
 for(let x=0;x<W;x++)if(x<56||x>63)TY[(H-1)*W+x]=3;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]!=2||Z[i]<3)continue;let dw=9;for(let d=1;d<9;d++){if(TY[i-d]==3||TY[i+d]==3||TY[i-d*W]==3||TY[i+d*W]==3){dw=d;break}}
  if(vn(x*16,y*16,40,546)+(dw<2?.2:0)>.9)TY[i]=1}""",
 SD=540, R0='[130,92,62]', R1='[148,106,72]', R2='[110,78,54]', R3='[160,120,84]',
 SLR='id<.33?168:id<.66?156:178', SLG='id<.33?120:id<.66?110:130', SLB='id<.33?74:id<.66?66:82',
 FR=84, FG=62, FB=44, VX='133*16+8', VY='75*16+8',
 OBJ=BASE + """ fx.glint=[];fx.mist=[];fx.crystal=[];
 const ROOMS=[[5,78,39,99],[5,50,39,71],[5,22,39,43],[81,78,115,99],[81,50,115,71],[81,22,115,43],[5,106,39,127],[81,106,115,127],[5,2,37,15],[83,2,115,15]];
 const SALAS=[[54,131,66,149],[42,3,78,19],...ROOMS];
 /* nada na frente das passagens (pedido do Ricardo): os tiles a até 3 de um corredor ficam sem objetos */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!F[i]||Z[i]!=0)continue;for(let j=-3;j<=3;j++)for(let q=-3;q<=3;q++){const xx=x+q,yy=y+j;if(xx<0||yy<0||xx>=W||yy>=H)continue;if(Z[yy*W+xx]>=3){NOPUT.add(xx+','+yy);AUSE[yy*W+xx]=1}}}
 /* ===== os lóculos: as paredes dos corredores (e das criptas) cheias de gavetas funerárias escavadas na rocha, em fileiras,
    com uma vela ou um jarro em algumas (no ov, sobre a rocha, de lado de quem anda) ===== */
 for(let ty=0;ty<H;ty++)for(let tx=0;tx<W;tx++){if(F[ty*W+tx])continue;let near=false;for(const d of[1,2])for(const s2 of[-1,1]){const n=ty*W+tx+s2*d;if(tx+s2*d>=0&&tx+s2*d<W&&F[n])near=true}
  if(!near)continue;for(let py=ty*T;py<ty*T+16;py++)for(let px=tx*T;px<tx*T+16;px++){const row=Math.floor(py/9),slot=Math.floor((px+(row&1)*7)/14),u=(px+(row&1)*7)%14,v=py%9;
   let c=[150,110,72].map(t=>t*(.85+.15*hq(px>>1,py>>1)));if(u<1||v<1)c=[86,60,40];else if(u>1&&u<13&&v>1&&v<8){const k=hq(slot,row);c=k<.6?[24,16,10]:[176,150,110].map(t=>t*(.85+.15*hq(px,py)));if(k>=.6&&k<.8){const uu=u-7,vv=v-4;if(Math.abs(uu)<=1&&Math.abs(vv)<=1)c=[150,58,38];else if((u==3||u==11)&&v>2&&v<7&&(v+slot)%2)c=[60,80,130];else if(v==2||v==6)c=[150,124,86]}}
   P(c,px,py)}
  for(let q=0;q<2;q++){const row=Math.floor((ty*T+3+q*9)/9),slot=Math.floor((tx*T+8+(row&1)*7)/14);if(hq(slot,row)<.6&&hq(slot*3,row*7)<.25){const px=slot*14-(row&1)*7+7,py=row*9+5;
    P([200,200,190],px,py);P([200,200,190],px,py+1);P([255,210,110],px,py-1);fx.crystal.push([px,py-1,hq(px,py)*6.28])}}}
 /* em todas as salas: colunas na parede de cima e tochas */
 [[54,131,66,149],[42,3,78,19]].forEach(([x0,y0,x1,y1])=>{for(let x=x0+4;x<=x1-4;x+=6)if(F[(y0)*W+x]&&!F[(y0-1)*W+x])col(x,y0)});
 for(const [x,y] of[[57,40],[63,40],[57,70],[63,70],[57,95],[63,95],[57,122],[63,122]])wtorch(x,y,x>60?1:0);
 /* ===== Entrada: os degraus (no ov) e dois incensários ===== */
 {for(let py=134*T;py<145*T;py++)for(let px=56*T;px<65*T;px++){const f=(py-134*T)%12;P((f<2?[226,186,124]:f<9?[190,146,92]:[120,84,52]).map(t=>t*(.94+.08*hq(px,py))),px,py)}
  for(const x of[55,65])if(free(x,132)){aPut('tb_incense',x,132,{bw:0,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+6;fx.fire.push([px,py]);dark.push([px,py,90,1])}}
 /* ===== as seis criptas de caça: o meio livre; sarcófagos de pé na parede de cima, um braseiro, e um tema cada ===== */
 ROOMS.forEach((r,k)=>{const [x0,y0,x1,y1]=r,cx=(x0+x1)>>1,cy=(y0+y1)>>1;
  if(k==9)for(let x=x0+3;x<=x1-3;x+=5)if(free(x,y0+1))aPut('tb_sarc_up',x,y0+1,{bw:0,res:0,flip:x>cx});
  const lit=(x,y,n,rad)=>{if(!free(x,y))return;aPut(n,x,y,{bw:0,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+(n=='ci_lantern'?12:6);fx.fire.push([px,py]);dark.push([px,py,rad,1])};
  /* no alto de cada cripta, uma coisa só dela */
  if(k==1){for(const x of[x0+8,x1-8])col(x,y0+2,'tp_column_broken');lit(x0+4,y0+3,'ci_lantern',100)}                       /* Vasos: lampião entre colunas quebradas */
  else if(k==3){if(free(cx,y0+2))aPut('tb_table',cx,y0+2,{bw:2,res:0});lit(cx-6,y0+3,'tb_incense',90);lit(cx+6,y0+3,'tb_incense',90)}   /* Oferendas: o altar das oferendas */
  else if(k==4){if(free(cx,y0+3))aPut('tp_altar',cx,y0+3,{bw:2,br:2,res:0});fx.beam.push([cx*T+8,(y0+2)*T])}                   /* Selos: o altar do selo no braço de cima da cruz */
  else if(k==6){for(const x of[x0+14,x1-14])if(free(x,y0+5))aPut('banner',x,y0+5,{bw:0,res:0,flip:x>cx});lit(x0+4,y0+6,'ci_lantern',110);lit(x1-4,y0+6,'ci_lantern',110)}   /* Guardiões: estandartes e lampião */
  else if(k==7){for(const x of[85,110])for(const q of[0,2])if(free(x+q,104))aPut(q?'jar':'ci_chest',x+q,104,{bw:0,res:0});lit(x1-4,y0+3,'ci_lantern',100)}   /* Escribas: baús e jarros nos nichos */
  else if(k==0){for(let x=x0+9;x<=x1-3;x+=4)lit(x,y0+2,'tb_incense',70)}                                                      /* Velas: incensários no alto também */
  else if(k==8){for(let py=(y0+1)*T;py<(y0+4)*T+6;py++)for(let px=(cx-4)*T;px<(cx+5)*T;px++){const u=px%24,v=py%16,e=Math.min(px-(cx-4)*T,(cx+5)*T-1-px);let c=(u==0||v==0)?[120,84,52]:[214,170,110];
    if(e<3)c=[206,164,66];if(py>=(y0+4)*T)c=py<(y0+4)*T+2?[226,186,124]:py<(y0+4)*T+5?[160,118,74]:[70,48,30];if(e<1)c=[70,48,30];P(c.map(t=>t*(.94+.08*hq(px,py))),px,py)}
   for(const [dx,n] of[[-3,'tb_canopic1'],[-1,'tb_canopic2'],[1,'tb_canopic2'],[3,'tb_canopic1']])aPut(n,cx+dx,y0+3,{bw:0,res:0,flip:dx>0});
   for(let x=cx-4;x<=cx+4;x++)S[(y0+3)*W+x]=1;dark.push([cx*T+8,(y0+2)*T,90,.85]);lit(x0+5,y0+3,'ci_lantern',100);lit(x1-5,y0+3,'ci_lantern',100)}else if(k==9){lit(cx,y0+6,'tb_incense',90)}
  if(k==3||k==4)braz(x0+3,cy),braz(x1-3,cy);fx.beam.push([cx*T+8,(cy-1)*T]);dark.push([cx*T+8,cy*T,70,.4]);
  if(k==0){for(let q=0;q<10;q++){const x=x0+2+q*3,y=y1-1;if(free(x,y)&&q%2==0){aPut('tb_incense',x,y,{bw:0,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+6;fx.fire.push([px,py]);dark.push([px,py,70,.9])}}}
  else if(k==1){for(let x=x0+2;x<=x1-2;x+=2){const y=y1-1;if(free(x,y))aPut(hq(x,y)<.35?'tb_canopic1':hq(x,y)<.6?'tb_canopic2':'jar',x,y,{bw:0,res:0})}}
  else if(k==2){for(const [n,dx,dy] of[['tp_block2',3,5],['tp_block3',29,6],['tp_block1',5,17],['tp_block3',30,17],['tp_block1',15,19],['tp_block2',22,4]])if(free(x0+dx,y0+dy))aPut(n,x0+dx,y0+dy,{bw:0,res:0,flip:hq(dx,dy)<.5});
   fx.sand.push([(x0+8)*T,(y0+2)*T,1]);fx.sand.push([(x1-8)*T,(y0+2)*T,2])}
  else if(k==3){for(const [x,y] of[[x0+5,y1-2],[x1-5,y1-2]])if(free(x,y))aPut('tb_table',x,y,{bw:2,res:0});for(const x of[x0+10,x1-10])if(free(x,y1-1))aPut('tb_canopic1',x,y1-1,{bw:0,res:0})}
  else if(k==4){for(const [x,y] of[[x0+3,y0+5],[x1-3,y0+5],[x0+3,y1-2],[x1-3,y1-2]])if(free(x,y))aPut('tp_obelisk',x,y,{bw:0,res:0});
   for(let py=(cy-3)*T;py<(cy+4)*T;py++)for(let px=(cx-6)*T;px<(cx+7)*T;px++){const u=Math.abs((px-(cx*T+8))/1.6),v=Math.abs(py-(cy*T+8)),m=u+v;
    if(Math.abs(m-40)<1||Math.abs(m-26)<.8||(m<40&&(u<.7||v<.7)))P([206,164,66],px,py)}}   /* um selo em losango (sem círculo) */
  else if(k==6){for(let x=x0+4;x<=x1-4;x+=4)if(free(x,y1-1))aPut(hq(x,5)<.25?'tp_king_broken':'tp_king',x,y1-1,{bw:0,res:0,flip:x>cx})}
  else if(k==7){for(const [x,y,n] of[[x0+3,y1-1,'ci_chest'],[x0+6,y1-1,'jar'],[x1-3,y1-1,'ci_chest'],[x1-6,y1-1,'jar_broken']])if(free(x,y))aPut(n,x,y,{bw:0,res:0,flip:x>cx});
   for(let q=0;q<40;q++){const x=(x0+2+hq(q,741)*(x1-x0-4))*T,y=(y0+3+hq(742,q)*(y1-y0-5))*T;if(Math.abs(x/T-cx)<9&&Math.abs(y/T-cy)<5)continue;if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;
    og.fillStyle='rgb(70,46,26)';og.fillRect(x-1,y-1,9,5);og.fillStyle='rgb(226,206,160)';og.fillRect(x,y,7,3);og.fillStyle='rgb(150,120,80)';og.fillRect(x,y,1,3);og.fillRect(x+6,y,1,3)}}
  else if(k==8){for(let x=x0+5;x<=x1-5;x+=5){col(x,y1-1,hq(x,1)<.35?'tp_column_broken':'tp_column')}for(const [n,dx,dy] of[['tp_block2',6,6],['tp_block1',26,9]])if(free(x0+dx,y0+dy))aPut(n,x0+dx,y0+dy,{bw:0,res:0})}
  else if(k==9){for(const [x,y,f] of[[x0+6,y1-2,false],[x1-6,y1-2,true]])if(free(x,y))aPut('tb_sarc_open',x,y,{bw:2,br:2,res:1,flip:f})}
  else if(false){for(const [a,b,c2,d2] of[[x0+2,y1-5,x0+9,y1-1],[x1-9,y1-5,x1-2,y1-1]]){for(let y=b;y<=d2;y++)for(let x=a;x<=c2;x++)if(F[y*W+x])S[y*W+x]=1;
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
  for(const [x,f] of[[47,false],[73,true]])if(free(x,y1-2)){aPut('cb_embalm',x,y1-2,{bw:3,br:2,res:0,flip:f});dark.push([x*T+8,(y1-3)*T,80,.7])}
  for(let k=0;k<12;k++)fx.mist.push([(44+hq(k,581)*32)*T,(y0+4+hq(k,582)*12)*T,hq(k,583)*6.28])}
 {const pile=(px,py)=>{for(let j=-8;j<=5;j++)for(let i=-17;i<=17;i++){const d=(i*i)/289+(j*j)/(j<0?64:25);if(d>1||hq(px+i,py+j)>1.25-d)continue;
    const lit=(-i*.5-j*1.6)/14;let c=d>.8?[120,86,52]:lit>.25?[240,206,146]:lit>-.1?[222,184,122]:[188,146,92];if(j>=3&&d>.55)c=[108,76,46];
    P(c.map(t=>t*(.94+.08*hq(px+i*3,py+j))),px+i,py+j)}
   for(let q=0;q<14;q++){const i=(hq(q,px)*44-22)|0,j=(hq(py,q)*14-5)|0;P([214,176,116],px+i,py+j)}};
  for(const [x,y] of[[59,36],[61,66],[59,101],[61,126],[46,31],[74,87],[30,52],[86,114],[8,54],[84,25],[46,117],[74,33]])if(F[y*W+x]){const px=x*T+8,py=y*T;fx.sand.push([px,py-30,hq(x,y)*6.28]);pile(px,py+6);dark.push([px,py,56,.75])}}
 /* névoa nos corredores, teias nos cantos das criptas, poeira no ar */
 for(const y of[30,50,80,98,112,124])fx.mist.push([60*T+8,y*T,hq(y,1)*6.28]);
 for(const [x0,y0,x1,y1] of SALAS)for(const [cxp,cyp,sx,sy] of[[x0*T,y0*T,1,1],[(x1+1)*T,y0*T,-1,1],[x0*T,(y1+1)*T,1,-1],[(x1+1)*T,(y1+1)*T,-1,-1]]){const R=22+hq(cxp,cyp)*10;
  for(let a=0;a<=5;a++){const an=a/5*Math.PI/2;for(let r=0;r<R;r++){og.fillStyle='rgba(240,236,228,.5)';og.fillRect(cxp+sx*Math.cos(an)*r|0,cyp+sy*Math.sin(an)*r|0,1,1)}}
  for(const rr of[R*.35,R*.6,R*.85])for(let a=0;a<30;a++){const an=a/29*Math.PI/2,sag=1-.12*Math.sin(an*4);og.fillStyle='rgba(240,236,228,.45)';og.fillRect(cxp+sx*Math.cos(an)*rr*sag|0,cyp+sy*Math.sin(an)*rr*sag|0,1,1)}}
 for(let k=0;k<50;k++)fx.dust.push([(6+hq(k,591)*108)*T,(6+hq(k,592)*138)*T,hq(k,593)*6.28]);
 /* ===== corredores mais vivos: velas no chão encostadas nas paredes do corredor, poças de cera e jarros quebrados ===== */
 {const candle=(px,py,k)=>{for(let j=-2;j<=2;j++)for(let i=-4;i<=4;i++){if((i*i)/16+(j*j)/4>1)continue;P([232,222,196].map(t=>t*(.85+.15*hq(px+i,py+j))),px+i,py+j)}
   const n=1+(hq(k,px)*3|0);for(let q=0;q<n;q++){const cx=px-3+q*3,h=4+(hq(q,k)*5|0);for(let y=0;y<h;y++){P([236,230,214],cx,py-1-y);P([206,198,180],cx+1,py-1-y)}P([255,210,110],cx,py-2-h);fx.crystal.push([cx,py-2-h,hq(cx,k)*6.28])}};
  let k=0;for(let y=24;y<=128;y+=3){for(const x of[58,62]){if(!F[y*W+x]||hq(x,y)>.55)continue;candle(x*T+(x<60?5:11),y*T+10,k++)}}
  for(const [x0,y0,x1,y1] of[[39,31,58,33],[62,31,81,33],[39,59,58,61],[62,59,81,61],[39,87,58,89],[62,87,81,89],[39,115,58,117],[62,115,81,117]])for(let x=x0+2;x<=x1-2;x+=4)if(hq(x,y0)<.5)candle(x*T+8,y0*T+5,k++);
  for(const [x,y] of[[58,46],[62,76],[58,92],[62,26],[44,32],[76,60],[48,88]])if(free(x,y))aPut('jar_broken',x,y,{bw:0,res:0,flip:x>60})}
 /* ===== Cripta Desabada: o teto caiu na beirada de cima — um monte de entulho grande, um raio de luz pelo buraco e areia
    caindo sem parar ===== */
 {const [x0,y0,x1,y1]=ROOMS[2],cx=(x0+x1)>>1,px0=(cx-6)*T,py0=(y0+1)*T;
  for(let q=0;q<160;q++){const t=hq(q,701),px=px0+hq(q,702)*12*T,py=py0+t*t*5*T,w=3+(hq(q,703)*8|0),h=2+(hq(q,704)*5|0);
   P([70,48,30],px-1,py-1);for(let j=0;j<h;j++)for(let i=0;i<w;i++)P([200,152,96].map(t2=>t2*(.75+.3*hq(px+i,py+j))),px+i,py+j)}
  for(const [n,dx,dy] of[['tp_block2',-3,2],['tp_block3',2,3],['tp_block1',-1,4],['tp_block2',4,2],['tp_block1',0,2]]){const x=cx+dx,y=y0+dy;if(F[y*W+x]&&!S[y*W+x])aPut(n,x,y,{bw:0,res:0,flip:dx>0})}
  fx.beam.push([cx*T+8,(y0+4)*T]);dark.push([cx*T+8,(y0+3)*T,120,.9]);for(const dx of[-4,-1,2,5])fx.sand.push([(cx+dx)*T,(y0+1)*T-4,hq(dx,3)*6.28])}
 /* ===== Cripta Alagada: a água ocupa os dois lados da sala (em cima e embaixo da passagem do meio), com o chão encharcado em
    volta; uma passarela seca atravessa pelo meio e o centro fica seco para caçar ===== */
 {const [x0,y0,x1,y1]=ROOMS[5],cy=(y0+y1)>>1;
  for(let py=y0*T;py<(y1+1)*T;py++)for(let px=x0*T;px<(x1+1)*T;px++){const tx=Math.floor(px/T),ty=Math.floor(py/T);if(!F[ty*W+tx]||S[ty*W+tx])continue;og.fillStyle='rgba(40,60,60,.22)';og.fillRect(px,py,1,1)}
  for(const [a,b,c2,d2] of[[x0+2,y0+3,x0+11,cy-3],[x0+2,cy+3,x0+11,y1-1],[x1-11,y0+3,x1-2,cy-3],[x1-11,cy+3,x1-2,y1-1]]){for(let y=b;y<=d2;y++)for(let x=a;x<=c2;x++)if(F[y*W+x])S[y*W+x]=1;
   for(let py=b*T-2;py<(d2+1)*T+2;py++)for(let px=a*T-2;px<(c2+1)*T+2;px++){const e=Math.min(px-(a*T-2),(c2+1)*T+1-px,py-(b*T-2),(d2+1)*T+1-py);let c;
    if(e<2)c=[70,48,30];else if(e<4)c=[150,120,80];else{const dd=Math.min(1,(e-4)/14),n=vn(px,py,22,711)*.6+vn(px,py,7,715)*.4;c=[40-22*dd+8*n,78-36*dd+10*n,74-28*dd+10*n];if(e<6)c=c.map(t=>t*1.25)}P(c,px,py)}
   for(let q=0;q<8;q++)fx.glint.push([(a+.5+hq(q,a)*(c2-a))*T,(b+.5+hq(b,q)*(d2-b))*T,hq(q,b)*6.28])}
  for(let k=0;k<6;k++)fx.mist.push([(x0+4+hq(k,721)*(x1-x0-8))*T,(y0+4+hq(k,722)*(y1-y0-6))*T,hq(k,723)*6.28])}
 /* ===== Câmara Secreta: atrás da Cripta das Velas, por uma fenda estreita na parede de baixo (x 22-23): baús de tesouro,
    moedas e vasos, com um raio de luz ===== */
 {const [x0,y0,x1,y1]=[12,132,32,142];for(const [x,y] of[[14,134],[30,134],[14,141],[30,141],[22,134]])if(free(x,y))aPut('ci_chest',x,y,{bw:0,res:0,flip:x>22});
  for(const [x,y,n] of[[18,134,'tb_canopic1'],[26,134,'tb_canopic2']])if(free(x,y))aPut(n,x,y,{bw:0,res:0});
  for(let k=0;k<140;k++){const x=(x0+1+hq(k,731)*(x1-x0-2))*T,y=(y0+1+hq(k,732)*(y1-y0-2))*T;if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;og.fillStyle=hq(k,733)<.5?'#e8c040':'#b08820';og.fillRect(x|0,y|0,3,2);og.fillStyle='#fff0a0';og.fillRect(x|0,y|0,1,1)}
  fx.beam.push([22*T+8,136*T]);dark.push([22*T+8,137*T,90,.8])}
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
