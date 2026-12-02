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
 ID='gp', MS='tp', W=164, H=150, CH=146, FN='pyramidInterior', NOME='Interior da Grande Pirâmide',
 PORTA='do pé da escadaria da Grande Pirâmide, no Planalto das Três Pirâmides (tp),',
 DESC='''   A masmorra dentro da Grande Pirâmide, no padrão da referência do Ricardo (Assets_Interior/referencia_interior.png):
   um templo simétrico. A Escadaria de Entrada com dois reis de guarda, a Nave dos Reis no meio (o tapete de mosaico, fileiras
   de colunas e braseiros) subindo até o Trono do Faraó, e dos dois lados OITO câmaras (quatro de cada lado), ligadas à
   nave por corredores de colunas e entre si, para caçar. Salas e corredores largos (aumentados a pedido do Ricardo, para
   circular melhor). Eixo no x 82.''',
 ZN="['Interior da Grande Pirâmide','Escadaria de Entrada','Nave dos Reis','Trono do Faraó','Câmara das Oferendas','Salão dos Escribas','Câmara dos Tesouros','Salão dos Sarcófagos','Salão das Colunas','Câmara dos Jarros','Câmara das Joias','Salão dos Guardiões']",
 HALLS="[[82,144,8,5,1,1],[82,87,20,51,2,1],[82,21,26,13,3,1],[24,23,20,13,4,1],[24,57,20,13,5,1],[24,91,20,13,6,1],[24,125,20,13,7,1],[140,23,20,13,8,1],[140,57,20,13,9,1],[140,91,20,13,10,1],[140,125,20,13,11,1]]",
 TUN="[[82,149,82,36],[44,23,120,23],[44,57,120,57],[44,91,120,91],[44,125,120,125]]",
 PRE=""" /* a planta em retângulos, simétrica (a referência do Ricardo): a nave no meio (eixo x 82), o trono no alto, oito câmaras dos
    lados; salas grandes e corredores largos para circular */
 for(let i=0;i<W*H;i++){TY[i]=3;Z[i]=0}
 const RM=(x0,y0,x1,y1,z,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){TY[y*W+x]=t;if(z>=0)Z[y*W+x]=z}};
 RM(62,36,102,138,2,2);RM(56,8,108,35,3,2);RM(74,139,90,H-1,1,2);
 const BAND=[[10,36],[44,70],[78,104],[112,138]];
 BAND.forEach(([a,b],k)=>{RM(4,a,44,b,4+k,2);RM(120,a,160,b,8+k,2);const c=(a+b)>>1;RM(44,c-4,62,c+4,-1,2);RM(102,c-4,120,c+4,-1,2)});
 for(const [a,b] of[[36,44],[70,78],[104,112]]){RM(21,a,27,b,-1,2);RM(137,a,143,b,-1,2)}
 for(let x=0;x<W;x++)if(x<78||x>85)TY[(H-1)*W+x]=3;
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
 rug(78,42,86,134);rug(76,38,88,40);
 /* ===== Trono do Faraó: o estrado com a escadinha (no ov), o faraó colossal (o rei de pé da folha, grande), estandartes,
    braseiros e colunas ===== */
 {for(let py=10*T;py<33*T;py++)for(let px=71*T;px<94*T;px++){const st=py>=24*T;let c;
   if(st){const f=(py-24*T)%12;if(px<74*T||px>=91*T)continue;c=f<2?[226,186,124]:f<9?[190,146,92]:[120,84,52]}
   else{const u=px%24,v=py%16;c=(u==0||v==0)?[120,84,52]:[214,170,110];if(px<71*T+3||px>=94*T-3)c=[206,164,66]}
   P(c.map(t=>t*(.94+.08*hq(px,py))),px,py)}
  const k0=ART.tp_king,K=2.4,c=mk(k0.width*K|0,k0.height*K|0),q=c.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(k0,0,0,c.width,c.height);
  put(c,82*T+8-(c.width>>1),21*T);for(let y=17;y<=20;y++)for(let x=79;x<=85;x++)S[y*W+x]=1;aRes(71,10,94,23);
  fx.beam.push([82*T+8,17*T]);dark.push([82*T+8,17*T,150,.9]);
  for(const [x,f] of[[68,false],[96,true]])aNear('banner',x,12,{m:0,bw:0,road:0,fit:0,flip:f});
  braz(74,28);braz(90,28);braz(65,31);braz(99,31);for(const x of[59,105])for(const y of[14,22,30])col(x,y)}
 /* ===== Nave dos Reis: fileiras de colunas dos dois lados, braseiros entre elas; o meio largo e livre ===== */
 for(let y=42;y<=132;y+=10){col(65,y);col(99,y);if(y%20==2){braz(69,y+5);braz(95,y+5)}}
 /* colunas guardando a boca de cada corredor para as câmaras */
 for(const c of[23,57,91,125])for(const x of[48,58,106,116])for(const dy of[-6,6])col(x,c+dy);
 /* ===== Escadaria de Entrada: os degraus (no ov), dois reis de guarda, estandartes e braseiros ===== */
 {for(let py=141*T;py<148*T;py++)for(let px=77*T;px<88*T;px++){const f=(py-141*T)%12;P((f<2?[226,186,124]:f<9?[190,146,92]:[120,84,52]).map(t=>t*(.94+.08*hq(px,py))),px,py)}
  for(const [x,f] of[[75,false],[89,true]])aNear('tp_king',x,138,{m:0,bw:0,road:0,fit:0,flip:f});
  for(const [x,f] of[[71,false],[93,true]])aNear('banner',x,136,{m:0,bw:0,road:0,fit:0,flip:f});braz(67,136);braz(97,136)}
 /* ===== as oito câmaras: um tapete de mosaico no meio (anda-se por cima), colunas nos cantos, braseiro, tochas, e jarros,
    baús e mercadorias encostados nas paredes; o meio livre para caçar ===== */
 const ROOMS=[[4,10,44,36],[4,44,44,70],[4,78,44,104],[4,112,44,138],[120,10,160,36],[120,44,160,70],[120,78,160,104],[120,112,160,138]];
 ROOMS.forEach(([x0,y0,x1,y1],k)=>{const cx=(x0+x1)>>1,cy=(y0+y1)>>1;rug(cx-6,cy-3,cx+6,cy+2);
  col(x0+3,y0+4);col(x1-3,y0+4);col(x0+3,y1-1,k%2?'tp_column_broken':'tp_column');col(x1-3,y1-1);
  braz(cx+(k<4?9:-9),y0+4);wtorch(cx-7,y0+1,0);wtorch(cx+7,y0+1,1);braz(cx+(k<4?-9:9),y1-2);
  const st=['jar','jar','jar_broken','ci_chest','goods','tp_block1'];
  for(let q=0;q<6;q++){const side=q%2,x=side?x1-1-(hq(k,q)*3|0):x0+1+(hq(k,q)*3|0),y=y0+6+(q>>1)*6+(hq(q,k)*2|0);const n=st[(k+q)%st.length];
   if(free(x,y))aPut(n,x,y,{bw:0,res:0,flip:side==1})}});
 /* ===== um tema para cada câmara, só na beirada (o meio e o tapete ficam livres) ===== */
 const coin=(x,y,gem)=>{const c=gem?[[200,40,40],[40,150,190],[60,170,80]][(hq(x,y)*3)|0]:(hq(x,y)<.5?[232,190,70]:[176,136,40]);og.fillStyle='rgb('+c+')';og.fillRect(x|0,y|0,3,2);og.fillStyle='#fff0a0';og.fillRect(x|0,y|0,1,1)};
 const edgePt=(r,k,q)=>{const [x0,y0,x1,y1]=r,side=(hq(k,q*3)*4)|0,t=hq(q,k*7);let x,y;
  if(side==0){x=x0+1+t*(x1-x0-1);y=y0+1.2+hq(q,k)*2}else if(side==1){x=x0+1+t*(x1-x0-1);y=y1-1.5+hq(q,k)*1.5}else if(side==2){x=x0+1+hq(q,k)*2.5;y=y0+1+t*(y1-y0-1)}else{x=x1-1.5+hq(q,k)*1.5;y=y0+1+t*(y1-y0-1)}return [x*T,y*T]};
 /* Câmara dos Tesouros (oeste, 3ª) e Câmara das Joias (leste, 3ª): moedas e joias espalhadas junto das paredes, baús abertos */
 for(const k of[2,6]){const r=ROOMS[k];for(let q=0;q<140;q++){const [x,y]=edgePt(r,k,q);if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;for(let j=0;j<5;j++)coin(x+(hq(q,j)-.5)*10,y+(hq(j,q)-.5)*6,k==6&&j==0)}
  for(const [dx,dy] of[[2,3],[r[2]-r[0]-2,3],[2,r[3]-r[1]-2]]){const x=r[0]+dx,y=r[1]+dy;if(free(x,y))aPut('ci_chest',x,y,{bw:0,res:0,flip:dx>5})}}
 /* Câmara dos Jarros (leste, 2ª): fileiras de jarros nas paredes de cima e de baixo */
 {const r=ROOMS[5];for(let x=r[0]+5;x<=r[2]-5;x+=2)for(const y of[r[1]+2,r[3]-1]){if(free(x,y)&&hq(x,y)>.15)aPut(hq(x,y*3)<.2?'jar_broken':'jar',x,y,{bw:0,res:0,flip:hq(y,x)<.5})}}
 /* Salão das Colunas (leste, 1ª): mais colunas, algumas caídas, e blocos do teto no chão */
 {const r=ROOMS[4];for(let x=r[0]+6;x<=r[2]-6;x+=5){col(x,r[1]+2,hq(x,1)<.35?'tp_column_broken':'tp_column');col(x,r[3]-1,hq(x,2)<.35?'tp_column_broken':'tp_column')}
  for(const [dx,dy,n] of[[7,7,'tp_block2'],[32,19,'tp_block3'],[10,20,'tp_block1'],[34,6,'tp_block2']]){const x=r[0]+dx,y=r[1]+dy;if(free(x,y))aPut(n,x,y,{bw:0,res:0})}}
 /* Salão dos Escribas (oeste, 2ª): pergaminhos e tábuas espalhados no chão junto das paredes (no ov) e obeliscos */
 {const r=ROOMS[1];for(let q=0;q<26;q++){const [x,y]=edgePt(r,1,q);if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;
   if(q%2){og.fillStyle='rgb(70,46,26)';og.fillRect(x-1,y-1,9,5);og.fillStyle='rgb(226,206,160)';og.fillRect(x,y,7,3);og.fillStyle='rgb(150,120,80)';og.fillRect(x,y,1,3);og.fillRect(x+6,y,1,3);og.fillStyle='rgb(90,60,40)';og.fillRect(x+2,y+1,3,1)}
   else{og.fillStyle='rgb(60,40,24)';og.fillRect(x-1,y-1,7,6);og.fillStyle='rgb(150,112,70)';og.fillRect(x,y,5,4);og.fillStyle='rgb(90,62,36)';og.fillRect(x+1,y+1,3,1);og.fillRect(x+1,y+3,2,1)}}
  for(const dx of[11,29]){const x=r[0]+dx,y=r[1]+2;if(free(x,y))aPut('tp_obelisk',x,y,{bw:0,res:0})}}
 /* Salão dos Sarcófagos (oeste, 4ª): blocos caídos e poeira grossa (areia no ov) nos cantos */
 {const r=ROOMS[3];for(const [dx,dy,n] of[[6,6,'tp_block3'],[33,7,'tp_block2'],[7,22,'tp_block1'],[32,22,'tp_block3'],[15,4,'tp_block1']]){const x=r[0]+dx,y=r[1]+dy;if(free(x,y))aPut(n,x,y,{bw:0,res:0,flip:hq(x,y)<.5})}
  for(let py=r[1]*T;py<(r[3]+1)*T;py++)for(let px=r[0]*T;px<(r[2]+1)*T;px++){const cx=(r[0]+r[2]+1)*T/2,cy=(r[1]+r[3]+1)*T/2,e=Math.max(Math.abs(px-cx)/((r[2]-r[0]+1)*T/2),Math.abs(py-cy)/((r[3]-r[1]+1)*T/2));
   if(e<.72||!F[Math.floor(py/T)*W+Math.floor(px/T)])continue;const n=vn(px,py,22,427);if(n+(e-.72)*1.2<.72)continue;og.fillStyle='rgba(222,184,124,'+Math.min(.85,(n-.6)*3).toFixed(2)+')';og.fillRect(px,py,1,1)}}
 /* Salão dos Guardiões (leste, 4ª): estátuas de reis em fila na parede de cima */
 {const r=ROOMS[7];for(let x=r[0]+6;x<=r[2]-6;x+=4){const y=r[1]+2;if(free(x,y))aPut(hq(x,5)<.25?'tp_king_broken':'tp_king',x,y,{bw:0,res:0,flip:x>(r[0]+r[2])/2})}}
 /* areia escorrendo de frestas do teto em algumas câmaras */
 for(const k of[1,3,4,6]){const r=ROOMS[k];for(const fx2 of[.3,.7]){const x=Math.round(r[0]+(r[2]-r[0])*fx2);fx.sand.push([x*T+8,r[1]*T-4,hq(k,fx2*10)*6.28])}}
 /* poeira dourada no ar da nave e o raio de luz do trono descendo pelo tapete */
 for(let k=0;k<60;k++)fx.dust.push([(70+hq(k,431)*24)*T,(40+hq(k,432)*95)*T,hq(k,433)*6.28]);
 for(const y of[50,75,100,125]){fx.beam.push([82*T+8,y*T]);dark.push([82*T+8,y*T,80,.45])}
 /* ===== mais vida nas salas grandes (o meio de cada câmara continua livre) ===== */
 const wallN=(x,y)=>!F[(y-2)*W+x]&&!F[(y-2)*W+x-1]&&!F[(y-2)*W+x+1],wallS=(x,y)=>!F[(y+1)*W+x]&&!F[(y+1)*W+x-1]&&!F[(y+1)*W+x+1];
 const wallW=(x,y)=>!F[y*W+x-1]&&!F[(y-1)*W+x-1]&&!F[(y+1)*W+x-1],wallE=(x,y)=>!F[y*W+x+1]&&!F[(y-1)*W+x+1]&&!F[(y+1)*W+x+1];
 ROOMS.forEach(([x0,y0,x1,y1],k)=>{const cx=(x0+x1)>>1,cy=(y0+y1)>>1;
  /* colunas encostadas nas paredes de cima e de baixo, e nas laterais (nunca na boca dos corredores) */
  for(let x=x0+7;x<=x1-7;x+=6){if(wallN(x,y0+1))col(x,y0+1);if(wallS(x,y1))col(x,y1,hq(x,k)<.25?'tp_column_broken':'tp_column')}
  for(let y=y0+7;y<=y1-5;y+=6){if(wallW(x0,y))col(x0,y);if(wallE(x1,y))col(x1,y)}
  /* mais jarros e baús junto das paredes laterais */
  const st=['jar','jar_broken','ci_chest','goods','jar'];
  for(let q=0;q<6;q++){const side=q%2,x=side?x1-2:x0+2,y=y0+8+q*3;if(free(x,y)&&(side?wallE(x1,y):wallW(x0,y)))aPut(st[(k+q)%st.length],x,y,{bw:0,res:0,flip:side==1})}
  /* raio de luz do teto caindo sobre o tapete da câmara */
  fx.beam.push([cx*T+8,(cy-1)*T]);dark.push([cx*T+8,cy*T,90,.5]);
  /* rachaduras nas lajes, manchas de areia e cacos de cerâmica no chão (no ov), mais perto das paredes */
  for(let q=0;q<10;q++){let x=(x0+2+hq(k*13+q,501)*(x1-x0-4))*T,y=(y0+2+hq(q,k*7+502)*(y1-y0-4))*T;const ex=Math.abs(x/T-cx)/(x1-x0)*2,ey=Math.abs(y/T-cy)/(y1-y0)*2;if(Math.max(ex,ey)<.45)continue;
   og.strokeStyle='rgba(70,46,26,.6)';og.lineWidth=1;og.beginPath();og.moveTo(x,y);for(let s2=0;s2<5;s2++){x+=(hq(q,s2+k)-.5)*14;y+=(hq(s2,q+k)-.3)*10;og.lineTo(x,y)}og.stroke()}
  for(let q=0;q<18;q++){const x=(x0+1.5+hq(k+q,503)*(x1-x0-3))*T,y=(y0+1.5+hq(q,k+504)*(y1-y0-3))*T,ex=Math.abs(x/T-cx)/(x1-x0)*2,ey=Math.abs(y/T-cy)/(y1-y0)*2;if(Math.max(ex,ey)<.55)continue;
   if(q%3==0){og.fillStyle='rgb(60,34,20)';og.fillRect(x-1,y-1,5,4);og.fillStyle=hq(q,k)<.5?'rgb(168,86,48)':'rgb(140,70,40)';og.fillRect(x,y,3,2);og.fillStyle='rgb(200,120,70)';og.fillRect(x,y,1,1)}
   else{for(let j=-4;j<=4;j++)for(let i=-9;i<=9;i++){if((i*i)/81+(j*j)/16>1||hq(x+i,y+j)<.3)continue;og.fillStyle='rgba(226,190,130,.5)';og.fillRect(x+i,y+j,1,1)}}}});
 /* corredores: tochas nas paredes e estandartes na boca de cada corredor, do lado da nave */
 for(const c of[23,57,91,125]){wtorch(51,c-4,0);wtorch(113,c-4,1);
  for(const [x,f] of[[63,false],[101,true]])aNear('banner',x,c-6,{m:0,bw:0,road:0,fit:0,flip:f})}
 for(const [a,b] of[[36,44],[70,78],[104,112]])for(const x of[24,140])fx.sand.push([x*T+8,a*T,hq(a,x)*6.28]);
 /* pátio na frente do trono: um tapete atravessado de lado a lado e mais braseiros em volta da escadinha */
 rug(58,33,72,35);rug(92,33,106,35);braz(70,24);braz(94,24);braz(70,33);braz(94,33);
 /* hieróglifos na face de todos os muros (na faixa de blocos, embaixo do friso) */
 for(let y=1;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(!F[k]||F[k-W]||hq(x,y*5)>.75)continue;
  for(let q=0;q<3;q++){const px=x*T+2+q*5,py=y*T-9+(hq(q,x)*2|0),t=hq(x*3+q,y);og.fillStyle='rgba(80,50,26,.7)';
   if(t<.25){og.fillRect(px,py,1,5);og.fillRect(px,py,3,1)}else if(t<.5){og.fillRect(px,py+1,3,3)}else if(t<.75){og.fillRect(px+1,py,1,5);og.fillRect(px,py+2,3,1)}else{og.fillRect(px,py,3,1);og.fillRect(px,py+4,3,1);og.fillRect(px+1,py+1,1,3)}}}""")
