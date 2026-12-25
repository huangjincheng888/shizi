'use strict'
const $=id=>document.getElementById(id)
const icons={
help:'M8.5 8a3.5 3.5 0 1 1 5 3.2Q12 12 12 14M12 18v.1',
prefs:'M4 8h4m4 0h8M4 16h9m4 0h3M8 8a2 2 0 1 0 4 0a2 2 0 1 0-4 0M13 16a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
undo:'M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-4',
erase:'M4 16l10-12 7 6-8 10H8zM9 10l7 6M12 20h9',
hint:'M9 16c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8ZM10 20h4'}
for(const [id,d] of Object.entries(icons))$(id).insertAdjacentHTML('afterbegin','<svg class=icon viewBox="0 0 24 24" aria-hidden=true><path d="'+d+'"/></svg>')
const animals={
鸡:'<path fill="#d4452c" d="M18 18Q8 3 24 8Q31 -4 37 8Q54 2 46 20Z"/><ellipse cx="32" cy="49" rx="8" ry="13" fill="#db4726"/><ellipse cx="32" cy="32" rx="24" ry="21" fill="#fffbea"/><path fill="#ffad16" d="M24 41L32 35L40 41L32 47Z"/>',
虎:'<g fill="#e68c2d"><circle cx="12" cy="13" r="9"/><circle cx="52" cy="13" r="9"/><rect x="6" y="9" width="52" height="48" rx="22"/></g><path fill="#392519" d="M7 24l12 5-12 3m50-8-12 5 12 3M7 37l12 2-9 5m47-7-12 2 9 5"/><path stroke-width="3.5" d="M21 12h22M32 12v14M25 19h14M23 25h18"/><ellipse cx="32" cy="46" rx="15" ry="10" fill="ivory"/><path d="M28 42h8l-4 4Z" fill="#312421"/>',
牛:'<path fill="#ffc359" d="M18 25Q0 26 3 3Q9 15 22 11M46 25Q64 26 61 3Q55 15 42 11"/><path fill="#92603e" d="M21 20Q0 12 2 23Q6 32 21 26M43 20Q64 12 62 23Q58 32 43 26"/><rect fill="#fff8e2" x="11" y="11" width="42" height="44" rx="17"/><path fill="#45362c" d="M14 19Q22 9 28 14Q24 34 12 32Z"/><rect fill="#efb097" x="10" y="38" width="44" height="21" rx="10"/><path stroke-width="5" d="M24 46v3M40 46v3"/>',
羊:'<path fill="#c78b53" d="M17 11Q0 10 2 30Q9 45 17 30M47 11Q64 10 62 30Q55 45 47 30"/><ellipse fill="#f6d7aa" cx="32" cy="36" rx="19" ry="23"/><path fill="ivory" d="M9 25Q3 12 16 12Q16 0 28 6Q40-1 46 10Q62 10 55 25Q49 32 42 24Q31 33 22 24Q14 31 9 25"/><path d="M28 45l4 3 4-3M32 48v4"/>',
马:'<path fill="#503128" d="M39 10Q62 10 60 57L34 56Z"/><path fill="#be7848" d="M14 39L23 17L19 3L31 12L43 3L41 17Q56 27 45 48L29 59L9 50Z"/><path fill="#ffe0b2" d="M10 38Q29 35 34 49Q32 63 12 57Q1 54 10 38"/><path fill="#432d22" d="M41 13Q24 9 15 28Q32 26 41 13Z"/><circle cx="15" cy="46" r="2.5"/>'
}
const symbols={
 水:'<path fill="#65bdda" d="M32 4C29 15 11 29 11 41a21 20 0 0 0 42 0C53 29 35 15 32 4Z"/><path stroke="#fff" stroke-width="5" d="M20 39q-1 8 6 11"/>',
 火:'<path fill="#ec6735" d="M29 3Q47 17 41 30L51 21C70 69 2 73 11 32L20 38Q18 30 29 3Z"/><path fill="#ffd361" d="M32 30Q39 44 42 46C42 62 22 62 22 48Z"/>',
 日:'<path stroke="#d17627" stroke-width="4" d="M32 2v7m0 46v7M2 32h7m46 0h7M10 10l5 5m34 34 5 5m-44 0 5-5m34-34 5-5"/><circle cx="32" cy="32" r="17" fill="#ffc443"/>',
 月:'<path fill="#efb849" d="M44 6A27 27 0 1 0 59 43A24 24 0 0 1 44 6Z"/>',
 花:'<g fill="#f4a497">'+[0,72,144,216,288].map(a=>'<ellipse transform="rotate('+a+' 32 32)" cx="32" cy="16" rx="11" ry="13"/>').join('')+'</g><circle fill="#ffd479" cx="32" cy="32" r="9"/>',
 鸟:'<path fill="#4e9e96" d="M3 27L18 35Q23 3 44 12L53 22Q54 58 20 49Z"/><path fill="#ffac38" d="M52 18L62 25H52Z"/><path fill="#eae7bc" d="M15 39Q30 27 38 32Q33 50 15 39Z"/><circle cx="41" cy="22" r="2"/><path d="M29 51v7m8-7v7"/>',
 鼠:'<g fill="#aaa6b3"><circle cx="14" cy="16" r="12"/><circle cx="50" cy="16" r="12"/><path d="M10 32Q32-1 54 32Q51 51 32 58Q13 51 10 32Z"/></g><path d="M2 36l20 8M3 49l20-1M62 36l-20 8m19 5-20-1"/><g fill="#28222b"><circle cx="24" cy="32" r="2"/><circle cx="40" cy="32" r="2"/><ellipse cx="32" cy="48" rx="5" ry="4"/></g>',
 狗:'<path fill="#dd9948" d="M12 39Q5 13 32 11Q59 13 52 39Q47 58 32 58Q17 58 12 39Z"/><path fill="#75442e" d="M18 13Q0 11 3 43Q18 48 18 13M46 13Q64 11 61 43Q46 48 46 13"/><ellipse cx="32" cy="45" rx="12" ry="9" fill="ivory"/><g fill="#28222b"><circle cx="24" cy="31" r="2"/><circle cx="40" cy="31" r="2"/><ellipse cx="32" cy="42" rx="5" ry="3"/></g>'
}
for(const [i,c] of [...'一二三四五六七八九十'].entries())symbols[c]='<text x="32" y="49" text-anchor="middle" fill="#924228" stroke="none" font-size="47" font-family="sans-serif" font-weight="700">'+(i+1)+'</text>'
function animal(c){
 if(symbols[c])return '<svg viewBox="0 0 64 64" stroke="#392a23" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none">'+symbols[c]+'</svg>'
 return '<svg viewBox="0 0 64 64" stroke="#392a23" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none">'+animals[c]+'<g fill="#29231d"><circle cx="22" cy="33" r="2.4"/>'+(c==='马'?'':'<circle cx="42" cy="33" r="2.4"/>')+'</g></svg>'
}
const K='shizi.trial.1',bank=new Set(data.bank),levels=data.levels
let state={seen:[],reduce:matchMedia('(prefers-reduced-motion: reduce)').matches},persist=true
try{let raw=JSON.parse(localStorage.getItem(K));if(raw&&levels[raw.index]&&Array.isArray(raw.seen))state=raw}catch{persist=false}
function save(){try{localStorage.setItem(K,JSON.stringify(state))}catch{persist=false}}
let level,answers,rows,cols,selected,letter,helpAt,finished,hold,endTimer
const has=k=>level.holes.includes(k)
const value=k=>has(k)?state.fill[k]||'':answers[k]
const word=line=>line.map(value).join('')
const cell=k=>$('s'+k)
const message=s=>$('notice').textContent=s
function draw(){
 const before=levels[state.index]
 if(state.seen.length===levels.length)state.seen=[]
 let options=levels.map((l,i)=>i).filter(i=>!state.seen.includes(i)&&levels[i]!==before)
 // Keep longer chains apart, including at the end of a pack.
 const hard=options.filter(i=>levels[i].rank>=3)
 const easy=options.filter(i=>levels[i].rank<3)
 if(!before&&easy.some(i=>levels[i].rank===1))options=easy.filter(i=>levels[i].rank===1)
 else if(before?.rank>=3&&easy.length)options=easy
 else if(hard.length&&hard.length>=easy.length)options=hard
 const cool=options.filter(i=>!(levels[i].rank===4&&state.seen.slice(-4).some(j=>levels[j].rank===4))&&!(levels[i].icons&&state.seen.slice(-3).some(j=>levels[j].icons)))
 if(cool.length)options=cool
 let recent=state.seen.slice(-3).flatMap(i=>levels[i].words.map(([w])=>w))
 let fresh=options.filter(i=>levels[i].words.every(([w])=>!recent.includes(w)))
 if(fresh.length)options=fresh
 state.index=options[Math.floor(Math.random()*options.length)]
 state.fill={};state.history=[];save();mount()
}
function fit(){
 const box=$('stage')
 $('board').style.setProperty('--u',Math.min(67,Math.floor(Math.min((box.clientWidth-2)/cols,(box.clientHeight-4)/rows)))+'px')
}
function mount(){
 clearTimeout(endTimer);clearTimeout(hold)
 level=levels[state.index];answers={};selected=letter=helpAt=null
 for(let [w,line] of level.words)line.forEach((k,i)=>answers[k]=w[i])
 finished=state.seen.includes(state.index)
 let ids=Object.keys(answers).map(Number)
 cols=Math.max(...ids.map(k=>k%10))+1;rows=Math.floor(Math.max(...ids)/10)+1
 $('board').replaceChildren();$('tray').replaceChildren()
 $('board').style.gridTemplateColumns='repeat('+cols+',var(--u))'
 for(let k of ids){
  let c=answers[k],icon=level.icons.includes(c)&&!has(k)&&!finished
  let b=document.createElement(has(k)||icon?'button':'div')
  b.id='s'+k;b.className='square';b.style.gridArea=(Math.floor(k/10)+1)+' / '+(k%10+1)
  if(has(k))b.onclick=()=>chooseCell(k)
  else if(icon){
   b.innerHTML=animal(c);b.classList.add('animal');b.ariaLabel='长按查看图案'
   const expand=()=>{$('zpic').innerHTML=animal(c)+'<div>'+c+'</div>';if(!$('zoom').open)$('zoom').showModal()}
   b.onpointerdown=()=>{clearTimeout(hold);hold=setTimeout(expand,430)}
   b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clearTimeout(hold)
   b.onclick=expand;b.oncontextmenu=e=>e.preventDefault()
  }else b.textContent=c
  $('board').append(b)
 }
 for(let c of level.tray){
  let b=document.createElement('button');b.textContent=c;b.className='tile';b.onclick=()=>chooseLetter(c);$('tray').append(b)
 }
 $('series').textContent='第 '+(state.seen.length+(finished?0:1))+' / '+levels.length+' 局'
 $('reduce').checked=state.reduce
 $('hint').lastChild.textContent=finished?'结算':'提示'
 paint();fit()
 message(finished?'已完成 · 点结算继续':level.icons?'点图案，可以放大看':'点空格，再点字 · 字可重复用')
}
function mark(){
 for(let b of $('tray').children)b.classList.toggle('pick',b.textContent===letter)
 let focus=new Set(level.words.filter(([,a])=>a.includes(selected)).flatMap(([,a])=>a))
 for(let k in answers){
  let b=cell(k);b.classList.toggle('lit',focus.has(+k));b.classList.toggle('pick',+k===selected)
 }
}
function chooseCell(k){
 if(finished)return
 if(letter)return put(k,letter)
 helpAt=null;selected=selected===k?null:k;mark()
 message(selected===null?'点空格，再点字 · 字可重复用':value(k)?'选字替换，或点清除':'从下方选一个字')
}
function chooseLetter(c){
 if(finished)return
 if(selected!==null)return put(selected,c)
 helpAt=null;letter=letter===c?null:c;mark()
 message(letter?'把「'+letter+'」填到哪一格？':'点空格，再点字 · 字可重复用')
}
function paint(){
 let valid=[],wrong=[]
 for(let [,line] of level.words){
  let s=word(line)
  if(s.length===4)(bank.has(s)?valid:wrong).push(line)
 }
 let good=new Set(valid.flat()),bad=new Set(wrong.flat())
 for(let k in answers){
  let b=cell(k)
  if(has(+k)){
   b.textContent=value(+k);b.className='square hole'
   b.ariaLabel='第'+(Math.floor(k/10)+1)+'行第'+(+k%10+1)+'列 '+(value(+k)||'空格')
  }
  b.classList.toggle('good',good.has(+k));b.classList.toggle('bad',bad.has(+k))
 }
 $('count').textContent=valid.length+' / '+level.words.length+' 词'
 $('hint').classList.toggle('finish',finished)
 $('undo').disabled=finished||!state.history.length
 $('erase').disabled=finished
 mark()
 return {valid,wrong}
}
function turnIcon(b,c,n){
 b.onclick=b.onpointerdown=null
 function reveal(){b.textContent=c;b.classList.remove('animal');b.ariaLabel=c}
 if(state.reduce||!b.animate)return reveal()
 const a=b.animate([{transform:'translateY(0)'},{transform:'translateY(-6px) scale(1.07)'},{transform:'scaleX(0)'}],{duration:215,delay:n*135,fill:'forwards'})
 a.onfinish=()=>{a.cancel();reveal();b.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],180)}
}
function pulse(b,delay=0){
 if(!state.reduce&&b.animate)b.animate([{transform:'scale(1)'},{transform:'scale(1.12)',background:'#f5d38f',offset:.42},{transform:'scale(1)'}],{duration:375,delay})
}
function commit(){
 selected=letter=helpAt=null;save();return paint()
}
function put(k,c){
 if(finished||!has(k))return
 if(value(k)===c){commit();message('可点其他空格继续');return}
 state.history.push([k,value(k)]);if(state.history.length>150)state.history.shift()
 state.fill[k]=c
 let {valid,wrong}=commit(),made=valid.filter(a=>a.includes(k))
 const solved=level.holes.every(i=>value(i)===answers[i])
 if(solved){
  finished=true;state.seen.push(state.index);save();paint()
  $('hint').lastChild.textContent='结算'
  message(level.icons?'字里藏趣 · '+(level.theme||'动物世界'):'妙手成章 · 全部贯通')
  let n=0
  for(let b of $('board').children){
   if(b.classList.contains('animal')){
    turnIcon(b,answers[+b.id.slice(1)],n++)
   }else pulse(b,(+b.id.slice(1)%10)*48)
  }
  endTimer=setTimeout(summary,state.reduce?0:Math.max(850,500+n*140));return
 }
 if(wrong.length)message('橙线处再想想，也可以点提示')
 else if(made.length>1)message('一字连成两词！')
 else if(made.length)message('「'+word(made[0])+'」成词了')
 else message(c?'再看看相邻的字':'已清除')
 made.forEach((line,j)=>line.forEach((k,i)=>pulse(cell(k),j*130+i*66)))
}
function summary(){
 clearTimeout(endTimer)
 if($('panel').open)$('panel').close()
 if($('win').open)return
 let all=state.seen.length===levels.length
 $('chapter').textContent='耳熟能详 · '+state.seen.length+' / '+levels.length
 $('headline').textContent=level.icons?'字里藏趣 · '+(level.theme||'动物世界'):all?'百局圆满':'横竖都对了'
 $('sub').textContent=level.icons?[...level.icons].join('、')+'，都藏在字里。':all?'第一辑完成，感谢你来拾字。':'这一局，拾得 '+level.words.length+' 个成语。'
 $('list').replaceChildren()
 level.words.forEach(([w])=>{let b=document.createElement('span');b.textContent=w;$('list').append(b)})
 $('next').textContent=all?'重新洗牌':'再拾一局'
 $('win').showModal()
}
$('next').onclick=()=>{$('win').close();draw()}
$('review').onclick=()=>{$('win').close();message('点「结算」回到通关页')}
$('undo').onclick=()=>{
 let item=state.history.pop();if(!item)return
 state.fill[item[0]]=item[1];commit();message('已撤销一步')
}
$('erase').onclick=()=>{
 if(selected!==null&&value(selected))put(selected,'')
 else message('先点一个想清除的字')
}
$('hint').onclick=()=>{
 if(finished)return summary()
 if(helpAt!==null)return put(helpAt,answers[helpAt])
 // Offer a constrained crossing first. Do not spoil a single letter on the first tap.
 let pending=level.words.filter(([w,a])=>word(a)!==w)
 let weight=([w,a])=>a.filter(k=>value(k)!==answers[k]).length+3*data.bank.filter(t=>a.every((k,i)=>value(k)?value(k)===t[i]:level.tray.includes(t[i]))).length
 pending.sort((a,b)=>weight(a)-weight(b))
 let line=pending[0][1]
 let choices=line.filter(k=>value(k)!==answers[k])
 helpAt=choices.find(k=>pending.filter(([,a])=>a.includes(k)).length>1)??choices[0]
 selected=helpAt;letter=null;mark()
 message('先想想'+(line[1]-line[0]===1?'横':'竖')+'着的词 · 再点提示揭晓此字')
}
function panel(id,title){
 for(let k of ['rules','settings','resetAsk','oldAsk'])$(k).hidden=k!==id
 $('label').textContent=title
 $('storage').textContent=persist?'自动保存在这台设备的当前浏览器里。':'当前环境不支持存档，关闭后进度会丢失。'
 $('reset').hidden=finished
 $('skip20').hidden=Array.from({length:20},(_,i)=>i).every(i=>state.seen.includes(i))
 if(!$('panel').open)$('panel').showModal()
}
$('ok').onclick=()=>$('panel').close()
$('prefs').onclick=()=>panel('settings','设置')
$('help').onclick=()=>panel('rules','怎么玩')
$('skip20').onclick=()=>panel('oldAsk','接着玩新增的 80 局')
$('oldYes').onclick=()=>{
 $('panel').close()
 const previous=Array.from({length:20},(_,i)=>i)
 state.seen=Array.from(new Set([...previous,...state.seen]))
 if(state.index<20)draw()
 else {save();mount()}
}
$('reset').onclick=()=>panel('resetAsk','重新开始')
$('yes').onclick=()=>{state.fill={};state.history=[];save();mount();$('panel').close()}
$('reduce').onchange=e=>{state.reduce=e.target.checked;save()}
new ResizeObserver(()=>requestAnimationFrame(fit)).observe($('stage'))
if(levels[state.index])mount();else draw()
if(location.protocol==='file:')for(const b of document.querySelectorAll('[onclick="shareGame()"]'))b.hidden=true

async function shareGame(){
 const url=location.href.split('#')[0].split('?')[0]
 try{
  if(navigator.share){await navigator.share({title:'拾字 · 耳熟能详',text:'来玩一局成语纵横吧！',url});return}
 }catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(url);alert('游戏链接已复制，可以发给朋友了。')}
 catch{prompt('复制链接发给朋友',url)}
}
