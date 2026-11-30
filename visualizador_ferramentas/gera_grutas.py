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
 ID='ge', MS='ci', PRE='', W=160, H=120, CH=115, FN='forgottenGrottoes', NOME='Grutas Esquecidas',
 PORTA='da boca da gruta, no fundo da parede desabada da Câmara das Comportas, nas Cisternas da Cidade (ci),',
 DESC='''   Grutas naturais atrás da parede desabada das Cisternas da Cidade: ninguém passava por aqui havia séculos. Rocha de
   terra escura, raízes grossas descendo do teto, a Entrada com o acampamento de quem abriu a passagem, o Corredor das
   Raízes, CINCO salões largos para caçar (Salão do Eco, Salão Oeste, Grande Gruta, Salão das Estalactites e Salão do
   Sudeste) e, no fundo, a Câmara Funda, com luz entrando por uma fenda do teto.''',
 ZN="['Grutas Esquecidas','Entrada das Grutas','Corredor das Raízes','Salão do Eco','Salão Oeste','Grande Gruta','Salão das Estalactites','Salão do Sudeste','Câmara Funda']",
 HALLS="[[60,110,10,6,1,0],[46,86,16,8,2,0],[102,84,20,13,3,0],[22,52,17,15,4,0],[70,50,22,14,5,0],[130,42,20,15,6,0],[134,98,18,12,7,0],[70,14,14,7,8,0]]",
 TUN="[[60,116,60,110,4],[60,110,46,86,4],[46,86,102,84,4],[46,86,22,52,4],[22,52,70,50,4],[102,84,70,50,4],[70,50,130,42,4],[102,84,134,98,4],[130,42,134,98,4],[70,50,70,14,3.4]]",
 SD=260, R0='[110,82,62]', R1='[128,96,70]', R2='[92,68,52]', R3='[146,112,82]',
 SLR='0', SLG='0', SLB='0', FR=82, FG=62, FB=48, VX='130*16+8', VY='28*16+8',
 OBJ=''' /* tocha e raízes presas na face da parede de cima: no tile de chão mais perto com rocha logo acima (não bloqueiam) */
 const onWall=(tx,ty)=>{for(let d=0;d<=8;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!=d)continue;
   const x=tx+i,y=ty+j,k=y*W+x;if(x>2&&y>2&&x<W-3&&y<H-3&&F[k]&&!F[k-W]&&!F[k-W-1]&&!F[k-W+1]&&!S[k]&&!AUSE[k])return [x,y]}return null};
 const wtorch=(tx,ty,f)=>{const p=onWall(tx,ty);if(!p)return;const c=aPut(f?'ci_torch2':'ci_torch1',p[0],p[1],{walk:true,res:1,bw:0,dy:-12}),e=last(),x=e.x+(c.width>>1),y=e.y-c.height+9;
  fx.lamp.push([x,y]);dark.push([x,y,120,1])};
 const roots=(tx,ty,n)=>{const p=onWall(tx,ty);if(p)aPut(n,p[0],p[1],{walk:true,res:1,bw:0,dy:-10})};
 /* Entrada: o acampamento de quem abriu a passagem (fogueira, baú, saco de dormir, picareta) */
 fire(55,110);aNear('ci_chest',52,108,{road:1,bw:0,m:0});aNear('ci_bedroll',58,113,{road:1,bw:0,fit:0});aNear('ci_pickaxe',66,107,{road:1,bw:0,fit:0});
 /* Corredor das Raízes: raízes grossas descendo das paredes dos dois lados */
 for(const [x,n] of[[36,'ci_roots'],[44,'ci_roots_s'],[52,'ci_roots'],[60,'ci_roots_s']])roots(x,79,n);wtorch(40,80,0);wtorch(56,80,1);
 /* 5 salões de caça (2 a 6): meio vazio; formações de rocha só coladas na parede, raízes e duas tochas no alto de cada um */
 for(let k=2;k<=6;k++){const h=HALLS[k];
  aScat(['gr_rock_m','gr_rock_tall'],3,600+k*10,(x,y)=>{const e=Math.hypot((x-h[0])/h[2],(y-h[1])/h[3]);return e>.74&&e<.98},{fit:0,br:1,road:0});
  wtorch(Math.round(h[0]-h[2]*.55),Math.round(h[1]-h[3]*.7),0);wtorch(Math.round(h[0]+h[2]*.55),Math.round(h[1]-h[3]*.7),1);
  roots(Math.round(h[0]+(k%2?-.15:.15)*h[2]),Math.round(h[1]-h[3]*.95),k%2?'ci_roots':'ci_roots_s')}
 /* Câmara Funda: luz entrando por uma fenda do teto, raízes enormes e uma tocha de cada lado */
 fx.beam=[[70*T+8,15*T]];dark.push([70*T+8,13*T,130,.8]);roots(64,8,'ci_roots');roots(76,8,'ci_roots');wtorch(60,9,0);wtorch(80,9,1);''')

d = dict(GRUTAS); d['HELPER'] = HELPER
pasta = 'Mapa_GrutasEsquecidas'
os.makedirs(os.path.join(RAIZ, 'mapas', pasta), exist_ok=True)
open(os.path.join(RAIZ, 'mapas', pasta, 'grutas_esquecidas.js'), 'w', encoding='utf-8').write(MOLDE % d)
e = dict(GRUTAS)
for k in ('R0', 'R1', 'R2', 'R3'): e[k] = gl(GRUTAS[k])
for k in ('SLR', 'SLG', 'SLB'): e[k] = glx(GRUTAS[k])
open(os.path.join(RAIZ, 'mapas', pasta, 'ge_floor.gdshader'), 'w', encoding='utf-8').write(SHADER % e)
print('gerado', pasta)
