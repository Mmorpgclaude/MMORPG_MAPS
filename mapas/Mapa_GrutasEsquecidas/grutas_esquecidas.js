/* ---------- Grutas Esquecidas (mapa 'ge') — caverna (lugar de dentro) do Acampamento dos Nômades (nd) ----------
   Grutas naturais atrás da parede desabada das Cisternas da Cidade: ninguém passava por aqui havia séculos. Rocha de
   terra escura, raízes grossas descendo do teto, a Entrada com o acampamento de quem abriu a passagem, o Corredor
   Estreito, CINCO salões largos para caçar (Salão do Eco, Salão Oeste, Grande Gruta, Salão das Estalactites e Salão do
   Sudeste) e, no fundo, a Câmara Funda, com luz entrando por uma fenda do teto.
   Entrada e saída: a porta da parede quebrada da Câmara das Comportas, nas Cisternas da Cidade (ci), no Acampamento leva para cá (chega em (60, 115)); a saída é a borda sul (colunas 56-63),
   que volta para a frente da porta. Lugar de dentro: tamanho livre (160 × 120).
   Chão: pintor por pixel de caverna (o mesmo nas duas cavernas do Acampamento), espelhado em ge_floor.gdshader.
   gen_data: R = andável, G = distância até o caminho principal × 10, B = tipo do chão × 40
   (0 chão de arenito com cascalho, 1 areia acumulada, 2 lajes do templo, 3 rocha: parede e teto). 1 tile = 16 px.
   Objetos: peças prontas do kit (exemplo_deserto/arte), colocadas pelo ajudante do Deserto. Sem animais nem ossadas. */
