// Run via Electron from this directory. No server or network needed.
const {app,BrowserWindow}=require('electron'),fs=require('node:fs')
app.whenReady().then(async()=>{
const w=new BrowserWindow({show:false,width:393,height:852,webPreferences:{backgroundThrottling:false}}),wc=w.webContents
wc.on("console-message",e=>console.log(e.message))
await wc.loadFile(process.cwd()+'/Shizi-1.10.html')
const js=c=>wc.executeJavaScript('(async()=>{'+c+'})()')
const wait=t=>new Promise(r=>setTimeout(r,t))
wc.debugger.attach()
const size=async(width,height)=>{await wc.debugger.sendCommand("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:false});await wait(80)}
await size(393,830)
await js(`
state.index=0;state.seen=[];state.fill={};state.history=[];mount()
put(10,'言');put(30,'行')
if(finished||!cell(10).classList.contains('good'))throw Error('alternate')
state.index=7;state.seen=[];state.fill={};state.history=[];mount()`)
await wait(180)
fs.writeFileSync('/tmp/shizi.png',(await wc.capturePage()).toPNG())
for(let s of [[393,830],[320,568],[375,667],[844,390],[1280,780],[812,288],[360,606]]){
await size(...s)
console.log(s,await js(`
let min=100
for(let i=0;i<100;i++){
 state.index=i;mount();if(level.icons&&[...level.icons].some(c=>!symbols[c]&&!animals[c]))throw Error('icon');$('series').textContent='第 100 / 100 局';if($('series').offsetHeight>30||document.querySelector('header').scrollWidth>document.querySelector('header').clientWidth+2)throw Error('header')
 min=Math.min(min,$('board').firstChild.getBoundingClientRect().width)
 if(document.documentElement.scrollWidth>innerWidth||document.documentElement.scrollHeight>innerHeight||$('board').clientHeight>$('stage').clientHeight)console.log('overflow '+i+' '+document.documentElement.scrollHeight)
}
return min`))}
console.log(await js(`
state.index=15;mount();let b=document.querySelector('.animal');b.click();if(!$('zoom').open)throw Error('animal');$('zoom').close()
let k=level.holes[0];cell(k).click();$('tray').firstChild.click();cell(k).click();$('erase').click();if(value(k))throw Error('erase');$('undo').click();return [k,value(k)]`))
await new Promise(r=>{wc.once('did-finish-load',r);wc.reload()})
console.log(await js(`
if(!value(level.holes[0]))throw Error('save')
$('prefs').click();if($('reduce').checked)$('reduce').click();$('reset').click();$('yes').click()
const order=[]
for(let n=0;n<100;n++){
 let t=$('tray').textContent;order.push(state.index)
 $('hint').click();$('hint').click();level.holes.filter(k=>!value(k)).forEach((k,i)=>{
 let b=[...$('tray').children].find(b=>b.textContent===answers[k])
 if(i%2){b.click();cell(k).click()}else{cell(k).click();b.click()}
 })
 if(!finished||t!==$('tray').textContent)throw Error('finish '+n)
 await new Promise(r=>setTimeout(r,n===0?1350:30))
 if(n===0){
  if(!$('win').open||document.querySelector('.animal'))throw Error('reveal')
  state.reduce=true
 }
 if(!$('win').open)throw Error('summary')
 $('review').click();$('hint').click();$('next').click()
}
if(new Set(order).size!==100||state.seen.length)throw Error('repeat')
$('prefs').click();$('skip20').click();$('oldYes').click();if(state.index<20||state.seen.length!==20)throw Error('skip20');console.log('skip20 ok');
return order`))
app.quit()}).catch(e=>{console.error(e);app.exit(1)})
