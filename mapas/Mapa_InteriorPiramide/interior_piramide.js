/* ---------- Interior da Grande Pirâmide (mapa 'gp') — caverna (lugar de dentro) do Acampamento dos Nômades (nd) ----------
   A masmorra dentro da Grande Pirâmide, no padrão da referência do Ricardo (Assets_Interior/referencia_interior.png):
   um templo simétrico. A Escadaria de Entrada com dois reis de guarda, a Nave dos Reis no meio (o tapete de mosaico, fileiras
   de colunas e braseiros) subindo até o Trono do Faraó, e dos dois lados OITO câmaras (quatro de cada lado), ligadas à
   nave por corredores de colunas e entre si, para caçar. Salas e corredores largos (aumentados a pedido do Ricardo, para
   circular melhor). Eixo no x 82.
   Entrada e saída: a porta do pé da escadaria da Grande Pirâmide, no Planalto das Três Pirâmides (tp), no Acampamento leva para cá (chega em (60, 146)); a saída é a borda sul (colunas 78-85),
   que volta para a frente da porta. Lugar de dentro: tamanho livre (164 × 150).
   Chão: pintor por pixel de caverna (o mesmo nas duas cavernas do Acampamento), espelhado em gp_floor.gdshader.
   gen_data: R = andável, G = distância até o caminho principal × 10, B = tipo do chão × 40
   (0 chão de arenito com cascalho, 1 areia acumulada, 2 lajes do templo, 3 rocha: parede e teto). 1 tile = 16 px.
   Objetos: peças prontas do kit (exemplo_deserto/arte), colocadas pelo ajudante do Deserto. Sem animais nem ossadas. */
