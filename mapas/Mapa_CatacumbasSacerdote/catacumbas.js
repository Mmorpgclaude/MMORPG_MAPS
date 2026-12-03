/* ---------- Catacumbas do Sacerdote (mapa 'cb') — caverna (lugar de dentro) do Acampamento dos Nômades (nd) ----------
   As catacumbas atrás do muro desabado da Tumba do Sacerdote: corredores estreitos de pedra com as paredes cheias de
   lóculos (gavetas funerárias) e velas, ligando SEIS criptas para caçar (três de cada lado) e, no fundo, a Cripta do
   Sacerdote Eterno. Mais escuro e apertado que a tumba.
   Entrada e saída: a porta do rombo do muro de cima do Salão das Colunas, na Tumba do Sacerdote (tb), no Acampamento leva para cá (chega em (60, 145)); a saída é a borda sul (colunas 56-63),
   que volta para a frente da porta. Lugar de dentro: tamanho livre (120 × 150).
   Chão: pintor por pixel de caverna (o mesmo nas duas cavernas do Acampamento), espelhado em cb_floor.gdshader.
   gen_data: R = andável, G = distância até o caminho principal × 10, B = tipo do chão × 40
   (0 chão de arenito com cascalho, 1 areia acumulada, 2 lajes do templo, 3 rocha: parede e teto). 1 tile = 16 px.
   Objetos: peças prontas do kit (exemplo_deserto/arte), colocadas pelo ajudante do Deserto. Sem animais nem ossadas. */
