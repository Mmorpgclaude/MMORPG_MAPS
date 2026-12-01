"""Gera o mapa das Grutas Esquecidas (id 'ge', função forgottenGrottoes) a partir do molde das cavernas
   (visualizador_ferramentas/gera_cavernas.py: mesmo pintor e mesmo shader, só mudam as cores, a planta e os objetos).
   Não regera os outros mapas do molde."""
import os
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py'), encoding='utf-8').read()
G = {'__file__': os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py')}
a = src.index('for d, pasta, arq in'); b = src.index('# ----------------------------------------------------------------'); c = src.index('for d, pasta in')
exec(src[:a], G); exec(src[b:c], G)
MOLDE, SHADER, gl, glx, HELPER = G['MOLDE'], G['SHADER'], G['gl'], G['glx'], G['HELPER']

GRUTAS = dict(
 ID='ge', MS='ci', PRE=''' /* Salão Oeste: o teto desabou no canto noroeste — um monte de areia (tipo 1) em volta de (13, 44) */
 for(let y=36;y<=52;y++)for(let x=4;x<=24;x++){const i=y*W+x;if(TY[i]!=3&&Math.hypot((x-13)/7,(y-44)/5)+(vn(x*16,y*16,30,271)-.5)*.5<1)TY[i]=1}''', W=160, H=120, CH=115, FN='forgottenGrottoes', NOME='Grutas Esquecidas',
 PORTA='da parede quebrada da Câmara das Comportas, nas Cisternas da Cidade (ci),',
 DESC='''   Grutas naturais atrás da parede desabada das Cisternas da Cidade: ninguém passava por aqui havia séculos. Rocha de
   terra escura, raízes grossas descendo do teto, a Entrada com o acampamento de quem abriu a passagem, o Corredor
   Estreito, CINCO salões largos para caçar (Salão do Eco, Salão Oeste, Grande Gruta, Salão das Estalactites e Salão do
   Sudeste) e, no fundo, a Câmara Funda, com luz entrando por uma fenda do teto.''',
 ZN="['Grutas Esquecidas','Entrada das Grutas','Corredor Estreito','Salão do Eco','Salão Oeste','Grande Gruta','Salão das Estalactites','Salão do Sudeste','Câmara Funda']",
 HALLS="[[60,110,10,6,1,0],[46,86,16,8,2,0],[102,84,20,13,3,0],[22,52,17,15,4,0],[70,50,22,14,5,0],[130,42,20,15,6,0],[134,98,18,12,7,0],[70,14,14,7,8,0]]",
 TUN="[[60,116,60,110,4],[60,110,46,86,4],[46,86,102,84,4],[46,86,22,52,4],[22,52,70,50,4],[102,84,70,50,4],[70,50,130,42,4],[102,84,134,98,4],[130,42,134,98,4],[70,50,70,14,3.4]]",
 SD=260, R0='[110,82,62]', R1='[128,96,70]', R2='[92,68,52]', R3='[146,112,82]',
 SLR='0', SLG='0', SLB='0', FR=82, FG=62, FB=48, VX='130*16+8', VY='31*16+8',
 OBJ=''' /* tocha presa na face da parede de cima: no tile de chão mais perto com rocha logo acima (não bloqueiam) */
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
  if(k!=3&&k!=5)aScat(['gr_rock_m','gr_rock_tall'],3,600+k*10,   /* Salão Oeste e Estalactites sem rochas (pedido do Ricardo) */(x,y)=>{const e=Math.hypot((x-h[0])/h[2],(y-h[1])/h[3]);return e>.74&&e<.98},{fit:0,br:1,road:0});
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
 {const h=HALLS[5];for(let y=h[1]-h[3]-2;y<=h[1]+h[3]+2;y++)for(let x=h[0]-h[2]-2;x<=h[0]+h[2]+2;x++){const k=y*W+x;if(!F[k]||F[k-W])continue;
   for(let q=0;q<2;q++){if(hq(x*3+q,y*5)>.7)continue;const cx=x*T+3+q*8+(hq(q,x)*4|0),top=y*T-16,L=16+hq(x+q,y*3)*22,w=3+hq(q*7,x+y)*3;
    for(let s2=0;s2<L;s2++){const ww=w*(1-s2/L);for(let d=-ww;d<=ww;d++){const c=d<-ww+1?[150,118,90]:d<ww-1?[108,82,62]:[58,42,32];
     og.fillStyle='rgb('+c+')';og.fillRect(cx+d|0,top+s2,1,1)}}og.fillStyle='rgba(180,220,230,.8)';og.fillRect(cx,top+L|0,1,1)}}
  for(const [dx,dy] of fx.drop.filter(P=>Math.abs(P[0]/T-h[0])<h[2]&&Math.abs(P[1]/T-h[1])<h[3])){const rx=12+hq(dx,dy)*8,ry=rx*.45;
   for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const e=(i*i)/(rx*rx)+(j*j)/(ry*ry);if(e>1)continue;og.fillStyle=e>.75?'rgba(40,30,22,.55)':'rgba(30,46,50,.85)';og.fillRect(dx+i|0,dy+j|0,1,1)}
   og.fillStyle='rgba(170,210,215,.55)';og.fillRect(dx-rx*.4|0,dy-ry*.3|0,rx*.5|0,1)}}
 /* Salão Oeste: marcas de escavação na face da parede perto do desabamento (buracos de picareta) e escoras de madeira,
    uma inteira e uma quebrada caída (no ov, sobre a rocha; não bloqueiam) */
 {for(let y=34;y<=52;y++)for(let x=4;x<=26;x++){const k=y*W+x;if(!F[k]||F[k-W]||hq(x,y*9)>.55)continue;
   for(let q=0;q<3;q++){const px=x*T+2+(hq(q,x*5)*12|0),py=y*T-12+(hq(q*3,y)*8|0);og.fillStyle='rgb(26,16,10)';og.fillRect(px,py,6,4);og.fillRect(px+1,py-1,4,1);og.fillStyle='rgb(160,124,92)';og.fillRect(px,py+4,6,1)}}
  const beam=(x0,y0,x1,y1,w)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0));for(let s2=0;s2<=n;s2++){const x=x0+(x1-x0)*s2/n,y=y0+(y1-y0)*s2/n;
   og.fillStyle='rgb(46,30,18)';og.fillRect(x-w/2-1|0,y|0,w+2,1);og.fillStyle='rgb(118,80,48)';og.fillRect(x-w/2|0,y|0,w-1,1);og.fillStyle='rgb(150,106,66)';og.fillRect(x-w/2|0,y|0,1,1)}};
  const wallRow=x=>{for(let y=34;y<56;y++)if(F[y*W+x]&&!F[(y-1)*W+x])return y;return -1};
  for(const x of[9,17]){const r0=wallRow(x);if(r0<0)continue;const X=x*T+8,Y=r0*T;
   if(x==9){beam(X-16,Y-36,X-16,Y+6,6);beam(X+16,Y-36,X+16,Y+6,6);for(let i=-20;i<=20;i++){og.fillStyle=i==-20||i==20?'rgb(46,30,18)':'rgb(118,80,48)';og.fillRect(X+i,Y-40,1,7);og.fillStyle='rgb(46,30,18)';og.fillRect(X+i,Y-41,1,1);og.fillRect(X+i,Y-33,1,1)}}
   else{beam(X-14,Y-34,X-14,Y+6,6);beam(X,Y+10,X+30,Y+18,6)}}}
 /* Corredor Estreito: pegadas na areia saindo da Entrada para dentro das grutas (no ov) */
 {const P=[[60,113],[60,106],[52,94],[46,88],[38,84],[30,72],[24,60]];let side=0;
  for(let k=0;k<P.length-1;k++){const [ax,ay]=P[k],[bx,by]=P[k+1],n=Math.ceil(Math.hypot(bx-ax,by-ay)*16/11);for(let s2=0;s2<n;s2++){const x=(ax+(bx-ax)*s2/n)*T+8,y=(ay+(by-ay)*s2/n)*T+8;
   const dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy),nx=-dy/L*4*(side?1:-1),ny=dx/L*4*(side?1:-1);side^=1;const X=x+nx|0,Y=y+ny|0;if(!F[Math.floor(Y/T)*W+Math.floor(X/T)])continue;
   og.fillStyle='rgba(54,36,22,.6)';og.fillRect(X-1,Y-2,3,5);og.fillRect(X-2,Y-5,4,2)}}}
 /* Câmara Funda: uma estátua antiga quebrada (a cabeça caída) debaixo do feixe de luz */
 aNear('gr_statue_head',70,11,{fit:2,br:2,road:0,m:0});''')

d = dict(GRUTAS); d['HELPER'] = HELPER
pasta = 'Mapa_GrutasEsquecidas'
os.makedirs(os.path.join(RAIZ, 'mapas', pasta), exist_ok=True)
open(os.path.join(RAIZ, 'mapas', pasta, 'grutas_esquecidas.js'), 'w', encoding='utf-8').write(MOLDE % d)
e = dict(GRUTAS)
for k in ('R0', 'R1', 'R2', 'R3'): e[k] = gl(GRUTAS[k])
for k in ('SLR', 'SLG', 'SLB'): e[k] = glx(GRUTAS[k])
open(os.path.join(RAIZ, 'mapas', pasta, 'ge_floor.gdshader'), 'w', encoding='utf-8').write(SHADER % e)
print('gerado', pasta)
