/* ---------- Fenda Profunda (mapa 'fp') — caverna (lugar de dentro) do Acampamento dos Nômades (nd) ----------
   Um abismo de rocha cinza-azulada, muito abaixo das Grutas Esquecidas, aonde ninguém chegou: a Descida (o pé da fenda), o
   Salão da Descida, CINCO salões largos para caçar (Floresta de Pedra, Salão de Cristal, Salão das Agulhas, Salão Azul e
   Salão do Eco Fundo) e, no fundo, o Coração do Abismo: a arena do chefão, com o cristal gigante e o portal apagado na parede do fundo.
   Entrada e saída: a porta do fundo da fenda secreta da Câmara Funda, nas Grutas Esquecidas (ge), no Acampamento leva para cá (chega em (60, 115)); a saída é a borda sul (colunas 56-63),
   que volta para a frente da porta. Lugar de dentro: tamanho livre (160 × 120).
   Chão: pintor por pixel de caverna (o mesmo nas duas cavernas do Acampamento), espelhado em fp_floor.gdshader.
   gen_data: R = andável, G = distância até o caminho principal × 10, B = tipo do chão × 40
   (0 chão de arenito com cascalho, 1 areia acumulada, 2 lajes do templo, 3 rocha: parede e teto). 1 tile = 16 px.
   Objetos: peças prontas do kit (exemplo_deserto/arte), colocadas pelo ajudante do Deserto. Sem animais nem ossadas. */
