"""Author the masks separately from the crossword layout. Digits are one-based."""
import json,random
from pathlib import Path
from collections import defaultdict
# Each column describes the blanks of one entry. Shared blanks propagate automatically.
masks=[
('24 1 14 13 4','言行云雨风月日',1),
('24 13 13 4 3','平稳风花大小日',1),
('24 14 24 24 14','吹打上下左右',2),
('24 12 12 24 24 14','言语风雨天人',2),
('24 13 24 14 24 13','同异左右上下',2),
('24 14 13 24 14 14','高厚人老新旧',2),
('24 14 124 14 13','边际高厚',3),
('24 14 124 13 24 23','来往瞻顾',3),
('24 13 13 13 24 13','心意言行',4),
('34 23 3 24 2','虎脑龙狗鸡兔猪',2),
('24 13 13 24 14','奔走南北',2),
('24 13 12 24 24 24','嘴舌手脚',2),
('24 23 24 14 14 24','姑婆心意',3),
('24 13 13 24 14','奇怪军马',2),
('24 13 24 24 13 24','前下山水',3),
('34 34 23 24 24 2','蛋打猫鼠',3),
('24 14 24 2 4 2','三四语受',4),
('24 14 24 23 24 4','吹晒春雨',2),
('24 12 24 14 24 1','拘束谋远',3),
('24 14 13 24 24 24','摇摆起落',3)]
extras='深谋远虑 持之以恒 瞻前顾后 一言一行 一心一意 一举一动 一生一世 一模一样 一朝一夕 一草一木 一五一十 一点一滴 一张一弛 一唱一和 一手一脚 一分一秒 一字一句 一来一往 一上一下 一长一短 一左一右 无忧无虑 无声无息 无影无踪 无情无义 无拘无束 无穷无尽 无时无刻 天高地厚 天昏地暗 天经地义 天南地北 天罗地网 天翻地覆 大呼小叫 大街小巷 大材小用 大题小做 千军万马 千家万户 千变万化 千秋万代 千真万确 千辛万苦 千丝万缕 人来人往 人前人后 人云亦云 人见人爱 人声鼎沸 海枯石烂 异想天开 四通八达 四平八稳 四面八方 四面楚歌 风吹浪打 风平浪静 风吹雨打 风吹草动 风花雪月 风和日丽 风风雨雨 风起云涌 东张西望 山高水远 山高水长 山清水秀 青山绿水 山明水秀 千山万水 同心协力 天长地久 天崩地裂 南来北往 虎头虎脑 虎头蛇尾 心神不宁 心心相印 口是心非 心直口快 心花怒放 言行一致 言不由衷 无边无际 一举成名'.split()
def build():
 bank=set(extras+Path('plans.txt').read_text().split())
 idx=defaultdict(list)
 for w in sorted(bank):
  assert len(w)==4,w
  for k,c in enumerate(w):idx[c].append([w,k])
 levels=[]
 for row,(mask,noise,rank) in zip(Path('layout.txt').read_text().splitlines(),masks,strict=True):
  n,alt,*spec=row.split()
  pool=set(noise);hidden=set();words=[];grid={}
  for entry,holes in zip(spec,mask.split(),strict=True):
   w=entry[:4];x,y,d=map(int,entry[4:])
   path=[(y+d*i)*10+x+(1-d)*i for i in range(4)]
   grid.update(zip(path,w));words.append([w,path])
   for i in holes:hidden.add(path[int(i)-1])
  required={grid[k] for k in hidden}
  primary=words[0][1]
  required.update(c for c,k in zip(alt,primary) if k in hidden)
  assert len(required)<=12,(n,required)
  tiles=sorted(required)
  goal=12 if int(n) in [7,8,9,17,19] else min(12,max(9,len({grid[k] for k in hidden})+3))
  for c in noise+'日月星辰风花雪夜':
   if len(tiles)>=goal:break
   if c not in tiles:tiles.append(c)
  random.Random(int(n)*71).shuffle(tiles)
  levels.append(dict(id=int(n),rank=rank,words=words,holes=sorted(hidden),tray=''.join(tiles),icons='牛马虎羊' if n=='10' else '鸡虎' if n=='16' else ''))
 Path('crossings.json').write_text(json.dumps(idx,ensure_ascii=False))
 return dict(levels=levels,bank=sorted(bank))
if __name__=='__main__':
 Path('levels.json').write_text(json.dumps(build(),ensure_ascii=False,indent=1))
