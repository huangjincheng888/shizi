"""Curated fixed boards. The browser never generates puzzles."""
from pathlib import Path
import json,verify,collections
def load(f):return json.loads(Path(f+'.json').read_text())
old=load('original')['levels']
for l in old:
 l['rank']=1 if l['id']<=2 else 3 if l['id']==17 else 2
extra=load('picked')
themes={5:('水火','水火相逢'),16:('日月','日月同辉'),29:('六七八','数字王国'),41:('鸟花','鸟语花香'),46:('虎','虎虎生威'),47:('鼠','小鼠出没'),51:('四八','数字王国'),57:('火花','火树银花'),58:('马虎','动物世界'),78:('鸡狗','动物世界')}
for i,(chars,name) in themes.items():
 extra[i-1].update(icons=chars,theme=name)
levels=old+extra
counts=collections.Counter(l['rank'] for l in levels)
assert counts=={1:20,2:50,3:20,4:10}
assert len({w for l in levels for w,_ in l['words']})==sum(len(l['words']) for l in levels)
Path('levels.json').write_text(json.dumps(dict(levels=levels,bank=load('bank')),ensure_ascii=False,indent=1))
verify.run()
w=load('waves')
assert all(len(s)==[0,2,2,3,len(s)][l['rank']] and (l['rank']!=4 or len(s)>=4) for l,s in zip(levels,w))
print('words',sum(len(l['words']) for l in levels),'waves',collections.Counter(map(len,w)))
