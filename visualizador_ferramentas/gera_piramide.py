"""Gera o Interior da Grande Pirâmide (id 'gp', função pyramidInterior): a masmorra dentro da Grande Pirâmide do Planalto
   das Três Pirâmides (tp). Feito com o molde das cavernas (gera_cavernas.py), com as cores e as lajes do Templo Soterrado."""
import os
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py'), encoding='utf-8').read()
G = {'__file__': os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py')}
a = src.index('for d, pasta, arq in'); b = src.index('# ----------------------------------------------------------------'); c = src.index('for d, pasta in')
exec(src[:a], G); exec(src[b:c], G)
MOLDE, SHADER, gl, glx, HELPER = G['MOLDE'], G['SHADER'], G['gl'], G['glx'], G['HELPER']

GP = dict(
 ID='gp', MS='tp', W=120, H=108, CH=104, FN='pyramidInterior', NOME='Interior da Grande Pirâmide',
 PORTA='do pé da escadaria da Grande Pirâmide, no Planalto das Três Pirâmides (tp),',
 DESC='''   A masmorra dentro da Grande Pirâmide, no padrão da referência do Ricardo (Assets_Interior/referencia_interior.png):
   um templo simétrico. A Escadaria de Entrada com dois reis de guarda, a Nave dos Reis no meio (o tapete de mosaico, fileiras
   de colunas e braseiros) subindo até o Trono do Faraó, e dos dois lados OITO câmaras (quatro de cada lado), ligadas à
   nave por corredores de colunas e entre si, para caçar.''',
 ZN="['Interior da Grande Pirâmide','Escadaria de Entrada','Nave dos Reis','Trono do Faraó','Câmara das Oferendas','Salão dos Escribas','Câmara dos Tesouros','Salão dos Sarcófagos','Salão das Colunas','Câmara dos Jarros','Câmara das Joias','Salão dos Guardiões']",
 HALLS="[[60,104,6,4,1,1],[60,63,14,37,2,1],[60,16,18,9,3,1],[18,17,14,9,4,1],[18,41,14,9,5,1],[18,65,14,9,6,1],[18,89,14,9,7,1],[102,17,14,9,8,1],[102,41,14,9,9,1],[102,65,14,9,10,1],[102,89,14,9,11,1]]",
 TUN="[[60,107,60,26],[30,17,90,17],[30,41,90,41],[30,65,90,65],[30,89,90,89]]",
 PRE=""" /* a planta em retângulos, simétrica (a referência do Ricardo): a nave no meio, o trono no alto, oito câmaras dos lados */
 for(let i=0;i<W*H;i++){TY[i]=3;Z[i]=0}
 const RM=(x0,y0,x1,y1,z,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){TY[y*W+x]=t;if(z>=0)Z[y*W+x]=z}};
 RM(46,26,74,99,2,2);RM(42,6,78,25,3,2);RM(54,100,66,H-1,1,2);
 const BAND=[[8,26],[32,50],[56,74],[80,98]];
 BAND.forEach(([a,b],k)=>{RM(4,a,32,b,4+k,2);RM(88,a,116,b,8+k,2);const c=(a+b)>>1;RM(32,c-2,46,c+2,-1,2);RM(74,c-2,88,c+2,-1,2)});
 for(const [a,b] of[[26,32],[50,56],[74,80]]){RM(16,a,20,b,-1,2);RM(100,a,104,b,-1,2)}
 for(let x=0;x<W;x++)if(x<56||x>63)TY[(H-1)*W+x]=3;
 /* poeira de areia nas câmaras, junto das paredes */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]!=2||Z[i]<4)continue;let dw=9;for(let d=1;d<9;d++){if(TY[i-d]==3||TY[i+d]==3||TY[i-d*W]==3||TY[i+d*W]==3){dw=d;break}}
  if(vn(x*16,y*16,40,426)+(dw<3?.3:0)>.8)TY[i]=1}""",
 SD=420, R0='[150,104,70]', R1='[170,124,84]', R2='[128,88,60]', R3='[184,140,96]',
 SLR='id<.33?196:id<.66?184:206', SLG='id<.33?142:id<.66?130:152', SLB='id<.33?84:id<.66?74:92',
 FR=92, FG=70, FB=50, VX='75*16+8', VY='37*16+8',
 OBJ=""" const og=oc.getContext('2d');fx.beam=[];
 const onWall=(tx,ty)=>{for(let d=0;d<=8;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!=d)continue;
   const x=tx+i,y=ty+j,k=y*W+x;if(x>2&&y>2&&x<W-3&&y<H-3&&F[k]&&!F[k-W]&&!F[k-W-1]&&!F[k-W+1]&&!S[k]&&!AUSE[k])return [x,y]}return null};
 const wtorch=(tx,ty,f)=>{const p=onWall(tx,ty);if(!p)return;const c=aPut(f?'ci_torch2':'ci_torch1',p[0],p[1],{walk:true,res:1,bw:0,dy:-12}),e=last(),x=e.x+(c.width>>1),y=e.y-c.height+9;
  fx.lamp.push([x,y]);dark.push([x,y,120,1])};
 const free=(x,y)=>F[y*W+x]&&!S[y*W+x];
 const braz=(x,y)=>{if(!free(x,y))return;aPut('tp_brazier',x,y,{bw:0,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+6;fx.fire.push([px,py]);dark.push([px,py,120,1])};
 const col=(x,y,n='tp_column')=>{if(free(x,y))aPut(n,x,y,{bw:0,res:0})};
 const P=(c,x,y)=>{og.fillStyle='rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';og.fillRect(x,y,1,1)};
 /* as paredes do templo (no ov, sobre a face de rocha): blocos de arenito com o friso turquesa e ouro no alto */
 for(let y=1;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(!F[k]||F[k-W])continue;
  for(let py=y*T-16;py<y*T;py++)for(let px=x*T;px<x*T+16;px++){const fy=py-(y*T-16),g=.92+.12*hq(px,py);let c;
   if(fy<2)c=[58,36,20];else if(fy<6){const sq=(px>>2)&1;c=(px&3)==0||fy==5?[60,40,24]:sq?[42,140,130]:[206,164,66]}
   else{const row=(fy-6)/5|0,off=row&1?6:0,bx=(px+off)%12;c=(bx==0||(fy-6)%5==0)?[112,76,44]:[200,152,96].map(v=>v*g*(1-(fy-6)/10*.25))}P(c,px,py)}}
 /* a barreira: um muro de blocos de arenito em volta de todas as salas e corredores (no ov). O topo do muro (12 px) corre em
    volta de tudo; no lado norte fica em cima da face com o friso, no lado sul o muro mostra também a face da frente; fora dos
    muros é escuro. Cobre a borda do chão (o shader ondula a borda em uns 7 px). */
 {const id=og.getImageData(0,0,FW,FH),Dd=id.data,fl=(x,y)=>x>=0&&y>=0&&x<FW&&y<FH&&F[(y>>4)*W+(x>>4)]===1;
  const N=FW*FH,dR=new Float32Array(N).fill(99),dF=new Float32Array(N).fill(99);
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const i=y*FW+x;if(fl(x,y))dR[i]=0;else dF[i]=0}
  const ch=A=>{for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const i=y*FW+x;let v=A[i];if(x>0)v=Math.min(v,A[i-1]+1);if(y>0){v=Math.min(v,A[i-FW]+1);if(x>0)v=Math.min(v,A[i-FW-1]+1.41);if(x<FW-1)v=Math.min(v,A[i-FW+1]+1.41)}A[i]=v}
   for(let y=FH-1;y>=0;y--)for(let x=FW-1;x>=0;x--){const i=y*FW+x;let v=A[i];if(x<FW-1)v=Math.min(v,A[i+1]+1);if(y<FH-1){v=Math.min(v,A[i+FW]+1);if(x<FW-1)v=Math.min(v,A[i+FW+1]+1.41);if(x>0)v=Math.min(v,A[i+FW-1]+1.41)}A[i]=v}};
  ch(dR);ch(dF);
  const set=(i,c)=>{Dd[i*4]=c[0];Dd[i*4+1]=c[1];Dd[i*4+2]=c[2];Dd[i*4+3]=255};
  const cap=(x,y,edge)=>{const row=(y/6)|0,bx=(x+(row&1?6:0))%12,g=.9+.14*hq(x,y)*hq(x>>2,y>>1);let c=(bx==0||y%6==0)?[128,90,54]:[218,172,112].map(v=>v*g);if(edge)c=[34,22,14];return c};
  const front=(x,y,k)=>{const row=(y/5)|0,bx=(x+(row&1?6:0))%12,g=.9+.12*hq(x,y);let c=(bx==0||y%5==0)?[92,62,36]:[176,128,80].map(v=>v*g*(1-k*.35));return c};
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const i=y*FW+x;
   if(fl(x,y)){if(dF[i]>6)continue;let up=99;for(let k=1;k<=6;k++)if(!fl(x,y-k)){up=k;break}
    if(up<=6){set(i,[96,64,38].map(v=>v*(.8+.2*up/6)));continue}set(i,cap(x,y,false));continue}
   let dn=99;for(let k=1;k<=28;k++)if(fl(x,y+k)){dn=k;break}
   if(dn<=16)continue;                                   /* a face norte com o friso, já desenhada */
   if(dn<=28){set(i,cap(x,y,dn>=27));continue}            /* o topo do muro em cima da face norte */
   let up=99;for(let k=1;k<=24;k++)if(fl(x,y-k)){up=k;break}
   if(up<=12){set(i,cap(x,y,false));continue}             /* topo do muro sul */
   if(up<=22){set(i,front(x,y,(up-12)/10));continue}      /* face da frente do muro sul */
   if(up<=24){set(i,[30,20,12]);continue}
   if(dR[i]<=12){set(i,cap(x,y,dR[i]>11));continue}       /* topo do muro dos lados */
   set(i,[16,11,8])}
  og.putImageData(id,0,0)}
 /* tapetes de mosaico no chão (no ov, planos; anda-se por cima): losangos ouro e azul-ardósia, borda de ouro */
 const rug=(x0,y0,x1,y1)=>{for(let py=y0*T;py<(y1+1)*T;py++)for(let px=x0*T;px<(x1+1)*T;px++){if(!F[Math.floor(py/T)*W+Math.floor(px/T)])continue;
   const bx=Math.min(px-x0*T,(x1+1)*T-1-px),by=Math.min(py-y0*T,(y1+1)*T-1-py),b=Math.min(bx,by);let c;
   if(b<2)c=[110,76,40];else if(b<4)c=[206,164,66];else if(b<5)c=[70,52,40];else{const u=((px-x0*T)%16)-8,v=((py-y0*T)%16)-8,d=Math.abs(u)+Math.abs(v);
    c=d<3?[206,164,66]:d<6?[96,110,140]:d<7?[206,164,66]:[64,72,100];if(hq(px>>1,py>>1)<.06)c=c.map(t=>t*.8)}P(c.map(t=>t*(.94+.08*hq(px,py))),px,py)}};
 rug(57,30,63,96);rug(55,27,65,29);
 /* ===== Trono do Faraó: o estrado com a escadinha (no ov), o faraó colossal (o rei de pé da folha, grande), estandartes,
    braseiros e colunas ===== */
 {for(let py=8*T;py<24*T;py++)for(let px=52*T;px<68*T;px++){const st=py>=18*T;let c;
   if(st){const f=(py-18*T)%12;if(px<54*T||px>=66*T)continue;c=f<2?[226,186,124]:f<9?[190,146,92]:[120,84,52]}
   else{const u=px%24,v=py%16;c=(u==0||v==0)?[120,84,52]:[214,170,110];if(px<52*T+3||px>=68*T-3)c=[206,164,66]}
   P(c.map(t=>t*(.94+.08*hq(px,py))),px,py)}
  const k0=ART.tp_king,K=1.9,c=mk(k0.width*K|0,k0.height*K|0),q=c.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(k0,0,0,c.width,c.height);
  put(c,60*T+8-(c.width>>1),15*T);for(let y=12;y<=14;y++)for(let x=58;x<=62;x++)S[y*W+x]=1;aRes(52,8,68,17);
  fx.beam.push([60*T+8,11*T]);dark.push([60*T+8,11*T,140,.9]);
  for(const [x,f] of[[50,false],[70,true]])aNear('banner',x,10,{m:0,bw:0,road:0,fit:0,flip:f});
  braz(54,21);braz(66,21);braz(47,23);braz(73,23);for(const x of[44,76])for(const y of[12,20])col(x,y)}
 /* ===== Nave dos Reis: fileiras de colunas dos dois lados, braseiros entre elas; o meio largo e livre ===== */
 for(let y=32;y<=94;y+=8){col(49,y);col(71,y);if(y%16==0){braz(52,y+3);braz(68,y+3)}}
 /* colunas guardando a boca de cada corredor para as câmaras */
 for(const c of[17,41,65,89])for(const x of[36,42,78,84])for(const dy of[-3,3])col(x,c+dy);
 /* ===== Escadaria de Entrada: os degraus (no ov), dois reis de guarda, estandartes e braseiros ===== */
 {for(let py=100*T;py<106*T;py++)for(let px=56*T;px<64*T;px++){const f=(py-100*T)%12;P((f<2?[226,186,124]:f<9?[190,146,92]:[120,84,52]).map(t=>t*(.94+.08*hq(px,py))),px,py)}
  for(const [x,f] of[[54,false],[66,true]])aNear('tp_king',x,99,{m:0,bw:0,road:0,fit:0,flip:f});
  for(const [x,f] of[[51,false],[69,true]])aNear('banner',x,97,{m:0,bw:0,road:0,fit:0,flip:f});braz(48,98);braz(72,98)}
 /* ===== as oito câmaras: um tapete de mosaico no meio (anda-se por cima), colunas nos cantos, braseiro, tochas, e jarros,
    baús e mercadorias encostados nas paredes; o meio livre para caçar ===== */
 const ROOMS=[[4,8,32,26],[4,32,32,50],[4,56,32,74],[4,80,32,98],[88,8,116,26],[88,32,116,50],[88,56,116,74],[88,80,116,98]];
 ROOMS.forEach(([x0,y0,x1,y1],k)=>{const cx=(x0+x1)>>1,cy=(y0+y1)>>1;rug(cx-4,cy-2,cx+4,cy+1);
  col(x0+3,y0+4);col(x1-3,y0+4);col(x0+3,y1-1,k%2?'tp_column_broken':'tp_column');col(x1-3,y1-1);
  braz(cx+(k<4?6:-6),y0+4);wtorch(cx-5,y0+1,0);wtorch(cx+5,y0+1,1);
  const st=['jar','jar','jar_broken','ci_chest','goods','tp_block1'];
  for(let q=0;q<6;q++){const side=q%2,x=side?x1-1-(hq(k,q)*3|0):x0+1+(hq(k,q)*3|0),y=y0+5+(q>>1)*4+(hq(q,k)*2|0);const n=st[(k+q)%st.length];
   if(free(x,y))aPut(n,x,y,{bw:0,res:0,flip:side==1})}});""")

d = dict(GP); d['HELPER'] = HELPER
pasta = 'Mapa_InteriorPiramide'
os.makedirs(os.path.join(RAIZ, 'mapas', pasta), exist_ok=True)
open(os.path.join(RAIZ, 'mapas', pasta, 'interior_piramide.js'), 'w', encoding='utf-8').write(MOLDE % d)
e = dict(GP)
for k in ('R0', 'R1', 'R2', 'R3'): e[k] = gl(GP[k])
for k in ('SLR', 'SLG', 'SLB'): e[k] = glx(GP[k])
open(os.path.join(RAIZ, 'mapas', pasta, 'gp_floor.gdshader'), 'w', encoding='utf-8').write(SHADER % e)
print('gerado', pasta)
