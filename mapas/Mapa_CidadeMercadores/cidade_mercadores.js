/* ---------- Cidade dos Mercadores (mapa 'cm') — a oeste do Acampamento dos Nômades (nd), posição (-280, 640) ----------
   As ruínas da cidade de caravanas de onde a tribo nômade veio: muralha de arenito meio caída com o portão leste, a avenida
   e o Grande Mercado no meio, a Praça do Poço, quarteirões de casas sem teto, e pátios e campos largos para caçar dentro e
   fora dos muros. Sem animais (pedido do Ricardo). Entrada pelo leste (linhas 46-54), vindo do Acampamento dos Nômades.
   Feito sobre o gerador do Acampamento (o exemplo do Deserto do kit): o PINTOR DO CHÃO (com as paredes de areia altas que o
   Ricardo aprovou), o ds5b e o ajudante da arte são os mesmos (cm_floor.gdshader = nd_floor.gdshader); mudam a GRADE, as
   zonas, os objetos e as passagens. A muralha e as casas são muro de arenito (M = 3). 1 tile = 16 px. */
function merchantCity(){
 const T=16,W=150,H=120,FW=W*T,FH=H*T;
 let [fc,f]=cmCv(FW,FH),P=ufP(f);const cx=fc.getContext('2d');
 const vn=(x,y,s,sd)=>{const X=x/s,Y=y/s,x0=Math.floor(X),y0=Math.floor(Y),fx=X-x0,fy=Y-y0,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),
  a=hq(x0+sd*131,y0),b=hq(x0+1+sd*131,y0),c=hq(x0+sd*131,y0+1),d=hq(x0+1+sd*131,y0+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const vor=(x,y,s,sd)=>{const gx=Math.floor(x/s),gy=Math.floor(y/s);let d1=1e9,d2=1e9,id=0;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx2=gx+i,cy2=gy+j,px=(cx2+.15+.7*hq(cx2+sd,cy2*7))*s,py=(cy2+.15+.7*hq(cx2*5,cy2+sd))*s,d=Math.hypot(x-px,y-py);
   if(d<d1){d2=d1;d1=d;id=cx2*7919+cy2}else if(d<d2)d2=d}return [id,(d2-d1)/2]};
 const SA=[[196,160,104],[210,176,118],[184,148,94],[222,190,132]],           /* areia */
  SS=['#5a3e22','#7a5632','#9a7244','#b88e58','#d4ac74','#ead0a0'],              /* arenito (escuro → claro) */
  RD=['#6a1e14','#8a2a1a','#b03a22'],TQ=['#0e4a4a','#16706a','#2aa098','#6ad0c4'],SF=['#8a5a10','#c08a1a','#e8b83a'],
  GD=['#5a4410','#8a6a1c','#c09a3a','#f0d27a'],WD=['#3a2414','#5a3a20','#7a5230','#9a6c40'],PL=['#1e3a14','#2e5a1e','#4a7a2a','#6a9a3a'];
 const RK=['#4a1c12','#6a2a1a','#8a3a22','#a8502e','#c06a3e','#d8875a'];
 const S=new Array(W*H).fill(0),ents=[],dark=[];
 const fx={flag:[],bird:[],devil:[],oasis:null,fire:[],gate:null};
 const put=(cv,x,ybase,lb)=>{const e={img:cv,x:Math.round(x),y:ybase,z:ybase-cv.height+2,sw:cv.width,sh:cv.height};if(lb)e.lb=lb;ents.push(e)};
 /* ===== grade de tiles ===== */
 const F=new Uint8Array(W*H).fill(1),M=new Uint8Array(W*H);
 const solid=(x,y,m)=>{if(x>=0&&y>=0&&x<W&&y<H){F[y*W+x]=0;M[y*W+x]=m}};
 const at=(x,y)=>x<0||y<0||x>=W||y>=H?0:F[y*W+x];
 const carve=(pts,r0,sd)=>{for(let k=0;k<pts.length-1;k++){const [ax,ay]=pts[k],[bx,by]=pts[k+1],n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);
  for(let s2=0;s2<=n;s2++){const x=ax+(bx-ax)*s2/n,y=ay+(by-ay)*s2/n,r=r0+vn(x*16,y*16,90,sd)*1.6;for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++)if(i>=0&&j>=0&&i<W&&j<H&&Math.hypot(i-x,j-y)<=r)F[j*W+i]=1}}};
 const clear=(x0,y0,r)=>{for(let j=Math.floor(y0-r);j<=Math.ceil(y0+r);j++)for(let i=Math.floor(x0-r);i<=Math.ceil(x0+r);i++)if(i>=0&&j>=0&&i<W&&j<H&&Math.hypot(i-x0,(j-y0)*1.2)<=r)F[j*W+i]=1};
 /* dunas altas pelo ruído (M=2). Não use rocha (M=1) com a cor 5b: ela vira mancha marrom; rochedos são peças da arte */
 /* (sem dunas soltas: o deserto fica fora dos muros, desenhado abaixo) */
 /* a cidade: muralha retangular (x 34-116, y 22-92), 2 tiles de grossura, com o portão leste, brechas e trechos caídos */
 const CX0=34,CX1=116,CY0=22,CY1=92;
 const MK=[75,50],WELL=[100,74];                                  /* Grande Mercado e Praça do Poço */
 const HC=[[100,33,10,8],[50,77,11,9],[75,10,30,7],[75,107,30,7],[16,57,12,18],[132,90,12,12]];  /* áreas de caça [x,y,rx,ry] */
 const ROADS=[[[149,50],[134,50],[116,50],[36,50]],[[75,24],[75,90]],[[75,80],[61,84]],[[116,50],[100,60],[100,74]],[[75,90],[75,104]],[[75,22],[75,12]],[[34,50],[22,55]]];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const ins=x>=CX0-2&&x<=CX1+2&&y>=CY0-2&&y<=CY1+2;if(ins)continue;
  if(HC.some(h=>Math.hypot((x-h[0])/h[2],(y-h[1])/h[3])<1.15))continue;if(Math.abs(y-50)<5&&x>110)continue;solid(x,y,2)}
 for(const L of ROADS)carve(L,3,3);
 /* areia fora dos muros: o deserto avança só nas pontas (dunas altas nos cantos do mapa) */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const ins=x>=CX0-3&&x<=CX1+3&&y>=CY0-3&&y<=CY1+3;if(ins)continue;const d=vn(x*16,y*16,120,29);
  if(d>.66&&!HC.some(h=>Math.hypot((x-h[0])/h[2],(y-h[1])/h[3])<1.05)&&ROADS.every(L=>L.every((p,k)=>k==0||(()=>{const [ax,ay]=L[k-1],[bx,by]=p,t=Math.max(0,Math.min(1,((x-ax)*(bx-ax)+(y-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2||1)));return Math.hypot(x-ax-t*(bx-ax),y-ay-t*(by-ay))>4})())))solid(x,y,2)}
 /* caminhos de areia por fora da muralha ligando as áreas de caça (pedido do Ricardo): Oeste ↔ Norte, Oeste ↔ Sul, Sul ↔ Sudeste */
 carve([[16,44],[18,30],[28,17],[46,10]],3.4,11);carve([[16,70],[18,86],[30,99],[50,106]],3.4,12);carve([[100,107],[114,104],[127,96]],3.4,13);
 /* areia que entrou na cidade: montes baixos encostados na muralha, por dentro */
 for(let y=CY0+2;y<=CY1-2;y++)for(let x=CX0+2;x<=CX1-2;x++){const dw=Math.min(x-CX0-2,CX1-2-x,y-CY0-2,CY1-2-y),d=vn(x*16,y*16,60,31);
  if(dw<2+d*3&&d>.55&&Math.abs(y-50)>5&&Math.abs(x-75)>5)solid(x,y,2)}
 /* a muralha */
 const wallAt=(x,y)=>(x>=CX0&&x<=CX1&&(y==CY0||y==CY0+1||y==CY1||y==CY1-1))||(y>=CY0&&y<=CY1&&(x==CX0||x==CX0+1||x==CX1||x==CX1-1));
 const gap=(x,y)=>(y>=46&&y<=54&&x>=CX1-1)||(x>=71&&x<=79&&y<=CY0+1)||(x>=71&&x<=79&&y>=CY1-1)||(y>=46&&y<=54&&x<=CX0+1)
  ||(x>=50&&x<=55&&y<=CY0+1)||(x>=96&&x<=102&&y>=CY1-1)||(y>=70&&y<=74&&x<=CX0+1)||(y>=28&&y<=31&&x>=CX1-1);
 for(let y=CY0;y<=CY1;y++)for(let x=CX0;x<=CX1;x++)if(wallAt(x,y)&&!gap(x,y))solid(x,y,3);
 /* o Templo da Água (entrada das Cisternas): o prédio de arenito perto da muralha sul; a fachada fica na face sul dele */
 for(let y=78;y<=83;y++)for(let x=53;x<=69;x++){if((x==53||x==69)&&y<80)continue;solid(x,y,3)}
 for(let y=84;y<=90;y++)for(let x=53;x<=69;x++){F[y*W+x]=1;M[y*W+x]=0}
 /* quarteirões de casas sem teto (blocos de arenito), longe das ruas, das praças e dos pátios de caça */
 const livre=(x0,y0,w,h)=>{for(let y=y0-2;y<=y0+h+1;y++)for(let x=x0-2;x<=x0+w+1;x++){
   if(Math.abs(y-50)<5||Math.abs(x-75)<5)return false;if(Math.hypot((x-MK[0])/16,(y-MK[1])/13)<1)return false;if(Math.hypot((x-WELL[0])/11,(y-WELL[1])/10)<1)return false;
   if(HC.some(h=>Math.hypot((x-h[0])/(h[2]+2),(y-h[1])/(h[3]+2))<1))return false;if(x<CX0+3||x>CX1-3||y<CY0+3||y>CY1-3)return false;
   if(x>=96&&x<=104&&y>=54&&y<=70)return false;if(!F[y*W+x])return false}return true};
 {let n=0;for(let t=0;t<900&&n<22;t++){const w=5+(hq(t,41)*5|0),h=4+(hq(41,t)*3|0),x=CX0+3+(hq(t,42)*(CX1-CX0-6-w)|0),y=CY0+3+(hq(42,t)*(CY1-CY0-6-h)|0);
  if(!livre(x,y,w,h))continue;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!(hq(x+i,y+j)<.12&&(j==0||i==0||i==w-1)))solid(x+i,y+j,3);n++}}
 /* bordas fechadas, menos a passagem leste (linhas 46-54) para o Acampamento dos Nômades */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const pas=y>=46&&y<=54;if(x<3||(x>=W-3&&!pas)||y<3||y>=H-3)solid(x,y,2)}
 for(let y=46;y<=54;y++)for(let x=0;x<6;x++){F[y*W+W-1-x]=1}
 /* tira bolsões de chão sem ligação com a passagem leste */
 {const seen=new Uint8Array(W*H),q=[50*W+W-2];seen[q[0]]=1;while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(!seen[n]&&F[n]){seen[n]=1;q.push(n)}}}
  for(let i=0;i<W*H;i++)if(F[i]&&!seen[i])solid(i%W,(i/W)|0,M[i]==3?3:2)}
 for(let i=0;i<W*H;i++)S[i]=F[i]?0:1;
 /* zonas */
 const zn=['Arredores da Cidade','Estrada das Caravanas','Grande Mercado','Praça do Poço','Ruas da Cidade','Portão Leste',
  'Pátio dos Caravaneiros','Pátio das Tecelãs','Campos do Norte','Campos do Sul','Dunas do Oeste','Ruínas do Sudeste'];
 const Z=new Array(W*H).fill(0);
 const RDD=new Float32Array(W*H).fill(99);{const pts=[];for(const RM of ROADS)for(let k=0;k<RM.length-1;k++){const [ax,ay]=RM[k],[bx,by]=RM[k+1],n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++)pts.push([ax+(bx-ax)*s2/n,ay+(by-ay)*s2/n])}
  for(const [x,y] of pts)for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const tx=Math.round(x+i),ty=Math.round(y+j);if(tx<0||ty<0||tx>=W||ty>=H)continue;const dd=Math.hypot(tx+.5-x,ty+.5-y);if(dd<RDD[ty*W+tx])RDD[ty*W+tx]=dd}}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=(h)=>Math.hypot((x-h[0])/h[2],(y-h[1])/h[3])<1;const ins=x>=CX0&&x<=CX1&&y>=CY0&&y<=CY1;
  let z=ins?4:(RDD[y*W+x]<4?1:0);
  if(Math.hypot((x-MK[0])/15,(y-MK[1])/12)<1)z=2;else if(Math.hypot((x-WELL[0])/10,(y-WELL[1])/9)<1)z=3;else if(x>=CX1-4&&x<=CX1+6&&y>=42&&y<=58)z=5;
  else{for(let k=0;k<HC.length;k++)if(e(HC[k])){z=6+k;break}}Z[y*W+x]=z}
 const bil=(A,x,y)=>{const X=(x-8)/16,Y=(y-8)/16,x0=Math.max(0,Math.min(W-2,Math.floor(X))),y0=Math.max(0,Math.min(H-2,Math.floor(Y))),u=Math.max(0,Math.min(1,X-x0)),v=Math.max(0,Math.min(1,Y-y0));
  const a=A[y0*W+x0],b=A[y0*W+x0+1],c=A[(y0+1)*W+x0],d=A[(y0+1)*W+x0+1];return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};

 /* ===== pintura por pixel ===== */
 const SOL=new Uint8Array(FW*FH),MAT=new Uint8Array(FW*FH);
 for(let y=0;y<FH;y++){for(let x=0;x<FW;x++){const tx=Math.min(W-1,x>>4),ty=Math.min(H-1,y>>4),p=y*FW+x;
  /* muralha: contorno reto; rocha e duna: contorno orgânico */
  const tm=M[ty*W+tx];if(!F[ty*W+tx]&&tm==3){SOL[p]=1;MAT[p]=3;continue}
  const X=(x-8)/16,Y=(y-8)/16,x0=Math.floor(X),y0=Math.floor(Y),u=X-x0,v=Y-y0;
  const a=at(x0,y0),b=at(x0+1,y0),c=at(x0,y0+1),d=at(x0+1,y0+1),fv=a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v+(vn(x,y,10,36)-.5)*.5;
  if(fv<.5){SOL[p]=1;const rx=Math.max(0,Math.min(W-1,Math.round(X+(vn(x,y,14,40)-.5)*1.8))),ry=Math.max(0,Math.min(H-1,Math.round(Y+(vn(x,y,14,41)-.5)*1.8)));let m=M[ry*W+rx]||M[ty*W+tx]||2;if(m==3)m=2;MAT[p]=m}}}
 const FD=new Uint8Array(FW*FH).fill(255);for(let x=0;x<FW;x++){let run=255;for(let y=FH-1;y>=0;y--){const p=y*FW+x;if(!SOL[p])run=0;else if(run<255)run++;FD[p]=run}}
 const sol=(x,y)=>x<0||y<0||x>=FW||y>=FH?1:SOL[y*FW+x];
 const hgt=(x,y)=>vn(x,y,170,7)*.65+vn(x,y,55,8)*.35;
 const C=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
 const RKc=RK.map(C),SSc=SS.map(C);
 const im=cx.createImageData(FW,FH),D=im.data;
 /* v10.23: passo final do chão do Deserto (cor 5b aprovada pelo Ricardo), idêntico a shaders/ds_post.gdshaderinc.
    modo 0 = não muda (mar), 1 = só a paleta, 2 = paleta + ondulações e manchinhas (areia andável) */
 const P5B=[[150,104,62],[198,146,90],[218,168,108],[232,186,122],[240,198,132],[246,210,144],[250,226,170]],L5B=[107.2,144.5,155.6,166.7,179.6,196.1];
 const ds5b=(r,g,b,x,y,md)=>{const R=Math.max(0,Math.min(255,r))|0,G=Math.max(0,Math.min(255,g))|0,B=Math.max(0,Math.min(255,b))|0;
  if(md==0||G>R+6||B>R)return [R,G,B];
  const L=R*.3+G*.55+B*.15;let v;if(L<=L5B[0])v=0;else if(L>=L5B[5])v=5;else{let k=0;while(L>L5B[k+1])k++;v=k+(L-L5B[k])/(L5B[k+1]-L5B[k])}
  let q=Math.floor(v+.5);
  if(md==2){const warp=vn(x,y,80,71)*16+vn(x,y,26,72)*5,ph=(x*.38+y*.92+warp)/22,f=ph-Math.floor(ph),amp=vn(x,y,64,73);
   if(amp>.4){if(f<.08)q=Math.min(q+1,6);else if(f<.2)q=Math.max(q-1,0)}
   const s=hq(x*3+11,y*5+7);if(s<.004)return [172,124,80];if(s>.996)return [252,236,190]}
  return P5B[q]};
 for(let y=0;y<FH;y++){const ty=y>>4;for(let x=0;x<FW;x++){const tx=x>>4,o=(y*FW+x)*4,p=y*FW+x;let r,g,b,md=1;
  const grain=.93+.14*hq(x,y)*hq(x+1,y>>1);
  if(SOL[p]){const m=MAT[p],fd=FD[p];
   if(m==1){const fh=26+vn(x,3,13,30)*16|0;
    if(fd>0&&fd<=fh){/* paredão de arenito vermelho em camadas */const v=fd/fh,lay=((y+vn(x,y,30,31)*8)/5|0)%6,cc=RKc[[2,3,1,4,2,3][lay]];let k=.62+.5*v+.1*hq(x,y);
      if(fh-fd<2)k*=1.3;if(fd<3)k*=.55;if(hq(x>>1,y)<.04)k*=.75;if(((x+(y>>2))%11)==0&&hq(x>>3,y>>2)<.5)k*=.82;r=cc[0]*k;g=cc[1]*k;b=cc[2]*k}
    else{/* topo do platô de rocha: mesas em degraus, fendas e areia acumulada */const hh=vn(x,y,90,42),ter=Math.floor(hh*5),fr2=hh*5-ter,n=vn(x,y,26,32)*.6+vn(x,y,7,33)*.4;
     let cc=[RKc[2],RKc[3],RKc[3],RKc[4],RKc[4]][ter];let k=grain*(.88+.12*n);if(fr2<.08)k*=.72;else if(fr2>.92)k*=1.12;
     const [vid,ve]=vor(x,y,56,43);if(hq(vid,9)<.3){if(ve<.9)k*=.7;else if(ve<1.8)k*=.9}
     {const sd2=vn(x,y,34,44)*.8+vn(x,y,9,46)*.2;if(sd2>.74){const t=Math.min(1,(sd2-.74)*8),tt2=vn(x,y,8,45);cc=[cc[0]+(200+20*tt2-cc[0])*t,cc[1]+(150+20*tt2-cc[1])*t,cc[2]+(100+14*tt2-cc[2])*t]}}
     if(hq(vid,5)<.12&&ve>4&&hq(x>>2,y>>2)<.03){cc=[90,110,50]}let e=0;for(let k2=1;k2<=4;k2++){if(!sol(x-k2,y)||!sol(x+k2,y)||!sol(x,y-k2)){e=k2;break}}if(e)k*=1+.5/e;
     r=cc[0]*k;g=cc[1]*k;b=cc[2]*k;if(hq(x,y*3)<.006){r=150;g=110;b=80}}}
   else if(m==3){const fh=36;
    if(fd>0&&fd<=fh){const row=((y)/6|0),bx=(x+(row&1)*8)%16;const cc=bx==0||y%6==0?SSc[1]:hq(x>>2,y>>1)<.5?SSc[3]:SSc[2];let k=.75+.35*(fd/fh);if(fd<3)k*=.6;r=cc[0]*k;g=cc[1]*k;b=cc[2]*k}
    else{const u=x%16,v=y%12;let cc=hq(x>>4,(y/12)|0)<.5?SSc[4]:SSc[3];let k=grain;if(u==0||v==0)cc=SSc[1];else if(u==1||v==1)k*=1.12;
     if((x%48)<2||(x%48)>45)cc=SSc[2];if(x%80<6){cc=SSc[5];if(x%80==5)cc=SSc[1]}r=cc[0]*k;g=cc[1]*k;b=cc[2]*k}}
   else{const fh=34+vn(x,5,17,37)*12|0;   /* nd: paredes de areia mais altas que no kit (16+10), pedido do Ricardo */
    if(fd>0&&fd<=fh){/* encosta da duna alta */const v=fd/fh,rip=Math.sin((x*.45+y*1.1+vn(x,y,30,38)*10)*.6);let k=(.72+.36*v)*(.97+.03*rip)*grain;r=214*k;g=176*k;b=118*k;if(fd<3){r*=.75;g*=.75;b*=.78}}
    else{/* topo da duna: claro, com cristas iluminadas */const h=hgt(x,y),gx=hgt(x+5,y)-hgt(x-5,y),gy=hgt(x,y+5)-hgt(x,y-5),sh=-(gx+gy)*9;
     const rip=Math.sin((x*.35+y*.9+vn(x,y,40,2)*14)*.55);let k=(1.02+sh*.25)*(.96+.04*rip)*grain;r=226*k;g=190*k;b=132*k;
     let e=0;for(let k2=1;k2<=3;k2++){if(!sol(x-k2,y)||!sol(x+k2,y)||!sol(x,y-k2)){e=k2;break}}if(e){r*=1+.12/e;g*=1+.12/e;b*=1+.1/e}}}}
  else{/* chão */md=2;const z=Z[ty*W+tx];
   const h=hgt(x,y),gx=hgt(x+5,y)-hgt(x-5,y),gy=hgt(x,y+5)-hgt(x,y-5),sh=-(gx+gy)*9;
   const rip=Math.sin((x*.35+y*.9+vn(x,y,40,2)*14)*.55);
   let col;
   {const t=vn(x,y,60,4)*.6+h*.4;col=[192+34*t,156+36*t,100+34*t];let k=grain*(.95+.05*rip)*(1+sh*.18);r=col[0]*k;g=col[1]*k;b=col[2]*k;
    if(hq(x,y*3)<.008){r+=30;g+=26;b+=20}}
   /* estrada antiga de pedras (rota central e praça dos portões), meio coberta de areia */
   const rd=bil(RDD,x,y)+(vn(x,y,10,12)-.5)*.9,plaza=false;
   if((rd<2.1||plaza)&&vn(x,y,26,9)<(plaza?.78:.6)){md=1;const sw=plaza?28:16,shh=plaza?22:16,row=Math.floor(y/shh),off=(row&1)*(sw>>1),u=(x+off)%sw,v=y%shh,id=hq(Math.floor((x+off)/sw),row);
    let cc=[[200,166,114],[214,180,126],[188,154,102]][(id*3)|0],k=grain*(.95+.1*hq(id*99|0,3));if(u==0||v==0)cc=[136,104,68];else if(u==1||v==1)k*=1.1;else if(u==sw-1||v==shh-1)k*=.85;
    if(plaza&&Math.abs(y-50*T-8)<30&&((x>>4)%3==0)&&u>4&&v>4&&u<sw-4&&v<shh-4)cc=[42,150,140];
    r=cc[0]*k;g=cc[1]*k;b=cc[2]*k}
   /* sombra embaixo dos paredões e ao lado deles */
   let dd=99;for(let k2=1;k2<=14;k2++){if(sol(x,y-k2)){dd=Math.min(dd,k2-3);break}}for(let k2=1;k2<=6;k2++){if(sol(x-k2,y)||sol(x+k2,y)||sol(x,y+k2)){dd=Math.min(dd,k2+2);break}}
   if(dd<14){const k=.6+.4*Math.max(0,dd)/14;r*=k;g*=k;b*=k}}
  {const c5=ds5b(r,g,b,x,y,md);D[o]=c5[0];D[o+1]=c5[1];D[o+2]=c5[2];D[o+3]=255}}}
 cx.putImageData(im,0,0);
 /* daqui em diante, desenhos no chão vão para a camada de cima (ov) */
 const [oc,ofc]=cmCv(FW,FH);f=ofc;P=ufP(ofc);
 /* ===== objetos: a arte das folhas (pasta arte/) ===== */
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

 aRes(W-10,43,W-1,57);   /* passagem livre */
 /* Templo da Água — entrada das Cisternas (ci): o portal antigo esculpido na fachada, com o vão escuro (pintado no ov) e a
    porta no vão; colunas e obeliscos dos lados, dois braseiros acesos e a praça de lajes na frente. Chega nas Cisternas em (60, 115). */
 const last=()=>ents[ents.length-1];
 const doors=[];
 {const og=oc.getContext('2d');let gx=61*T+8;const gb=85*T;
  for(let k=0;k<7;k++){og.fillStyle='rgba(16,10,6,'+(.3+k*.11)+')';og.beginPath();og.ellipse(gx,gb-36,24-k*2,28-k*2,0,0,Math.PI*2);og.fill()}
  /* a escada descendo no vão (desenho no ov, embaixo do portal): degraus de blocos de arenito gastos, com juntas, quinas
    claras, espelhos escuros e areia acumulada; as paredes do corredor se fecham e tudo escurece com a profundidade */
  {const P=(r,g,b,x,y)=>{og.fillStyle='rgb('+(r|0)+','+(g|0)+','+(b|0)+')';og.fillRect(x,y,1,1)};
   const cx=gx+1,yb=gb-24,yt=gb-72,HH=yb-yt,NS=5;
   for(let y=yt;y<=yb;y++){const t=(yb-y)/HH,dk=Math.pow(1-t,1.5),half=11*(1-.5*t);
    for(let x=cx-12;x<=cx+12;x++){const dx=x-cx,n=hq(x*7,y*3);let r,g,b;
     if(Math.abs(dx)>half){/* parede lateral do corredor: blocos com junta, mais escura no fundo */
      const side=dx<0?1:.8,jt=(Math.floor((y+(dx<0?0:3))/5)+Math.floor(x/6))%2,joint=((y+(dx<0?0:3))%5==0);
      const k=(joint?.6:.85+.15*n)*side*(.12+.6*dk);r=150*k;g=104*k;b=66*k}
     else{/* degraus: posição dentro do degrau (0 = quina de cima, 1 = pé do espelho) */
      const sv=Math.pow(t,.85)*NS,si=Math.floor(sv),f=sv-si,u=1-f;
      const blk=Math.floor((dx+half+hq(si,5)*6)/(9-t*3)),joint=Math.abs(((dx+half+hq(si,5)*6)%(9-t*3)))<.8;
      let k;if(u<.16)k=1.18;else if(u<.62)k=.95+.1*hq(blk,si);else k=.58;
      if(joint&&u>=.16)k*=.75;if(n<.06)k*=.8;if(u<.16&&hq(x,si*11)<.12)k*=.7;
      k*=.1+.9*dk;r=208*k;g=162*k;b=104*k;
      if(si<=1&&hq(x>>1,y)<.55-t*2.2&&u<.75){r=224*(.4+.6*dk);g=182*(.4+.6*dk);b=116*(.4+.6*dk)}}
     P(r,g,b,x,y)}}
   for(let y=yt-4;y<yt+6;y++)for(let x=cx-12;x<=cx+12;x++){og.fillStyle='rgba(8,5,3,'+(.85-(y-yt+4)*.08)+')';og.fillRect(x,y,1,1)}}
  aPut('ruin_gate_open',61,84,{bw:3,br:1,cols:[-3,-2,2,3],res:1});   /* o portal com o vão limpo (sem a areia), para a escada aparecer */
  for(const [x,f] of[[56,false],[66,true]])aPut('column',x,84,{bw:0,res:0,flip:f});
  for(const [x,f] of[[54,false],[68,true]])aPut('obelisk',x,85,{bw:1,res:0,flip:f});
  for(const x of[57,65]){aPut('firepit',x,87,{bw:1,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-10;fx.fire.push([px,py]);dark.push([px,py,120,1])}
  aRes(52,78,70,91);dark.push([gx,gb-28,80,.7]);
  doors.push({m:'ci',cells:[60,84,61,84,62,84],x:60*16+8,y:115*16})}
 const fire=(tx,ty)=>{if(aNear('firepit',tx,ty,{})){const e=last(),x=e.x+(e.sw>>1),y=e.y-10;fx.fire.push([x,y]);dark.push([x,y,110,1])}};
 /* Portão Leste: colunas dos dois lados da entrada da muralha, estandartes rasgados e um posto de batedores da tribo */
 aNear('column',CX1+1,44,{bw:0,road:0,res:0,m:0});aNear('column',CX1+1,56,{bw:0,road:0,res:0,m:0});
 aNear('banner',CX1+3,42,{m:0,bw:0,road:0});aNear('banner',CX1+3,58,{m:0,bw:0,road:0});
 fire(126,58);aNear('tent',131,61,{road:1});aNear('signpost',W-8,45,{m:0,lb:'Acampamento',bw:1,road:0});
 /* Grande Mercado: barracas, mercadorias e carroças abandonadas só na beirada; o meio livre */
 {const ring=(a,e)=>[Math.round(MK[0]+Math.cos(a)*15*e),Math.round(MK[1]+Math.sin(a)*12*e)];
  for(const [n,a,o] of[['stall',-2.3,{fit:1,br:2}],['stall',-.85,{fit:1,br:2,flip:true}],['wagon',2.5,{m:0,fit:1}],['tent',.75,{}],['goods',-1.6,{}],['goods',2.0,{flip:true}],['wagon',.2,{m:0,fit:1,flip:true}]]){const [x,y]=ring(a,.82);aNear(n,x,y,Object.assign({road:1},o))}
  aScat(['jar','jar_broken','shard','goods'],8,401,(x,y)=>{const e=Math.hypot((x-MK[0])/15,(y-MK[1])/12);return e>.7&&e<1},{bw:0,road:1})}
 /* Praça do Poço: o poço no meio, colunas quebradas em volta */
 aNear('well',WELL[0],WELL[1],{fit:2});for(const [dx,dy] of[[-7,-4],[7,-4],[-7,5],[7,5]])aNear('column_broken',WELL[0]+dx,WELL[1]+dy,{bw:0,road:0});
 aNear('jar',WELL[0]+3,WELL[1]+2,{bw:0,fit:0});
 /* Ruas: marcos, colunas e muros caídos na beira das ruas, encostados nas casas */
 for(const x of[44,60,90,108])aNear('milestone',x,47,{bw:0,road:0});
 aScat(['ruin_wall','column_broken','column','jar_broken'],12,402,(x,y)=>Z[y*W+x]==4,{fit:1,road:3});
 aNear('statue_head',44,34,{fit:2,br:2,road:2});aNear('obelisk',92,66,{bw:1,road:2});
 /* áreas de caça: só enfeite na beirada */
 for(let k=0;k<HC.length;k++){const h=HC[k],B=(x,y)=>{const e=Math.hypot((x-h[0])/h[2],(y-h[1])/h[3]);return e>.75&&e<1.02};
  aScat(['rock_s','rock_red','rock_red2','pebbles1','pebbles2'],5,410+k,B,{fit:1});aScat(['dry_bush','tumble'],4,420+k,B,{bw:0,walk:true,fit:0});
  aScat(k>=2?['dead_tree','cactus_s','cactus_barrel']:['column_broken','jar_broken'],2,430+k,B,{bw:0})}
 /* efeitos (fx_cm.gd): redemoinhos de poeira nos campos, estandartes e o fogo do posto de batedores (sem abutres: nada de animais) */
 for(const k of[2,3,4,5])fx.devil.push([HC[k][0]*T,HC[k][1]*T,30+hq(k,7)*40,hq(k,8)*6.28]);
 cx.drawImage(oc,0,0);
 const genD=(()=>{const [dc]=cmCv(W,H),dx=dc.getContext('2d'),id=dx.createImageData(W,H);for(let i=0;i<W*H;i++){id.data[i*4]=F[i]?255:0;id.data[i*4+1]=Math.min(255,Math.round(RDD[i]*10));id.data[i*4+2]=(M[i]&15)+Z[i]*16;id.data[i*4+3]=255}dx.putImageData(id,0,0);return dc.toDataURL('image/png')})();
 return {gen:{data:genD,ov:oc.toDataURL('image/png')},W,H,floor:fc.toDataURL('image/png'),S,ents:ents.map(e=>({x:e.x,y:e.y,z:e.z,sw:e.sw,sh:e.sh,lb:e.lb,url:e.img.toDataURL('image/png')})),fx,dark,
  zones:{names:zn,z:Z},
  /* passagem: leste (linhas 46-54) para Al-Sahrah, pelo portão oeste da muralha; sem deslocamento */
  /* passagem: leste (linhas 46-54) para o Acampamento dos Nômades (nd), sem deslocamento */
  portals:{trig:[{k:'edge',m:'nd',x:24,dy:0}],cells:[46,47,48,49,50,51,52,53,54].flatMap(y=>[W-1,y,0])},
  /* porta da masmorra (lugar de dentro): tiles, destino e onde chega lá dentro (px) */
  doors}}
