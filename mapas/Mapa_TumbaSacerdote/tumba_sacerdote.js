/* ---------- Tumba do Sacerdote (mapa 'tb') — caverna (lugar de dentro) do Acampamento dos Nômades (nd) ----------
   A cripta de um sumo-sacerdote, escavada atrás da tumba do leste do Pátio das Tumbas. Mesmo padrão do Interior da Grande
   Pirâmide, e grande (pedido do Ricardo): a Escadaria desce para a Sala das Oferendas; dos lados, a Câmara dos Vasos e a
   Câmara dos Ritos; acima delas, a Galeria dos Escribas e a Galeria dos Sacerdotes (todas para caçar); e ao norte, no meio,
   a Câmara Funerária, com o altar do sacerdote. Eixo no x 85.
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
 const zn=['Tumba do Sacerdote','Escadaria','Sala das Oferendas','Câmara dos Vasos','Câmara dos Ritos','Câmara Funerária','Galeria dos Escribas','Galeria dos Sacerdotes'];
 /* ===== grade: rocha em tudo, os salões e os túneis são escavados ===== */
 const TY=new Uint8Array(W*H).fill(3),SL=new Uint8Array(W*H);
 const HALLS=[[85,131,7,8,1,1],[85,107,23,16,2,1],[30,101,24,21,3,1],[140,101,24,21,4,1],[85,33,33,25,5,1],[26,21,20,13,6,1],[144,21,20,13,7,1]];   /* [x, y, rx, ry, zona, lajes] */
 const TUN=[[85,139,85,58],[54,107,116,107],[30,80,30,34],[140,80,140,34],[46,22,124,22]];       /* túneis entre os salões: [x0, y0, x1, y1, largura] */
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
 /* a planta em retângulos, simétrica, grande */
 for(let i=0;i<W*H;i++){TY[i]=3;Z[i]=0}
 const RM=(x0,y0,x1,y1,z,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){TY[y*W+x]=t;if(z>=0)Z[y*W+x]=z}};
 RM(78,124,92,H-1,1,2);RM(62,92,108,123,2,2);RM(6,80,54,122,3,2);RM(116,80,164,122,4,2);RM(52,8,118,58,5,2);RM(6,8,46,34,6,2);RM(124,8,164,34,7,2);
 RM(54,103,62,111,-1,2);RM(108,103,116,111,-1,2);RM(80,58,90,92,-1,2);RM(26,34,34,80,-1,2);RM(136,34,144,80,-1,2);RM(46,18,52,26,-1,2);RM(118,18,124,26,-1,2);
 for(let x=0;x<W;x++)if(x<81||x>88)TY[(H-1)*W+x]=3;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]!=2||Z[i]<3)continue;let dw=9;for(let d=1;d<9;d++){if(TY[i-d]==3||TY[i+d]==3||TY[i-d*W]==3||TY[i+d*W]==3){dw=d;break}}
  if(vn(x*16,y*16,40,446)+(dw<3?.3:0)>.8)TY[i]=1}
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
 /* ===== a Escadaria: os degraus (no ov), braseiros e estandartes ===== */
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