function forgottenGrottoes(){
 const T=16,W=160,H=120,FW=W*T,FH=H*T;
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
 const zn=['Grutas Esquecidas','Entrada das Grutas','Corredor Estreito','Salão do Eco','Salão Oeste','Grande Gruta','Salão das Estalactites','Salão do Sudeste','Câmara Funda'];
 /* ===== grade: rocha em tudo, os salões e os túneis são escavados ===== */
 const TY=new Uint8Array(W*H).fill(3),SL=new Uint8Array(W*H);
 const HALLS=[[60,110,10,6,1,0],[46,86,16,8,2,0],[102,84,20,13,3,0],[22,52,17,15,4,0],[70,50,22,14,5,0],[130,42,20,15,6,0],[134,98,18,12,7,0],[70,14,14,7,8,0]];   /* [x, y, rx, ry, zona, lajes] */
 const TUN=[[60,116,60,110,4],[60,110,46,86,4],[46,86,102,84,4],[46,86,22,52,4],[22,52,70,50,4],[102,84,70,50,4],[70,50,130,42,4],[102,84,134,98,4],[130,42,134,98,4],[70,50,70,14,3.4],[78,12,92,5,2.0]];       /* túneis entre os salões: [x0, y0, x1, y1, largura] */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x*16,Y=y*16;
  for(const [hx,hy,rx,ry,zz,sl] of HALLS){const e=Math.hypot((x-hx)/rx,(y-hy)/ry)+(vn(X,Y,46,260)-.5)*.42;if(e<1){TY[y*W+x]=0;Z[y*W+x]=zz;if(sl&&e<.86)SL[y*W+x]=1}}}
 for(const [ax,ay,bx,by,w] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n,r=w+(vn(x*16,y*16,60,260+1)-.5)*1.4;
  for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++)if(i>2&&j>2&&i<W-3&&j<H-1&&Math.hypot(i-x,j-y)<=r&&TY[j*W+i]==3)TY[j*W+i]=0}}
 /* saída sul: colunas 56-63 abertas até a borda */
 for(let y=H-8;y<H;y++)for(let x=55;x<=64;x++){if(y==H-1&&(x<56||x>63))continue;TY[y*W+x]=0}
 for(let x=0;x<W;x++){if(x<56||x>63)TY[(H-1)*W+x]=3}
 /* areia que entrou pelas frestas, e as lajes do templo */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]==3)continue;if(vn(x*16,y*16,70,260+2)>.6)TY[i]=1;if(SL[i])TY[i]=2}
 /* tira bolsões sem ligação com a saída */
 {const seen=new Uint8Array(W*H),q=[(H-2)*W+60];seen[q[0]]=1;while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(!seen[n]&&TY[n]!=3){seen[n]=1;q.push(n)}}}
  for(let i=0;i<W*H;i++)if(TY[i]!=3&&!seen[i])TY[i]=3}
 /* Salão Oeste: o teto desabou no canto noroeste — um monte de areia (tipo 1) em volta de (13, 44) */
 for(let y=36;y<=52;y++)for(let x=4;x<=24;x++){const i=y*W+x;if(TY[i]!=3&&Math.hypot((x-13)/7,(y-44)/5)+(vn(x*16,y*16,30,271)-.5)*.5<1)TY[i]=1}
 const F=new Uint8Array(W*H);for(let i=0;i<W*H;i++)F[i]=TY[i]!=3?1:0;
 for(let i=0;i<W*H;i++){S[i]=F[i]?0:1;if(!F[i])Z[i]=0}
 /* caminho principal (a distância RDD afasta os enfeites do meio dos túneis) */
 const RDD=new Float32Array(W*H).fill(99);
 for(const [ax,ay,bx,by] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n;
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const tx=Math.round(x+i),ty=Math.round(y+j);if(tx<0||ty<0||tx>=W||ty>=H)continue;const d=Math.hypot(tx+.5-x,ty+.5-y);if(d<RDD[ty*W+tx])RDD[ty*W+tx]=d}}}

 /* ===== pintura por pixel (espelhada em ge_floor.gdshader) ===== */
 const TYc=(tx,ty)=>TY[clamp(ty,0,H-1)*W+clamp(tx,0,W-1)];
 const PT=(X,Y)=>TYc(Math.floor((X+(vn(X,Y,7,50)-.5)*10+(vn(X,Y,3,60)-.5)*5)/16),Math.floor((Y+(vn(X,Y,7,51)-.5)*10+(vn(X,Y,3,61)-.5)*5)/16));
 const paint=(x,y)=>{const X=x,Y=y,tp=PT(X,Y),grain=.94+.1*hq(x,y)*hq(x+1,y>>1);let r,g,b;
  if(tp==3){/* rocha: a face da parede (camadas de arenito) até 14 px acima do chão, e o teto escuro acima dela */
   let dn=0;for(let k=1;k<=14;k++){if(PT(X,Y+k)!=3){dn=k;break}}
   if(dn>0){const lay=Math.floor((Y+vn(X,Y,30,76)*8)/5)%4;let cr,cg,cb;
    if(lay==0){cr=[110,82,62]}else if(lay==1){cr=[128,96,70]}else if(lay==2){cr=[92,68,52]}else{cr=[146,112,82]}
    let k=.62+.38*dn/14;if(dn<3)k*=.62;if(hq(x>>1,y)<.05)k*=.8;r=cr[0]*k*grain;g=cr[1]*k*grain;b=cr[2]*k*grain}
   else{const n=vn(X,Y,40,77)*.7+vn(X,Y,9,78)*.3;r=(30+22*n)*grain;g=(22+16*n)*grain;b=(20+12*n)*grain}}
  else if(tp==1){/* areia acumulada com ondulações */
   const n=vn(X,Y,30,79),rip=Math.sin((X*.35+Y*.9+vn(X,Y,40,74)*14)*.55),k=(.92+.08*rip)*grain;r=(170+26*n)*k;g=(134+22*n)*k;b=(88+16*n)*k}
  else if(tp==2){/* lajes do templo com rejunte e areia por cima */
   const row=Math.floor(Y/16),off=(row&1)*12,u=(x+off)%24,v=y%16,id=hq(Math.floor((x+off)/24),row);
   r=0;g=0;b=0;let k=grain*(.94+.1*hq((id*99)|0,3));
   if(u==0||v==0){r=92;g=74;b=56;k=grain}else if(u==1||v==1)k*=1.1;else if(u==23||v==15)k*=.86;
   r*=k;g*=k;b*=k;const s=vn(X,Y,26,75);if(s>.62){const t=clamp((s-.62)*6,0,1);r+=(176-r)*t;g+=(140-g)*t;b+=(92-b)*t}}
  else{/* chão de arenito escuro com cascalho */
   const n=vn(X,Y,10,70)*.6+vn(X,Y,34,71)*.4;r=(82+40*n)*grain;g=(62+30*n)*grain;b=(48+22*n)*grain;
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
 /* tocha presa na face da parede de cima: no tile de chão mais perto com rocha logo acima (não bloqueiam) */
 const onWall=(tx,ty)=>{for(let d=0;d<=8;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!=d)continue;
   const x=tx+i,y=ty+j,k=y*W+x;if(x>2&&y>2&&x<W-3&&y<H-3&&F[k]&&!F[k-W]&&!F[k-W-1]&&!F[k-W+1]&&!S[k]&&!AUSE[k])return [x,y]}return null};
 const wtorch=(tx,ty,f)=>{const p=onWall(tx,ty);if(!p)return;const c=aPut(f?'ci_torch2':'ci_torch1',p[0],p[1],{walk:true,res:1,bw:0,dy:-12}),e=last(),x=e.x+(c.width>>1),y=e.y-c.height+9;
  fx.lamp.push([x,y]);dark.push([x,y,120,1])};
 /* Entrada: o acampamento de quem abriu a passagem (fogueira, baú, saco de dormir, picareta) */
 fire(55,110);aNear('ci_chest',52,108,{road:1,bw:0,m:0});aNear('ci_bedroll',58,113,{road:1,bw:0,fit:0});aNear('ci_pickaxe',66,107,{road:1,bw:0,fit:0});
 /* Corredor Estreito: duas tochas (sem raízes no mapa, pedido do Ricardo) */
 wtorch(40,80,0);wtorch(56,80,1);
 /* 5 salões de caça (2 a 6): meio vazio; formações de rocha só coladas na parede e duas tochas no alto de cada um */
 for(let k=2;k<=6;k++){const h=HALLS[k];
  if(k!=3&&k!=5)aScat(['ge_stalag1','ge_stalag2','ge_stalag3'],3,600+k*10,   /* Salão Oeste e Estalactites sem rochas (pedido do Ricardo) */(x,y)=>{const e=Math.hypot((x-h[0])/h[2],(y-h[1])/h[3]);return e>.74&&e<.98},{fit:0,br:1,road:0});
  wtorch(Math.round(h[0]-h[2]*.55),Math.round(h[1]-h[3]*.7),0);wtorch(Math.round(h[0]+h[2]*.55),Math.round(h[1]-h[3]*.7),1)}
 /* Câmara Funda: luz entrando por uma fenda do teto e uma tocha de cada lado */
 fx.beam=[[70*T+8,15*T]];dark.push([70*T+8,13*T,130,.8]);wtorch(60,9,0);wtorch(80,9,1);
 const og=oc.getContext('2d');fx.drop=[];fx.crystal=[];
 const ok=(x,y)=>F[y*W+x]&&!S[y*W+x];
 /* chão com mais variedade (no ov, anda-se por cima): poças rasas e manchas de cascalho grosso */
 for(let k=0,n=0;k<600&&n<34;k++){const x=4+hq(k,281)*(W-8)|0,y=4+hq(k,282)*(H-8)|0;if(!F[y*W+x]||!F[y*W+x+1]||!F[(y+1)*W+x])continue;n++;
  const px=x*T+8,py=y*T+8,rx=6+hq(k,283)*10,ry=rx*.45;
  for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const e=(i*i)/(rx*rx)+(j*j)/(ry*ry);if(e>1)continue;og.fillStyle=e>.7?'rgba(40,30,22,.55)':'rgba(30,44,46,.8)';og.fillRect(px+i|0,py+j|0,1,1)}
  og.fillStyle='rgba(170,200,200,.5)';og.fillRect(px-rx*.4|0,py-ry*.3|0,Math.max(2,rx*.5|0),1)}
 for(let k=0,n=0;k<600&&n<30;k++){const x=4+hq(k,284)*(W-8)|0,y=4+hq(k,285)*(H-8)|0;if(!F[y*W+x])continue;n++;
  for(let q=0;q<26;q++){const px=x*T+(hq(k*31+q,286)*28|0)-6,py=y*T+(hq(k*31+q,287)*18|0)-2,w=2+(hq(q,k)*3|0);og.fillStyle='rgb(44,32,24)';og.fillRect(px-1,py-1,w+2,w+1);og.fillStyle=hq(q,k+1)<.5?'rgb(132,104,80)':'rgb(110,86,66)';og.fillRect(px,py,w,w-1)}}
 /* Salão do Eco: um lago subterrâneo no canto sudeste (água escura, borda clara, gotas caindo do teto); a água bloqueia */
 {const cx=114,cy=91,RX=6,RY=3.4;
  for(let y=cy-5;y<=cy+5;y++)for(let x=cx-8;x<=cx+8;x++)if(F[y*W+x]&&Math.hypot((x+.5-cx)/RX,(y+.5-cy)/RY)<1)S[y*W+x]=1;
  for(let Y=(cy-5)*T;Y<(cy+6)*T;Y++)for(let X=(cx-8)*T;X<(cx+9)*T;X++){const e=Math.hypot((X/T-cx)/(RX+.4),(Y/T-cy)/(RY+.4))+(vn(X,Y,20,291)-.5)*.12;if(e>1||!F[Math.floor(Y/T)*W+Math.floor(X/T)])continue;
   let c=e>.9?[96,78,60]:e>.82?[70,96,96]:[18+20*(1-e),40+26*(1-e),48+30*(1-e)];if(e<.82&&Math.sin(X*.2+Y*.6+vn(X,Y,30,292)*6)>.93)c=[90,130,136];
   og.fillStyle='rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';og.fillRect(X,Y,1,1)}
  for(let k=0;k<6;k++)fx.drop.push([(cx+(hq(k,293)-.5)*8)*T,(cy+(hq(k,294)-.5)*4)*T,hq(k,295)*7]);aRes(cx-9,cy-6,cx+9,cy+6)}
 /* Salão Oeste: o desabamento — luz e areia caindo do buraco do teto, rochas caídas na beirada do monte */
 fx.beam.push([13*T,47*T]);dark.push([13*T,44*T,150,.8]);for(const [x,y] of[[10,42],[14,41],[17,44]])fx.sand.push([x*T+8,y*T-4,hq(x,y)*6.28]);
 aRes(5,37,23,51);
 /* Grande Gruta: uma ruína antiga engolida pela rocha, na beirada norte — muro, pilastras inteiras e quebradas */
 {const h=HALLS[4];for(const [n,a,e,o] of[['gr_ruin_wall',-2.2,.82,{fit:1}],['gr_column',-2.0,.84,{bw:0}],['gr_column_broken',-1.75,.88,{bw:0}],['gr_column_broken',-.95,.86,{bw:0,flip:true}],['gr_column',-.7,.84,{bw:0,flip:true}],['gr_ruin_wall',-1.2,.9,{fit:1,flip:true}]]){
   const x=Math.round(h[0]+Math.cos(a)*h[2]*e),y=Math.round(h[1]+Math.sin(a)*h[3]*e);aNear(n,x,y,Object.assign({road:3,res:0,m:0},o))}}
 /* Salão das Estalactites: gotas pingando do teto no chão (sem rochas, pedido do Ricardo) */
 {const h=HALLS[5];for(let k=0;k<10;k++){const x=Math.round(h[0]+(hq(k,296)-.5)*h[2]*1.4),y=Math.round(h[1]+(hq(k,297)-.5)*h[3]*1.2);if(F[y*W+x])fx.drop.push([x*T+8,y*T+8,hq(k,298)*7])}}
 /* Salão do Sudeste: veios de cristal azulado brotando da face das paredes (no ov), com brilho pulsando (fx.crystal) */
 {const h=HALLS[6];for(let y=h[1]-h[3]-2;y<=h[1]+h[3]+2;y++)for(let x=h[0]-h[2]-2;x<=h[0]+h[2]+2;x++){const k=y*W+x;
   if(!F[k]||F[k-W]||hq(x,y*7)>.5)continue;const bx=x*T+8,by=y*T-2;
   for(let q=0;q<4;q++){const ang=-1.57+(hq(q,x+y)-.5)*1.3,L=9+hq(q*3,x)*14,w=2+(hq(q,y)*3|0),ox=(hq(q*5,x*3)-.5)*12;
    for(let s2=0;s2<L;s2++){const px=bx+ox+Math.cos(ang)*s2,py=by+Math.sin(ang)*s2,ww=w*(1-s2/L*.6);for(let d=-ww;d<=ww;d++){
     og.fillStyle=d<-ww+1?'rgb(30,60,90)':d<0?'rgb(110,200,230)':'rgb(60,130,180)';og.fillRect(px+d|0,py|0,1,1)}}
    og.fillStyle='rgb(220,250,255)';og.fillRect(bx+ox+Math.cos(ang)*(L-1)|0,by+Math.sin(ang)*(L-1)|0,1,1)}
   fx.crystal.push([bx,by-6,hq(x,y)*6.28]);dark.push([bx,by-6,60,.6])}}
 /* Salão das Estalactites: estalactites penduradas na face da parede de cima (no ov, sobre a rocha) e uma poça embaixo de
    cada gota que pinga do teto */
 {const h=HALLS[5];const ws=[];for(let x=h[0]-h[2];x<=h[0]+h[2];x++){for(let y=h[1]-h[3]-3;y<h[1];y++){const k=y*W+x;if(F[k]&&!F[k-W]){ws.push([x,y]);break}}}
  /* as tiras de estalactites da folha (ge_stalac1/2), no ov, penduradas na borda da parede de cima, com folga entre elas */
  let last=-99;for(const [x,y] of ws){if(x-last<7||hq(x,y*3)>.6)continue;last=x;const im=ART[hq(x,y)<.5?'ge_stalac1':'ge_stalac2'];og.drawImage(im,x*T+8-(im.width>>1),y*T-20)}
  for(const [dx,dy] of fx.drop.filter(P=>Math.abs(P[0]/T-h[0])<h[2]&&Math.abs(P[1]/T-h[1])<h[3])){const rx=12+hq(dx,dy)*8,ry=rx*.45;
   for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const e=(i*i)/(rx*rx)+(j*j)/(ry*ry);if(e>1)continue;og.fillStyle=e>.75?'rgba(40,30,22,.55)':'rgba(30,46,50,.85)';og.fillRect(dx+i|0,dy+j|0,1,1)}
   og.fillStyle='rgba(170,210,215,.55)';og.fillRect(dx-rx*.4|0,dy-ry*.3|0,rx*.5|0,1)}}
 /* Salão Oeste: marcas de escavação na face da parede perto do desabamento (buracos de picareta) e escoras de madeira,
    uma inteira e uma quebrada caída (no ov, sobre a rocha; não bloqueiam) */
 {for(let y=34;y<=52;y++)for(let x=4;x<=26;x++){const k=y*W+x;if(!F[k]||F[k-W]||hq(x,y*9)>.55)continue;
   for(let q=0;q<3;q++){const px=x*T+2+(hq(q,x*5)*12|0),py=y*T-12+(hq(q*3,y)*8|0);og.fillStyle='rgb(26,16,10)';og.fillRect(px,py,6,4);og.fillRect(px+1,py-1,4,1);og.fillStyle='rgb(160,124,92)';og.fillRect(px,py+4,6,1)}}
  const wallRow=x=>{for(let y=34;y<56;y++)if(F[y*W+x]&&!F[(y-1)*W+x])return y;return -1};
  /* a mineração antiga (peças da folha das Grutas): escora inteira e quebrada encostadas na parede, o poste com o lampião
     (aceso), e na beirada do desabamento o carrinho tombado, o trilho quebrado e a pilha de minério */
  for(const [n,x] of[['ge_prop',9],['ge_prop_broken',17],['ge_lamppost',21]]){const r0=wallRow(x);if(r0<0)continue;const c=aPut(n,x,r0,{walk:true,res:1,bw:0,dy:-6}),e=last();
   if(n=='ge_lamppost'){const lx=e.x+Math.round(c.width*.72),ly=e.y-c.height+44;fx.lamp.push([lx,ly]);dark.push([lx,ly,110,1])}}
  aNear('ge_cart',7,48,{road:0,m:0,fit:1,bw:1});aNear('ge_ore',19,47,{road:0,m:0,fit:1});aNear('ge_rail',11,50,{road:0,m:0,fit:1,walk:true})}
 /* Corredor Estreito: o trilho quebrado e um poste com lampião na parede */
 {const p=onWall(44,79);if(p){const c=aPut('ge_lamppost',p[0],p[1],{walk:true,res:1,bw:0,dy:-6}),e=last(),lx=e.x+Math.round(c.width*.72),ly=e.y-c.height+44;fx.lamp.push([lx,ly]);dark.push([lx,ly,110,1])}
  aNear('ge_rail',52,90,{road:1.5,m:0,fit:1,walk:true})}
 /* Corredor Estreito: pegadas na areia saindo da Entrada para dentro das grutas (no ov) */
 {const P=[[60,113],[60,106],[52,94],[46,88],[38,84],[30,72],[24,60]];let side=0;
  for(let k=0;k<P.length-1;k++){const [ax,ay]=P[k],[bx,by]=P[k+1],n=Math.ceil(Math.hypot(bx-ax,by-ay)*16/11);for(let s2=0;s2<n;s2++){const x=(ax+(bx-ax)*s2/n)*T+8,y=(ay+(by-ay)*s2/n)*T+8;
   const dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy),nx=-dy/L*4*(side?1:-1),ny=dx/L*4*(side?1:-1);side^=1;const X=x+nx|0,Y=y+ny|0;if(!F[Math.floor(Y/T)*W+Math.floor(X/T)])continue;
   og.fillStyle='rgba(54,36,22,.6)';og.fillRect(X-1,Y-2,3,5);og.fillRect(X-2,Y-5,4,2)}}}
 /* Salão do Sudeste: os cristais grandes da folha, colados na parede, com brilho */
 {const h=HALLS[6];for(const [n,a,e] of[['ge_crystal_l',-2.3,.84],['ge_crystal_m',-1.2,.86],['ge_crystal_s',-.5,.84],['ge_crystal_m',.4,.86],['ge_crystal_s',2.6,.84]]){
   const x=Math.round(h[0]+Math.cos(a)*h[2]*e),y=Math.round(h[1]+Math.sin(a)*h[3]*e),c=aNear(n,x,y,{road:2.5,m:0,fit:0,bw:0});if(c){const E=last(),cx=E.x+(c.width>>1),cy=E.y-c.height*.55;fx.crystal.push([cx,cy,hq(x,y)*6.28]);dark.push([cx,cy,80,.8])}}}
 /* Câmara Funda: uma estátua antiga quebrada (a cabeça caída) debaixo do feixe de luz */
 /* e o santuário antigo da folha: o altar com a tigela de oferendas na parede do fundo, ladeado por obeliscos quebrados;
    a cabeça da estátua caída de lado */
 aNear('ge_altar',70,9,{fit:1,br:1,bw:2,road:0,m:0});aNear('ge_obelisk1',64,9,{bw:0,road:0,m:0,fit:0});aNear('ge_obelisk2',76,9,{bw:0,road:0,m:0,fit:0});
 aNear('gr_statue_head',79,14,{fit:2,br:2,road:0,m:0});
 /* Grande Gruta: o obelisco que sobrou da folha, perto da ruína (liga a ruína ao santuário do fundo) */
 aPut('ge_obelisk3',83,42,{bw:0,res:0});
 /* Salão Oeste: veios de minério azul na face da parede (no ov), brilhando fraco */
 for(let y=34;y<=56;y++)for(let x=3;x<=27;x++){const k=y*W+x;if(!F[k]||F[k-W]||hq(x*5,y*11)>.4)continue;const bx=x*T+2+(hq(x,y)*10|0),by=y*T-13+(hq(y,x)*6|0);
  for(let q=0;q<7;q++){const px=bx+(hq(q,x+y)*12|0),py=by+(hq(q*3,x)*6|0);og.fillStyle='rgb(24,44,70)';og.fillRect(px-1,py-1,3,3);og.fillStyle=q%3?'rgb(70,140,200)':'rgb(150,215,240)';og.fillRect(px,py,1+(q%2),1)}
  if(hq(x,y*3)<.5)fx.crystal.push([bx+6,by+3,hq(x,y)*6.28])}
 /* trilho velho desenhado no chão (no ov, anda-se por cima): sai do Salão Oeste e desce pelo túnel até o Corredor Estreito,
    com trechos faltando */
 {const P=[[12,49],[20,54],[28,64],[36,76],[42,84],[50,90]];let d=0;
  for(let k=0;k<P.length-1;k++){const [ax,ay]=P[k],[bx,by]=P[k+1],L=Math.hypot(bx-ax,by-ay)*T,ux=(bx-ax)*T/L,uy=(by-ay)*T/L,nx=-uy,ny=ux;
   for(let s2=0;s2<L;s2+=1,d++){if(vn(d,0,30,301)<.32)continue;const x=ax*T+8+ux*s2,y=ay*T+8+uy*s2;if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;
    if(d%9<3)for(let o=-7;o<=7;o++){og.fillStyle=o==-7||o==7?'rgb(40,26,16)':'rgb(98,66,40)';og.fillRect(x+nx*o|0,y+ny*o|0,1,1)}
    for(const o of[-4,4]){og.fillStyle='rgb(40,34,30)';og.fillRect(x+nx*o|0,y+ny*o|0,1,1);og.fillStyle='rgb(110,96,84)';og.fillRect(x+nx*(o-1)|0,y+ny*(o-1)|0,1,1)}}}}
 /* Salão do Eco: estalagmites em volta do lago e o reflexo das tochas na água (fx.glint) */
 for(const [n,x,y] of[['ge_stalag2',107,88],['ge_stalag1',121,90],['ge_stalag3',110,95],['ge_stalag1',119,95]]){const i=y*W+x;if(F[i]&&!S[i])aPut(n,x,y,{bw:0,res:0})}
 for(let k=0;k<20;k++)fx.glint.push([(110+hq(k,311)*8)*T,(89.5+hq(k,312)*3)*T,hq(k,313)*6.28]);
 /* Salão do Sudeste: mais cristais, maiores, com brilho */
 {const h=HALLS[6];for(const [n,a,e] of[['ge_crystal_l',-1.7,.86],['ge_crystal_l',1.2,.86],['ge_crystal_m',2.1,.86],['ge_crystal_s',-2.8,.84],['ge_crystal_m',-.1,.88]]){
   const x=Math.round(h[0]+Math.cos(a)*h[2]*e),y=Math.round(h[1]+Math.sin(a)*h[3]*e),c=aNear(n,x,y,{road:2.5,m:0,fit:0,bw:0});if(c){const E=last(),cx=E.x+(c.width>>1),cy=E.y-c.height*.55;fx.crystal.push([cx,cy,hq(x,y)*6.28]);dark.push([cx,cy,90,.85])}}}
 /* Entrada das Grutas: um poste com lampião na parede e o carrinho perto do acampamento (ligam a entrada à mineração) */
 {const p=onWall(64,106);if(p){const c=aPut('ge_lamppost',p[0],p[1],{walk:true,res:1,bw:0,dy:-6}),e=last(),lx=e.x+Math.round(c.width*.72),ly=e.y-c.height+44;fx.lamp.push([lx,ly]);dark.push([lx,ly,110,1])}
  aNear('ge_cart',67,111,{road:1,m:0,fit:1,bw:1})}
 /* a passagem secreta: uma fenda estreita sai do canto leste da Câmara Funda e sobe na rocha; o fundo dela, escuro, é a porta
    para o Lago Subterrâneo (lg), chegando lá na frente da abertura da parede do Salão dos Cristais (28, 28) */
 {let top=99;for(let y=2;y<14;y++)for(let x=86;x<=96;x++)if(F[y*W+x]&&y<top)top=y;const cells=[];for(let x=86;x<=96;x++)if(F[top*W+x])cells.push(x,top);
  for(let y=top*T;y<(top+4)*T;y+=2){const a=.95-.75*(y-top*T)/(4*T);for(let x=84;x<=97;x++){if(!F[Math.floor(y/T)*W+x])continue;og.fillStyle='rgba(6,4,3,'+a.toFixed(2)+')';og.fillRect(x*T,y,T,2)}}
  aRes(84,top-1,97,top+5);DOORS.push({m:'lg',cells,x:28*16+8,y:28*16+8})}
 /* poeira no ar e areia escorrendo do teto */
 for(let k=0;k<90;k++){const x=4+hq(k,61)*(W-8)|0,y=4+hq(k,62)*(H-8)|0;if(F[y*W+x])fx.dust.push([x*T+8,y*T+8,hq(k,63)*6.28])}
 for(let k=0;k<200&&fx.sand.length<16;k++){const x=4+hq(k,64)*(W-8)|0,y=4+hq(k,65)*(H-8)|0;if(F[y*W+x]&&!F[(y-1)*W+x])fx.sand.push([x*T+8,y*T-4,hq(k,66)*6.28])}
 const genD=(()=>{const [dc]=cmCv(W,H),dx=dc.getContext('2d'),id=dx.createImageData(W,H);for(let i=0;i<W*H;i++){id.data[i*4]=F[i]?255:0;id.data[i*4+1]=Math.min(255,Math.round(RDD[i]*10));id.data[i*4+2]=TY[i]*40;id.data[i*4+3]=255}dx.putImageData(id,0,0);return dc.toDataURL('image/png')})();
 fcx.drawImage(oc,0,0);
 return {gen:{data:genD,ov:oc.toDataURL('image/png')},W,H,floor:fc.toDataURL('image/png'),S,ents:ents.map(e=>({x:e.x,y:e.y,z:e.z,sw:e.sw,sh:e.sh,lb:e.lb,url:e.img.toDataURL('image/png')})),fx,dark,
  zones:{names:zn,z:Z},doors:DOORS,
  /* saída: a borda sul (colunas 56-63) volta para o mapa de cima, na frente da porta (px) */
  portals:{trig:[{k:'edge',m:'ci',x:130*16+8,y:31*16+8}],cells:[56,57,58,59,60,61,62,63].flatMap(x=>[x,H-1,0])}}}
