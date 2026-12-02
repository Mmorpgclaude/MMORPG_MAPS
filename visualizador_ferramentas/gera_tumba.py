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
# a Tumba do Sacerdote usa as cores da pirâmide (pedido do Ricardo), mas com coisas diferentes: o tapete tem desenho de ondas
# (no lugar dos losangos), água ritual, névoa e nichos com velas.
RUG_OLD = """const u=((px-x0*T)%16)-8,v=((py-y0*T)%16)-8,d=Math.abs(u)+Math.abs(v);
    c=d<3?[206,164,66]:d<6?[96,110,140]:d<7?[206,164,66]:[64,72,100];"""
RUG_NEW = """const yy=((py-y0*T)+Math.round(Math.sin((px-x0*T)*.26)*3)+120)%12;
    c=yy<2?[206,164,66]:yy<6?[96,110,140]:yy<7?[206,164,66]:[64,72,100];"""
assert RUG_OLD in BASE
# lugares onde nada é posto (a passagem para as Catacumbas, no muro de cima do Salão das Colunas)
BASE = BASE.replace("const free=(x,y)=>F[y*W+x]&&!S[y*W+x];", "const NOPUT=new Set();for(let y=72;y<=79;y++)for(let x=127;x<=140;x++)NOPUT.add(x+','+y);aRes(127,72,140,79);const free=(x,y)=>F[y*W+x]&&!S[y*W+x]&&!NOPUT.has(x+','+y);")
assert 'NOPUT' in BASE
BASE = BASE.replace(RUG_OLD, RUG_NEW)