function priestCatacombs(){
 const T=16,W=120,H=150,FW=W*T,FH=H*T;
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
 const zn=['Catacumbas do Sacerdote','Entrada das Catacumbas','Corredor dos Lóculos','Cripta das Velas','Cripta dos Vasos','Cripta Desabada','Cripta das Oferendas','Cripta dos Selos','Cripta Alagada','Cripta do Sacerdote Eterno','Câmara Secreta','Cripta dos Guardiões','Cripta dos Escribas','Cripta das Colunas','Cripta dos Sarcófagos'];
 /* ===== grade: rocha em tudo, os salões e os túneis são escavados ===== */
 const TY=new Uint8Array(W*H).fill(3),SL=new Uint8Array(W*H);
 const HALLS=[[60,111,6,8,1,1],[60,60,2,44,2,1],[22,88,17,11,3,1],[22,60,17,11,4,1],[22,32,17,11,5,1],[98,88,17,11,6,1],[98,60,17,11,7,1],[98,32,17,11,8,1],[60,11,18,8,9,1]];   /* [x, y, rx, ry, zona, lajes] */
 const TUN=[[60,149,60,4],[38,116,82,116],[38,88,82,88],[38,60,82,60],[38,32,82,32]];       /* túneis entre os salões: [x0, y0, x1, y1, largura] */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x*16,Y=y*16;
  for(const [hx,hy,rx,ry,zz,sl] of HALLS){const e=Math.hypot((x-hx)/rx,(y-hy)/ry)+(vn(X,Y,46,540)-.5)*.42;if(e<1){TY[y*W+x]=0;Z[y*W+x]=zz;if(sl&&e<.86)SL[y*W+x]=1}}}
 for(const [ax,ay,bx,by,w] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n,r=w+(vn(x*16,y*16,60,540+1)-.5)*1.4;
  for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++)if(i>2&&j>2&&i<W-3&&j<H-1&&Math.hypot(i-x,j-y)<=r&&TY[j*W+i]==3)TY[j*W+i]=0}}
 /* saída sul: colunas 56-63 abertas até a borda */
 for(let y=H-8;y<H;y++)for(let x=55;x<=64;x++){if(y==H-1&&(x<56||x>63))continue;TY[y*W+x]=0}
 for(let x=0;x<W;x++){if(x<56||x>63)TY[(H-1)*W+x]=3}
 /* areia que entrou pelas frestas, e as lajes do templo */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]==3)continue;if(vn(x*16,y*16,70,540+2)>.6)TY[i]=1;if(SL[i])TY[i]=2}
 /* tira bolsões sem ligação com a saída */
 {const seen=new Uint8Array(W*H),q=[(H-2)*W+60];seen[q[0]]=1;while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(!seen[n]&&TY[n]!=3){seen[n]=1;q.push(n)}}}
  for(let i=0;i<W*H;i++)if(TY[i]!=3&&!seen[i])TY[i]=3}
 for(let i=0;i<W*H;i++){TY[i]=3;Z[i]=0}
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
  if(vn(x*16,y*16,40,546)+(dw<2?.2:0)>.9)TY[i]=1}
 const F=new Uint8Array(W*H);for(let i=0;i<W*H;i++)F[i]=TY[i]!=3?1:0;
 for(let i=0;i<W*H;i++){S[i]=F[i]?0:1;if(!F[i])Z[i]=0}
 /* caminho principal (a distância RDD afasta os enfeites do meio dos túneis) */
 const RDD=new Float32Array(W*H).fill(99);
 for(const [ax,ay,bx,by] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n;
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const tx=Math.round(x+i),ty=Math.round(y+j);if(tx<0||ty<0||tx>=W||ty>=H)continue;const d=Math.hypot(tx+.5-x,ty+.5-y);if(d<RDD[ty*W+tx])RDD[ty*W+tx]=d}}}

 /* ===== pintura por pixel (espelhada em cb_floor.gdshader) ===== */
 const TYc=(tx,ty)=>TY[clamp(ty,0,H-1)*W+clamp(tx,0,W-1)];
 const PT=(X,Y)=>TYc(Math.floor((X+(vn(X,Y,7,50)-.5)*10+(vn(X,Y,3,60)-.5)*5)/16),Math.floor((Y+(vn(X,Y,7,51)-.5)*10+(vn(X,Y,3,61)-.5)*5)/16));
 const paint=(x,y)=>{const X=x,Y=y,tp=PT(X,Y),grain=.94+.1*hq(x,y)*hq(x+1,y>>1);let r,g,b;
  if(tp==3){/* rocha: a face da parede (camadas de arenito) até 14 px acima do chão, e o teto escuro acima dela */
   let dn=0;for(let k=1;k<=14;k++){if(PT(X,Y+k)!=3){dn=k;break}}
   if(dn>0){const lay=Math.floor((Y+vn(X,Y,30,76)*8)/5)%4;let cr,cg,cb;
    if(lay==0){cr=[130,92,62]}else if(lay==1){cr=[148,106,72]}else if(lay==2){cr=[110,78,54]}else{cr=[160,120,84]}
    let k=.62+.38*dn/14;if(dn<3)k*=.62;if(hq(x>>1,y)<.05)k*=.8;r=cr[0]*k*grain;g=cr[1]*k*grain;b=cr[2]*k*grain}
   else{const n=vn(X,Y,40,77)*.7+vn(X,Y,9,78)*.3;r=(30+22*n)*grain;g=(22+16*n)*grain;b=(20+12*n)*grain}}
  else if(tp==1){/* areia acumulada com ondulações */
   const n=vn(X,Y,30,79),rip=Math.sin((X*.35+Y*.9+vn(X,Y,40,74)*14)*.55),k=(.92+.08*rip)*grain;r=(170+26*n)*k;g=(134+22*n)*k;b=(88+16*n)*k}
  else if(tp==2){/* lajes do templo com rejunte e areia por cima */
   const row=Math.floor(Y/16),off=(row&1)*12,u=(x+off)%24,v=y%16,id=hq(Math.floor((x+off)/24),row);
   r=id<.33?168:id<.66?156:178;g=id<.33?120:id<.66?110:130;b=id<.33?74:id<.66?66:82;let k=grain*(.94+.1*hq((id*99)|0,3));
   if(u==0||v==0){r=92;g=74;b=56;k=grain}else if(u==1||v==1)k*=1.1;else if(u==23||v==15)k*=.86;
   r*=k;g*=k;b*=k;const s=vn(X,Y,26,75);if(s>.62){const t=clamp((s-.62)*6,0,1);r+=(176-r)*t;g+=(140-g)*t;b+=(92-b)*t}}
  else{/* chão de arenito escuro com cascalho */
   const n=vn(X,Y,10,70)*.6+vn(X,Y,34,71)*.4;r=(84+40*n)*grain;g=(62+30*n)*grain;b=(44+22*n)*grain;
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

 aRes(54,H-10,65,H-1);   /* a saída fica livre */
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
 const NOPUT=new Set();const free=(x,y)=>F[y*W+x]&&!S[y*W+x]&&!NOPUT.has(x+','+y);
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
 fx.glint=[];fx.mist=[];fx.crystal=[];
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
  /* saída: a borda sul (colunas 56-63) volta para o mapa de cima, na frente da porta (px) */
  portals:{trig:[{k:'edge',m:'tb',x:133*16+8,y:75*16+8}],cells:[56,57,58,59,60,61,62,63].flatMap(x=>[x,H-1,0])}}}
