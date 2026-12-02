"""Gera o Interior da Grande Pirâmide (id 'gp', função pyramidInterior): a masmorra dentro da Grande Pirâmide do Planalto
   das Três Pirâmides (tp). Feito com o molde das cavernas (gera_cavernas.py), com as cores e as lajes do Templo Soterrado."""
import os
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py'), encoding='utf-8').read()
G = {'__file__': os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py')}
a = src.index('for d, pasta, arq in'); b = src.index('# ----------------------------------------------------------------'); c = src.index('for d, pasta in')
exec(src[:a], G); exec(src[b:c], G)
MOLDE, SHADER, gl, glx, HELPER = G['MOLDE'], G['SHADER'], G['gl'], G['glx'], G['HELPER']

GP = dict(
 ID='gp', MS='tp', PRE=''' /* dentro de uma pirâmide as salas são construídas: a planta é refeita em retângulos (salas e corredores retos) */
 for(let i=0;i<W*H;i++){TY[i]=3;Z[i]=0}
 const RM=(x0,y0,x1,y1,z,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){TY[y*W+x]=t;if(z>=0)Z[y*W+x]=z}};
 RM(56,90,63,119,1,2);RM(52,62,68,92,2,2);RM(6,64,38,86,3,0);RM(82,64,118,86,4,0);RM(10,24,42,44,5,0);RM(78,22,114,42,6,0);RM(50,40,70,48,7,2);RM(40,8,80,24,8,2);
 RM(38,74,52,78,-1,2);RM(68,74,82,78,-1,2);RM(22,44,26,64,-1,2);RM(96,42,100,64,-1,2);RM(58,48,62,62,-1,2);RM(42,41,50,45,-1,2);RM(70,38,78,42,-1,2);RM(58,24,62,40,-1,2);
 for(let x=0;x<W;x++)if(x<56||x>63)TY[(H-1)*W+x]=3;
 /* areia que entrou pelas frestas, nos salões de caça, mais junto das paredes */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(TY[i]!=0)continue;let dw=9;for(let d=1;d<9;d++){if(TY[i-d]==3||TY[i+d]==3||TY[i-d*W]==3||TY[i+d*W]==3){dw=d;break}}
  if(vn(x*16,y*16,50,425)+(dw<4?.25:0)>.72)TY[i]=1}''', W=160, H=120, CH=115, FN='pyramidInterior', NOME='Interior da Grande Pirâmide',
 PORTA='da entrada escura no alto da escadaria da Grande Pirâmide, no Planalto das Três Pirâmides (tp),',
 DESC='''   A masmorra dentro da Grande Pirâmide: o Corredor de Entrada desce da porta, a Galeria dos Reis sobe com as estátuas dos
   reis dos dois lados até a Antecâmara e a Câmara do Faraó, no fundo. Dos lados, QUATRO salões largos para caçar (Câmara
   das Oferendas, Salão dos Sarcófagos, Salão dos Escribas e Salão das Colunas), ligados em anel.''',
 ZN="['Interior da Grande Pirâmide','Corredor de Entrada','Galeria dos Reis','Câmara das Oferendas','Salão dos Sarcófagos','Salão dos Escribas','Salão das Colunas','Antecâmara','Câmara do Faraó']",
 HALLS="[[60,108,4,10,1,1],[60,77,8,15,2,1],[22,75,16,11,3,0],[100,75,18,11,4,0],[26,34,16,10,5,0],[96,32,18,10,6,0],[60,44,10,4,7,1],[60,16,20,8,8,1]]",
 TUN="[[60,119,60,62],[45,76,75,76],[24,44,24,64],[98,42,98,64],[42,43,50,43],[70,40,78,40],[60,48,60,16]]",
 SD=420, R0='[150,104,70]', R1='[170,124,84]', R2='[128,88,60]', R3='[184,140,96]',
 SLR='id<.33?178:id<.66?166:190', SLG='id<.33?150:id<.66?138:162', SLB='id<.33?112:id<.66?100:122',
 FR=92, FG=70, FB=50, VX='75*16+8', VY='37*16+8',
 OBJ=''' const og=oc.getContext('2d');fx.beam=[];
 const onWall=(tx,ty)=>{for(let d=0;d<=8;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!=d)continue;
   const x=tx+i,y=ty+j,k=y*W+x;if(x>2&&y>2&&x<W-3&&y<H-3&&F[k]&&!F[k-W]&&!F[k-W-1]&&!F[k-W+1]&&!S[k]&&!AUSE[k])return [x,y]}return null};
 const wtorch=(tx,ty,f)=>{const p=onWall(tx,ty);if(!p)return;const c=aPut(f?'ci_torch2':'ci_torch1',p[0],p[1],{walk:true,res:1,bw:0,dy:-12}),e=last(),x=e.x+(c.width>>1),y=e.y-c.height+9;
  fx.lamp.push([x,y]);dark.push([x,y,120,1])};
 const braz=(x,y)=>{const i=y*W+x;if(!F[i]||S[i])return;aPut('tp_brazier',x,y,{bw:0,res:0});const e=last(),px=e.x+(e.sw>>1),py=e.y-e.sh+6;fx.fire.push([px,py]);dark.push([px,py,110,1])};
 const rp=(k,a,e)=>{const h=HALLS[k];return [Math.round(h[0]+Math.cos(a)*h[2]*e),Math.round(h[1]+Math.sin(a)*h[3]*e)]};
 /* hieróglifos gastos na face das paredes (no ov): fileiras de sinais escuros na pedra, nos corredores e salões do eixo */
 for(let y=4;y<H-4;y++)for(let x=4;x<W-4;x++){const k=y*W+x;if(!F[k]||F[k-W]||Math.abs(x-60)>22||hq(x,y*5)>.7)continue;
  for(let q=0;q<3;q++){const px=x*T+2+q*5,py=y*T-12+(hq(q,x)*3|0),t=hq(x*3+q,y);og.fillStyle='rgba(70,44,26,.55)';
   if(t<.25){og.fillRect(px,py,1,5);og.fillRect(px,py,3,1)}else if(t<.5){og.fillRect(px,py+1,3,3)}else if(t<.75){og.fillRect(px+1,py,1,5);og.fillRect(px,py+2,3,1)}else{og.fillRect(px,py,3,1);og.fillRect(px,py+4,3,1);og.fillRect(px+1,py+1,1,3)}}}
 /* Corredor de Entrada: tochas na parede e areia que entrou pela porta */
 wtorch(56,100,0);wtorch(64,100,1);
 /* Galeria dos Reis: estátuas de reis e braseiros alternados encostados nas duas paredes; o meio largo e livre */
 {let k=0;for(let y=66;y<=88;y+=5){const nm=k++%2?'braz':'tp_king';for(const x of[53,67]){if(nm=='braz')braz(x,y);else{const i=y*W+x;if(F[i]&&!S[i])aPut(y==76&&x==67?'tp_king_broken':'tp_king',x,y,{bw:0,res:0,flip:x>60})}}}}
 /* Antecâmara: dois obeliscos guardando a passagem para a Câmara do Faraó */
 for(const x of[53,67]){const i=40*W+x;if(F[i]&&!S[i])aPut('tp_obelisk',x,40,{bw:0,res:0})}wtorch(54,39,0);wtorch(66,39,1);
 /* Câmara do Faraó: o altar de ouro do faraó na parede do fundo, com o raio de luz caindo nele, estátuas dos reis dos lados,
    braseiros, e moedas de ouro espalhadas no chão (no ov); o meio fica livre (pronto para um chefão) */
 {let wy=-1;for(let y=3;y<16;y++)if(F[y*W+60]&&!F[(y-1)*W+60]){wy=y;break}
  aPut('tp_altar',60,wy+2,{bw:2,br:2,res:1});fx.beam.push([60*T+8,(wy+1)*T]);dark.push([60*T+8,wy*T,130,.85]);
  for(const [x,f] of[[54,false],[66,true]])aNear('tp_king',x,wy+2,{bw:0,road:0,m:0,fit:0,flip:f});
  braz(47,wy+4);braz(73,wy+4);wtorch(44,wy+1,0);wtorch(76,wy+1,1);
  for(let k=0;k<40;k++){const x=(48+hq(k,421)*24)*T,y=(wy+4+hq(k,422)*7)*T;if(!F[Math.floor(y/T)*W+Math.floor(x/T)])continue;og.fillStyle=hq(k,423)<.5?'#e8c040':'#b08820';og.fillRect(x|0,y|0,3,2);og.fillStyle='#fff0a0';og.fillRect(x|0,y|0,1,1)}}
 /* 4 salões de caça (2 a 5): o meio livre; tochas no alto e um tema na beirada */
 for(let k=2;k<=5;k++){const h=HALLS[k];wtorch(Math.round(h[0]-h[2]*.55),Math.round(h[1]-h[3]*.75),0);wtorch(Math.round(h[0]+h[2]*.55),Math.round(h[1]-h[3]*.75),1)}
 /* Câmara das Oferendas: jarros de oferenda e um obelisco tombado na beirada */
 for(const [n,a] of[['jar',-2.6],['jar',-2.3],['jar_broken',-2.0],['jar',2.4],['jar',2.7],['tp_obelisk_fallen',.6]])aNear(n,...rp(2,a,.86),{road:2.5,m:0,fit:n=='jar'||n=='jar_broken'?0:1,bw:n.startsWith('jar')?0:2});
 /* Salão dos Sarcófagos: nichos funerários escavados na parede do fundo e estátuas quebradas */
 for(const a of[-2.2,-1.57,-.9]){const [x,y0]=rp(3,a,.95);let y=y0;while(y<HALLS[3][1]&&!F[y*W+x])y++;if(y<HALLS[3][1]){aPut('tp_tomb',x,y+1,{walk:true,res:1,bw:0});for(let i=-2;i<=2;i++)S[(y+1)*W+x+i]=1}}
 aNear('tp_king_broken',...rp(3,2.6,.86),{road:2.5,m:0,fit:0,bw:0});aNear('tp_king_broken',...rp(3,.5,.86),{road:2.5,m:0,fit:0,bw:0,flip:true});
 /* Salão dos Escribas: obeliscos com hieróglifos e jarros na beirada */
 for(const [n,a] of[['tp_obelisk',-2.4],['tp_obelisk',-.8],['jar',2.6],['jar_broken',2.9],['tp_obelisk',.4]])aNear(n,...rp(4,a,.86),{road:2.5,m:0,fit:0,bw:0});
 /* Salão das Colunas: colunas inteiras e quebradas na beirada, e blocos caídos do teto */
 for(const [n,a] of[['tp_column',-2.6],['tp_column_broken',-2.1],['tp_column',-1.6],['tp_column',-1.0],['tp_column_broken',-.5],['tp_column',2.5],['tp_block2',.6],['tp_block1',1.2]])aNear(n,...rp(5,a,.88),{road:2.5,m:0,fit:0,bw:0});''')

d = dict(GP); d['HELPER'] = HELPER
pasta = 'Mapa_InteriorPiramide'
os.makedirs(os.path.join(RAIZ, 'mapas', pasta), exist_ok=True)
open(os.path.join(RAIZ, 'mapas', pasta, 'interior_piramide.js'), 'w', encoding='utf-8').write(MOLDE % d)
e = dict(GP)
for k in ('R0', 'R1', 'R2', 'R3'): e[k] = gl(GP[k])
for k in ('SLR', 'SLG', 'SLB'): e[k] = glx(GP[k])
open(os.path.join(RAIZ, 'mapas', pasta, 'gp_floor.gdshader'), 'w', encoding='utf-8').write(SHADER % e)
print('gerado', pasta)