function pyramidInterior(){
 const T=16,W=164,H=150,FW=W*T,FH=H*T;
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
 const zn=['Interior da Grande Pirâmide','Escadaria de Entrada','Nave dos Reis','Trono do Faraó','Câmara das Oferendas','Salão dos Escribas','Câmara dos Tesouros','Salão dos Sarcófagos','Salão das Colunas','Câmara dos Jarros','Câmara das Joias','Salão dos Guardiões'];
 /* ===== grade: rocha em tudo, os salões e os túneis são escavados ===== */
 const TY=new Uint8Array(W*H).fill(3),SL=new Uint8Array(W*H);
 const HALLS=[[82,144,8,5,1,1],[82,87,20,51,2,1],[82,21,26,13,3,1],[24,23,20,13,4,1],[24,57,20,13,5,1],[24,91,20,13,6,1],[24,125,20,13,7,1],[140,23,20,13,8,1],[140,57,20,13,9,1],[140,91,20,13,10,1],[140,125,20,13,11,1]];   /* [x, y, rx, ry, zona, lajes] */
 const TUN=[[82,149,82,36],[44,23,120,23],[44,57,120,57],[44,91,120,91],[44,125,120,125]];       /* túneis entre os salões: [x0, y0, x1, y1, largura] */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x*16,Y=y*16;
  for(const [hx,hy,rx,ry,zz,sl] of HALLS){const e=Math.hypot((x-hx)/rx,(y-hy)/ry)+(vn(X,Y,46,420)-.5)*.42;if(e<1){TY[y*W+x]=0;Z[y*W+x]=zz;if(sl&&e<.86)SL[y*W+x]=1}}}
 for(const [ax,ay,bx,by,w] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n,r=w+(vn(x*16,y*16,60,420+1)-.5)*1.4;
  for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++)if(i>2&&j>2&&i<W-3&&j<H-1&&Math.hypot(i-x,j-y)<=r&&TY[j*W+i]==3)TY[j*W+i]=0}}
 /* saída sul: colunas 56-63 abertas até a borda */
 for(let y=H-8;y<H;y++)for(let x=77;x<=86;x++){if(y==H-1&&(x<78||x>85))continue;TY[y*W+x]=0}
 for(let x=0;x<W;x++){if(x<78||x>85)TY[(H-1)*W+x]=3}
 /* areia que entrou pelas frestas, e as lajes do templo */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]==3)continue;if(vn(x*16,y*16,70,420+2)>.6)TY[i]=1;if(SL[i])TY[i]=2}
 /* tira bolsões sem ligação com a saída */
 {const seen=new Uint8Array(W*H),q=[(H-2)*W+82];seen[q[0]]=1;while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(!seen[n]&&TY[n]!=3){seen[n]=1;q.push(n)}}}
  for(let i=0;i<W*H;i++)if(TY[i]!=3&&!seen[i])TY[i]=3}
 /* a planta em retângulos, simétrica (a referência do Ricardo): a nave no meio (eixo x 82), o trono no alto, oito câmaras dos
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
  if(vn(x*16,y*16,40,426)+(dw<3?.3:0)>.8)TY[i]=1}
 const F=new Uint8Array(W*H);for(let i=0;i<W*H;i++)F[i]=TY[i]!=3?1:0;
 for(let i=0;i<W*H;i++){S[i]=F[i]?0:1;if(!F[i])Z[i]=0}
 /* caminho principal (a distância RDD afasta os enfeites do meio dos túneis) */
 const RDD=new Float32Array(W*H).fill(99);
 for(const [ax,ay,bx,by] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n;
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const tx=Math.round(x+i),ty=Math.round(y+j);if(tx<0||ty<0||tx>=W||ty>=H)continue;const d=Math.hypot(tx+.5-x,ty+.5-y);if(d<RDD[ty*W+tx])RDD[ty*W+tx]=d}}}

 /* ===== pintura por pixel (espelhada em gp_floor.gdshader) ===== */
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

 aRes(76,H-10,87,H-1);   /* a saída fica livre */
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
   if(t<.25){og.fillRect(px,py,1,5);og.fillRect(px,py,3,1)}else if(t<.5){og.fillRect(px,py+1,3,3)}else if(t<.75){og.fillRect(px+1,py,1,5);og.fillRect(px,py+2,3,1)}else{og.fillRect(px,py,3,1);og.fillRect(px,py+4,3,1);og.fillRect(px+1,py+1,1,3)}}}
 /* poeira no ar e areia escorrendo do teto */
 for(let k=0;k<90;k++){const x=4+hq(k,61)*(W-8)|0,y=4+hq(k,62)*(H-8)|0;if(F[y*W+x])fx.dust.push([x*T+8,y*T+8,hq(k,63)*6.28])}
 for(let k=0;k<200&&fx.sand.length<16;k++){const x=4+hq(k,64)*(W-8)|0,y=4+hq(k,65)*(H-8)|0;if(F[y*W+x]&&!F[(y-1)*W+x])fx.sand.push([x*T+8,y*T-4,hq(k,66)*6.28])}
 const genD=(()=>{const [dc]=cmCv(W,H),dx=dc.getContext('2d'),id=dx.createImageData(W,H);for(let i=0;i<W*H;i++){id.data[i*4]=F[i]?255:0;id.data[i*4+1]=Math.min(255,Math.round(RDD[i]*10));id.data[i*4+2]=TY[i]*40;id.data[i*4+3]=255}dx.putImageData(id,0,0);return dc.toDataURL('image/png')})();
 fcx.drawImage(oc,0,0);
 return {gen:{data:genD,ov:oc.toDataURL('image/png')},W,H,floor:fc.toDataURL('image/png'),S,ents:ents.map(e=>({x:e.x,y:e.y,z:e.z,sw:e.sw,sh:e.sh,lb:e.lb,url:e.img.toDataURL('image/png')})),fx,dark,
  zones:{names:zn,z:Z},doors:DOORS,fxImg:typeof FXIMG!='undefined'?FXIMG:undefined,
  /* saída: a borda sul (colunas 78-85) volta para o mapa de cima, na frente da porta (px) */
  portals:{trig:[{k:'edge',m:'tp',x:75*16+8,y:37*16+8}],cells:[78,79,80,81,82,83,84,85].flatMap(x=>[x,H-1,0])}}}
