/* ---------- Tumba do Sacerdote (mapa 'tb') — caverna (lugar de dentro) do Acampamento dos Nômades (nd) ----------
   A cripta de um sumo-sacerdote, escavada atrás da tumba do leste do Pátio das Tumbas. Mesmo padrão do Interior da Grande
   Pirâmide, e grande: no eixo (x 85), a Escadaria, a Sala das Oferendas e, no fundo, a Câmara Funerária com o altar do
   sacerdote; dos dois lados, OITO áreas de caça (quatro de cada lado), ligadas por corredores médios (5 tiles).
   Entrada e saída: a porta da tumba do leste do Pátio das Tumbas, no Planalto das Três Pirâmides (tp), no Acampamento leva para cá (chega em (60, 134)); a saída é a borda sul (colunas 81-88),
   que volta para a frente da porta. Lugar de dentro: tamanho livre (170 × 140).
   Chão: pintor por pixel de caverna (o mesmo nas duas cavernas do Acampamento), espelhado em tb_floor.gdshader.
   gen_data: R = andável, G = distância até o caminho principal × 10, B = tipo do chão × 40
   (0 chão de arenito com cascalho, 1 areia acumulada, 2 lajes do templo, 3 rocha: parede e teto). 1 tile = 16 px.
   Objetos: peças prontas do kit (exemplo_deserto/arte), colocadas pelo ajudante do Deserto. Sem animais nem ossadas. */