TB = dict(
 ID='tb', MS='tp', W=170, H=140, CH=134, FN='priestTomb', NOME='Tumba do Sacerdote',
 PORTA='da tumba do leste do Pátio das Tumbas, no Planalto das Três Pirâmides (tp),',
 DESC='''   A cripta de um sumo-sacerdote, escavada atrás da tumba do leste do Pátio das Tumbas. Mesmo padrão do Interior da Grande
   Pirâmide, e grande: no eixo (x 85), a Escadaria, a Sala das Oferendas e, no fundo, a Câmara Funerária com o altar do
   sacerdote; dos dois lados, OITO áreas de caça (quatro de cada lado), ligadas por corredores médios (5 tiles).''',
 ZN="['Tumba do Sacerdote','Escadaria','Sala das Oferendas','Câmara Funerária','Galeria dos Escribas','Câmara dos Vasos','Câmara dos Ritos','Salão dos Guardiões','Câmara das Joias','Câmara dos Tesouros','Salão das Colunas','Salão dos Sarcófagos']",
 HALLS="[[85,131,7,8,1,1],[85,107,23,16,2,1],[85,32,27,24,3,1],[26,20,20,12,4,1],[26,52,20,12,5,1],[26,84,20,12,6,1],[26,116,20,12,7,1],[144,20,20,12,8,1],[144,52,20,12,9,1],[144,84,20,12,10,1],[144,116,20,12,11,1]]",
 TUN="[[85,139,85,56],[46,20,124,20],[46,52,124,52],[46,84,124,84],[46,116,124,116]]",
 PRE=""" /* a planta em retângulos, simétrica: o eixo no meio, oito áreas de caça dos lados, corredores médios (5 tiles) */
 for(let i=0;i<W*H;i++){TY[i]=3;Z[i]=0}
 const RM=(x0,y0,x1,y1,z,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){TY[y*W+x]=t;if(z>=0)Z[y*W+x]=z}};
 RM(78,124,92,H-1,1,2);RM(62,92,108,123,2,2);RM(58,8,112,56,3,2);RM(83,56,87,92,-1,2);
 const BAND=[[8,32],[40,64],[72,96],[104,128]];
 BAND.forEach(([a,b],k)=>{RM(6,a,46,b,4+k,2);RM(124,a,164,b,8+k,2);const c=(a+b)>>1;
  if(k<2){RM(46,c-2,58,c+2,-1,2);RM(112,c-2,124,c+2,-1,2)}else if(k==2){RM(46,c-2,83,c+2,-1,2);RM(87,c-2,124,c+2,-1,2)}else{RM(46,c-2,62,c+2,-1,2);RM(108,c-2,124,c+2,-1,2)}});
 for(const [a,b] of[[32,40],[64,72],[96,104]]){RM(24,a,28,b,-1,2);RM(142,a,146,b,-1,2)}
 for(let x=0;x<W;x++)if(x<81||x>88)TY[(H-1)*W+x]=3;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]!=2||Z[i]<4)continue;let dw=9;for(let d=1;d<9;d++){if(TY[i-d]==3||TY[i+d]==3||TY[i-d*W]==3||TY[i+d*W]==3){dw=d;break}}
  if(vn(x*16,y*16,40,446)+(dw<2?.2:0)>.9)TY[i]=1}""",
 SD=440, R0='[150,104,70]', R1='[170,124,84]', R2='[128,88,60]', R3='[184,140,96]',
 SLR='id<.33?196:id<.66?184:206', SLG='id<.33?142:id<.66?130:152', SLB='id<.33?84:id<.66?74:92',
 FR=92, FG=70, FB=50, VX='44*16+8', VY='58*16+8',
 OBJ=BASE + """ /* ===== a Escadaria: os degraus (no ov) e braseiros ===== */
 {for(let py=126*T;py<137*T;py++)for(let px=80*T;px<91*T;px++){const f=(py-126*T)%12;P((f<2?[226,186,124]:f<9?[190,146,92]:[120,84,52]).map(t=>t*(.94+.08*hq(px,py))),px,py)}
  braz(76,122);braz(94,122)}
 const wallN=(x,y)=>!F[(y-2)*W+x]&&!F[(y-2)*W+x-1]&&!F[(y-2)*W+x+1],wallS=(x,y)=>!F[(y+1)*W+x]&&!F[(y+1)*W+x-1]&&!F[(y+1)*W+x+1];
 const wallW=(x,y)=>!F[y*W+x-1]&&!F[(y-1)*W+x-1]&&!F[(y+1)*W+x-1],wallE=(x,y)=>!F[y*W+x+1]&&!F[(y-1)*W+x+1]&&!F[(y+1)*W+x+1];
 const ROOMS=[[6,8,46,32],[6,40,46,64],[6,72,46,96],[6,104,46,128],[124,8,164,32],[124,40,164,64],[124,72,164,96],[124,104,164,128]];
 const SALAS=[[62,92,108,123],[58,8,112,56],...ROOMS];
 /* em todas as salas: colunas encostadas nas paredes (nunca na boca dos corredores) e tochas */
 const RUIN=new Set(['6,40']);   /* paredes laterais com o muro caído: sem colunas no trecho do rombo */
 SALAS.forEach(([x0,y0,x1,y1],k)=>{for(let x=x0+5;x<=x1-5;x+=7){if(x0==124&&y0==72&&x>=128&&x<=139)continue;if(wallN(x,y0+1))col(x,y0+1);if(wallS(x,y1))col(x,y1,hq(x,k)<.25?'tp_column_broken':'tp_column')}
  const ru=RUIN.has(x0+','+y0),cy=(y0+y1)>>1;for(let y=y0+6;y<=y1-4;y+=7){if(ru&&y>=cy&&y<=cy+12)continue;if(wallW(x0,y))col(x0,y);if(wallE(x1,y))col(x1,y)}
  const cx=(x0+x1)>>1;wtorch(cx-8,y0+1,0);wtorch(cx+8,y0+1,1)});
 /* ===== Sala das Oferendas ===== */
 rug(78,100,92,116);for(const [x,f] of[[70,false],[100,true]])aNear('tp_king',x,96,{m:0,bw:0,road:0,fit:0,flip:f});
 for(const [x,y] of[[68,102],[102,102],[68,116],[102,116]])braz(x,y);
 for(const [n,x,y] of[['jar',65,98],['goods',65,108],['jar_broken',65,113],['ci_chest',105,98],['jar',105,108],['goods',105,113]])if(free(x,y))aPut(n,x,y,{bw:0,res:0,flip:x>85});
 for(const [x,f] of[[80,false],[90,true]])aNear('banner',x,95,{m:0,bw:0,road:0,fit:0,flip:f});
 /* ===== Câmara Funerária: o altar do sacerdote (1,6 vez maior) com o raio de luz, reis, tapete comprido, braseiros, ouro ===== */
 {let wy=-1;for(let y=3;y<20;y++)if(F[y*W+85]&&!F[(y-1)*W+85]){wy=y;break}
  const a0=ART.tp_altar,K=1.6,ca=mk(a0.width*K|0,a0.height*K|0),qa=ca.getContext('2d');qa.imageSmoothingEnabled=false;qa.drawImage(a0,0,0,ca.width,ca.height);
  put(ca,85*T+8-(ca.width>>1),(wy+4)*T);for(let y=wy+1;y<=wy+3;y++)for(let x=81;x<=89;x++)S[y*W+x]=1;aRes(78,wy,92,wy+5);
  fx.beam.push([85*T+8,(wy+2)*T]);dark.push([85*T+8,(wy+1)*T,160,.95]);
  for(const [x,f] of[[76,false],[94,true]])aNear('tp_king',x,wy+3,{bw:0,road:0,m:0,fit:0,flip:f});
  rug(82,wy+7,88,54);for(const [x,y] of[[72,wy+7],[98,wy+7],[68,30],[102,30],[68,48],[102,48]])braz(x,y);
  for(let k=0;k<120;k++){const x=(64+hq(k,441)*42)*T,y=(wy+6+hq(k,442)*12)*T;if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;if(Math.abs(x/T-85)<4)continue;og.fillStyle=hq(k,443)<.5?'#e8c040':'#b08820';og.fillRect(x|0,y|0,3,2);og.fillStyle='#fff0a0';og.fillRect(x|0,y|0,1,1)}}
 /* ===== as oito áreas de caça: tapete no meio, dois braseiros, e um tema na beirada (o meio livre) ===== */
 const coin=(x,y,gem)=>{const c=gem?[[200,40,40],[40,150,190],[60,170,80]][(hq(x,y)*3)|0]:(hq(x,y)<.5?[232,190,70]:[176,136,40]);og.fillStyle='rgb('+c+')';og.fillRect(x|0,y|0,3,2);og.fillStyle='#fff0a0';og.fillRect(x|0,y|0,1,1)};
 const edgePt=(r,k,q)=>{const [x0,y0,x1,y1]=r,side=(hq(k,q*3)*4)|0,t=hq(q,k*7);let x,y;
  if(side==0){x=x0+1+t*(x1-x0-1);y=y0+1.2+hq(q,k)*2}else if(side==1){x=x0+1+t*(x1-x0-1);y=y1-1.5+hq(q,k)*1.5}else if(side==2){x=x0+1+hq(q,k)*2.5;y=y0+1+t*(y1-y0-1)}else{x=x1-1.5+hq(q,k)*1.5;y=y0+1+t*(y1-y0-1)}return [x*T,y*T]};
 ROOMS.forEach((r,k)=>{const [x0,y0,x1,y1]=r,cx=(x0+x1)>>1,cy=(y0+y1)>>1;rug(cx-5,cy-3,cx+5,cy+2);braz(cx-10,y0+4);braz(cx+10,y0+4);
  fx.beam.push([cx*T+8,(cy-1)*T]);dark.push([cx*T+8,cy*T,80,.45]);
  if(k==0){for(const [x,y] of[[x0+4,y0+4],[x1-4,y0+4],[x0+4,y1-2],[x1-4,y1-2]])if(free(x,y))aPut('tp_obelisk',x,y,{bw:0,res:0});
   for(let q=0;q<30;q++){const [x,y]=edgePt(r,k,q);if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;og.fillStyle='rgb(70,46,26)';og.fillRect(x-1,y-1,9,5);og.fillStyle='rgb(226,206,160)';og.fillRect(x,y,7,3);og.fillStyle='rgb(150,120,80)';og.fillRect(x,y,1,3);og.fillRect(x+6,y,1,3)}}
  else if(k==1){for(let x=x0+3;x<=x1-3;x+=2)for(const y of[y0+3,y1-2])if(free(x,y)&&hq(x,y)>.2)aPut(hq(x,y*3)<.2?'jar_broken':'jar',x,y,{bw:0,res:0,flip:hq(y,x)<.5})}
  else if(k==2){for(const [x,y] of[[x0+5,y0+5],[x1-5,y0+5],[x0+5,y1-3],[x1-5,y1-3]])if(free(x,y))aPut('tp_obelisk',x,y,{bw:0,res:0});
   for(const [n,dx,dy] of[['tp_block2',3,10],['tp_block1',37,14],['tp_block3',20,22]])if(free(x0+dx,y0+dy))aPut(n,x0+dx,y0+dy,{bw:0,res:0})}
  else if(k==3){for(let x=x0+4;x<=x1-4;x+=4)if(free(x,y0+3))aPut(hq(x,5)<.25?'tp_king_broken':'tp_king',x,y0+3,{bw:0,res:0,flip:x>cx})}
  else if(k==4||k==5){for(let q=0;q<140;q++){const [x,y]=edgePt(r,k,q);if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;for(let j=0;j<5;j++)coin(x+(hq(q,j)-.5)*10,y+(hq(j,q)-.5)*6,k==4&&j==0)}
   for(const [dx,dy] of[[3,4],[37,4],[3,21],[37,21]])if(free(x0+dx,y0+dy))aPut('ci_chest',x0+dx,y0+dy,{bw:0,res:0,flip:dx>20})}
  else if(k==6){for(let x=x0+6;x<=x1-6;x+=5){col(x,y0+4,hq(x,1)<.35?'tp_column_broken':'tp_column');col(x,y1-3,hq(x,2)<.35?'tp_column_broken':'tp_column')}
   for(const [n,dx,dy] of[['tp_block2',8,8],['tp_block3',32,17],['tp_block1',12,18]])if(free(x0+dx,y0+dy))aPut(n,x0+dx,y0+dy,{bw:0,res:0})}
  else{for(const [n,dx,dy] of[['tp_block3',5,5],['tp_block2',35,6],['tp_block1',6,20],['tp_block3',34,20],['tp_block1',16,4]])if(free(x0+dx,y0+dy))aPut(n,x0+dx,y0+dy,{bw:0,res:0,flip:hq(dx,dy)<.5});
   for(let py=y0*T;py<(y1+1)*T;py++)for(let px=x0*T;px<(x1+1)*T;px++){const ex=Math.abs(px-(cx+.5)*T)/((x1-x0+1)*T/2),ey=Math.abs(py-(cy+.5)*T)/((y1-y0+1)*T/2),e=Math.max(ex,ey);
    if(e<.72||!F[Math.floor(py/T)*W+Math.floor(px/T)])continue;const n=vn(px,py,22,427);if(n+(e-.72)*1.2<.72)continue;og.fillStyle='rgba(222,184,124,'+Math.min(.85,(n-.6)*3).toFixed(2)+')';og.fillRect(px,py,1,1)}}});
 /* corredores: tochas; areia escorrendo do teto; poeira dourada */
 for(const [x,y] of[[52,18],[118,18],[52,50],[118,50],[64,82],[106,82],[54,114],[116,114]])wtorch(x,y,x>85?1:0);
 for(const [x,y] of[[26,36],[144,36],[26,68],[144,68],[26,100],[144,100],[85,70]])fx.sand.push([x*T+8,y*T-4,hq(x,y)*6.28]);
 for(let k=0;k<60;k++)fx.dust.push([(60+hq(k,451)*50)*T,(10+hq(k,452)*110)*T,hq(k,453)*6.28]);
 /* ===== água ritual: um canal atravessando a Câmara Funerária (y 44-46, com a ponte no tapete, x 82-88) e piscinas sagradas
    nos cantos de quatro áreas de caça; a água bloqueia; reflexos tremendo (fx.glint) ===== */
 fx.glint=[];fx.mist=[];fx.crystal=[];
 const water=(x0,y0,x1,y1,bridge)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(bridge&&x>=bridge[0]&&x<=bridge[1])continue;if(F[y*W+x])S[y*W+x]=1}
  for(let py=y0*T-2;py<(y1+1)*T+2;py++)for(let px=x0*T-2;px<(x1+1)*T+2;px++){const tx=Math.floor(px/T);if(bridge&&tx>=bridge[0]&&tx<=bridge[1])continue;
   const e=Math.min(px-(x0*T-2),(x1+1)*T+1-px,py-(y0*T-2),(y1+1)*T+1-py);let c;if(e<2)c=[70,48,30];else if(e<4)c=[206,164,66];else{/* água parada e funda: mais clara e esverdeada na beira, escura no meio, com leve variação */const d=Math.min(1,(e-4)/14),n=vn(px,py,22,471)*.6+vn(px,py,7,475)*.4;c=[40-22*d+8*n,78-36*d+10*n,74-28*d+10*n];if(e<6)c=c.map(t=>t*1.25)}
   P(c,px,py)}
  for(let k=0;k<Math.max(3,((x1-x0)*(y1-y0))/6|0);k++)fx.glint.push([(x0+.5+hq(k,x0+472)*(x1-x0))*T,(y0+.3+hq(y0,k+473)*(y1-y0+.4))*T,hq(k,474)*6.28])};
 water(60,44,110,46,[82,88]);
 /* a ponte de granito sobre o canal, com mureta */
 for(let py=44*T-4;py<47*T+4;py++)for(let px=82*T-3;px<89*T+3;px++){const m=px<82*T||px>=89*T;P(m?[120,84,52]:[200,156,100].map(t=>t*(.92+.12*hq(px,py))*(((py+2)%10)==0?.75:1)),px,py)}
 for(const k of[0,3,4,7]){const [x0,y0,x1,y1]=ROOMS[k],L=k<4,cy=(y0+y1)>>1;water(L?x0+2:x1-6,cy-2,L?x0+6:x1-2,cy+2,null)}   /* na parede de fora, no meio da altura (longe dos obeliscos dos cantos) */
 /* névoa verde saindo do chão em volta do altar e nos corredores */
 for(let k=0;k<10;k++)fx.mist.push([(70+hq(k,481)*30)*T,(12+hq(k,482)*14)*T,hq(k,483)*6.28]);
 for(const [x,y] of[[52,20],[118,20],[52,52],[118,52],[64,84],[106,84],[54,116],[116,116],[85,74],[26,36],[144,36],[26,68],[144,68],[26,100],[144,100]])fx.mist.push([x*T+8,y*T+8,hq(x,y)*6.28]);
 /* nichos nas paredes: buracos em arco na face dos muros, com um jarro e uma vela verde dentro */
 for(let y=1;y<H;y++)for(let x=2;x<W-2;x++){const k=y*W+x;if(!F[k]||F[k-W]||F[k-W-1]||F[k-W+1]||hq(x*7,y*3)>.22||S[k])continue;
  const nx=x*T+4,ny=y*T-14;for(let py=ny;py<ny+11;py++)for(let px=nx;px<nx+8;px++){const top=py-ny<3&&Math.abs(px-nx-3.5)>3-(py-ny);if(top)continue;P(py==ny+10?[206,164,66]:[40,26,16],px,py)}
  if(hq(x,y)<.5){P([120,60,40],nx+2,ny+6);P([120,60,40],nx+3,ny+6);P([150,80,50],nx+2,ny+7);P([150,80,50],nx+3,ny+7);P([150,80,50],nx+4,ny+7);P([120,60,40],nx+3,ny+8)}
  P([200,200,190],nx+5,ny+8);P([200,200,190],nx+5,ny+9);P([255,210,110],nx+5,ny+7);fx.crystal.push([nx+5,ny+7,hq(x,y)*6.28])}
 /* ===== peças da folha do sarcófago (Assets_Tumba/folha_tumba.png) ===== */
 const sarcF=(n,x,y,bw,br,o={})=>{if(!free(x,y))return null;const c=aPut(n,x,y,Object.assign({bw,br,res:1},o));return c};
 /* Câmara Funerária: o sarcófago do sacerdote (tampa dourada) no fim do tapete, na frente do altar, com os vasos canópicos e
    os incensários acesos dos lados; sarcófagos de pé encostados na parede de cima */
 {let wy=-1;for(let y=3;y<20;y++)if(F[y*W+85]&&!F[(y-1)*W+85]){wy=y;break}const sy=wy+11;
  sarcF('tb_sarc',85,sy,2,3);for(const [n,dx] of[['tb_canopic1',-5],['tb_canopic2',5],['tb_canopic2',-7],['tb_canopic1',7]])if(free(85+dx,sy))aPut(n,85+dx,sy,{bw:0,res:0,flip:dx>0});
  for(const dx of[-4,4]){const x=85+dx,y=sy-4;if(free(x,y)){aPut('tb_incense',x,y,{bw:0,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+6;fx.fire.push([px,py]);dark.push([px,py,90,1])}}
  for(const x of[63,70,100,107]){const y=wy+1;if(free(x,y))aPut('tb_sarc_up',x,y,{bw:0,res:0,flip:x>85})}}
 /* Sala das Oferendas: mesas de oferendas e incensários dos lados do tapete */
 for(const [x,y] of[[73,98],[97,98]])sarcF('tb_table',x,y,2,1);
 for(const [x,y] of[[73,114],[97,114]])if(free(x,y)){aPut('tb_incense',x,y,{bw:0,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+6;fx.fire.push([px,py]);dark.push([px,py,90,1])}
 /* Salão dos Sarcófagos (leste, 4ª): sarcófagos abertos na beirada e sarcófagos de pé na parede de cima */
 {const [x0,y0,x1,y1]=ROOMS[7];for(const [x,y] of[[x0+7,y1-3],[x1-8,y1-3]])sarcF('tb_sarc_open',x,y,2,2,{flip:x>(x0+x1)/2});
  for(let x=x0+6;x<=x1-6;x+=6)if(free(x,y0+2))aPut('tb_sarc_up',x,y0+2,{bw:0,res:0,flip:x>(x0+x1)/2});
  for(const [x,y] of[[x0+3,y0+12],[x1-3,y0+12]])if(free(x,y))aPut('tb_canopic1',x,y,{bw:0,res:0})}
 /* Câmara dos Vasos: alguns vasos canópicos entre os jarros */
 {const [x0,y0,x1,y1]=ROOMS[1];for(const x of[x0+10,x1-10])if(free(x,y0+6))aPut('tb_canopic2',x,y0+6,{bw:0,res:0})}
 /* ===== muro desabado para dentro em duas áreas de caça (Câmara dos Vasos, a oeste, e Salão das Colunas, a leste): um rombo
    no muro de fora (no ov), blocos caídos e entulho no chão (os blocos bloqueiam) ===== */
 for(const k of[1]){const [x0,y0,x1,y1]=ROOMS[k],L=k<4,cy=(y0+y1)>>1,wx=L?x0*T:(x1+1)*T,dir=L?1:-1,ya=(cy+1)*T+8,yb=(cy+11)*T;
  for(let py=ya;py<yb;py++){const d=Math.min(py-ya,yb-1-py),w=8+Math.min(10,d>>1)+(hq(py>>1,k)*4|0);for(let i=0;i<w;i++){const px=wx-dir*(14-i);P(i<2?[30,20,12]:[16,11,8],px,py)}}
  for(let q=0;q<90;q++){const t=hq(q,k*3),px=wx+dir*(1+t*t*80),py=ya-4+hq(k,q*5)*(yb-ya+8),w=3+(hq(q,k)*7|0),h=2+(hq(k,q)*5|0);
   P([70,48,30],px-1,py-1);for(let j=0;j<h;j++)for(let i=0;i<w;i++)P([200,152,96].map(t=>t*(.8+.25*hq(px+i,py+j))),px+i,py+j)}
  for(const [n,dx,dy] of(k==6?[['tp_block2',1,2],['tp_block3',2,1],['tp_block1',1,11],['tp_block2',3,11]]:[['tp_block2',1,3],['tp_block3',2,5],['tp_block1',1,7],['tp_block2',3,8],['tp_block3',1,10],['tp_block1',4,4],['tp_block1',5,9]])){const x=L?x0+dx:x1-dx,y=cy+dy;if(free(x,y))aPut(n,x,y,{bw:0,res:0,flip:!L})}
  fx.sand.push([wx+dir*8,ya,hq(k,9)*6.28]);
}
 /* ===== Salão das Colunas: o muro de cima desabou (x 130-137) e abriu a passagem para as Catacumbas do Sacerdote (cb): um rombo
    escuro na parede com o friso (no ov), entulho e blocos caídos dos lados; a porta são os tiles do pé da parede no rombo ===== */
 {const [x0,y0,x1,y1]=ROOMS[6],xa=130*T,xb=138*T,top=y0*T-30;
  for(let px=xa;px<xb;px++){const d=Math.min(px-xa,xb-1-px),hh=14+Math.min(16,d>>1)+(hq(px>>1,7)*4|0);for(let py=y0*T-hh;py<y0*T;py++)P(py>y0*T-3?[30,20,12]:[16,11,8],px,py)}
  for(let q=0;q<80;q++){const t=hq(q,61),px=xa-30+hq(q,62)*(xb-xa+60),py=y0*T+t*t*90,w=3+(hq(q,63)*7|0),h=2+(hq(q,64)*5|0);if(px>xa+20&&px<xb-20&&py<y0*T+40)continue;
   P([70,48,30],px-1,py-1);for(let j=0;j<h;j++)for(let i=0;i<w;i++)P([200,152,96].map(t2=>t2*(.8+.25*hq(px+i,py+j))),px+i,py+j)}
  for(const [n,x,y] of[['tp_block2',129,y0+1],['tp_block3',128,y0+2],['tp_block1',138,y0+1],['tp_block2',139,y0+2]])if(F[y*W+x])aPut(n,x,y,{bw:0,res:0,flip:x>133});
  fx.sand.push([134*T,y0*T-20,1.1]);dark.push([134*T,y0*T,60,.6]);
  const cells=[];for(let x=131;x<=136;x++){S[y0*W+x]=0;cells.push(x,y0)}DOORS.push({m:'cb',cells,x:60*16+8,y:115*16})}
 /* ===== teias nos cantos de todas as salas e poeira grossa acumulada nos cantos (no ov) ===== */
 for(const [x0,y0,x1,y1] of SALAS){for(const [cxp,cyp,sx,sy] of[[x0*T,y0*T,1,1],[(x1+1)*T,y0*T,-1,1],[x0*T,(y1+1)*T,1,-1],[(x1+1)*T,(y1+1)*T,-1,-1]]){
   const R=26+hq(cxp,cyp)*12;
   for(let a=0;a<=5;a++){const an=a/5*Math.PI/2;for(let r=0;r<R;r++){const px=cxp+sx*Math.cos(an)*r,py=cyp+sy*Math.sin(an)*r;og.fillStyle='rgba(240,236,228,.55)';og.fillRect(px|0,py|0,1,1)}}
   for(const rr of[R*.35,R*.6,R*.85])for(let a=0;a<30;a++){const an=a/29*Math.PI/2,sag=1-.12*Math.sin(an*4);const px=cxp+sx*Math.cos(an)*rr*sag,py=cyp+sy*Math.sin(an)*rr*sag;og.fillStyle='rgba(240,236,228,.5)';og.fillRect(px|0,py|0,1,1)}
   for(let j=0;j<40;j++)for(let i=0;i<40;i++){const px=cxp+sx*i,py=cyp+sy*j,e=Math.hypot(i,j)/40;if(e>1||!F[Math.floor(py/T)*W+Math.floor(px/T)])continue;const n=vn(px,py,9,491);if(n+(1-e)*.5<.75)continue;
    og.fillStyle='rgba(222,190,140,'+Math.min(.7,(n-.5)*1.6).toFixed(2)+')';og.fillRect(px,py,1,1)}}}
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
sh = SHADER % e
open(os.path.join(RAIZ, 'mapas', pasta, 'tb_floor.gdshader'), 'w', encoding='utf-8').write(sh)
print('gerado', pasta)
