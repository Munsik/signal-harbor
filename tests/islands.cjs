// Plays every island at all three levels through the real page in jsdom, using only buttons and selects.
// Needs jsdom (npm install --no-save jsdom). Run: node tests/islands.cjs [en|ko]
const {JSDOM,VirtualConsole,ResourceLoader}=require('jsdom'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const docs=path.join(__dirname,'..','docs'),lang=process.argv[2]||'en',sleep=ms=>new Promise(r=>setTimeout(r,ms))
class Local extends ResourceLoader{fetch(url){const u=new URL(url),f=path.join(docs,decodeURIComponent(u.pathname.replace(/^\/signal-harbor\//,'')));return Promise.resolve(u.hostname==='harbor.test'&&fs.existsSync(f)&&fs.statSync(f).isFile()?fs.readFileSync(f):Buffer.from(''))}}
function open(errors){return new Promise((res,rej)=>{
 const vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(String(e.message||e)))
 const dom=new JSDOM(fs.readFileSync(path.join(docs,'index.html'),'utf8'),{url:'http://harbor.test/signal-harbor/?lang='+lang,runScripts:'dangerously',resources:new Local(),pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  w.localStorage.setItem('signalHarbor:sailing','9')
  const pen=new Proxy({},{get:(t,k)=>k in t?t[k]:k==='measureText'?()=>({width:10}):/^(create(Linear|Radial)Gradient|createPattern)$/.test(k)?()=>({addColorStop(){}}):k==='getImageData'?()=>({data:new Uint8ClampedArray(4)}):()=>{},set:(t,k,v)=>(t[k]=v,true)})
  w.HTMLCanvasElement.prototype.getContext=()=>pen;w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,'
  w.HTMLMediaElement.prototype.play=()=>Promise.resolve();w.HTMLMediaElement.prototype.pause=()=>{}
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false}
  w.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});w.scrollTo=()=>{};w.fetch=()=>new Promise(()=>{})
  w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[],addEventListener(){}};w.SpeechSynthesisUtterance=function(){}
 }})
 dom.window.addEventListener('load',()=>res(dom.window));setTimeout(()=>rej(new Error('page load timeout')),20000)
})}
const recipes=[['dis1','conv','low'],['dis2','conv','low','date'],['dis3','ren','conv','low','rem']]
const types={zone:'keyword',temp_c:'integer',message:'text','@timestamp':'date',location:'geo_point',online:'boolean',sensor_id:'keyword',wind_ms:'float'}
const queries=[['w70','cz'],['w70','cz','sd','l1'],['az','sad','l1']]
;(async()=>{
 const errors=[],w=await open(errors);await sleep(200)
 const d=w.document,q=s=>d.querySelector(s),btn=a=>[...d.querySelectorAll('[data-a="'+a+'"]')].find(b=>!b.disabled)
 const tap=a=>{const b=btn(a);if(!b)throw new Error('No enabled button '+a);b.click()}
 const until=async(f,what)=>{const t=Date.now();while(!f()){if(Date.now()-t>20000)throw new Error('Timed out: '+what);await sleep(40)}}
 const won=()=>q('#modal').open&&!!q('#modal .starRow'),slip=()=>assert.match(q('#coach').className,/err/)
 let lines=0
 for(let i=0;i<5;i++)for(let lv=1;lv<=3;lv++){
  if(q('#modal').open)q('#modal').close()
  if(lv===1){w.fieldLanding(i);assert.ok(q('[data-a="lv:2"]').disabled,'Lv 2 starts locked')}else tap('lv:'+lv)
  await sleep(40);assert.ok(q('.goalCard .goalText').textContent.length>20);assert.equal(q('.lvChip.on').dataset.a,'lv:'+lv)
  if(i===0)for(let k=0;k<3;k++){if(q('#tower'+k).classList.contains('done'))continue;const name=q('#tower'+k).firstChild.textContent
   tap('fly:'+k);await until(()=>btn('input:0')&&q('#dock b').textContent.startsWith(name),'tower '+k);if(!k){tap('input:2');slip()}tap('input:0')}
  if(i===1){tap('hint');assert.match(q('#coach').textContent,/💡/);tap('part:'+recipes[lv-1][1]);tap('process');await sleep(40);slip();tap('remove:0');for(const k of recipes[lv-1])tap('part:'+k);tap('process')}
  if(i===2){tap('index');slip();for(const s of d.querySelectorAll('#locks select')){s.value=types[s.dataset.field];s.dispatchEvent(new w.Event('change'))}tap('index')}
  if(i===3){tap('block:'+queries[lv-1].at(-1));tap('query');slip();tap('unblock:0');for(const k of queries[lv-1])tap('block:'+k);assert.ok(q('#result table'));tap('query')
   if(lv===1)for(let z=0;z<3&&!won();z++){tap('dispatch:'+z);await sleep(20)}}
  if(i===4){tap('target:0');tap('target:0');tap('wire');slip();tap('port:0');tap('target:'+(lv===1?1:1));tap('target:0');tap('wire')
   for(let c=0;c<(lv===3?2:1);c++){tap('predict:0');tap('wire')}tap('wire')}
  await until(won,'clear island '+i+' Lv '+lv)
  assert.match(q('#modal .starRow').textContent,/^★[★☆]{2}$/)
  const right=btn('quiz:0'),wrong=btn('quiz:1');wrong.click();assert.ok(wrong.disabled);right.click();assert.match(q('#qfeedback').textContent,/★/);assert.match(q('#modal').innerHTML,/elastic\.co\/docs\//)
  lines++
 }
 for(let i=0;i<5;i++)assert.equal(w.localStorage.getItem('signalHarbor:isleClears'+i),'2')
 assert.deepEqual(errors,[]);console.log(lang.toUpperCase(),lines,'island levels cleared through the page, with stars, bonus checks and doc quotes OK');process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})
