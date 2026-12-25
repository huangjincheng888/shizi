import random,json,collections,sys,contextlib,io,time
from itertools import combinations
import verify
random.seed(118)
R=random.choice
old=json.load(open('original.json'))['levels']
bank=json.load(open('bank.json'))
used={w for l in old for w,_ in l['words']}
byletter=collections.defaultdict(list)
bypos=collections.defaultdict(list)
for w in bank:
 for j,c in enumerate(w):
  byletter[c].append((w,j))
  bypos[j,c].append(w)
alts={}
for w in bank:
 opts=collections.defaultdict(list)
 for v in sorted({v for j,c in enumerate(w) for v in bypos[j,c]}-{w}):
  dif=tuple(i for i in range(4) if w[i]!=v[i])
  opts[len(dif)].append((v,dif))
 alts[w]=opts[1]*2+opts[2]*2+(opts[3] if not opts[2] and not opts[1] else [])
def line(k,d,j):
 return tuple(k+(i-j)*d for i in range(4))
def valid(line,d,b):
 if line[0]-d in b or line[3]+d in b:return False
 h=33-d
 for k in line:
  if k not in b and (k-h in b or k+h in b):return False
 return True
def size(b):
 x=[k%32 for k in b];y=[k//32 for k in b]
 return max(x)-min(x)+1,max(y)-min(y)+1,min(x),min(y)
def make(rank,length,num):
 D=[0,2,2,3,4][rank] if rank!=5 else 5
 w=R(bank)
 if w in used or not alts[w]:return
 z=32*14+14
 words=[(w,line(z,1,0))]
 b=dict(zip(words[0][1],w));cross=set();holes=set();decoys=set()
 def attach(picks,chain):
  random.shuffle(picks)
  for k,d in picks:
   if k in cross:continue
   for v,j in random.sample(byletter[b[k]],min(14,len(byletter[b[k]]))):
    if v in used or any(v==t for t,_ in words):continue
    if chain and not alts[v]:continue
    seq=line(k,d,j)
    if any(h!=k and h in b for h in seq) or not valid(seq,d,b):continue
    nb=b|dict(zip(seq,v))
    W,H,*_=size(nb)
    if max(W,H)>8 or min(W,H)>7:continue
    words.append((v,seq));b.update(nb);cross.add(k)
    return True
 for i in range(D-1):
  w,a=words[-1]
  alt,diff=R(alts[w])
  holes.update(a[j] for j in diff)
  decoys.update(alt[j] for j in diff)
  if len(holes.intersection(a))>3 or len(decoys|{b[k] for k in holes})>12:return
  if not attach([(a[j],33-a[1]+a[0]) for j in diff],i<D-2):return
 while len(words)<length:
  picks=[(k,33-a[1]+a[0]) for _,a in words for k in a if k not in cross and k not in holes]
  if not attach(picks,False):return
 if random.random()<.85:
  for k in sorted(cross-holes):
   if random.random()<.62 and all(len(holes.intersection(a))<2 for w,a in words if k in a):holes.add(k)
 for w,a in words:
  if not holes.intersection(a):holes.add(R(a))
 target=R([5,6]) if rank==1 else R([8,9,10]) if rank==2 else 9
 if rank==1 and len(holes)>6:return
 for k in random.sample(sorted(b),len(b)):
  if len(holes)>=target:break
  if k in holes or k in cross:continue
  if len(decoys|{b[h] for h in holes}|{b[k]})>12:continue
  if all(len(holes.intersection(a))<2 for w,a in words if k in a):holes.add(k)
 if rank==2 and len(holes)<7:return
 if rank>2 and len(holes)<6:return
 tiles=sorted(decoys|{b[k] for k in holes})
 if len(tiles)>12:return
 letters=list('东西南北上下前后天地风雨山水大小多少花开明月人心手足金木火土红白日夜云星海口眼头高低春夏秋冬生龙活虎飞走石光言行千百一二三四五六七八九十')
 random.shuffle(letters)
 count=min(12,max(9,len(set(b[h] for h in holes))+3))
 while len(tiles)<count:
  c=letters.pop()
  if c not in tiles:tiles.append(c)
 random.shuffle(tiles)
 W,H,x,y=size(b)
 def norm(k):
  a,b=k%32-x,k//32-y
  return a+10*b if W<=H else b+10*a
 l=dict(id=num,rank=min(rank,4),words=[[w,list(map(norm,a))] for w,a in words],holes=sorted(map(norm,holes)),tray=''.join(tiles),icons='')
 giv={k:c for k,c in b.items() if k not in holes}
 a=giv.copy();lines=[]
 for w,p in words:
  if len(holes.intersection(p))>=4:return
  j=next(j for j in range(4) if p[j] in giv)
  opt=[v for v in bypos[j,w[j]] if all(c==giv[k] if k in giv else c in tiles for k,c in zip(p,v))]
  lines.append((p,opt))
 depth=0;progress=[]
 while lines:
  done={};new=[]
  for p,opt in lines:
   rem=[v for v in opt if all(a.get(k,c)==c for k,c in zip(p,v))]
   if len(rem)==1:done.update(zip(p,rem[0]))
   else:new.append((p,rem))
  if not done or depth==0 and len(lines)-len(new)<2:return
  progress.append(len(done.keys()-a.keys()))
  a.update(done);lines=new;depth+=1
 if depth!=D:return
 if D>=3 and min(progress[:-1])==0:return
 return l,progress
