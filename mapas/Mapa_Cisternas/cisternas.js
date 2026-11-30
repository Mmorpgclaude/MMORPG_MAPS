/* ---------- Cisternas da Cidade (mapa 'ci') — masmorra (lugar de dentro) embaixo da Cidade dos Mercadores (cm) ----------
   O reservatório de água da cidade: a Chegada, a Galeria das Colunas (canais rasos entre fileiras de colunas), a Grande
   Cisterna (água funda com pontes planas em cruz), quatro salas de caça (Reservatórios Secos Oeste e Leste, Canal Oeste e
   Câmara das Comportas, com um canal e uma ponte) e, no fundo, o Coração da Cisterna (a sala final). Sem animais.
   Entrada: a porta na parede de ruína da Cidade dos Mercadores; chega aqui em (60, 115). Saída: a borda sul (colunas 56-63).
   Feito sobre o gerador do Lago Subterrâneo (mesmo pintor com a água, tipo 4), com as cores de pedra do Templo Soterrado;
   espelhado em ci_floor.gdshader. 1 tile = 16 px. */
function cityCisterns(){
 const T=16,W=160,H=120,FW=W*T,FH=H*T;
 const vn=(x,y,s,sd)=>{const X=x/s,Y=y/s,x0=Math.floor(X),y0=Math.floor(Y),fx=X-x0,fy=Y-y0,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),
  a=hq(x0+sd*131,y0),b=hq(x0+1+sd*131,y0),c=hq(x0+sd*131,y0+1),d=hq(x0+1+sd*131,y0+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const vorC=(x,y,s,sd)=>{const gx=Math.floor(x/s),gy=Math.floor(y/s);let d1=1e9,d2=1e9,id=0,ccx=0,ccy=0;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx2=gx+i,cy2=gy+j,px=(cx2+.15+.7*hq(cx2+sd,cy2*7))*s,py=(cy2+.15+.7*hq(cx2*5,cy2+sd))*s,d=Math.hypot(x-px,y-py);
   if(d<d1){d2=d1;d1=d;id=cx2*7919+cy2;ccx=px;ccy=py}else if(d<d2)d2=d}return [id,(d2-d1)/2,d1,ccx,ccy]};
 const clamp=(v,a,b)=>v<a?a:v>b?b:v;
 const S=new Array(W*H).fill(0),Z=new Array(W*H).fill(0),ents=[],dark=[];
 const fx={dust:[],sand:[],fire:[],lamp:[],glint:[],ripple:[],drop:[],mist:[],beam:[],statue:null,sunk:[],deep:[]};
 const put=(cv,x,ybase,lb)=>{const e={img:cv,x:Math.round(x),y:ybase,z:ybase-cv.height+2,sw:cv.width,sh:cv.height};if(lb)e.lb=lb;ents.push(e)};
 const zn=['Cisternas da Cidade','Chegada','Galeria das Colunas','Grande Cisterna','Reservatório Seco Oeste','Reservatório Seco Leste','Canal Oeste','Câmara das Comportas','Coração da Cisterna'];
 /* ===== grade: rocha em tudo, os salões e os túneis são escavados ===== */
 const TY=new Uint8Array(W*H).fill(3),SL=new Uint8Array(W*H);
 const HALLS=[[60,110,10,6,1,1],[80,92,21,9,2,1],[80,52,33,21,3,1],[33,90,19,15,4,1],[127,90,19,15,5,1],[31,40,19,16,6,1],[129,40,19,16,7,1],[80,14,20,7,8,1]];   /* [x, y, rx, ry, zona, lajes] */
 const TUN=[[60,118,60,110,4],[60,110,80,92,4],[80,92,80,52,4],[60,92,33,90,4],[100,92,127,90,4],[33,90,31,40,4],[127,90,129,40,4],[54,48,31,40,4],[106,48,129,40,4],[80,36,80,14,3.6]];       /* túneis entre os salões: [x0, y0, x1, y1, largura] */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x*16,Y=y*16;
  for(const [hx,hy,rx,ry,zz,sl] of HALLS){const e=Math.hypot((x-hx)/rx,(y-hy)/ry)+(vn(X,Y,46,110)-.5)*.42;if(e<1){TY[y*W+x]=0;Z[y*W+x]=zz;if(sl&&e<.86)SL[y*W+x]=1}}}
 for(const [ax,ay,bx,by,w] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n,r=w+(vn(x*16,y*16,60,110+1)-.5)*1.4;
  for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++)if(i>2&&j>2&&i<W-3&&j<H-1&&Math.hypot(i-x,j-y)<=r&&TY[j*W+i]==3)TY[j*W+i]=0}}
 /* saída sul: colunas 56-63 abertas até a borda */
 for(let y=H-8;y<H;y++)for(let x=55;x<=64;x++){if(y==H-1&&(x<56||x>63))continue;TY[y*W+x]=0}
 for(let x=0;x<W;x++){if(x<56||x>63)TY[(H-1)*W+x]=3}
 /* areia que entrou pelas frestas, e as lajes do templo */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]==3)continue;if(vn(x*16,y*16,70,110+2)>.6)TY[i]=1;if(SL[i])TY[i]=2}
 /* a água: o reservatório central (fundo), canais rasos entre as colunas da galeria e um canal em cada sala de cima;
    pontes planas de tábuas (BR) por cima */
 const BR=new Uint8Array(W*H),setW=(x,y)=>{const i=y*W+x;if(x>0&&y>0&&x<W&&y<H&&TY[i]!=3)TY[i]=4};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(Math.hypot((x-80)/23,(y-52)/12.5)+(vn(x*16,y*16,40,140)-.5)*.12<1)setW(x,y)}
 for(let x0=66;x0<=94;x0+=7)for(let y=85;y<=99;y++){if(y>=90&&y<=94)continue;setW(x0,y);setW(x0+1,y)}
 for(const [x0,x1] of[[14,50],[110,146]])for(let x=x0;x<=x1;x++)for(let y=37;y<=39;y++)setW(x,y);
 /* um canal estreito desce da parede norte até o canal de cada sala de cima: sai da grade (Canal Oeste, x 20-21) e da
    comporta (Câmara das Comportas, x 139-140); GATES guarda [x do meio em px, linha do topo, peça] */
 const GATES=[];
 for(const [cx,nm] of[[20,'ci_grate'],[139,'ci_gate']]){let yt=36;while(yt>3&&TY[(yt-1)*W+cx]!=3&&TY[(yt-1)*W+cx+1]!=3)yt--;
  for(let y=yt;y<=36;y++){setW(cx,y);setW(cx+1,y)}GATES.push([(cx+1)*T,yt,nm,cx])}
 /* Grande Cisterna: quatro canais estreitos descem da parede norte até o reservatório — duas bocas de cano (x 60-61 e
    99-100), a comporta (x 69-70) e a grade (x 90-91); cada canal tem uma pontezinha de pedra perto da parede */
 const GC=[];
 /* e, nas salas de cima: duas bocas de cano no Canal Oeste (x 26-27 e 38-39) e a segunda comporta da Câmara das Comportas (x 118-119) */
 for(const [cx,nm,ys] of[[60,'ci_spout',52],[69,'ci_gate',52],[90,'ci_grate',52],[99,'ci_spout',52],[26,'ci_spout',38],[38,'ci_spout',38],[118,'ci_gate',38]]){let yw=ys;while(yw>30&&TY[(yw-1)*W+cx]==4)yw--;
  let yt=yw;while(yt>3&&TY[(yt-1)*W+cx]!=3&&TY[(yt-1)*W+cx+1]!=3)yt--;for(let y=yt;y<yw;y++){setW(cx,y);setW(cx+1,y)}GC.push([cx,yt,nm])}
 /* Câmara das Comportas: entre as duas comportas a parede da cisterna desmoronou (ideia da referência do Ricardo, feita com o
    material da própria área): um recuo de terra (x 123-136, linhas WLR-7 a WLR) entre restos de muro e entulho, e no fundo a
    boca escura de um túnel na rocha (x 128-131), que é a porta para as Grutas Esquecidas (ge). WLR = linha do pé da parede. */
 const GB=GATES.find(g=>g[3]==139),WLR=GB[1],BK0=WLR-9,BK1=WLR;
 for(let y=WLR-7;y<=WLR+1;y++){const t=WLR-y,x0=123+(t>5?2:t>3?1:0),x1=136-(t>5?2:t>3?1:0);for(let x=x0;x<=x1;x++){const i=y*W+x;if(TY[i]!=4){TY[i]=0;Z[i]=7}}}
 for(let y=BK0;y<WLR-7;y++)for(let x=128;x<=131;x++){const i=y*W+x;TY[i]=0;Z[i]=7}   /* o túnel no fundo */
 const PONTES=[],ponte=(ax,ay,bx,by)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2),bb=[1e9,1e9,-1,-1];for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n;
  for(let j=-1;j<=0;j++)for(let k=-1;k<=0;k++){const tx=Math.round(x+k),ty=Math.round(y+j),i=ty*W+tx;if(TY[i]==4){TY[i]=0;BR[i]=1;bb[0]=Math.min(bb[0],tx);bb[1]=Math.min(bb[1],ty);bb[2]=Math.max(bb[2],tx);bb[3]=Math.max(bb[3],ty)}}}
  PONTES.push([ax==bx?'v':'h',...bb])};
 ponte(80,36,80,68);ponte(54,52,106,52);ponte(31,35,31,42);ponte(129,35,129,42);
 for(const [cx,yt] of GC)ponte(cx-1,yt+3,cx+2,yt+3);
 /* no cruzamento das pontes, uma plataforma de pedra (x 77-82, y 49-54) com o pilar central da cisterna no meio */
 const PLAT=[77,49,82,54];
 for(let y=PLAT[1];y<=PLAT[3];y++)for(let x=PLAT[0];x<=PLAT[2];x++){const i=y*W+x;if(TY[i]==4||TY[i]==0){TY[i]=0;BR[i]=1}}
 /* Reservatório Seco Leste: o teto desabou no canto nordeste — um monte de areia (tipo 1) em volta de (137, 81) */
 for(let y=72;y<=90;y++)for(let x=128;x<=146;x++){const i=y*W+x;if(TY[i]!=3&&TY[i]!=4&&Math.hypot((x-137)/6,(y-81)/4.5)+(vn(x*16,y*16,30,190)-.5)*.5<1)TY[i]=1}
 /* tira pedaços soltos de rocha (1 tile com chão em volta), que pareciam um pedaço do teto caído no chão */
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(TY[i]!=3)continue;const nb=[TY[i-1],TY[i+1],TY[i-W],TY[i+W]],fl=nb.filter(t=>t!=3);
  if(fl.length>=3){const d=fl.find(t=>t!=4);TY[i]=d!=null?d:4}}
 /* tira bolsões sem ligação com a saída */
 {const seen=new Uint8Array(W*H),q=[(H-2)*W+60];seen[q[0]]=1;while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(!seen[n]&&TY[n]!=3&&TY[n]!=4){seen[n]=1;q.push(n)}}}
  for(let i=0;i<W*H;i++)if(TY[i]!=3&&TY[i]!=4&&!seen[i])TY[i]=3}
 const F=new Uint8Array(W*H);for(let i=0;i<W*H;i++)F[i]=TY[i]!=3&&TY[i]!=4?1:0;
 for(let i=0;i<W*H;i++){S[i]=F[i]?0:1;if(!F[i])Z[i]=0}
 /* caminho principal (a distância RDD afasta os enfeites do meio dos túneis) */
 const RDD=new Float32Array(W*H).fill(99);
 for(const [ax,ay,bx,by] of TUN){const n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n;
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const tx=Math.round(x+i),ty=Math.round(y+j);if(tx<0||ty<0||tx>=W||ty>=H)continue;const d=Math.hypot(tx+.5-x,ty+.5-y);if(d<RDD[ty*W+tx])RDD[ty*W+tx]=d}}}

 /* ===== pintura por pixel (espelhada em ci_floor.gdshader) ===== */
 const TYc=(tx,ty)=>TY[clamp(ty,0,H-1)*W+clamp(tx,0,W-1)];
 const PT=(X,Y)=>TYc(Math.floor((X+(vn(X,Y,7,50)-.5)*10+(vn(X,Y,3,60)-.5)*5)/16),Math.floor((Y+(vn(X,Y,7,51)-.5)*10+(vn(X,Y,3,61)-.5)*5)/16));
 const paint=(x,y)=>{const X=x,Y=y,tp=PT(X,Y),grain=.94+.1*hq(x,y)*hq(x+1,y>>1);let r,g,b;
  if(tp==4){/* água funda: escura no meio, rasa e clara perto da margem, com ondinhas e reflexos */
   let sh=0;for(let k=1;k<=8;k++){if(PT(X-k,Y)!=4||PT(X+k,Y)!=4||PT(X,Y-k)!=4||PT(X,Y+k)!=4){sh=k;break}}
   const n=vn(X,Y,40,141),w=Math.sin(X*.18+Y*.5+vn(X,Y,30,142)*6+n*3);r=14+10*n;g=34+14*n;b=50+18*n;
   if(sh>0){const t=1-sh/9;r+=50*t;g+=70*t;b+=76*t;if(sh<2){r=120;g=150;b=150}}
   if(w>.92){r+=40;g+=60;b+=66}if(hq(x,y*5)<.002){r=170;g=216;b=228}}
  else if(tp==3){/* rocha: a face da parede (camadas de arenito) até 14 px acima do chão, e o teto escuro acima dela */
   let dn=0;for(let k=1;k<=14;k++){if(PT(X,Y+k)!=3){dn=k;break}}
   if(dn>0){const lay=Math.floor((Y+vn(X,Y,30,76)*8)/5)%4;let cr,cg,cb;
    if(lay==0){cr=[150,104,70]}else if(lay==1){cr=[170,124,84]}else if(lay==2){cr=[128,88,60]}else{cr=[184,140,96]}
    let k=.62+.38*dn/14;if(dn<3)k*=.62;if(hq(x>>1,y)<.05)k*=.8;r=cr[0]*k*grain;g=cr[1]*k*grain;b=cr[2]*k*grain}
   else{const n=vn(X,Y,40,77)*.7+vn(X,Y,9,78)*.3;r=(30+22*n)*grain;g=(22+16*n)*grain;b=(20+12*n)*grain}}
  else if(tp==5){/* areia escura da praia: preta, ondulada, com grãos brilhando */
   const n=vn(X,Y,30,79),rip=Math.sin((X*.35+Y*.9+vn(X,Y,40,74)*14)*.55),k=(.9+.1*rip)*grain;r=(52+22*n)*k;g=(46+18*n)*k;b=(50+20*n)*k;
   if(hq(x,y*3)<.012){r=150;g=140;b=160}}
  else if(tp==1){/* areia acumulada com ondulações */
   const n=vn(X,Y,30,79),rip=Math.sin((X*.35+Y*.9+vn(X,Y,40,74)*14)*.55),k=(.92+.08*rip)*grain;r=(170+26*n)*k;g=(134+22*n)*k;b=(88+16*n)*k}
  else if(tp==2){/* lajes do templo com rejunte e areia por cima */
   const row=Math.floor(Y/16),off=(row&1)*12,u=(x+off)%24,v=y%16,id=hq(Math.floor((x+off)/24),row);
   r=id<.33?178:id<.66?166:190;g=id<.33?150:id<.66?138:162;b=id<.33?112:id<.66?100:122;let k=grain*(.94+.1*hq((id*99)|0,3));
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
 const [oc,ofc]=cmCv(FW,FH);
 /* pontes de pedra (planas, no ov): a peça da folha (ci_bridge_v / ci_bridge_h) com as pontas inteiras e o meio repetido
    no comprimento; no cruzamento o piso da vertical cobre as muretas da horizontal */
 {const og=oc.getContext('2d');const BV=ART.ci_bridge_v,BH=ART.ci_bridge_h;
  const vert=(x0,y0,y1)=>{const cx=x0-(BV.width>>1),a=16,b=BV.height-18,m=b-a;og.drawImage(BV,0,0,BV.width,a,cx,y0,BV.width,a);
   let y=y0+a;while(y<y1-18){const h=Math.min(m,y1-18-y);og.drawImage(BV,0,a,BV.width,h,cx,y,BV.width,h);y+=h}og.drawImage(BV,0,b,BV.width,18,cx,y1-18,BV.width,18)};
  const horz=(x0,x1,yc)=>{const cy=yc-(BH.height>>1)+4,a=14,b=BH.width-14,m=b-a;og.drawImage(BH,0,0,a,BH.height,x0,cy,a,BH.height);
   let x=x0+a;while(x<x1-14){const w=Math.min(m,x1-14-x);og.drawImage(BH,a,0,w,BH.height,x,cy,w,BH.height);x+=w}og.drawImage(BH,b,0,14,BH.height,x1-14,cy,14,BH.height)};
  for(const [d,x0,y0,x1,y1] of PONTES)if(d=='v')vert((x0+1)*T,y0*T-10,(y1+1)*T+10);
  for(const [d,x0,y0,x1,y1] of PONTES)if(d=='h'){horz(x0*T-10,(x1+1)*T+10,(y0+1)*T);
   for(const [d2,vx0,vy0,vx1,vy1] of PONTES)if(d2=='v'&&vx0>=x0&&vx1<=x1&&vy0<=y0&&vy1>=y1){const ix=(vx0+1)*T-12;
    og.drawImage(BV,11,12,24,38,ix,(y0+1)*T-19,24,38)}}
  /* a plataforma: o piso da ponte repetido, mureta nas bordas (aberta onde as pontes chegam) e a escada no meio */
  {const X0=PLAT[0]*T,Y0=PLAT[1]*T,X1=(PLAT[2]+1)*T,Y1=(PLAT[3]+1)*T;
   for(let y=Y0;y<Y1;y+=38)for(let x=X0;x<X1;x+=24){const w=Math.min(24,X1-x),h=Math.min(38,Y1-y);og.drawImage(BV,11,12,w,h,x,y,w,h)}
   const gapV=x=>x>=79*T-4&&x<81*T+4,gapH=y=>y>=51*T-4&&y<53*T+4;
   for(let y=Y0;y<Y1;y+=8){const h=Math.min(8,Y1-y);if(!gapH(y)){og.drawImage(BV,0,20,9,h,X0-4,y,8,h);og.drawImage(BV,BV.width-9,20,9,h,X1-4,y,8,h)}}
   for(let x=X0-4;x<X1+4;x+=8){const w=Math.min(8,X1+4-x);if(!gapV(x)){og.drawImage(BH,30,0,w,9,x,Y0-5,w,9);og.drawImage(BH,30,BH.height-14,w,14,x,Y1-6,w,14)}}
  }}
 /* salas de caça: um mosaico gasto no meio de cada uma (no ov, plano, anda-se por cima), cada um com um desenho:
    onda (Canal Oeste), roda (Câmara das Comportas), sol (Reservatório Seco Oeste) e flor de água (Reservatório Seco Leste).
    Pastilhas de 4 px com rejunte, algumas faltando; e no Seco Oeste, placas de lama rachada nas beiradas e a linha da água
    antiga na face da parede */
 const MOS=[[31,48,88,'onda'],[129,48,88,'roda'],[33,90,112,'sol'],[127,91,112,'flor']];
 {const og=oc.getContext('2d');
  const C={cr:[198,180,142],te:[52,122,112],tl:[96,170,150],bl:[40,82,112],go:[204,162,64],tc:[172,98,62],dk:[72,52,40],ru:[152,82,42],ir:[62,56,52],wh:[232,224,200]};
  const des={
   onda:(u,v,r,a)=>{const b=Math.sin(r*15+Math.sin(a*6)*1.6);return r<.16?C.bl:b>.35?(Math.floor(r*15/6.283*2)%2?C.te:C.bl):b>-.1?C.tl:C.cr},
   roda:(u,v,r,a)=>{const sp=Math.abs(((a/6.283*8)%1+1)%1-.5);if(r<.17)return C.go;if(r<.22)return C.dk;if(r>.66&&r<.8)return Math.floor(a/6.283*24)%2?C.ru:C.go;if(sp>.44&&r<.68)return C.ir;return C.cr},
   sol:(u,v,r,a)=>{const ry=Math.abs(((a/6.283*12)%1+1)%1-.5);if(r<.26)return r<.2?C.go:C.tc;if(ry>.5-.32*(1-r)&&r<.84)return Math.floor(a/6.283*12)%2?C.go:C.tc;return C.cr},
   flor:(u,v,r,a)=>{const pt=.84*(.5+.5*Math.abs(Math.cos(a*4)));if(r<.15)return C.go;if(r<pt-.1)return C.tl;if(r<pt)return C.te;if(r<.32)return C.wh;return C.cr}};
  for(const [hx,hy,R,nm] of MOS){const X0=hx*T+8-R,Y0=hy*T+8-R,S2=R*2,id=og.getImageData(X0,Y0,S2,S2),d=id.data;
   for(let y=0;y<S2;y++)for(let x=0;x<S2;x++){const X=X0+x,Y=Y0+y,t=TY[Math.floor(Y/T)*W+Math.floor(X/T)];if(t==3||t==4||BR[Math.floor(Y/T)*W+Math.floor(X/T)])continue;
    const ci=Math.floor(X/4),cj=Math.floor(Y/4),u=(ci*4+2-(hx*T+8))/R,v=(cj*4+2-(hy*T+8))/R,rr=Math.hypot(u,v);if(rr>1)continue;
    if(hq(ci*3+hx,cj*5)<.14||vn(X,Y,30,193+hx)>.7)continue;   /* pastilha faltando: aparece a laje */
    let c=rr>.9?C.dk:rr>.86?C.go:des[nm](u,v,rr/.86,Math.atan2(v,u)+3.1416);let k=.86+.18*hq(ci,cj*7);if(X%4==0||Y%4==0)k*=.62;
    const o=(y*S2+x)*4;d[o]=c[0]*k;d[o+1]=c[1]*k;d[o+2]=c[2]*k;d[o+3]=255}
   og.putImageData(id,X0,Y0)}
  /* Reservatório Seco Oeste: lama seca rachada nas beiradas (fora do mosaico) */
  {const h=HALLS[3],X0=(h[0]-h[2]-1)*T,Y0=(h[1]-h[3]-1)*T,WW=(h[2]*2+3)*T,HH=(h[3]*2+3)*T,id=og.getImageData(X0,Y0,WW,HH),d=id.data;
   for(let y=0;y<HH;y++)for(let x=0;x<WW;x++){const X=X0+x,Y=Y0+y,tx=Math.floor(X/T),ty=Math.floor(Y/T),t=TY[ty*W+tx];if(t==3||t==4||Z[ty*W+tx]!=4)continue;
    const e=Math.hypot((X/T-h[0])/h[2],(Y/T-h[1])/h[3]);if(e<.5||Math.hypot(X-(h[0]*T+8),Y-(h[1]*T+8))<120)continue;
    if(vn(X,Y,46,191)+(e-.5)*.5<.62)continue;const v2=vorC(X,Y,24,192),n=hq(v2[0],7);
    let c=[150+14*n,116+10*n,80+8*n];if(v2[1]<.75)c=[78,58,42];else if(v2[1]<1.6)c=[c[0]*.86,c[1]*.86,c[2]*.86];
    const o=(y*WW+x)*4,al=d[o+3]?1:1;d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255}
   og.putImageData(id,X0,Y0);
   /* a linha da água antiga: faixa escura esverdeada na face da parede, por cima do chão da sala */
   og.fillStyle='rgba(44,54,32,.42)';for(let y=h[1]-h[3]-1;y<=h[1]+h[3]+1;y++)for(let x=h[0]-h[2]-1;x<=h[0]+h[2]+1;x++){const i=y*W+x;if(Z[i]==4&&TY[i]!=3&&TY[i-W]==3)og.fillRect(x*T,y*T-10,T,3)}}}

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
 /* tocha de parede (ci_torch1/2) e raízes (ci_roots/_s): presas na face da parede norte — no tile de chão mais perto
    de (tx,ty) que tem rocha logo acima; não bloqueiam (ficam na parede) */
 const onWall=(tx,ty)=>{for(let d=0;d<=8;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!=d)continue;
   const x=tx+i,y=ty+j,k=y*W+x;if(x>2&&y>2&&x<W-3&&y<H-3&&F[k]&&!F[k-W]&&!F[k-W-1]&&!F[k-W+1]&&!S[k]&&!AUSE[k]&&!BR[k])return [x,y]}return null};
 const torch=(tx,ty,o={})=>{const p=onWall(tx,ty);if(!p)return;const c=aPut(o.flip?'ci_torch2':'ci_torch1',p[0],p[1],{walk:true,res:1,bw:0,dy:-12}),e=last(),x=e.x+(c.width>>1),y=e.y-c.height+9;
  fx.lamp.push([x,y]);dark.push([x,y,120,1])};
 const roots=(tx,ty,n)=>{const p=onWall(tx,ty);if(p)aPut(n,p[0],p[1],{walk:true,res:1,bw:0,dy:-10})};
 const fire=(tx,ty)=>{if(aNear('firepit',tx,ty,{road:1})){const e=last(),x=e.x+(e.sw>>1),y=e.y-10;fx.fire.push([x,y]);dark.push([x,y,140,1])}};
 fx.fall=[];
 const HALL=k=>HALLS[k];
 const inHall=(k,f=1)=>(x,y)=>{const h=HALLS[k];return Math.hypot((x-h[0])/h[2],(y-h[1])/h[3])<f};
 const rim=k=>(x,y)=>{const h=HALLS[k],e=Math.hypot((x-h[0])/h[2],(y-h[1])/h[3]);return e>.62&&e<1.1};
 /* Chegada: o acampamento abandonado dos exploradores — fogueira, baú aberto, saco de dormir, lampião, picareta e pá */
 fire(55,110);aNear('ci_chest',53,108,{road:1,bw:0,m:0});aNear('ci_bedroll',58,108,{road:1,bw:0,fit:0});
 if(aNear('ci_lantern',56,107,{road:1,bw:0,fit:0,m:0})){const e=last();fx.lamp.push([e.x+9,e.y-12]);dark.push([e.x+9,e.y-12,90,.9])}
 aNear('ci_pickaxe',64,106,{road:1,bw:0,fit:0});aNear('ci_shovel',66,106,{road:1,bw:0,fit:0});torch(66,105,{flip:true});
 /* Galeria das Colunas: colunas com marca de água na beira dos canais; no alto de cada canal, uma boca de cano na parede
    despejando água */
 for(let x0=66;x0<=94;x0+=7)for(const y of[86,98]){const i=y*W+x0-2;if(F[i]&&!S[i])aPut('ci_column',x0-2,y,{bw:0,res:0})}
 for(let x0=66;x0<=94;x0+=7){let yt=88;while(yt>3&&TY[(yt-1)*W+x0]==4)yt--;if(TY[yt*W+x0]!=4||TY[(yt-1)*W+x0]!=3)continue;
  const c=ART.ci_spout,px=(x0+1)*T-(c.width>>1)-2,yb=yt*T+14;put(mkA('ci_spout'),px,yb);fx.fall.push([px+22,yb-c.height+30,yb-3])}
 torch(60,86);torch(100,86,{flip:true});
 /* luz que entra por grelhas do teto na Galeria e na Grande Cisterna */
 for(const [x,y,rr] of[[72,92,130],[88,92,130],[64,52,150],[96,52,150],[80,40,130],[80,64,130]])dark.push([x*T,y*T,rr,.75]);fx.beam.push([72*T,90*T],[88*T,90*T]);
 /* Grande Cisterna: colunas em volta da água (no chão da margem), tochas e raízes */
 for(let k=0;k<12;k++){const t=k/12*6.283,x=Math.round(80+Math.cos(t)*28),y=Math.round(52+Math.sin(t)*17),i=y*W+x;if(F[i]&&!S[i]&&!BR[i]&&Math.abs(x-80)>2&&Math.abs(y-52)>2)aPut(k%3==2?'ci_column_broken':'ci_column',x,y,{bw:0,res:0})}
 for(const [x,y,f] of[[56,36,0],[104,36,1],[66,33,1],[94,33,0]])torch(x,y,{flip:!!f});roots(75,32,'ci_roots_s');roots(85,32,'ci_roots');roots(56,38,'ci_roots_s');roots(104,38,'ci_roots');
 /* as bocas de cano, a comporta e a grade no alto dos canais da Grande Cisterna */
 for(const [cx,yt,nm] of GC){const c=ART[nm],gx=(cx+1)*T;
  if(nm=='ci_spout'){const yb=yt*T+14,px=gx-(c.width>>1)-2;put(mkA(nm),px,yb);fx.fall.push([px+22,yb-c.height+30,yb-3])}
  else{const yb=yt*T+10;put(mkA(nm),gx-(c.width>>1),yb);for(const x of[cx-2,cx-1,cx+2,cx+3])if(F[yt*W+x])S[yt*W+x]=1;dark.push([gx,yb-20,70,.5])}
  aRes(cx-3,yt-1,cx+4,yt+4)}
 /* a comporta e a grade na parede norte, no alto dos canais que descem (a água já bloqueia; os pés do arco também) */
 for(const [gx,yt,nm,cx] of GATES){const c=ART[nm],yb=yt*T+10;put(mkA(nm),gx-(c.width>>1),yb);
  for(const x of[cx-2,cx-1,cx+2,cx+3])if(F[yt*W+x])S[yt*W+x]=1;aRes(cx-3,yt-1,cx+4,yt+1);dark.push([gx,yb-20,70,.5])}
 /* salas de caça (4 a 7): meio livre; tochas e raízes na parede de cima, jarros quebrados e coluna quebrada só na beirada */
 for(let k=3;k<=6;k++){const h=HALLS[k];torch(Math.round(h[0]-h[2]*.55),Math.round(h[1]-h[3]*.62));torch(Math.round(h[0]+h[2]*.55),Math.round(h[1]-h[3]*.62),{flip:true});
  if(k!=6)roots(Math.round(h[0]+h[2]*(k%2?.2:-.2)),Math.round(h[1]-h[3]*.9),k<5?'ci_roots':'ci_roots_s');   /* na Câmara das Comportas não (a boca da gruta fica ali) */
  aScat(['jar_broken'],2,700+k,(x,y)=>{const e=Math.hypot((x-h[0])/h[2],(y-h[1])/h[3]);return e>.85&&e<1.05},{bw:0,road:0})}
 /* o desmoronamento, feito com as pedras da própria cisterna (os blocos das pontes, ci_bridge_v/ci_bridge_h) e a rocha da caverna:
    restos de muro quebrados dos lados do recuo, montes de entulho de blocos encostados neles (bloqueiam), pedaços soltos no
    chão de terra (no ov) e, no fundo, a boca do túnel em arco, escura, aberta na rocha */
 const doors=[];
 {const og=oc.getContext('2d'),BV=ART.ci_bridge_v,BH=ART.ci_bridge_h,yl=WLR*T,cxp=130*T;
  /* textura de blocos da cisterna, numa tela grande, para recortar */
  const [tx,,tq]=cmCv(96,96);for(let y=0;y<96;y+=38)for(let x=-12;x<96;x+=24)tq.drawImage(BV,11,12,24,38,x+((y/38|0)%2?12:0),y,24,38);tq.fillStyle='rgba(34,22,14,.32)';tq.fillRect(0,0,96,96);
  /* um resto de muro: blocos da cisterna, topo quebrado em degraus, borda escura, escurece para o pé */
  const stub=(w,h,sd)=>{const [c,,q]=cmCv(w,h);q.drawImage(tx,(hq(sd,1)*40)|0,(hq(sd,2)*40)|0,w,h,0,0,w,h);
   const d=q.getImageData(0,0,w,h),D=d.data,top=[];for(let x=0;x<w;x++){const k=Math.floor(x/6);top[x]=Math.round((hq(k,sd)*.55+(x<w/2?.0:.12))*h/6)*6+(x%6==0?1:0)}
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o=(y*w+x)*4;if(y<top[x]){D[o+3]=0;continue}const k=.62+.38*(1-y/h)*(x<3?1.15:1)*(x>w-3?.8:1);
    const e=y==top[x]||x==0||x==w-1||(x>0&&y<top[x-1])||(x<w-1&&y<top[x+1]);if(e){D[o]=40;D[o+1]=28;D[o+2]=20}else{D[o]*=k;D[o+1]*=k;D[o+2]*=k}}
   q.putImageData(d,0,0);return c};
  /* um monte de entulho: pedaços de bloco empilhados, os de baixo maiores */
  const pile=(w,h,sd)=>{const [c,,q]=cmCv(w,h),P=[];for(let k=0;k<22;k++){const u=hq(k,sd)*2-1,v=hq(k,sd+1),hy=Math.sqrt(Math.max(0,1-u*u));
    const bw=7+(hq(k,sd+2)*9|0),bh=5+(hq(k,sd+3)*6|0),x=Math.round(w/2+u*(w/2-bw/2-1)-bw/2),y=Math.round(h-2-bh-v*hy*(h-bh-4));P.push([x,y,bw,bh,k])}
   P.sort((a,b)=>a[1]+a[3]-b[1]-b[3]);
   for(const [x,y,bw,bh,k] of P){const dk=.55+.45*(y+bh)/h;q.fillStyle='rgb(30,20,14)';q.fillRect(x-1,y-1,bw+2,bh+2);q.drawImage(tx,(hq(k,sd+4)*70)|0,(hq(k,sd+5)*70)|0,bw,bh,x,y,bw,bh);
    q.fillStyle='rgba(16,10,6,'+(1-dk).toFixed(2)+')';q.fillRect(x,y,bw,bh);q.fillStyle='rgba(255,236,200,.18)';q.fillRect(x,y,bw,1);q.fillRect(x,y,1,bh);q.fillStyle='rgba(16,10,6,.35)';q.fillRect(x,y+bh-2,bw,2)}return c};
  /* chão de terra do recuo, um pouco mais escuro no fundo */
  for(let y=(WLR-7)*T;y<yl+8;y+=2){const a=.1+.45*Math.max(0,(yl-y))/(7*T);for(let x=122;x<=137;x++){const t=TY[Math.floor(y/T)*W+x];if(t==3||t==4)continue;og.fillStyle='rgba(30,20,12,'+a.toFixed(2)+')';og.fillRect(x*T,y,T,2)}}
  /* o túnel escurece para o fundo */
  for(let y=BK0*T;y<(WLR-7)*T+8;y+=2){const a=.97-.4*(y-BK0*T)/((WLR-7-BK0)*T);for(let x=127;x<=132;x++){const t=TY[Math.floor(y/T)*W+x];if(t==3||t==4)continue;og.fillStyle='rgba(6,4,3,'+a.toFixed(2)+')';og.fillRect(x*T,y,T,2)}}
  /* a boca em arco na rocha, por cima da entrada do túnel: escuro dentro, borda de pedra mais clara */
  {const ay=(WLR-7)*T+6,ah=46,aw=34;for(let y=ay-ah-6;y<ay;y++)for(let x=cxp-aw-6;x<=cxp+aw+6;x++){const yy=ay-y,w=(yy>ah-aw?aw*Math.sqrt(Math.max(0,1-((yy-(ah-aw))/aw)**2)):aw)+(hq(x>>1,y>>1)-.5)*3,dd=Math.abs(x-cxp);
   if(dd<w){const e=Math.min(1,(w-dd)/10);og.fillStyle='rgb('+((10+40*(1-e))|0)+','+((7+28*(1-e))|0)+','+((5+20*(1-e))|0)+')';og.fillRect(x,y,1,1)}
   else if(dd<w+9&&yy<ah+9){const rim=dd-w,u=((x-cxp+60)%12+12)%12,v=((y+ (Math.floor((x-cxp+60)/12)%2?4:0))%8+8)%8;let c=[128,94,64];
    if(u==0||v==0)c=[44,30,20];else if(rim<1.5||yy>ah+7)c=[44,30,20];else{const k=.8+.3*hq(x>>2,y>>2);c=c.map(t=>t*k)}
    og.fillStyle='rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';og.fillRect(x,y,1,1)}}}
  /* pedaços soltos no chão do recuo e na frente */
  for(let k=0;k<26;k++){const w=5+(hq(k,321)*7|0),h=4+(hq(k,322)*4|0),x=Math.round(cxp-100+hq(k,323)*200),y=Math.round(yl-90+hq(k,324)*130);
   if(Math.abs(x-cxp)<18)continue;const t=TY[Math.floor(y/T)*W+Math.floor(x/T)];if(t==3||t==4)continue;
   og.fillStyle='rgba(10,6,4,.35)';og.fillRect(x+1,y+h+1,w+1,2);og.fillStyle='rgb(38,26,18)';og.fillRect(x-1,y-1,w+2,h+2);og.drawImage(tx,(hq(k,325)*70)|0,(hq(k,326)*70)|0,w,h,x,y,w,h);og.fillStyle='rgba(255,236,200,.16)';og.fillRect(x,y,w,1)}
  /* restos de muro: dois altos na frente do recuo (ao lado das comportas) e dois mais baixos lá dentro */
  for(const [w,h,tx2,ty2,sd] of[[40,78,122,WLR,401],[40,72,137,WLR,402],[30,52,124,WLR-4,403],[30,56,135,WLR-4,404]]){const c=stub(w,h,sd);put(c,tx2*T+8-(w>>1),(ty2+1)*T-2);S[ty2*W+tx2]=1}
  /* montes de entulho encostados nos muros, dos dois lados do caminho (bloqueiam) */
  for(const [w,h,tx2,ty2,sd] of[[52,34,125,WLR-1,411],[52,32,134,WLR-1,412],[42,28,125,WLR-6,413],[42,28,134,WLR-6,414],[34,22,124,WLR+1,415]]){const c=pile(w,h,sd);put(c,tx2*T+8-(w>>1),(ty2+1)*T-2);
   for(let x=tx2-1;x<=tx2+1;x++)if(F[ty2*W+x])S[ty2*W+x]=1}
  /* pedras soltas do desmoronamento (as rochas da área, escurecidas) na frente dos montes */
  for(const [n,tx2,ty2,f] of[['ci_rubble_m',126,WLR-2,0],['ci_rubble_s',133,WLR-2,1],['ci_rubble_s',124,WLR-5,1],['ci_rubble_m',135,WLR-5,1],['ci_rubble_s',126,WLR+1,0]]){const i=ty2*W+tx2;if(F[i]){aPut(n,tx2,ty2,{res:0,flip:!!f})}}
  aRes(120,BK0-2,139,WLR+4)}
 {const cells=[];for(let x=126;x<=134;x++)if(F[BK0*W+x])cells.push(x,BK0);doors.push({m:'ge',cells,x:60*T+8,y:115*T})}
 /* Reservatório Seco Oeste: bocas de cano secas na parede de cima (o reservatório secou) */
 for(const x of[26,33,40]){const p=onWall(x,77);if(p)aPut('ci_spout_dry',p[0],p[1],{walk:true,res:1,bw:0,dy:-8})}
 /* Reservatório Seco Leste: o desabamento — luz e areia caindo do buraco no teto, blocos de pedra caídos no monte de areia */
 fx.beam.push([137*T,84*T]);dark.push([137*T,81*T,150,.8]);for(const [x,y] of[[134,79],[137,77],[140,80],[136,82]])fx.sand.push([x*T+8,y*T-4,hq(x,y)*6.28]);
 for(const [n,x,y] of[['ci_rock_m',140,82],['ci_rock_s',134,84],['ci_rock_m',133,79],['ci_rock_s',141,78]]){const i=y*W+x;if(F[i]&&!S[i])aPut(n,x,y,{res:0})}
 /* Câmara das Comportas: a água correndo no canal entre as duas comportas */
 fx.flow=[[118*T+16,139*T+16,37*T+8],[118*T+16,139*T+16,38*T+8],[118*T+16,139*T+16,39*T+8]];
 /* o pilar central da cisterna no meio da plataforma (bloqueia 2 × 2; dá a volta pelos lados), com o feixe de luz da grelha
    caindo em cima; e colunas quebradas afundadas na água, com a água batendo nelas (fx.sunk) */
 {const c=ART.ci_column;put(mkA('ci_column'),80*T-(c.width>>1),53*T);for(const [x,y] of[[79,51],[80,51],[79,52],[80,52]])S[y*W+x]=1;
  aRes(PLAT[0],PLAT[1],PLAT[2],PLAT[3]);dark.push([80*T,51*T,90,.6])}
 for(const [x,y,f] of[[66,47,0],[97,58,1],[70,58,0]]){if(TY[y*W+x]!=4)continue;const c0=mkA('ci_column_broken',!!f),h=Math.round(c0.height*.68),c=mk(c0.width,h);
  c.getContext('2d').drawImage(c0,0,0);const yb=(y+1)*T-4;put(c,x*T+8-(c.width>>1),yb);fx.sunk.push([x*T+8,yb-3,c.width])}   /* só a parte de cima: o pé fica embaixo da água */
 /* Coração da Cisterna: a sala final — a Deusa da Água na parede do fundo, despejando o jarro na nascente; colunas e tochas */
 {let yt=3;while(yt<14&&!(F[yt*W+79]&&F[yt*W+80]&&F[yt*W+81]))yt++;const c=ART.ci_statue,ty=Math.max(yt+1,13);aPut('ci_statue',80,ty,{bw:2,br:2,res:1,m:0});
  const e=last();fx.fall.push([e.x+Math.round(c.width*.77),e.y-Math.round(c.height*.67),e.y-Math.round(c.height*.36)]);dark.push([80*T,ty*T-40,120,.8])}
 for(const x of[66,94])aNear('ci_column',x,12,{bw:0,road:0});torch(62,10);torch(98,10,{flip:true});
 fx.deep=[[80*T,17*T,1,0],[76*T,18*T,1,2],[84*T,17*T,1,4]];dark.push([80*T,17*T,110,.7]);
 /* vida na água: ondinhas e reflexos, gotas pingando do teto, névoa fina sobre a água */
 {const isW=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&TY[y*W+x]==4;
  for(let k=0;k<500&&fx.ripple.length<60;k++){const x=4+hq(k,171)*(W-8)|0,y=4+hq(k,172)*(H-8)|0;if(isW(x,y))fx.ripple.push([x*T+8,y*T+8,hq(k,173)*6.28])}
  for(let k=0;k<500&&fx.drop.length<16;k++){const x=4+hq(k,174)*(W-8)|0,y=4+hq(k,175)*(H-8)|0;if(isW(x,y))fx.drop.push([x*T+8,y*T+8,hq(k,176)*7])}
  for(let k=0;k<500&&fx.mist.length<8;k++){const x=4+hq(k,177)*(W-8)|0,y=4+hq(k,178)*(H-8)|0;if(isW(x,y))fx.mist.push([x*T+8,y*T+8,hq(k,179)*6.28])}
  fx.beam.push([80*T,46*T],[66*T,50*T],[94*T,55*T],[72*T,60*T]);for(const [x,y] of[[66,50],[94,55],[72,60]])dark.push([x*T,y*T,120,.6]);
  /* Grande Cisterna: névoa mais forte e mais gotas pingando do teto no reservatório */
  for(let k=0;k<400&&fx.mist.length<18;k++){const x=58+hq(k,181)*44|0,y=42+hq(k,182)*20|0;if(isW(x,y))fx.mist.push([x*T+8,y*T+8,hq(k,183)*6.28])}
  for(let k=0;k<400&&fx.drop.length<28;k++){const x=58+hq(k,184)*44|0,y=42+hq(k,185)*20|0;if(isW(x,y))fx.drop.push([x*T+8,y*T+8,hq(k,186)*7])}}
 /* poeira no ar e areia escorrendo do teto */
 for(let k=0;k<90;k++){const x=4+hq(k,61)*(W-8)|0,y=4+hq(k,62)*(H-8)|0;if(F[y*W+x])fx.dust.push([x*T+8,y*T+8,hq(k,63)*6.28])}
 for(let k=0;k<200&&fx.sand.length<16;k++){const x=4+hq(k,64)*(W-8)|0,y=4+hq(k,65)*(H-8)|0;if(F[y*W+x]&&!F[(y-1)*W+x])fx.sand.push([x*T+8,y*T-4,hq(k,66)*6.28])}
 const genD=(()=>{const [dc]=cmCv(W,H),dx=dc.getContext('2d'),id=dx.createImageData(W,H);for(let i=0;i<W*H;i++){id.data[i*4]=F[i]?255:0;id.data[i*4+1]=Math.min(255,Math.round(RDD[i]*10));id.data[i*4+2]=TY[i]*40;id.data[i*4+3]=255}dx.putImageData(id,0,0);return dc.toDataURL('image/png')})();
 fcx.drawImage(oc,0,0);
 return {gen:{data:genD,ov:oc.toDataURL('image/png')},W,H,floor:fc.toDataURL('image/png'),S,ents:ents.map(e=>({x:e.x,y:e.y,z:e.z,sw:e.sw,sh:e.sh,lb:e.lb,url:e.img.toDataURL('image/png')})),fx,dark,
  zones:{names:zn,z:Z},
  /* saída: a borda sul (colunas 56-63) volta para o Acampamento dos Nômades, na frente da porta (px) */
  doors,
  portals:{trig:[{k:'edge',m:'cm',x:61*16+8,y:89*16}],cells:[56,57,58,59,60,61,62,63].flatMap(x=>[x,H-1,0])}}}
