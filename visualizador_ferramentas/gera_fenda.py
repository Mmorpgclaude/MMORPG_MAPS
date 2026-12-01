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
   Salão do Eco Fundo) e, no fundo, o Coração do Abismo, um anel de obeliscos em volta de um cristal gigante.''',
 ZN="['Fenda Profunda','A Descida','Salão da Descida','Floresta de Pedra','Salão de Cristal','Salão das Agulhas','Salão Azul','Salão do Eco Fundo','Coração do Abismo']",
 HALLS="[[60,110,9,6,1,0],[60,86,15,8,2,0],[22,72,17,14,3,0],[104,78,21,14,4,0],[30,32,19,14,5,0],[96,36,20,13,6,0],[140,62,15,20,7,0],[62,10,15,6,8,0]]",
 TUN="[[60,116,60,110,4],[60,110,60,86,4],[60,86,22,72,4],[60,86,104,78,4],[22,72,30,32,4],[104,78,96,36,4],[30,32,96,36,4],[104,78,140,62,4],[96,36,140,62,4],[62,36,62,10,3.4]]",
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
 /* Salão Azul: veios de cristal azul brotando da face das paredes (no ov) e alguns cristais médios */
 {const h=HALLS[5];for(let y=h[1]-h[3]-2;y<=h[1]+h[3]+2;y++)for(let x=h[0]-h[2]-2;x<=h[0]+h[2]+2;x++){const k=y*W+x;if(!F[k]||F[k-W]||hq(x,y*7)>.5)continue;const bx=x*T+8,by=y*T-2;
   for(let q=0;q<4;q++){const ang=-1.57+(hq(q,x+y)-.5)*1.3,L=9+hq(q*3,x)*14,w=2+(hq(q,y)*3|0),ox=(hq(q*5,x*3)-.5)*12;for(let s2=0;s2<L;s2++){const px=bx+ox+Math.cos(ang)*s2,py=by+Math.sin(ang)*s2,ww=w*(1-s2/L*.6);
    for(let d=-ww;d<=ww;d++){og.fillStyle=d<-ww+1?'rgb(30,60,90)':d<0?'rgb(110,200,230)':'rgb(60,130,180)';og.fillRect(px+d|0,py|0,1,1)}}}fx.crystal.push([bx,by-6,hq(x,y)*6.28]);dark.push([bx,by-6,60,.6])}
  for(const a of[-2.2,-.9,.6,2.4]){const [x,y]=rp(5,a,.86);cry('ge_crystal_m',x,y)}}
 /* Salão do Eco Fundo: um poço de água escura num canto (bloqueia) com o reflexo das tochas, e estalagmites em volta */
 {const cx=146,cy=74,RX=5,RY=3;for(let y=cy-4;y<=cy+4;y++)for(let x=cx-7;x<=cx+7;x++)if(F[y*W+x]&&Math.hypot((x+.5-cx)/RX,(y+.5-cy)/RY)<1)S[y*W+x]=1;
  for(let Y=(cy-4)*T;Y<(cy+5)*T;Y++)for(let X=(cx-7)*T;X<(cx+8)*T;X++){const e=Math.hypot((X/T-cx)/(RX+.4),(Y/T-cy)/(RY+.4))+(vn(X,Y,20,351)-.5)*.12;if(e>1||!F[Math.floor(Y/T)*W+Math.floor(X/T)])continue;
   let c=e>.9?[80,82,90]:e>.82?[70,96,106]:[16+18*(1-e),34+24*(1-e),46+30*(1-e)];if(e<.82&&Math.sin(X*.2+Y*.6+vn(X,Y,30,352)*6)>.93)c=[90,130,146];og.fillStyle='rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';og.fillRect(X,Y,1,1)}
  for(let k=0;k<6;k++)fx.drop.push([(cx+(hq(k,353)-.5)*7)*T,(cy+(hq(k,354)-.5)*3)*T,hq(k,355)*7]);for(let k=0;k<14;k++)fx.glint.push([(cx-3+hq(k,356)*6)*T,(cy-1.5+hq(k,357)*3)*T,hq(k,358)*6.28]);
  aRes(cx-8,cy-5,cx+8,cy+5);for(const [n,x,y] of[['fp_stalag2',139,72],['fp_stalag1',152,71],['fp_stalag3',141,79]]){const i=y*W+x;if(F[i]&&!S[i])aPut(n,x,y,{bw:0,res:0})}}
 /* Coração do Abismo: um anel de obeliscos em volta de um cristal gigante (dois cristais grandes juntos), com luz azul */
 {const cx=62,cy=10;cry('ge_crystal_l',cx-1,cy,{road:0,fit:0});cry('ge_crystal_l',cx+1,cy+1,{road:0,fit:0});dark.push([cx*T+8,cy*T,150,.9]);
  for(const [n,dx,dy] of[['ge_obelisk1',-9,-1],['ge_obelisk2',9,-1],['ge_obelisk3',-6,3],['ge_obelisk1',6,3]])aNear(n,cx+dx,cy+dy,{road:0,m:0,fit:0,bw:0});
  strips(7);wtorch(50,6,0);wtorch(74,6,1)}''')

d = dict(FENDA); d['HELPER'] = HELPER
pasta = 'Mapa_FendaProfunda'
os.makedirs(os.path.join(RAIZ, 'mapas', pasta), exist_ok=True)
open(os.path.join(RAIZ, 'mapas', pasta, 'fenda_profunda.js'), 'w', encoding='utf-8').write(MOLDE % d)
e = dict(FENDA)
for k in ('R0', 'R1', 'R2', 'R3'): e[k] = gl(FENDA[k])
for k in ('SLR', 'SLG', 'SLB'): e[k] = glx(FENDA[k])
open(os.path.join(RAIZ, 'mapas', pasta, 'fp_floor.gdshader'), 'w', encoding='utf-8').write(SHADER % e)
print('gerado', pasta)