function priestTomb(){
 const T=16,W=170,H=140,FW=W*T,FH=H*T;
 const vn=(x,y,s,sd)=>{const X=x/s,Y=y/s,x0=Math.floor(X),y0=Math.floor(Y),fx=X-x0,fy=Y-y0,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),
  a=hq(x0+sd*131,y0),b=hq(x0+1+sd*131,y0),c=hq(x0+sd*131,y0+1),d=hq(x0+1+sd*131,y0+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const vorC=(x,y,s,sd)=>{const gx=Math.floor(x/s),gy=Math.floor(y/s);let d1=1e9,d2=1e9,id=0,ccx=0,ccy=0;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx2=gx+i,cy2=gy+j,px=(cx2+.15+.7*hq(cx2+sd,cy2*7))*s,py=(cy2+.15+.7*hq(cx2*5,cy2+sd))*s,d=Math.hypot(x-px,y-py);
   if(d<d1){d2=d1;d1=d;id=cx2*7919+cy2;ccx=px;ccy=py}else if(d<d2)d2=d}return [id,(d2-d1)/2,d1,ccx,ccy]};
 const clamp=(v,a,b)=>v<a?a:v>b?b:v;
 const S=new Array(W*H).fill(0),Z=new Array(W*H).fill(0),ents=[],dark=[];
 const fx={dust:[],sand:[],fire:[],lamp:[],glint:[]};
 const DOORS=[];   /* portas para outros lugares de dentro (escadas) */
 const put=(cv,x,ybase,lb)=>{const e={img:cv,x:Math.round(x),y:ybase,z:ybase-cv.height+2,sw:cv.width,sh:cv.height};if(lb)e.lb=lb;ents.push(e)};
 const zn=['Tumba do Sacerdote','Escadaria','Sala das Oferendas','Câmara Funerária','Galeria dos Escribas','Câmara dos Vasos','Câmara dos Ritos','Salão dos Guardiões','Câmara das Joias','Câmara dos Tesouros','Salão das Colunas','Salão dos Sarcófagos'];
 /* ===== grade: rocha em tudo, os salões e os túneis são escavados ===== */
 const TY=new Uint8Array(W*H).fill(3),SL=new Uint8Array(W*H);
 const HALLS=[[85,131,7,8,1,1],[85,107,23,16,2,1],[85,32,27,24,3,1],[26,20,20,12,4,1],[26,52,20,12,5,1],[26,84,20,12,6,1],[26,116,20,12,7,1],[144,20,20,12,8,1],[144,52,20,12,9,1],[144,84,20,12,10,1],[144,116,20,12,11,1]];   /* [x, y, rx, ry, zona, lajes] */
 const TUN=[[85,139,85,56],[46,20,124,20],[46,52,124,52],[46,84,124,84],[46,116,124,116]];       /* túneis entre os salões: [x0, y0, x1, y1, largura] */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x*16,Y=y*16;
  for(const [hx,hy,rx,ry,zz,sl] of HALLS){const e=Math.hypot((x-hx)/rx,(y-hy)/ry)+(vn(X,Y,46,440)-.5)*.42;if(e<1){TY[y*W+x]=0;Z[y*W+x]=zz;if(sl&&e<.86)SL[y*W+x]=1}}}
 for(const [ax,ay,bx,by,w] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n,r=w+(vn(x*16,y*16,60,440+1)-.5)*1.4;
  for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++)if(i>2&&j>2&&i<W-3&&j<H-1&&Math.hypot(i-x,j-y)<=r&&TY[j*W+i]==3)TY[j*W+i]=0}}
 /* saída sul: colunas 56-63 abertas até a borda */
 for(let y=H-8;y<H;y++)for(let x=80;x<=89;x++){if(y==H-1&&(x<81||x>88))continue;TY[y*W+x]=0}
 for(let x=0;x<W;x++){if(x<81||x>88)TY[(H-1)*W+x]=3}
 /* areia que entrou pelas frestas, e as lajes do templo */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]==3)continue;if(vn(x*16,y*16,70,440+2)>.6)TY[i]=1;if(SL[i])TY[i]=2}
 /* tira bolsões sem ligação com a saída */
 {const seen=new Uint8Array(W*H),q=[(H-2)*W+85];seen[q[0]]=1;while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(!seen[n]&&TY[n]!=3){seen[n]=1;q.push(n)}}}
  for(let i=0;i<W*H;i++)if(TY[i]!=3&&!seen[i])TY[i]=3}
 /* a planta em retângulos, simétrica: o eixo no meio, oito áreas de caça dos lados, corredores médios (5 tiles) */
 for(let i=0;i<W*H;i++){TY[i]=3;Z[i]=0}
 const RM=(x0,y0,x1,y1,z,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){TY[y*W+x]=t;if(z>=0)Z[y*W+x]=z}};
 RM(78,124,92,H-1,1,2);RM(62,92,108,123,2,2);RM(58,8,112,56,3,2);RM(83,56,87,92,-1,2);
 const BAND=[[8,32],[40,64],[72,96],[104,128]];
 BAND.forEach(([a,b],k)=>{RM(6,a,46,b,4+k,2);RM(124,a,164,b,8+k,2);const c=(a+b)>>1;
  if(k<2){RM(46,c-2,58,c+2,-1,2);RM(112,c-2,124,c+2,-1,2)}else if(k==2){RM(46,c-2,83,c+2,-1,2);RM(87,c-2,124,c+2,-1,2)}else{RM(46,c-2,62,c+2,-1,2);RM(108,c-2,124,c+2,-1,2)}});
 for(const [a,b] of[[32,40],[64,72],[96,104]]){RM(24,a,28,b,-1,2);RM(142,a,146,b,-1,2)}
 for(let x=0;x<W;x++)if(x<81||x>88)TY[(H-1)*W+x]=3;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]!=2||Z[i]<4)continue;let dw=9;for(let d=1;d<9;d++){if(TY[i-d]==3||TY[i+d]==3||TY[i-d*W]==3||TY[i+d*W]==3){dw=d;break}}
  if(vn(x*16,y*16,40,446)+(dw<2?.2:0)>.9)TY[i]=1}
 const F=new Uint8Array(W*H);for(let i=0;i<W*H;i++)F[i]=TY[i]!=3?1:0;
 for(let i=0;i<W*H;i++){S[i]=F[i]?0:1;if(!F[i])Z[i]=0}
 /* caminho principal (a distância RDD afasta os enfeites do meio dos túneis) */
 const RDD=new Float32Array(W*H).fill(99);
 for(const [ax,ay,bx,by] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n;
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const tx=Math.round(x+i),ty=Math.round(y+j);if(tx<0||ty<0||tx>=W||ty>=H)continue;const d=Math.hypot(tx+.5-x,ty+.5-y);if(d<RDD[ty*W+tx])RDD[ty*W+tx]=d}}}

 /* ===== pintura por pixel (espelhada em tb_floor.gdshader) ===== */
 const TYc=(tx,ty)=>TY[clamp(ty,0,H-1)*W+clamp(tx,0,W-1)];
 const PT=(X,Y)=>TYc(Math.floor((X+(vn(X,Y,7,50)-.5)*10+(vn(X,Y,3,60)-.5)*5)/16),Math.floor((Y+(vn(X,Y,7,51)-.5)*10+(vn(X,Y,3,61)-.5)*5)/16));
 const paint=(x,y)=>{const X=x,Y=y,tp=PT(X,Y),grain=.94+.1*hq(x,y)*hq(x+1,y>>1);let r,g,b;
  if(tp==3){/* rocha: a face da parede (camadas de arenito) até 14 px acima do chão, e o teto escuro acima dela */
   let dn=0;for(let k=1;k<=14;k++){if(PT(X,Y+k)!=3){dn=k;break}}
   if(dn>0){const lay=Math.floor((Y+vn(X,Y,30,76)*8)/5)%4;let cr,cg,cb;
    if(lay==0){cr=[150,104,70]}else if(lay==1){cr=[170,124,84]}else if(lay==2){cr=[128,88,60]}else{cr=[184,140,96]}
    let k=.62+.38*dn/14;if(dn<3)k*=.62;if(hq(x>>1,y)<.05)k*=.8;r=cr[0]*k*grain;g=cr[1]*k*grain;b=cr[2]*k*grain}
   else{const n=vn(X,Y,40,77)*.7+vn(X,Y,9,78)*.3;r=(30+22*n)*grain;g=(22+16*n)*grain;b=(20+12*n)*grain}}
  else if(tp==1){/* areia acumulada com ondulações */
   const n=vn(X,Y,30,79),rip=Math.sin((X*.35+Y*.9+vn(X,Y,40,74)*14)*.55),k=(.92+.08*rip)*grain;r=(170+26*n)*k;g=(134+22*n)*k;b=(88+16*n)*k}
  else if(tp==2){/* lajes do templo com rejunte e areia por cima */
   const row=Math.floor(Y/16),off=(row&1)*12,u=(x+off)%24,v=y%16,id=hq(Math.floor((x+off)/24),row);
   r=id<.33?196:id<.66?184:206;g=id<.33?142:id<.66?130:152;b=id<.33?84:id<.66?74:92;let k=grain*(.94+.1*hq((id*99)|0,3));
   if(u==0||v==0){r=92;g=74;b=56;k=grain}else if(u==1||v==1)k*=1.1;else if(u==23||v==15)k*=.86;
   r*=k;g*=k;b*=k;const s=vn(X,Y,26,75);if(s>.62){const t=clamp((s-.62)*6,0,1);r+=(176-r)*t;g+=(140-g)*t;b+=(92-b)*t}}
  else{/* chão de arenito escuro com cascalho */
   const n=vn(X,Y,10,70)*.6+vn(X,Y,34,71)*.4;r=(92+40*n)*grain;g=(70+30*n)*grain;b=(50+22*n)*grain;
   const v=vorC(X,Y,7,72);if(hq(v[0],3)<.25&&v[2]<2.2){const L=clamp(.6-((X-v[3])+(Y-v[4]))*.3,0,1);r=(110+60*L)*grain;g=(88+48*L)*grain;b=(66+36*L)*grain}
   const s=vn(X,Y,22,73);if(s>.6){const t=clamp((s-.6)*5,0,1);r+=(170-r)*t;g+=(134-g)*t;b+=(88-b)*t}}
  if(tp!=3){let dd=99;for(let k=1;k<=10;k++){if(PT(X,Y-k)==3){dd=k;break}}if(dd<10){const kk=.55+.45*dd/10;r*=kk;g*=kk;b*=kk}}
  return [clamp(r,0,255)|0,clamp(g,0,255)|0,clamp(b,0,255)|0]};
 const [fc]=cmCv(FW,FH),fcx=fc.getContext('2d'),im=fcx.createImageData(FW,FH),Dd=im.data;
 for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const c=paint(x,y),o=(y*FW+x)*4;Dd[o]=c[0];Dd[o+1]=c[1];Dd[o+2]=c[2];Dd[o+3]=255}
 fcx.putImageData(im,0,0);
 const [oc]=cmCv(FW,FH);
 /* ===== objetos: peças prontas do kit, pelo ajudante do Deserto ===== */
 const WA=W,WALKA=i=>F[i]===1,ROADA=i=>RDD[i];
 /* ===== v10.22: ajudante da arte do Deserto (tools/art_ds, folhas do Ricardo). O mesmo texto vai nos três geradores do
    Deserto (tools/ds_src/apply_ds.py). Precisa de: WALKA(i) = tile andável no chão, ROADA(i) = distância até a estrada.
    Peça pela base (centro do tile tx, linha ty), colisão só no pé (bw = meia largura em tiles, br = linhas), e uma reserva em
    volta para nada encostar. Sorteio sempre por hq. ===== */
 const AUSE=new Uint8Array(W*H);
 const mkA=(n,flip)=>{const im=ART[n],c=mk(im.width,im.height),q=c.getContext('2d');if(flip){q.translate(im.width,0);q.scale(-1,1)}q.drawImage(im,0,0);return c};
 const AOK=(tx,ty)=>tx>=2&&ty>=2&&tx<WA-2&&ty<H-2&&WALKA(ty*W+tx)&&!S[ty*W+tx]&&!AUSE[ty*W+tx];
 const aFit=(tx,ty,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(!AOK(tx+i,ty+j))return false;return true};
 /* v10.22b: o desenho todo da peça (com 1 tile de folga) tem que ficar sobre chão livre: nada em cima do paredão das dunas */
 const aBox=(n,tx,ty,m=1)=>{const w=ART[n].width,h=ART[n].height,x0=Math.floor((tx*T+8-w/2)/T)-m,x1=Math.floor((tx*T+8+w/2)/T)+m,y0=Math.floor(((ty+1)*T-h)/T)-m;
  for(let y=y0;y<=ty+1;y++)for(let x=x0;x<=x1;x++){if(x<0||y<0||x>=WA||y>=H||!WALKA(y*W+x))return false}return true};
 const aRes=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(x>=0&&y>=0&&x<W&&y<H)AUSE[y*W+x]=1};
 const aPut=(n,tx,ty,o={})=>{const c=mkA(n,o.flip),x=tx*T+8-(c.width>>1),yb=(ty+1)*T+(o.dy||0);put(c,x,yb,o.lb);
  const bw=o.bw!=null?o.bw:Math.max(0,Math.round(c.width*.5/32)),br=o.br||1;
  /* o.cols: colunas (relativas ao centro) que bloqueiam, para peças com vão (o arco de pedra); espelha junto com a peça */
  const cols=o.cols?o.cols.map(c=>o.flip?-c:c):null;
  if(!o.walk)for(let j=0;j<br;j++)for(let i=-bw;i<=bw;i++){if(cols&&cols.indexOf(i)<0)continue;const xx=tx+i,yy=ty-j;if(xx>=0&&yy>=0&&xx<W&&yy<H)S[yy*W+xx]=1}
  const rr=o.res!=null?o.res:1;aRes(tx-bw-rr,ty-br-rr+1,tx+bw+rr,ty+rr);return c};
 /* perto de (tx,ty): o tile livre mais perto (espiral) onde cabe a peça */
 const aNear=(n,tx,ty,o={})=>{const r=o.fit!=null?o.fit:(o.bw!=null?o.bw:1);for(let d=0;d<=12;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!=d)continue;
   const x=Math.round(tx)+i,y=Math.round(ty)+j;if(aFit(x,y,r)&&aBox(n,x,y,o.m!=null?o.m:1)&&ROADA(y*W+x)>=(o.road!=null?o.road:2.2)){return aPut(n,x,y,o)}}return null};
 /* espalha n peças (nomes sorteados) onde test(tx,ty) vale, longe da estrada */
 const aScat=(names,n,sd,test,o={})=>{let k=0;const r=o.fit!=null?o.fit:1;for(let t=0;t<n*80&&k<n;t++){const tx=3+hq(t,sd)*(WA-6)|0,ty=3+hq(sd,t)*(H-6)|0;
   if(!test(tx,ty)||!aFit(tx,ty,r)||ROADA(ty*W+tx)<(o.road!=null?o.road:3))continue;const nm=names[(hq(tx*7+sd,ty)*names.length)|0];if(!aBox(nm,tx,ty))continue;
   aPut(nm,tx,ty,Object.assign({},o,{flip:hq(ty,tx+sd)<.5}));k++}return k};
 const ROCKS_S=['rock_s','rock_red','rock_red2','pebbles1','pebbles2'],DRY=['dry_bush','tumble']   /* v10.22b: capim alto, arbusto verde e agave saíram (não combinavam com a areia) */,
  ARCH={bw:6,br:2,cols:[-6,-5,-4,-3,-2,-1,2,3,4,5,6]},   /* v10.22b: o arco de pedra deixa passar pelo vão (colunas 0 e 1) */
  BONEZ=['skull_horns','skull_horns2','bones_small','skull_small','vertebrae'],CACTI=['cactus_s','cactus_m','cactus_big','cactus_barrel','cactus_flower'];

 aRes(79,H-10,90,H-1);   /* a saída fica livre */
 const last=()=>ents[ents.length-1];
 const torch=(tx,ty,o={})=>{if(aNear('lamppost',tx,ty,Object.assign({m:0,bw:0,road:1},o))){const e=last(),x=e.x+(o.flip?18:e.sw-18),y=e.z+30;fx.lamp.push([x,y]);dark.push([x,y,120,1])}};
 const fire=(tx,ty)=>{if(aNear('firepit',tx,ty,{road:1})){const e=last(),x=e.x+(e.sw>>1),y=e.y-10;fx.fire.push([x,y]);dark.push([x,y,140,1])}};
 const HALL=k=>HALLS[k];
 const inHall=(k,f=1)=>(x,y)=>{const h=HALLS[k];return Math.hypot((x-h[0])/h[2],(y-h[1])/h[3])<f};
 const rim=k=>(x,y)=>{const h=HALLS[k],e=Math.hypot((x-h[0])/h[2],(y-h[1])/h[3]);return e>.62&&e<1.1};
 const og=oc.getContext('2d');fx.beam=[];
 const onWall=(tx,ty)=>{for(let d=0;d<=8;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!=d)continue;
   const x=tx+i,y=ty+j,k=y*W+x;if(x>2&&y>2&&x<W-3&&y<H-3&&F[k]&&!F[k-W]&&!F[k-W-1]&&!F[k-W+1]&&!S[k]&&!AUSE[k])return [x,y]}return null};
 const wtorch=(tx,ty,f)=>{const p=onWall(tx,ty);if(!p)return;const c=aPut(f?'ci_torch2':'ci_torch1',p[0],p[1],{walk:true,res:1,bw:0,dy:-12}),e=last(),x=e.x+(c.width>>1),y=e.y-c.height+9;
  fx.lamp.push([x,y]);dark.push([x,y,120,1])};
 const NOPUT=new Set();for(let y=72;y<=79;y++)for(let x=127;x<=140;x++)NOPUT.add(x+','+y);aRes(127,72,140,79);const free=(x,y)=>F[y*W+x]&&!S[y*W+x]&&!NOPUT.has(x+','+y);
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
   if(b<2)c=[110,76,40];else if(b<4)c=[206,164,66];else if(b<5)c=[70,52,40];else{const yy=((py-y0*T)+Math.round(Math.sin((px-x0*T)*.26)*3)+120)%12;
    c=yy<2?[206,164,66]:yy<6?[96,110,140]:yy<7?[206,164,66]:[64,72,100];if(hq(px>>1,py>>1)<.06)c=c.map(t=>t*.8)}P(c.map(t=>t*(.94+.08*hq(px,py))),px,py)}};
 /* ===== a Escadaria: os degraus (no ov) e braseiros ===== */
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
 /* hieróglifos na face de todos os muros (na faixa de blocos, embaixo do friso) */
 for(let y=1;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(!F[k]||F[k-W]||hq(x,y*5)>.75)continue;
  for(let q=0;q<3;q++){const px=x*T+2+q*5,py=y*T-9+(hq(q,x)*2|0),t=hq(x*3+q,y);og.fillStyle='rgba(80,50,26,.7)';
   if(t<.25){og.fillRect(px,py,1,5);og.fillRect(px,py,3,1)}else if(t<.5){og.fillRect(px,py+1,3,3)}else if(t<.75){og.fillRect(px+1,py,1,5);og.fillRect(px,py+2,3,1)}else{og.fillRect(px,py,3,1);og.fillRect(px,py+4,3,1);og.fillRect(px+1,py+1,1,3)}}}
 /* poeira no ar e areia escorrendo do teto */
 for(let k=0;k<90;k++){const x=4+hq(k,61)*(W-8)|0,y=4+hq(k,62)*(H-8)|0;if(F[y*W+x])fx.dust.push([x*T+8,y*T+8,hq(k,63)*6.28])}
 for(let k=0;k<200&&fx.sand.length<16;k++){const x=4+hq(k,64)*(W-8)|0,y=4+hq(k,65)*(H-8)|0;if(F[y*W+x]&&!F[(y-1)*W+x])fx.sand.push([x*T+8,y*T-4,hq(k,66)*6.28])}
 const genD=(()=>{const [dc]=cmCv(W,H),dx=dc.getContext('2d'),id=dx.createImageData(W,H);for(let i=0;i<W*H;i++){id.data[i*4]=F[i]?255:0;id.data[i*4+1]=Math.min(255,Math.round(RDD[i]*10));id.data[i*4+2]=TY[i]*40;id.data[i*4+3]=255}dx.putImageData(id,0,0);return dc.toDataURL('image/png')})();
 fcx.drawImage(oc,0,0);
 return {gen:{data:genD,ov:oc.toDataURL('image/png')},W,H,floor:fc.toDataURL('image/png'),S,ents:ents.map(e=>({x:e.x,y:e.y,z:e.z,sw:e.sw,sh:e.sh,lb:e.lb,url:e.img.toDataURL('image/png')})),fx,dark,
  zones:{names:zn,z:Z},doors:DOORS,fxImg:typeof FXIMG!='undefined'?FXIMG:undefined,
  /* saída: a borda sul (colunas 81-88) volta para o mapa de cima, na frente da porta (px) */
  portals:{trig:[{k:'edge',m:'tp',x:44*16+8,y:58*16+8}],cells:[81,82,83,84,85,86,87,88].flatMap(x=>[x,H-1,0])}}}
