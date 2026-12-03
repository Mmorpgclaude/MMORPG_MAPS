# mesa de embalsamar: corpo de pedra da tb_table (frente e pés) + tampo redesenhado + linho, rolos de faixas, copo e caixinha
from PIL import Image
import random, sys
src=Image.open(sys.argv[1]).convert('RGBA'); S=src.load()
W,H=src.size; o=Image.new('RGBA',(W,H),(0,0,0,0)); P=o.load()
for y in range(34,H):
  for x in range(W): P[x,y]=S[x,y]
R=random.Random(7)
def h(x,y): return ((x*374761393+y*668265263)^(x*y*31))%1000/1000
xl=lambda y:11-(y-11)*11/22; xr=lambda y:91+(y-11)*0.25
for y in range(11,34):
  a,b=int(round(xl(y))),int(round(xr(y)))
  for x in range(a,b+1):
    t=.86+.16*h(x,y)+.06*h(x//3,y//2)
    if y>=31: c=(223,174,112) if y<33 else (124,86,44)
    else:
      k=(y-11)/20; c=(int(176+36*k),int(126+32*k),int(72+22*k))
      if h(x//4,y//3)<.12: c=(150,106,60)
      # juntas das lajes do tampo, inclinadas
      u=(x-(y-11)*0.5)%30
      if u<1: c=(150,104,58)
      if y==30: c=(150,104,58)
      if y==12: c=(200,150,92)
    if x==a or x==b or y==11: c=(54,35,19); t=1
    P[x,y]=tuple(int(min(255,v*t)) for v in c)+(255,)
def px(x,y,c):
  if 0<=x<W and 0<=y<H: P[x,y]=c+(255,)
OUT=(70,48,30)
# lençol de linho pendurado na frente, à esquerda, com dobras
for x in range(8,40):
  drop=6+int(3*abs(((x-8)%10)-5)/5)+(2 if x in(8,39) else 0)
  for y in range(30,34+drop):
    f=((x-8)%10)
    c=(236,228,206) if f<4 else (214,204,178) if f<7 else (190,178,150)
    if y==33+drop or x in(8,39): c=OUT
    px(x,y,c)
# pilha de linho dobrado (três dobras)
def fold(x0,y0,w,h):
  for y in range(y0,y0+h):
    for x in range(x0,x0+w):
      c=(244,238,220) if y<y0+2 else (224,214,188) if y<y0+h-2 else (190,176,146)
      if x==x0+w//2+1 and y>y0: c=(206,194,166)
      if y in(y0,y0+h-1) or x in(x0,x0+w-1): c=OUT
      px(x,y,c)
fold(14,22,22,5);fold(15,18,20,5);fold(17,14,16,5)
# rolos de faixas de linho
def roll(x0,y0,l):
  sh=[OUT,(244,238,220),(226,216,190),(200,188,160),(170,156,128),OUT]
  for x in range(x0,x0+l):
    for j in range(6):
      c=sh[j]
      if x==x0 and 0<j<5: c=OUT
      if (x-x0)%4==2 and 0<j<5: c=tuple(v-14 for v in c)
      px(x,y0+j,c)
  e=x0+l
  for j,(a,b) in enumerate([(1,3),(0,4),(0,4),(0,4),(1,3)]):
    for q in range(a,b+1):
      c=(232,222,196)
      if q in(a,b): c=OUT
      px(e+q-2,y0+j+.5//1,c)
  px(e,y0+2,(170,156,128));px(e,y0+3,(150,136,110));px(e+1,y0+2,(196,184,156))
roll(42,23,12);roll(45,18,11)
# faca de bronze (ferramenta)
for k in range(9): px(58+k,27-k//3,(200,150,60) if k>2 else (90,60,30))
px(58,28,OUT)
# copo de óleo e a caixinha, recortados da própria tb_table
def cut(x0,y0,x1,y1,dx,dy):
  for y in range(y0,y1):
    for x in range(x0,x1):
      if S[x,y][3]>0: P[x+dx,y+dy]=S[x,y]
cut(38,8,50,27,34,-2)   # copo pequeno
cut(81,12,94,28,-3,1)   # caixinha azul e ouro
o.save(sys.argv[2])
# o padrão pede no máximo 128 cores por peça
q=o.convert('RGB').quantize(colors=127,method=Image.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB')
A=o.split()[3];o2=q.convert('RGBA');o2.putalpha(A.point(lambda a:255 if a>0 else 0));o2.save(sys.argv[2])
