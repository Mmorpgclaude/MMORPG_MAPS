"""Gera o Santuário do Guardião (id 'sg', função guardianSanctum): a área só do chefão, atrás do portal antigo do Coração do
   Abismo, na Fenda Profunda (fp). Feito com o molde das cavernas (gera_cavernas.py), com as cores da Fenda."""
import os
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py'), encoding='utf-8').read()
G = {'__file__': os.path.join(RAIZ, 'visualizador_ferramentas', 'gera_cavernas.py')}
a = src.index('for d, pasta, arq in'); b = src.index('# ----------------------------------------------------------------'); c = src.index('for d, pasta in')
exec(src[:a], G); exec(src[b:c], G)
MOLDE, SHADER, gl, glx, HELPER = G['MOLDE'], G['SHADER'], G['gl'], G['glx'], G['HELPER']

SG = dict(
 ID='sg', MS='fp', PRE='', W=120, H=72, CH=66, FN='guardianSanctum', NOME='Santuário do Guardião',
 PORTA='do portal antigo da parede do fundo do Coração do Abismo, na Fenda Profunda (fp),',
 DESC='''   A área só do chefão: atrás do portal antigo do Coração do Abismo, um corredor curto (o Limiar) leva a uma arena redonda,
   o Santuário, com o grande selo no chão, o cristal gigante na parede do fundo e um anel de pedras com símbolos e pilares de
   cristal na beirada. O meio é livre para a luta. A saída é pelo Limiar, de volta ao Coração do Abismo.''',
 ZN="['Santuário do Guardião','O Limiar','Santuário']",
 HALLS="[[60,64,5,4,1,0],[60,30,26,19,2,0]]",
 TUN="[[60,70,60,64,3.4],[60,64,60,46,3.4]]",
 SD=370, R0='[84,90,104]', R1='[102,108,122]', R2='[70,74,88]', R3='[120,126,140]',
 SLR='0', SLG='0', SLB='0', FR=74, FG=70, FB=72, VX='63*16+8', VY='7*16+8',
 OBJ=''' const og=oc.getContext('2d');fx.crystal=[];fx.rays=[];fx.mist=[];fx.float=[];
 const onWall=(tx,ty)=>{for(let d=0;d<=8;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!=d)continue;
   const x=tx+i,y=ty+j,k=y*W+x;if(x>2&&y>2&&x<W-3&&y<H-3&&F[k]&&!F[k-W]&&!F[k-W-1]&&!F[k-W+1]&&!S[k]&&!AUSE[k])return [x,y]}return null};
 const wtorch=(tx,ty,f)=>{const p=onWall(tx,ty);if(!p)return;const c=aPut(f?'ci_torch2':'ci_torch1',p[0],p[1],{walk:true,res:1,bw:0,dy:-12}),e=last(),x=e.x+(c.width>>1),y=e.y-c.height+9;
  fx.lamp.push([x,y]);dark.push([x,y,120,1])};
 const h=HALLS[1],cx=h[0],cy=h[1];
 /* o Limiar: duas pedras com símbolos guardando a entrada da arena e névoa no chão */
 aPut('fp_rune1',57,50,{bw:0,res:0});aPut('fp_rune3',63,50,{bw:0,res:0});for(let k=0;k<4;k++)fx.mist.push([(57+k*2)*T,(56+k*2)*T,k*1.7]);wtorch(56,61,0);wtorch(64,61,1);
 /* o grande selo no meio da arena (anda-se por cima): é onde o chefão nasce */
 {const sx=cx*T+8,sy=(cy+2)*T+8;for(let Y=sy-150;Y<=sy+150;Y++)for(let X=sx-260;X<=sx+260;X++){const tx=Math.floor(X/T),ty=Math.floor(Y/T);if(!F[ty*W+tx])continue;
   const u=(X-sx)/1.7,v=(Y-sy),r2=Math.hypot(u,v),an=Math.atan2(v,u),fr=((an/6.283*24)%1+1)%1;let a=0;
   if(Math.abs(r2-140)<1.5||Math.abs(r2-128)<1)a=.55;else if(r2>128&&r2<140&&Math.abs(fr-.5)<.05)a=.5;
   else if(Math.abs(r2-90)<1.1)a=.45;else if(r2<90){for(let k=0;k<6;k++){const t=k/6*6.283+.5236,px=Math.cos(t)*90,py=Math.sin(t)*90,qx=Math.cos(t+2.094)*90,qy=Math.sin(t+2.094)*90;
     const dx=qx-px,dy=qy-py,L2=dx*dx+dy*dy,t2=Math.max(0,Math.min(1,((u-px)*dx+(v-py)*dy)/L2));if(Math.hypot(u-px-t2*dx,v-py-t2*dy)<1){a=.4;break}}}
   if(Math.abs(r2-28)<1.1)a=.55;if(a&&vn(X,Y,24,371)>.74)a*=.35;if(a){og.fillStyle='rgba(90,170,220,'+a+')';og.fillRect(X,Y,1,1)}}
  dark.push([sx,sy,160,.6])}
 /* a parede do fundo: o cristal gigante, pedras flutuantes e raios de luz */
 {let wy=-1;for(let y=2;y<cy;y++)if(F[y*W+cx]&&!F[(y-1)*W+cx]){wy=y;break}
  const gc=aPut('fp_giant',cx,wy+3,{bw:2,br:2,res:1}),E=last(),gx=E.x+(gc.width>>1),gy=E.y-gc.height*.5;fx.crystal.push([gx,gy,0]);dark.push([gx,gy,190,1]);fx.rays.push([gx,gy]);
  for(const [n,dx,dy,ph] of[['fp_float1',-6,1,0],['fp_float2',6,0,1.6],['fp_float3',-7,5,3.1],['fp_float4',7,4,4.4],['fp_float2',-3,-1,2.2],['fp_float1',3,-1,5.1]])fx.float.push([(cx+dx)*T+8,(wy+3+dy)*T,{'$i':n},ph]);
  var FXIMG={};for(const n of['fp_float1','fp_float2','fp_float3','fp_float4']){const c=mk(ART[n].width,ART[n].height);c.getContext('2d').drawImage(ART[n],0,0);FXIMG[n]=c.toDataURL('image/png')}}
 /* a beirada da arena: pedras com símbolos e pilares de cristal alternados em volta (menos na entrada, ao sul) e tochas */
 {const ring=['fp_rune1','fp_pillar','fp_rune3','fp_pillar','fp_rune2','fp_pillar'];let n=0;
  for(let k=0;k<16;k++){const a=-Math.PI/2+(k+.5)/16*6.283;if(Math.sin(a)>.78)continue;if(Math.abs(Math.cos(a))<.3&&Math.sin(a)<0)continue;
   const x=Math.round(cx+Math.cos(a)*h[2]*.86),y=Math.round(cy+Math.sin(a)*h[3]*.86),i=y*W+x;if(!F[i]||S[i])continue;const nm=ring[n++%ring.length],c=aPut(nm,x,y,{bw:0,res:0});
   if(nm=='fp_pillar'){const E=last();fx.crystal.push([E.x+(c.width>>1),E.y-c.height*.55,hq(x,y)*6.28]);dark.push([E.x+(c.width>>1),E.y-c.height*.55,90,.85])}}}
 for(const [x,f] of[[44,0],[52,0],[68,1],[76,1]])wtorch(x,13,f);
 for(let k=0;k<8;k++)fx.mist.push([(cx-20+hq(k,372)*40)*T,(cy+8+hq(k,373)*6)*T,hq(k,374)*6.28]);''')

d = dict(SG); d['HELPER'] = HELPER
pasta = 'Mapa_SantuarioGuardiao'
os.makedirs(os.path.join(RAIZ, 'mapas', pasta), exist_ok=True)
open(os.path.join(RAIZ, 'mapas', pasta, 'santuario_guardiao.js'), 'w', encoding='utf-8').write(MOLDE % d)
e = dict(SG)
for k in ('R0', 'R1', 'R2', 'R3'): e[k] = gl(SG[k])
for k in ('SLR', 'SLG', 'SLB'): e[k] = glx(SG[k])
open(os.path.join(RAIZ, 'mapas', pasta, 'sg_floor.gdshader'), 'w', encoding='utf-8').write(SHADER % e)
print('gerado', pasta)
