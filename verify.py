"""Independent finite-domain solver, using only the printed clues, tray and lexicon."""
import json
if not __debug__: raise RuntimeError("验证须启用断言")
from pathlib import Path
def check(l,bank):
 cells={};lines=[];edges=set();holes=set(l['holes']);tray=l['tray']
 assert 9<=len(tray)<=12 and len(set(tray))==len(tray)
 for word,line in l['words']:
  assert word in bank and len(line)==4 and {b-a for a,b in zip(line,line[1:])} in ({1},{10})
  assert len(holes.intersection(line)) in (1,2,3),word
  for k,c in zip(line,word):assert cells.setdefault(k,c)==c
  edges.update(zip(line,line[1:]));lines.append(line)
 for k in cells:
  for j in [k+1,k+10]:
   if j in cells and (j-k==10 or j%10):assert (k,j) in edges,(k,j)
 seen=set(lines[0])
 for _ in lines:
  for line in lines:
   if seen.intersection(line):seen.update(line)
 assert seen==cells.keys() and all(cells[i] in tray for i in holes)
 given={i:c for i,c in cells.items() if i not in holes}
 assert set(l['icons'])<=set(given.values())
 domains=[[w for w in bank if all(c==given[k] if k in given else c in tray for k,c in zip(line,w))] for line in lines]
 def options(a,line,D):return [w for w in D if all(a.get(i,c)==c for i,c in zip(line,w))]
 def search(a):
  if len(a)==len(cells):
   if all(options(a,line,D) for line,D in zip(lines,domains)):yield a
   return
  choices,line=min(((options(a,line,D),line) for line,D in zip(lines,domains) if set(line)-a.keys()),key=lambda t:len(t[0]))
  for w in choices:yield from search(a|dict(zip(line,w)))
 solutions=list(search(given))
 print(l['id'],tray,len(holes),'解',len(solutions),[D for D in domains if len(D)>1])
 assert solutions==[cells],solutions[:2]
 a=given.copy();waves=[]
 while sum(map(len,waves))<len(lines):
  wave={}
  for line,D in zip(lines,domains):
   opts=options(a,line,D)
   if len(opts)==1 and not any(opts[0] in old for old in waves):wave[opts[0]]=dict(zip(line,opts[0]))
  assert wave,'推理中断'
  waves.append(list(wave))
  for assignments in wave.values():a.update(assignments)
 print(waves)
 assert len(waves[0])>=2 and len(waves)>1
 return waves
def run():
 data=json.loads(Path('levels.json').read_text())
 assert len(set(l['id'] for l in data['levels']))==len(data['levels'])
 report=[check(l,data['bank']) for l in data['levels']]
 Path('waves.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
 return data
if __name__=='__main__':run()
