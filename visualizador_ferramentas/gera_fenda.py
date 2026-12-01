"""Gera o mapa da Fenda Profunda (id 'fp', função deepRift) a partir do molde das cavernas
   (visualizador_ferramentas/gera_cavernas.py: mesmo pintor e mesmo shader; mudam as cores — rocha cinza-azulada —, a planta
   e os objetos). Não regera os outros mapas do molde."""
import os
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py'), encoding='utf-8').read()
G = {'__file__': os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py')}
a = src.index('for d, pasta, arq in'); b = src.index('# ----------------------------------------------------------------'); c = src.index('for d, pasta in')
exec(src[:a], G); exec(src[b:c], G)
MOLDE, SHADER, gl, glx, HELPER = G['MOLDE'], G['SHADER'], G['gl'], G['glx'], G['HELPER']

FENDA = dict(
 ID='fp', MS='ge', PRE='', W=160, H=120, CH=115, FN='deepRift', NOME='Fenda Profunda',
 PORTA='do fundo da fenda secreta da Câmara Funda, nas Grutas Esquecidas (ge),',
 DESC='''   Um abismo de rocha cinza-azulada, muito abaixo das Grutas Esquecidas, aonde ninguém chegou: a Descida (o pé da fenda), o
   Salão da Descida, CINCO salões largos para caçar (Floresta de Pedra, Salão de Cristal, Salão das Agulhas, Salão Azul e
   Salão do Eco Fundo) e, no fundo, o Coração do Abismo: a arena do chefão, com o cristal gigante e o portal apagado na parede do fundo.''',
 ZN="['Fenda Profunda','A Descida','Salão da Descida','Floresta de Pedra','Salão de Cristal','Salão das Agulhas','Salão Azul','Salão do Eco Fundo','Coração do Abismo']",
 HALLS="[[60,110,9,6,1,0],[60,86,15,8,2,0],[22,72,17,14,3,0],[104,78,21,14,4,0],[30,32,19,14,5,0],[96,36,20,13,6,0],[140,62,15,20,7,0],[63,15,21,10,8,0]]",
 TUN="[[60,116,60,110,4],[60,110,60,86,4],[60,86,22,72,4],[60,86,104,78,4],[22,72,30,32,4],[104,78,96,36,4],[30,32,96,36,4],[104,78,140,62,4],[96,36,140,62,4],[62,36,63,15,4]]",
 SD=330, R0='[84,90,104]', R1='[102,108,122]', R2='[70,74,88]', R3='[120,126,140]',
 SLR='0', SLG='0', SLB='0', FR=74, FG=70, FB=72, VX='92*16+8', VY='6*16+8',
 OBJ=''' const og=oc.getContext('2d');fx.drop=[];fx.crystal=[];fx.glint=[];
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
  for(const [x,f] of[[47,0],[55,0],[71,1],[79,1]])wtorch(x,wy+2,f)}''')

d = dict(FENDA); d['HELPER'] = HELPER
pasta = 'Mapa_FendaProfunda'
os.makedirs(os.path.join(RAIZ, 'mapas', pasta), exist_ok=True)
open(os.path.join(RAIZ, 'mapas', pasta, 'fenda_profunda.js'), 'w', encoding='utf-8').write(MOLDE % d)
e = dict(FENDA)
for k in ('R0', 'R1', 'R2', 'R3'): e[k] = gl(FENDA[k])
for k in ('SLR', 'SLG', 'SLB'): e[k] = glx(FENDA[k])
open(os.path.join(RAIZ, 'mapas', pasta, 'fp_floor.gdshader'), 'w', encoding='utf-8').write(SHADER % e)
print('gerado', pasta)
