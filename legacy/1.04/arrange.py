import random
random.seed(721)
def cells(w,x,y,d):return [(x+(not d)*i,y+d*i) for i in range(4)]
def layouts(ws):
 out=[]
 def visit(words,b):
  if len(out)>150:return
  moves=[]
  for i,w in enumerate(ws):
   if w in words:continue
   if i>len(words) and len(words)<3:break
   for (x,y),(ch,d) in b.items():
    if d==2:continue
    for j,c in enumerate(w):
     if c!=ch:continue
     pos=(x-j*d,y-j*(1-d),1-d)
     pts=cells(w,*pos)
     if i<3 and pts[j] not in cells(ws[0],*words[ws[0]]):continue
     if i==2 and pts[j] in cells(ws[1],*words[ws[1]]):continue
     a,h=pts[0];u,v=pts[-1]
     if (a-d,h-(1-d)) in b or (u+d,v+(1-d)) in b:continue
     add={}
     for (l,m),z in zip(pts,w):
      if (l,m) in b:
       if b[l,m]!=(z,d):break
       add[l,m]=(z,2)
      else:
       if (l+d-1,m-d) in b or (l+1-d,m+d) in b:break
       add[l,m]=(z,1-d)
     else:
      nb=b|add
      xx,yy=zip(*nb)
      W=max(xx)-min(xx)+1;H=max(yy)-min(yy)+1
      if max(W,H)<=(9 if "虎头蛇尾" in ws else 8) and min(W,H)<=8:moves.append((w,pos,nb))
  random.shuffle(moves)
  if len(words)>=5:out.append((words,b))
  for w,pos,nb in moves:visit(words|{w:pos},nb)
 visit({ws[0]:(0,0,0)},{(i,0):(c,0) for i,c in enumerate(ws[0])})
 return out
for n,line in enumerate(open('plans.txt')):
 ws=line.split();alt=ws.pop(1)
 out=layouts(ws)
 def score(t):
  words,b=t;x,y=zip(*b);W=max(x)-min(x)+1;H=max(y)-min(y)+1
  return 36*min(len(words),(5 if n<2 else 6))-W-H+8*(n==6 and '南辕北辙' in words or n==7 and '空前绝后' in words)+5*(n==9 and '虎头蛇尾' in words)
 if out:
  words,b=max(out,key=score)
  x,y=zip(*b);flip=max(x)-min(x)>max(y)-min(y)
  print(n+1,alt,*[w+str(j-min(y))+str(i-min(x))+str(1-d) if flip else w+str(i-min(x))+str(j-min(y))+str(d) for w,(i,j,d) in words.items()])
 else: print('FAIL',n+1)
