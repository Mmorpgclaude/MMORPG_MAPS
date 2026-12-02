/* ---------- Planalto das Três Pirâmides (mapa 'tp') — ao norte da Cidade dos Mercadores (cm) ----------
   Um vale de reis esquecidos num planalto do deserto, fechado por paredes de areia altas: a Avenida dos Reis sobe da entrada
   (borda sul, colunas 71-79, vindo da Cidade) até A Grande Pirâmide; a Pirâmide Menor e a Pirâmide Desabada nos cantos do
   norte, a Esfinge Enterrada ao lado da avenida, o Templo do Sol, o Acampamento dos Arqueólogos, o Posto dos Guardas e quatro
   áreas de caça com o meio livre (Pátio das Tumbas, Campo dos Obeliscos, Mar de Dunas, Oásis Seco). Sem animais.
   Feito sobre o gerador da Cidade dos Mercadores (o PINTOR DO CHÃO, o ds5b e o ajudante da arte são os mesmos;
   tp_floor.gdshader = cm_floor.gdshader); mudam a GRADE, as zonas, os objetos e as passagens. 1 tile = 16 px. */
function pyramidPlateau(){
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
 /* ===== a planta ===== */
 const GP=[75,24],PM=[28,26],PD=[122,26],SPH=[92,56];
 /* zonas abertas [x, y, rx, ry, zona] e áreas de caça (zona 9 a 12) */
 const ZA=[[75,24,26,16,2],[28,28,16,12,3],[122,28,16,12,4],[93,58,10,8,5],[124,64,16,11,6],[50,92,11,8,7],[75,108,10,7,8],
   [32,62,17,13,9],[22,96,15,12,10],[106,100,17,11,11],[136,88,9,11,12]];
 const HC=ZA.filter(z=>z[4]>=9);
 /* a Avenida dos Reis (lajes) e a praça na frente da Grande Pirâmide */
 const ROADS=[[[75,119],[75,34]],[[66,36],[84,36]]];
 const PATHS=[[[75,62],[50,62],[32,62]],[[75,68],[100,66],[124,64]],[[75,44],[52,38],[28,34]],[[75,44],[98,38],[122,34]],
   [[75,96],[50,92],[22,96]],[[75,100],[106,100],[136,88]],[[124,64],[136,80]],[[32,62],[22,84]]];
 /* tudo é duna alta (M=2), menos as zonas, a avenida e os caminhos de areia */
 for(let i=0;i<W*H;i++){F[i]=0;M[i]=2}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)for(const z of ZA){if(Math.hypot((x-z[0])/z[2],(y-z[1])/z[3])+(vn(x*16,y*16,60,51)-.5)*.3<1){F[y*W+x]=1;M[y*W+x]=0;break}}
 for(const L of ROADS)carve(L,4,3);for(const L of PATHS)carve(L,3.2,5);
 /* o resto do planalto aberto entre as zonas (areia), com montes de duna soltos pelo ruído */
 for(let y=8;y<H-6;y++)for(let x=8;x<W-8;x++){const i=y*W+x;if(F[i])continue;if(vn(x*16,y*16,110,53)<.56){F[i]=1;M[i]=0}}
 /* saída sul (colunas 71-79) para a Cidade dos Mercadores */
 for(let y=H-8;y<H;y++)for(let x=71;x<=79;x++){F[y*W+x]=1;M[y*W+x]=0}
 /* bordas fechadas (paredes de areia altas), menos a saída sul */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const pas=x>=71&&x<=79&&y>=H-3;if(!pas&&(x<4||x>=W-4||y<5||y>=H-3))solid(x,y,2)}
 /* tira bolsões de chão sem ligação com a saída */
 {const seen=new Uint8Array(W*H),q=[(H-1)*W+75];seen[q[0]]=1;while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(!seen[n]&&F[n]){seen[n]=1;q.push(n)}}}
  for(let i=0;i<W*H;i++)if(F[i]&&!seen[i])solid(i%W,(i/W)|0,2)}
 for(let i=0;i<W*H;i++)S[i]=F[i]?0:1;
 /* zonas */
 const zn=['Planalto das Três Pirâmides','Avenida dos Reis','A Grande Pirâmide','Pirâmide Menor','Pirâmide Desabada','Esfinge Enterrada',
  'Templo do Sol','Acampamento dos Arqueólogos','Posto dos Guardas','Pátio das Tumbas','Campo dos Obeliscos','Mar de Dunas','Oásis Seco'];
 const Z=new Array(W*H).fill(0);
 const RDD=new Float32Array(W*H).fill(99);{const pts=[];for(const RM of ROADS)for(let k=0;k<RM.length-1;k++){const [ax,ay]=RM[k],[bx,by]=RM[k+1],n=Math.ceil(Math.hypot(bx-ax,by-ay)*2);for(let s2=0;s2<=n;s2++)pts.push([ax+(bx-ax)*s2/n,ay+(by-ay)*s2/n])}
  for(const [x,y] of pts)for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const tx=Math.round(x+i),ty=Math.round(y+j);if(tx<0||ty<0||tx>=W||ty>=H)continue;const dd=Math.hypot(tx+.5-x,ty+.5-y);if(dd<RDD[ty*W+tx])RDD[ty*W+tx]=dd}}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!F[y*W+x])continue;let z=RDD[y*W+x]<4.5&&y>34?1:0;for(const a of ZA)if(Math.hypot((x-a[0])/a[2],(y-a[1])/a[3])<1){z=a[4];break}Z[y*W+x]=z}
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

 aRes(68,H-10,82,H-1);   /* a saída fica livre */
 const last=()=>ents[ents.length-1];
 const TYp=(X,Y)=>F[Math.floor(Y/T)*W+Math.floor(X/T)];
 const fire=(tx,ty,o={})=>{if(aNear('firepit',tx,ty,Object.assign({road:1},o))){const e=last(),x=e.x+(e.sw>>1),y=e.y-10;fx.fire.push([x,y]);dark.push([x,y,110,1])}};
 /* peça grande com colisão num retângulo do pé (pirâmides, esfinge, tumbas): [x0, x1] relativo ao centro, br linhas */
 const big=(n,tx,ty,x0,x1,br,o={})=>{const c=aPut(n,tx,ty,Object.assign({walk:true,res:0},o));for(let j=0;j<br;j++)for(let i=x0;i<=x1;i++){const xx=tx+i,yy=ty-j;if(xx>=0&&yy>=0&&xx<W&&yy<H)S[yy*W+xx]=1}
  aRes(tx+x0-1,ty-br,tx+x1+1,ty+1);return c};
 /* ===== A Grande Pirâmide, no fim da avenida (a entrada escura no meio da escadaria: futura masmorra, ainda sem porta) ===== */
 fx.glint=[];fx.sandfall=[];const tip=(e,dy)=>[e.x+(e.sw>>1),e.y-e.sh+dy];
 big('tp_pyramid_big',GP[0],GP[1]+9,-9,9,11);
 /* o pé da escadaria (x 74-76, linha 34, na praça) é a porta para o Interior da Grande Pirâmide (gp): chegando nos degraus,
    o jogador entra (a pirâmide toda bloqueia, para ninguém ficar escondido atrás do desenho) */
 const doors=[{m:'gp',cells:[74,34,75,34,76,34],x:82*16+8,y:146*16}];dark.push([75*T+8,34*T,60,.6]);{const e=last();fx.glint.push([...tip(e,14),0]);dark.push([e.x+(e.sw>>1),e.y-e.sh*.48,90,.7]);
  for(const [u,v] of[[.5,.48],[.5,.62],[.5,.76],[.3,.62],[.7,.62],[.22,.78],[.78,.78]])fx.sandfall.push([e.x+e.sw*u,e.y-e.sh+e.sh*v,u])}
 /* Pirâmide Menor (inteira) e Pirâmide Desabada (com blocos caídos), nos cantos do norte */
 big('tp_pyramid',PM[0],PM[1]+5,-3,3,5);{const e=last();fx.glint.push([...tip(e,8),1.7]);for(const u of[.35,.65])fx.sandfall.push([e.x+e.sw*u,e.y-e.sh+e.sh*.55,u])}
 big('tp_pyramid_ruin',PD[0],PD[1]+5,-4,4,5);{const e=last();fx.glint.push([...tip(e,14),3.1]);fx.sandfall.push([e.x+e.sw*.4,e.y-e.sh+e.sh*.5,.4])}
 /* blocos caídos da Pirâmide Desabada espalhados em volta dela (bloqueiam) */
 for(const [n,dx,dy] of[['tp_block1',-8,1],['tp_block2',7,2],['tp_block3',-5,4],['tp_block1',4,5],['tp_block3',9,-2],['tp_block2',-9,-3]]){const x=PD[0]+dx,y=PD[1]+5+dy,i=y*W+x;if(F[i]&&!S[i])aPut(n,x,y,{bw:0,res:0,flip:hq(x,y)<.5})}
  /* ===== a Avenida dos Reis inteira (lajes, no ov, por cima do chão) e a praça de lajes na frente da Grande Pirâmide ===== */
 {const og=oc.getContext('2d'),id=og.getImageData(0,0,FW,FH),Dd=id.data;
  const slab=(x,y,sw,shh,plaza)=>{const row=Math.floor(y/shh),off=(row&1)*(sw>>1),u=(x+off)%sw,v=y%shh,idd=hq(Math.floor((x+off)/sw),row),grain=.93+.14*hq(x,y)*hq(x+1,y>>1);
   let cc=[[200,166,114],[214,180,126],[188,154,102]][(idd*3)|0],k=grain*(.95+.1*hq(idd*99|0,3));if(u==0||v==0)cc=[136,104,68];else if(u==1||v==1)k*=1.1;else if(u==sw-1||v==shh-1)k*=.85;
   return ds5b(cc[0]*k,cc[1]*k,cc[2]*k,x,y,1)};
  const set=(x,y,c)=>{const o=(y*FW+x)*4;Dd[o]=c[0];Dd[o+1]=c[1];Dd[o+2]=c[2];Dd[o+3]=255};
  for(let y=34*T;y<FH;y++)for(let x=72*T-4;x<79*T+4;x++){if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;const e=(x<72*T||x>=79*T)?hq(x>>1,y>>1)<.5:true;if(e)set(x,y,slab(x,y,16,16,false))}
  const PX0=63*T,PX1=88*T,PY0=33*T,PY1=41*T;
  for(let y=PY0;y<PY1;y++)for(let x=PX0;x<PX1;x++){if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;const edge=x<PX0+3||x>=PX1-3||y<PY0+3||y>=PY1-3;if(edge&&hq(x>>1,y>>1)<.4)continue;
   const c=slab(x,y,28,22,true);
   set(x,y,c.map(t=>Math.max(0,Math.min(255,t))|0))}
  og.putImageData(id,0,0)}
 /* ===== Avenida dos Reis: dos dois lados, estátuas de reis, obeliscos e braseiros alternados ===== */
 {const seq=['tp_king','tp_brazier','tp_obelisk','tp_brazier'];let k=0;
  for(let y=42;y<=102;y+=6){const nm=seq[k++%seq.length];for(const [x,f] of[[69,false],[81,true]]){const i=y*W+x;if(!F[i]||S[i])continue;
    aPut(nm=='tp_king'&&y==66&&x==81?'tp_king_broken':nm,x,y,{bw:0,res:0,flip:f});
    if(nm=='tp_brazier'){const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+6;fx.fire.push([px,py]);dark.push([px,py,100,1])}}}}
 /* ===== Esfinge Enterrada, ao lado da avenida, olhando para ela ===== */
 big('tp_sphinx',SPH[0],SPH[1]+2,-3,3,3,{flip:true});
 /* ===== Templo do Sol: o altar com o disco de ouro e colunas em semicírculo atrás dele ===== */
 {const [cx,cy]=[124,64];big('tp_altar',cx,cy-3,-2,2,2);dark.push([cx*T+8,(cy-6)*T,120,.8]);
  for(const [a,n] of[[-2.8,'tp_column'],[-2.3,'tp_column_broken'],[-1.85,'tp_column'],[-1.3,'tp_column'],[-.85,'tp_column_broken'],[-.35,'tp_column']]){
   const x=Math.round(cx+Math.cos(a)*12),y=Math.round(cy+Math.sin(a)*8+1);const i=y*W+x;if(F[i]&&!S[i])aPut(n,x,y,{bw:0,res:0})}}
 /* ===== Acampamento dos Arqueólogos: tenda, guindaste levantando um bloco, fogueira e jarros ===== */
 aNear('tp_tent',46,90,{road:1,fit:1,br:2});aNear('tp_crane',55,89,{road:1,fit:1,br:2});fire(50,95);aNear('jar',43,94,{bw:0,fit:0});aNear('jar_broken',57,95,{bw:0,fit:0});
 /* ===== Posto dos Guardas na entrada: tenda, fogueira, estandartes e a placa da Cidade ===== */
 aNear('tent',67,108,{road:1});fire(83,106);aNear('banner',70,113,{m:0,bw:0,road:0});aNear('banner',80,113,{m:0,bw:0,road:0,flip:true});
 aNear('signpost',82,114,{m:0,lb:'Cidade dos Mercadores',bw:1,road:0});
 /* ===== Pátio das Tumbas (caça): entradas de tumbas escavadas nas paredes de areia em volta; o meio livre ===== */
 {const h=ZA[7];for(const a of[-2.5,-1.6,-.7]){const x=Math.round(h[0]+Math.cos(a)*h[2]*.95),y0=Math.round(h[1]+Math.sin(a)*h[3]*.95);
   let y=y0;while(y<h[1]&&!F[(y)*W+x])y++;if(y>=h[1])continue;big('tp_tomb',x,y+1,-2,2,2);
   /* a tumba do leste (44, 56) é a entrada da Tumba do Sacerdote (tb): o vão escuro (x 43-45, linha 56) é a porta */
   if(a==-.7){for(let i=-1;i<=1;i++)S[(y+1)*W+x+i]=0;doors.push({m:'tb',cells:[x-1,y+1,x,y+1,x+1,y+1],x:85*16+8,y:134*16});dark.push([x*T+8,(y+1)*T-20,50,.6])}}}
 /* ===== Campo dos Obeliscos (caça): obeliscos tombados e de pé na beirada ===== */
 {const h=ZA[8];for(const [a,n] of[[-2.4,'tp_obelisk_fallen'],[-1.2,'tp_obelisk'],[-.2,'tp_obelisk_fallen'],[2.6,'tp_obelisk'],[1.6,'tp_obelisk_fallen']]){
   const x=Math.round(h[0]+Math.cos(a)*h[2]*.85),y=Math.round(h[1]+Math.sin(a)*h[3]*.85);aNear(n,x,y,{road:0,m:0,fit:n=='tp_obelisk'?0:1,bw:n=='tp_obelisk'?0:2})}}
 /* ===== Oásis Seco (caça): a lagoa que secou (lama rachada, no ov), palmeiras mortas e o barco encalhado ===== */
 {const h=ZA[10],og=oc.getContext('2d'),cx2=h[0]*T+8,cy2=h[1]*T+8;
  for(let Y=cy2-170;Y<cy2+170;Y++)for(let X=cx2-150;X<cx2+150;X++){const e=Math.hypot((X-cx2)/118,(Y-cy2)/140)+(vn(X,Y,24,61)-.5)*.25;if(e>1)continue;const t=TYp(X,Y);if(!t)continue;
   const v2=vor(X,Y,14,62);let c=[186,146,98];if(v2[1]<.8)c=[110,80,52];else if(v2[1]<1.6)c=[166,128,86];if(e>.9)c=[210,176,124];else if(e>.84)c=[150,116,80];if(v2[1]>=.8)c=ds5b(c[0],c[1],c[2],X,Y,1);else c=[92,62,38];og.fillStyle='rgb('+c+')';og.fillRect(X,Y,1,1)}
  aNear('tp_boat',h[0]+1,h[1]+1,{road:0,m:0,fit:1,bw:2});for(const [dx,dy] of[[-7,-8],[7,-9],[-8,7],[7,8]])aNear('tp_palm',h[0]+dx,h[1]+dy,{road:0,m:0,fit:0,bw:0})}
 /* ===== Mar de Dunas (caça): mato seco rolando e redemoinhos; o meio livre ===== */
 /* ===== caminhos de lajes quebradas (no ov) saindo da Avenida para o Templo do Sol e para o Pátio das Tumbas, a escadinha de
    lajes até o altar do sol, e o rastro de trenó do acampamento até a Pirâmide Desabada ===== */
 {const og=oc.getContext('2d'),id=og.getImageData(0,0,FW,FH),Dd=id.data,WK=(x,y)=>F[Math.floor(y/T)*W+Math.floor(x/T)];
  const slab=(x,y)=>{const row=Math.floor(y/16),off=(row&1)*8,u=(x+off)%16,v=y%16,idd=hq(Math.floor((x+off)/16),row),grain=.93+.14*hq(x,y)*hq(x+1,y>>1);
   let cc=[[200,166,114],[214,180,126],[188,154,102]][(idd*3)|0],k=grain*(.95+.1*hq(idd*99|0,3));if(u==0||v==0)cc=[136,104,68];else if(u==1||v==1)k*=1.1;else if(u==15||v==15)k*=.85;
   return ds5b(cc[0]*k,cc[1]*k,cc[2]*k,x,y,1)};
  const set=(x,y,c)=>{const o=(y*FW+x)*4;Dd[o]=c[0];Dd[o+1]=c[1];Dd[o+2]=c[2];Dd[o+3]=255};
  const lane=(pts,hw,keep)=>{for(let k=0;k<pts.length-1;k++){const [ax,ay]=pts[k],[bx,by]=pts[k+1],L=Math.hypot(bx-ax,by-ay)*T;
   for(let s2=0;s2<=L;s2++){const x0=(ax+(bx-ax)*s2/L*T/T)*T+8,y0=(ay+(by-ay)*s2/L)*T+8,X0=ax*T+8+(bx-ax)*T*s2/L,Y0=ay*T+8+(by-ay)*T*s2/L;
    for(let j=-hw;j<=hw;j++)for(let i=-hw;i<=hw;i++){const x=Math.round(X0+i),y=Math.round(Y0+j);if(x<0||y<0||x>=FW||y>=FH||!WK(x,y))continue;if(x>=71*T&&x<80*T)continue;
     if(Math.hypot(i,j)>hw-2*hq(x>>2,y>>2))continue;if(vn(x,y,22,201)>keep)continue;set(x,y,slab(x,y))}}}};
  lane([[75,68],[100,66],[118,64]],26,.68);lane([[75,62],[50,62],[44,62]],26,.68);
  /* escadinha de lajes até o altar */
  for(let y=61*T;y<69*T;y++)for(let x=122*T;x<127*T;x++)if(WK(x,y)&&!(x<122*T+3&&hq(x>>1,y>>1)<.5))set(x,y,slab(x,y));
  og.putImageData(id,0,0);
  /* rastro de trenó: dois sulcos paralelos e marcas de arrasto, saindo do acampamento até a Pirâmide Desabada (não cruza a avenida) */
  /* o caminho do trenó: o mais curto pelo chão livre (longe das paredes de areia), do acampamento até a Pirâmide Desabada, suavizado */
  const route=(()=>{const D2=new Float32Array(W*H).fill(99);{const q=[];for(let i=0;i<W*H;i++)if(!F[i]){D2[i]=0;q.push(i)}let h=0;while(h<q.length){const i=q[h++],x=i%W,y=(i/W)|0;for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(y+dy)*W+x+dx;if(x+dx<0||x+dx>=W||y+dy<0||y+dy>=H)continue;if(D2[n]>D2[i]+1){D2[n]=D2[i]+1;q.push(n)}}}}
   const st=88*W+58,en=36*W+116,cost=new Float32Array(W*H).fill(1e9),prev=new Int32Array(W*H).fill(-1);cost[st]=0;const open=[st];
   while(open.length){let bi=0;for(let k=1;k<open.length;k++)if(cost[open[k]]<cost[open[bi]])bi=k;const i=open.splice(bi,1)[0];if(i==en)break;const x=i%W,y=(i/W)|0;
    for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(!F[n])continue;
     const c=cost[i]+Math.hypot(dx,dy)*(1+3/Math.max(1,D2[n]-1));if(c<cost[n]){if(cost[n]==1e9)open.push(n);cost[n]=c;prev[n]=i}}}
   let pts=[],i=en;while(i>=0){pts.push([i%W,(i/W)|0]);i=prev[i]}pts.reverse();pts=pts.filter((p,k)=>k%3==0||k==pts.length-1);
   for(let it=0;it<3;it++){const q=[pts[0]];for(let k=0;k<pts.length-1;k++){const [ax,ay]=pts[k],[bx,by]=pts[k+1];q.push([ax*.75+bx*.25,ay*.75+by*.25],[ax*.25+bx*.75,ay*.25+by*.75])}q.push(pts[pts.length-1]);pts=q}return pts})();
  for(const pts of[route])for(let k=0;k<pts.length-1;k++){const [ax,ay]=pts[k],[bx,by]=pts[k+1],L=Math.hypot(bx-ax,by-ay)*T,ux=(bx-ax)*T/L,uy=(by-ay)*T/L,nx=-uy,ny=ux;
   for(let s2=0;s2<L;s2++){const X=ax*T+8+ux*s2,Y=ay*T+8+uy*s2;if(!WK(X,Y)||(X>=69*T&&X<81*T))continue;const fl=(x,y)=>{x|=0;y|=0;for(let j=-14;j<=3;j++)if(SOL[(y+j)*FW+x])return false;return true};
    for(const o of[-6,6]){const gx=X+nx*o,gy=Y+ny*o;if(!fl(gx,gy))continue;og.fillStyle='rgba(112,76,42,.6)';og.fillRect(gx|0,gy|0,2,2);og.fillStyle='rgba(250,226,180,.4)';og.fillRect(gx+nx*2|0,gy+ny*2|0,1,1)}
    if(((s2|0)%9)==0&&fl(X,Y)){og.fillStyle='rgba(140,100,60,.35)';og.fillRect(X+nx*-3|0,Y+ny*-3|0,6,2)}}}}
 /* braseiros acesos dos lados da Pirâmide Menor */
 for(const dx of[-5,5]){const x=PM[0]+dx,y=PM[1]+6,i=y*W+x;if(F[i]&&!S[i]){aPut('tp_brazier',x,y,{bw:0,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+6;fx.fire.push([px,py]);dark.push([px,py,100,1])}}
 /* acampamento mais completo: um segundo guindaste e pilhas de blocos esperando para ser levados */
 aNear('tp_crane',39,88,{road:1,fit:1,br:2,flip:true});
 for(const [n,x,y] of[['tp_block2',53,86],['tp_block1',54,87],['tp_block3',42,86],['tp_block1',58,92],['tp_block2',59,91]]){const i=y*W+x;if(F[i]&&!S[i])aPut(n,x,y,{bw:0,res:0,flip:hq(x,y)<.5})}
 /* ===== áreas de caça: pedras pequenas (bloqueiam) e mato seco (não bloqueia) só na beirada ===== */
 for(let k=0;k<HC.length;k++){const h=HC[k],B=(x,y)=>{const e=Math.hypot((x-h[0])/h[2],(y-h[1])/h[3]);return e>.78&&e<1.02};
  aScat(['rock_s','rock_red2','pebbles1','pebbles2'],3,410+k,B,{fit:1});aScat(['dry_bush','tumble'],4,420+k,B,{bw:0,walk:true,fit:0})}
 aScat(['dead_tree'],2,431,(x,y)=>Z[y*W+x]==11&&Math.hypot((x-106)/17,(y-100)/11)>.8,{bw:0});
 for(const k of[0,1,2,3])fx.devil.push([HC[k][0]*T,HC[k][1]*T,30+hq(k,7)*40,hq(k,8)*6.28]);fx.devil.push([75*T,80*T,40,1.2]);
 cx.drawImage(oc,0,0);
 const genD=(()=>{const [dc]=cmCv(W,H),dx=dc.getContext('2d'),id=dx.createImageData(W,H);for(let i=0;i<W*H;i++){id.data[i*4]=F[i]?255:0;id.data[i*4+1]=Math.min(255,Math.round(RDD[i]*10));id.data[i*4+2]=(M[i]&15)+Z[i]*16;id.data[i*4+3]=255}dx.putImageData(id,0,0);return dc.toDataURL('image/png')})();
 return {gen:{data:genD,ov:oc.toDataURL('image/png')},W,H,floor:fc.toDataURL('image/png'),S,ents:ents.map(e=>({x:e.x,y:e.y,z:e.z,sw:e.sw,sh:e.sh,lb:e.lb,url:e.img.toDataURL('image/png')})),fx,dark,
  zones:{names:zn,z:Z},
  /* passagem: borda sul (colunas 71-79) para a Cidade dos Mercadores (cm), chegando na borda norte dela, mesma coluna */
  portals:{trig:[{k:'edge',m:'cm',y:40,dx:0}],cells:[71,72,73,74,75,76,77,78,79].flatMap(x=>[x,H-1,0])},
  doors}}
