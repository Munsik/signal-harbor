// node tests/fun.cjs — pearls, fever, passengers, prices and kraken fights on simulated runs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
process.chdir(__dirname+'/../docs')
const f=n=>fs.readFileSync(n+'.js','utf8')
const src=[f('engine').split('const levels')[0],f('game').slice(f('game').indexOf('const refs='),f('game').indexOf('missions[0].tip=')),...['voyage','patrol','route','motion','lines','field/voice'].map(f),f('local').split('const lexicon')[0],f('alternate'),f('watch'),f('bank'),f('endless'),f('passengers'),f('fun')].join('\n')
const main=()=>{
 assert.equal(new Set(passengers.map(p=>p[0])).size,passengers.length)
 for(const p of passengers){assert.ok([0,1,2].includes(p[1])&&p[6].bg,p[0]);assert.match(p[4]+p[5],/[가-힣]/);assert.doesNotMatch(p[2]+p[3],/[가-힣]/)}
 const random=n=>{let seed=n*7919+11;return ()=>((seed=seed*16807%2147483647)/2147483647)}
 // A pilot that follows the course. It answers right unless told otherwise.
 const play=(g,{right=true,trails=true}={},limit=900)=>{
  ride=g;g.state='sailing'
  const emit=(k,e)=>{if(e)funEvent(k,e,g)}
  while(g.state==='sailing'&&g.t<limit){
   const e=g.events.find(e=>!e.done),t=e?e.at-g.t:9
   const pearl=trails&&funOf(g).pearls.find(p=>!p.done&&p.at>g.t)
   if(e?.type==='gate'&&t<=7.6){if(t<5){e.steered=true;g.lane=right?e.lane:(e.lane+1)%3;if(actionTarget(g)===e)commitAction(g,emit)}}
   else if(pearl&&pearl.v===1&&pearl.at<(e?e.at-.25:1e9))g.lane=pearl.lane
   else if(e?.type==='reef')g.lane=laneToward(e,g.lane)
   else if(e)g.lane=e.lane
   if(!g.cool&&(e?.type==='wall'?t<1:g.gap<70&&e?.type!=='wall'))boostRide(g)
   sail(g,.05,emit)
  }
  return g
 }
 let pearls=0,fevers=0,runs=0
 for(let i=0;i<9;i++)for(let n=0;n<4;n++)for(const easy of [false,true]){
  const g=prepareVoyage(i,easy,incidentPlan(i,n,0,random(n+1)),random(i*9+n+1)),before=deck().pearls
  stringPearls(g,random(3))
  const calls=g.events.filter(e=>e.type==='gate').map(e=>e.at)
  for(const p of g.fun.pearls){
   assert.ok(p.lane>=0&&p.lane<=2)
   for(const at of calls)assert.ok(p.at<at-7.6||p.at>at,'a pearl under an open radio call')
   for(const e of g.events)if(e.type==='reef'&&p.v===1&&Math.abs(p.at-e.at)<.2)assert.ok(p.lane!==e.lane&&p.lane!==e.other,'a trail into a reef')
  }
  play(g)
  assert.equal(g.state,'won',[i,n,easy,g.reason])
  assert.ok(deck().pearls-before>=g.fun.got&&g.fun.aboard.length===g.crew)
  pearls+=g.fun.got;fevers+=g.fun.fevers||0;runs++
 }
 assert.ok(pearls/runs>60&&pearls/runs<320,pearls/runs)
 assert.ok(fevers/runs>=1&&fevers/runs<=4,fevers/runs)
 // Krakens: right answers can sink one, wrong answers never do, and the wave still ends every run.
 const legs={}
 for(const right of [true,false])for(let n=1;n<=6;n++){
  const g=play(makeEndless(random(n)),{right})
  assert.equal(g.state,'lost')
  const fought=(g.krakens||[]).filter(k=>k.over)
  if(right){assert.ok(fought.length&&fought.every(k=>k.sunk),JSON.stringify(g.krakens));assert.equal(g.fun.sunk,fought.length)}
  else assert.ok(!fought.some(k=>k.sunk))
  for(const e of g.events.filter(e=>e.type==='gate'&&!e.locked))assert.equal(g.events.filter(x=>x!==e&&!x.bonus&&x.at<e.at&&x.at>e.at-8).length,0)
  ;(legs[right]=legs[right]||[]).push(g.endless.cleared)
 }
 assert.ok(Math.max(...legs.true)<=30,legs.true)
 // A last-moment swerve pays out. An early one does not.
 for(const [turn,near] of [[.35,1],[1.5,0]]){
  const g=createRide(0);g.state='sailing';g.events=[{type:'reef',lane:1,other:null,at:3}]
  while(g.t<3.2){if(g.t>3-turn)g.lane=0;sail(g,.02,(k,e)=>e&&funEvent(k,e,g))}
  assert.equal(g.fun.near,near)
 }
 assert.ok(metCount()>10)
 console.log(runs,'patrols ·',Math.round(pearls/runs),'pearls and',(fevers/runs).toFixed(1),'fevers each · Open Sea legs',legs.true.join('/'),'right,',legs.false.join('/'),'wrong · passengers OK')
}
let memory={}
const quiet=()=>{}
vm.runInNewContext(src+'\n;('+main.toString()+')()',{assert,console,ko:false,fs,read:(k,m)=>Math.min(m,memory[k]||0),save:(k,v)=>memory[k]=v,unlocked:9,T:(a,b)=>a,still:{matches:true},laneY:n=>126+n*62,bowX:138,ride:null,marineFX:quiet,chime:quiet,floater:quiet,tell:quiet,showPassenger:quiet,portReport(){},reviewCall(){},addEventListener(){},$:()=>({}),seaMode:false,beginRace(){},renderSail(){},launchMenu(){}})