d = dict(GP); d['HELPER'] = HELPER
pasta = 'Mapa_InteriorPiramide'
os.makedirs(os.path.join(RAIZ, 'mapas', pasta), exist_ok=True)
js = MOLDE % d
for a_, b_ in [('for(let x=55;x<=64;x++){if(y==H-1&&(x<56||x>63))continue;', 'for(let x=77;x<=86;x++){if(y==H-1&&(x<78||x>85))continue;'),
               ('if(x<56||x>63)TY[(H-1)*W+x]=3', 'if(x<78||x>85)TY[(H-1)*W+x]=3'), ('q=[(H-2)*W+60]', 'q=[(H-2)*W+82]'),
               ('aRes(54,H-10,65,H-1)', 'aRes(76,H-10,87,H-1)'), ('[56,57,58,59,60,61,62,63].flatMap', '[78,79,80,81,82,83,84,85].flatMap'),
               ('a borda sul (colunas 56-63)', 'a borda sul (colunas 78-85)')]:
    assert a_ in js, a_
    js = js.replace(a_, b_)
open(os.path.join(RAIZ, 'mapas', pasta, 'interior_piramide.js'), 'w', encoding='utf-8').write(js)
e = dict(GP)
for k in ('R0', 'R1', 'R2', 'R3'): e[k] = gl(GP[k])
for k in ('SLR', 'SLG', 'SLB'): e[k] = glx(GP[k])
open(os.path.join(RAIZ, 'mapas', pasta, 'gp_floor.gdshader'), 'w', encoding='utf-8').write(SHADER % e)
print('gerado', pasta)