function deepRift(){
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
 const zn=['Fenda Profunda','A Descida','Salão da Descida','Floresta de Pedra','Salão de Cristal','Salão das Agulhas','Salão Azul','Salão do Eco Fundo','Coração do Abismo'];
 /* ===== grade: rocha em tudo, os salões e os túneis são escavados ===== */
 const TY=new Uint8Array(W*H).fill(3),SL=new Uint8Array(W*H);
 const HALLS=[[60,110,9,6,1,0],[60,86,15,8,2,0],[22,72,17,14,3,0],[104,78,21,14,4,0],[30,32,19,14,5,0],[96,36,20,13,6,0],[140,62,15,20,7,0],[63,15,21,10,8,0]];   /* [x, y, rx, ry, zona, lajes] */
 const TUN=[[60,116,60,110,4],[60,110,60,86,4],[60,86,22,72,4],[60,86,104,78,4],[22,72,30,32,4],[104,78,96,36,4],[30,32,96,36,4],[104,78,140,62,4],[96,36,140,62,4],[62,36,63,15,4]];       /* túneis entre os salões: [x0, y0, x1, y1, largura] */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x*16,Y=y*16;
  for(const [hx,hy,rx,ry,zz,sl] of HALLS){const e=Math.hypot((x-hx)/rx,(y-hy)/ry)+(vn(X,Y,46,330)-.5)*.42;if(e<1){TY[y*W+x]=0;Z[y*W+x]=zz;if(sl&&e<.86)SL[y*W+x]=1}}}
 for(const [ax,ay,bx,by,w] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n,r=w+(vn(x*16,y*16,60,330+1)-.5)*1.4;
  for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++)if(i>2&&j>2&&i<W-3&&j<H-1&&Math.hypot(i-x,j-y)<=r&&TY[j*W+i]==3)TY[j*W+i]=0}}
 /* saída sul: colunas 56-63 abertas até a borda */
 for(let y=H-8;y<H;y++)for(let x=55;x<=64;x++){if(y==H-1&&(x<56||x>63))continue;TY[y*W+x]=0}
 for(let x=0;x<W;x++){if(x<56||x>63)TY[(H-1)*W+x]=3}
 /* areia que entrou pelas frestas, e as lajes do templo */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]==3)continue;if(vn(x*16,y*16,70,330+2)>.6)TY[i]=1;if(SL[i])TY[i]=2}
 /* tira bolsões sem ligação com a saída */
 {const seen=new Uint8Array(W*H),q=[(H-2)*W+60];seen[q[0]]=1;while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(!seen[n]&&TY[n]!=3){seen[n]=1;q.push(n)}}}
  for(let i=0;i<W*H;i++)if(TY[i]!=3&&!seen[i])TY[i]=3}

 const F=new Uint8Array(W*H);for(let i=0;i<W*H;i++)F[i]=TY[i]!=3?1:0;
 for(let i=0;i<W*H;i++){S[i]=F[i]?0:1;if(!F[i])Z[i]=0}
 /* caminho principal (a distância RDD afasta os enfeites do meio dos túneis) */
 const RDD=new Float32Array(W*H).fill(99);
 for(const [ax,ay,bx,by] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n;
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const tx=Math.round(x+i),ty=Math.round(y+j);if(tx<0||ty<0||tx>=W||ty>=H)continue;const d=Math.hypot(tx+.5-x,ty+.5-y);if(d<RDD[ty*W+tx])RDD[ty*W+tx]=d}}}

 /* ===== pintura por pixel (espelhada em fp_floor.gdshader) ===== */
 const TYc=(tx,ty)=>TY[clamp(ty,0,H-1)*W+clamp(tx,0,W-1)];
 const PT=(X,Y)=>TYc(Math.floor((X+(vn(X,Y,7,50)-.5)*10+(vn(X,Y,3,60)-.5)*5)/16),Math.floor((Y+(vn(X,Y,7,51)-.5)*10+(vn(X,Y,3,61)-.5)*5)/16));
 const paint=(x,y)=>{const X=x,Y=y,tp=PT(X,Y),grain=.94+.1*hq(x,y)*hq(x+1,y>>1);let r,g,b;
  if(tp==3){/* rocha: a face da parede (camadas de arenito) até 14 px acima do chão, e o teto escuro acima dela */
   let dn=0;for(let k=1;k<=14;k++){if(PT(X,Y+k)!=3){dn=k;break}}
   if(dn>0){const lay=Math.floor((Y+vn(X,Y,30,76)*8)/5)%4;let cr,cg,cb;
    if(lay==0){cr=[84,90,104]}else if(lay==1){cr=[102,108,122]}else if(lay==2){cr=[70,74,88]}else{cr=[120,126,140]}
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
   const n=vn(X,Y,10,70)*.6+vn(X,Y,34,71)*.4;r=(74+40*n)*grain;g=(70+30*n)*grain;b=(72+22*n)*grain;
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
 const og=oc.getContext('2d');fx.drop=[];fx.crystal=[];fx.glint=[];
 const onWall=(tx,ty)=>{for(let d=0;d<=8;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!=d)continue;
   const x=tx+i,y=ty+j,k=y*W+x;if(x>2&&y>2&&x<W-3&&y<H-3&&F[k]&&!F[k-W]&&!F[k-W-1]&&!F[k-W+1]&&!S[k]&&!AUSE[k])return [x,y]}return null};
 const wtorch=(tx,ty,f)=>{const p=onWall(tx,ty);if(!p)return;const c=aPut(f?'ci_torch2':'ci_torch1',p[0],p[1],{walk:true,res:1,bw:0,dy:-12}),e=last(),x=e.x+(c.width>>1),y=e.y-c.height+9;
  fx.lamp.push([x,y]);dark.push([x,y,120,1])};
 const cry=(n,x,y,o={})=>{const c=aNear(n,x,y,Object.assign({road:2.5,m:0,fit:0,bw:0},o));if(c){const E=last(),cx=E.x+(c.width>>1),cy=E.y-c.height*.55;fx.crystal.push([cx,cy,hq(x,y)*6.28]);dark.push([cx,cy,90,.85])}};
 const rp=(k,a,e)=>{const h=HALLS[k];return [Math.round(h[0]+Math.cos(a)*h[2]*e),Math.round(h[1]+Math.sin(a)*h[3]*e)]};
 const strips=k=>{const h=HALLS[k];let last2=-99;for(let x=h[0]-h[2];x<=h[0]+h[2];x++){let y=-1;for(let yy=h[1]-h[3]-3;yy<h[1];yy++){if(F[yy*W+x]&&!F[(yy-1)*W+x]){y=yy;break}}
   if(y<0||x-last2<7||hq(x,y*3)>.6)continue;last2=x;const im=ART[hq(x,y)<.5?'fp_stalac1':'fp_stalac2'];og.drawImage(im,x*T+8-(im.width>>1),y*T-20)}};
 /* A Descida: o pé da fenda, uma tocha de cada lado e cristais pequenos brotando */
 wtorch(54,106,0);wtorch(66,106,1);cry('ge_crystal_s',53,111);cry('ge_crystal_s',67,112);
 /* Salão da Descida: estalactites na parede de cima, duas tochas */
 strips(1);wtorch(50,80,0);wtorch(70,80,1);
 /* 5 salões de caça (2 a 6): o meio livre; tochas no alto de cada um, e um tema na beirada */
 for(let k=2;k<=6;k++){const h=HALLS[k];wtorch(Math.round(h[0]-h[2]*.55),Math.round(h[1]-h[3]*.75),0);wtorch(Math.round(h[0]+h[2]*.55),Math.round(h[1]-h[3]*.75),1)}
 /* Floresta de Pedra: estalagmites em grupos na beirada */
 for(let a=0;a<7;a++){const [x,y]=rp(2,-2.8+a*.95,.86);aNear(['fp_stalag1','fp_stalag2','fp_stalag3'][a%3],x,y,{road:2.5,m:0,fit:0,res:0})}
 /* Salão de Cristal: cristais de todos os tamanhos na beirada, com brilho */
 for(let a=0;a<8;a++){const [x,y]=rp(3,-2.9+a*.8,.86);cry(['ge_crystal_l','ge_crystal_m','ge_crystal_s'][a%3],x,y)}
 /* Salão das Agulhas: estalactites penduradas por toda a parede de cima e gotas pingando no chão, com poças */
 strips(4);{const h=HALLS[4];for(let k=0;k<12;k++){const x=Math.round(h[0]+(hq(k,341)-.5)*h[2]*1.4),y=Math.round(h[1]+(hq(k,342)-.5)*h[3]*1.2);if(!F[y*W+x])continue;fx.drop.push([x*T+8,y*T+8,hq(k,343)*7]);
   const rx=12+hq(k,344)*8,ry=rx*.45,px=x*T+8,py=y*T+8;for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const e=(i*i)/(rx*rx)+(j*j)/(ry*ry);if(e>1)continue;og.fillStyle=e>.75?'rgba(40,40,46,.55)':'rgba(28,44,56,.85)';og.fillRect(px+i|0,py+j|0,1,1)}}}
 /* veios de cristal azul brotando da face das paredes de um salão (no ov), com brilho */
 const veins=(k,p)=>{const h=HALLS[k];for(let y=h[1]-h[3]-2;y<=h[1]+h[3]+2;y++)for(let x=h[0]-h[2]-2;x<=h[0]+h[2]+2;x++){const kk=y*W+x;if(!F[kk]||F[kk-W]||hq(x,y*7)>p)continue;const bx=x*T+8,by=y*T-2;
   for(let q=0;q<4;q++){const ang=-1.57+(hq(q,x+y)-.5)*1.3,L=9+hq(q*3,x)*14,w=2+(hq(q,y)*3|0),ox=(hq(q*5,x*3)-.5)*12;for(let s2=0;s2<L;s2++){const px=bx+ox+Math.cos(ang)*s2,py=by+Math.sin(ang)*s2,ww=w*(1-s2/L*.6);
    for(let d=-ww;d<=ww;d++){og.fillStyle=d<-ww+1?'rgb(30,60,90)':d<0?'rgb(110,200,230)':'rgb(60,130,180)';og.fillRect(px+d|0,py|0,1,1)}}}fx.crystal.push([bx,by-6,hq(x,y)*6.28]);dark.push([bx,by-6,60,.6])}};
 /* Salão de Cristal e Salão Azul: pilares de cristal colados na parede */
 for(const [k,a] of[[3,-2.0],[3,-.4],[5,-1.6],[5,-.2]]){const [x,y]=rp(k,a,.86);cry('fp_pillar',x,y)}
 /* pedras com símbolos e a escada quebrada na beirada: Floresta de Pedra, Salão das Agulhas e perto do abismo */
 aNear('fp_stairs',...rp(4,-.5,.8),{road:2.5,m:0,fit:1,bw:1});aNear('fp_rune1',...rp(2,.3,.86),{road:2.5,m:0,fit:0,bw:0});aNear('fp_rune3',...rp(4,2.5,.86),{road:2.5,m:0,fit:0,bw:0});
 aNear('fp_rune2',47,86,{road:2.5,m:0,fit:0,bw:0});aNear('fp_rune1',73,86,{road:2.5,m:0,fit:0,bw:0});
 /* Salão Azul: veios por toda a parede e alguns cristais médios; Floresta de Pedra e Salão das Agulhas: alguns veios no alto */
 veins(5,.5);veins(2,.22);veins(4,.2);
 for(const a of[-2.2,-.9,.6,2.4]){const [x,y]=rp(5,a,.86);cry('ge_crystal_m',x,y)}
 /* Salão do Eco Fundo: um poço de água escura num canto (bloqueia) com o reflexo das tochas, e estalagmites em volta */
 {const cx=146,cy=74,RX=5,RY=3;for(let y=cy-4;y<=cy+4;y++)for(let x=cx-7;x<=cx+7;x++)if(F[y*W+x]&&Math.hypot((x+.5-cx)/RX,(y+.5-cy)/RY)<1)S[y*W+x]=1;
  for(let Y=(cy-4)*T;Y<(cy+5)*T;Y++)for(let X=(cx-7)*T;X<(cx+8)*T;X++){const e=Math.hypot((X/T-cx)/(RX+.4),(Y/T-cy)/(RY+.4))+(vn(X,Y,20,351)-.5)*.12;if(e>1||!F[Math.floor(Y/T)*W+Math.floor(X/T)])continue;
   let c=e>.9?[80,82,90]:e>.82?[70,96,106]:[16+18*(1-e),34+24*(1-e),46+30*(1-e)];if(e<.82&&Math.sin(X*.2+Y*.6+vn(X,Y,30,352)*6)>.93)c=[90,130,146];og.fillStyle='rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';og.fillRect(X,Y,1,1)}
  for(let k=0;k<6;k++)fx.drop.push([(cx+(hq(k,353)-.5)*7)*T,(cy+(hq(k,354)-.5)*3)*T,hq(k,355)*7]);for(let k=0;k<14;k++)fx.glint.push([(cx-3+hq(k,356)*6)*T,(cy-1.5+hq(k,357)*3)*T,hq(k,358)*6.28]);
  aRes(cx-8,cy-5,cx+8,cy+5);for(const [n,x,y] of[['fp_stalag2',139,72],['fp_stalag1',152,71],['fp_stalag3',141,79]]){const i=y*W+x;if(F[i]&&!S[i])aPut(n,x,y,{bw:0,res:0})}}
 /* Salão da Descida: o abismo — uma fenda funda atravessa o salão de lado a lado (não se anda nela), com uma ponte de pedra
    no meio (x 59-61); névoa azul subindo do fundo */
 fx.mist=[];fx.rays=[];
 {const R0=90,R1=91;let xl=60,xr=60;while(F[90*W+xl-1])xl--;while(F[90*W+xr+1])xr++;
  /* a forma: linha do meio ondulada, largura maior no meio e afinando nas pontas, bordas irregulares */
  const yc=X=>90.6*T+(vn(X,0,40,306)-.5)*10,hw=X=>{const t=Math.min(1,Math.min(X-xl*T,(xr+1)*T-X)/40);return Math.max(0,(22+vn(X,0,14,307)*10)*Math.sqrt(Math.max(0,t)))};
  for(let X=xl*T-8;X<(xr+1)*T+8;X++){const c=yc(X),w=hw(X);for(let Y=Math.floor(c-w-6);Y<=c+w+3;Y++){const tx=Math.floor(X/T),ty=Math.floor(Y/T);if(!F[ty*W+tx])continue;const d=Y-c;
    if(Math.abs(d)<w){const top=d+w,k=top<7?.9-top*.1:0;let col;if(top<7)col=[64*(1-top/9)+10|0,66*(1-top/9)+10|0,80*(1-top/9)+14|0];else col=[8+(hq(X,Y)*6|0),8,14];
     if(w-d<2)col=[28,28,34];og.fillStyle='rgb('+col+')';og.fillRect(X,Y,1,1)}
    else if(d<-w&&d>-w-3){og.fillStyle='rgba(20,20,26,.5)';og.fillRect(X,Y,1,1)}}}
  for(let ty=86;ty<=95;ty++)for(let tx=xl;tx<=xr;tx++){const X=tx*T+8,Y=ty*T+8;if(F[ty*W+tx]&&Math.abs(Y-yc(X))<hw(X)-2&&(tx<59||tx>61))S[ty*W+tx]=1}
  const BV=ART.fp_bridge,bx=60*T+8-(BV.width>>1),by0=Math.round(yc(60*T+8)-hw(60*T+8))-8,by1=Math.round(yc(60*T+8)+hw(60*T+8))+8;
  og.drawImage(BV,0,0,BV.width,16,bx,by0,BV.width,16);for(let y=by0+16;y<by1-18;y+=40){const h=Math.min(40,by1-18-y);og.drawImage(BV,0,30,BV.width,h,bx,y,BV.width,h)}og.drawImage(BV,0,BV.height-18,BV.width,18,bx,by1-18,BV.width,18)
  /* tiles soltos que o abismo isolou: bloqueados */
  {const seen=new Uint8Array(W*H),q=[(H-2)*W+60];seen[q[0]]=1;while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(y+dy)*W+x+dx;if(!seen[n]&&F[n]&&!S[n]){seen[n]=1;q.push(n)}}}
   for(let y=84;y<=97;y++)for(let x=xl;x<=xr;x++){const i=y*W+x;if(F[i]&&!S[i]&&!seen[i])S[i]=1}}
  for(let k=0;k<10;k++){const x=(xl+2+hq(k,304)*(xr-xl-4))*T;fx.mist.push([x,yc(x),hq(k,305)*6.28])}aRes(xl,R0-3,xr,R1+3)}
 /* e um pouco de névoa sobre o poço do Salão do Eco Fundo */
 for(let k=0;k<3;k++)fx.mist.push([(143+k*3)*T,74*T,k*2]);
 /* A Descida: o rastro de quem desceu antes e não voltou — um lampião caído (apagado) e uma picareta largada */
 aNear('ci_lantern',57,113,{road:1,m:0,fit:0,bw:0});aNear('ci_pickaxe',63,108,{road:1,m:0,fit:0,bw:0});
 /* Coração do Abismo (arena do chefão): um grande selo antigo desenhado no chão, no meio da arena (anda-se por cima) —
    três anéis, marcas radiais e um hexagrama apagado, azul; é onde o chefão aparece */
 {const cx=63*T+8,cy=17*T+8;for(let Y=cy-110;Y<=cy+110;Y++)for(let X=cx-200;X<=cx+200;X++){const tx=Math.floor(X/T),ty=Math.floor(Y/T);if(!F[ty*W+tx])continue;
   const u=(X-cx)/1.7,v=(Y-cy),r2=Math.hypot(u,v),an=Math.atan2(v,u),fr=((an/6.283*24)%1+1)%1;let a=0;
   if(Math.abs(r2-100)<1.4||Math.abs(r2-90)<.9)a=.5;else if(r2>90&&r2<100&&Math.abs(fr-.5)<.05)a=.45;
   else if(Math.abs(r2-62)<1)a=.42;else if(r2<62){for(let k=0;k<6;k++){const t=k/6*6.283+.5236,px=Math.cos(t)*62,py=Math.sin(t)*62,qx=Math.cos(t+2.094)*62,qy=Math.sin(t+2.094)*62;
     const dx=qx-px,dy=qy-py,L2=dx*dx+dy*dy,tt2=Math.max(0,Math.min(1,((u-px)*dx+(v-py)*dy)/L2)),dd=Math.hypot(u-px-tt2*dx,v-py-tt2*dy);if(dd<.9){a=.35;break}}}
   if(Math.abs(r2-20)<1)a=.5;if(a&&vn(X,Y,24,361)>.72)a*=.35;   /* gasto em alguns trechos */
   if(a){og.fillStyle='rgba(90,170,220,'+a+')';og.fillRect(X,Y,1,1)}}
  dark.push([cx,cy,120,.55])}
 /* Coração do Abismo: um anel de obeliscos em volta de um cristal gigante (dois cristais grandes juntos), com luz azul */
 /* a parede do fundo: o portal apagado no meio e o cristal gigante na frente dele, saindo do vão; pedras flutuantes em volta
    do cristal e raios de luz; na beirada da arena, um anel de pedras com símbolos e pilares de cristal alternados, e tochas
    nas paredes. O meio da arena fica livre para a luta. */
 {const cx=63;let wy=-1;for(let y=2;y<15;y++)if(F[y*W+cx]&&!F[(y-1)*W+cx]){wy=y;break}
  /* o portal é a porta para o Santuário do Guardião (sg), a área só do chefão: o vão (x 62-64 na linha da parede) é a porta,
     os pés do arco bloqueiam; uma luz azul fraca no vão mostra que está ativo */
  if(wy>0){aPut('fp_portal',cx,wy,{walk:true,res:1,bw:0,dy:-6});for(const x of[cx-4,cx-3,cx+3,cx+4])S[wy*W+x]=1;
   const cells=[];for(let x=cx-1;x<=cx+1;x++)cells.push(x,wy);DOORS.push({m:'sg',cells,x:60*16+8,y:66*16});
   fx.crystal.push([cx*T+8,wy*T-30,1.3]);fx.crystal.push([cx*T+8,wy*T-12,2.6]);dark.push([cx*T+8,wy*T-24,80,.9])}
  const gy=wy+7,gc=aPut('fp_giant',cx,gy,{bw:2,br:2,res:1}),E=last(),gx=E.x+(gc.width>>1),gyp=E.y-gc.height*.5;fx.crystal.push([gx,gyp,0]);dark.push([gx,gyp,170,.95]);fx.rays.push([gx,gyp]);
  fx.float=[];for(const [n,dx,dy,ph] of[['fp_float1',-5,-1,0],['fp_float2',5,-2,1.6],['fp_float3',-6,3,3.1],['fp_float4',6,2,4.4]])fx.float.push([(cx+dx)*T+8,(gy+dy)*T,{'$i':n},ph]);
  var FXIMG={};for(const n of['fp_float1','fp_float2','fp_float3','fp_float4']){const c=mk(ART[n].width,ART[n].height);c.getContext('2d').drawImage(ART[n],0,0);FXIMG[n]=c.toDataURL('image/png')}
  const h=HALLS[7],ring=[['fp_rune1',-2.75],['fp_pillar',-2.35],['fp_rune3',-1.95],['fp_rune2',-1.2],['fp_pillar',-.8],['fp_rune1',-.4]];
  for(const [n,a] of ring){const x=Math.round(h[0]+Math.cos(a)*h[2]*.9),y=Math.round(h[1]+Math.sin(a)*h[3]*.9);const i=y*W+x;if(!F[i]||S[i])continue;
   if(n=='fp_pillar'){const c=aPut(n,x,y,{bw:0,res:0}),E2=last();fx.crystal.push([E2.x+(c.width>>1),E2.y-c.height*.55,hq(x,y)*6.28]);dark.push([E2.x+(c.width>>1),E2.y-c.height*.55,90,.85])}else aPut(n,x,y,{bw:0,res:0})}
  for(const [x,f] of[[47,0],[55,0],[71,1],[79,1]])wtorch(x,wy+2,f)}
 /* poeira no ar e areia escorrendo do teto */
 for(let k=0;k<90;k++){const x=4+hq(k,61)*(W-8)|0,y=4+hq(k,62)*(H-8)|0;if(F[y*W+x])fx.dust.push([x*T+8,y*T+8,hq(k,63)*6.28])}
 for(let k=0;k<200&&fx.sand.length<16;k++){const x=4+hq(k,64)*(W-8)|0,y=4+hq(k,65)*(H-8)|0;if(F[y*W+x]&&!F[(y-1)*W+x])fx.sand.push([x*T+8,y*T-4,hq(k,66)*6.28])}
 const genD=(()=>{const [dc]=cmCv(W,H),dx=dc.getContext('2d'),id=dx.createImageData(W,H);for(let i=0;i<W*H;i++){id.data[i*4]=F[i]?255:0;id.data[i*4+1]=Math.min(255,Math.round(RDD[i]*10));id.data[i*4+2]=TY[i]*40;id.data[i*4+3]=255}dx.putImageData(id,0,0);return dc.toDataURL('image/png')})();
 fcx.drawImage(oc,0,0);
 return {gen:{data:genD,ov:oc.toDataURL('image/png')},W,H,floor:fc.toDataURL('image/png'),S,ents:ents.map(e=>({x:e.x,y:e.y,z:e.z,sw:e.sw,sh:e.sh,lb:e.lb,url:e.img.toDataURL('image/png')})),fx,dark,
  zones:{names:zn,z:Z},doors:DOORS,fxImg:typeof FXIMG!='undefined'?FXIMG:undefined,
  /* saída: a borda sul (colunas 56-63) volta para o mapa de cima, na frente da porta (px) */
  portals:{trig:[{k:'edge',m:'ge',x:92*16+8,y:6*16+8}],cells:[56,57,58,59,60,61,62,63].flatMap(x=>[x,H-1,0])}}}
