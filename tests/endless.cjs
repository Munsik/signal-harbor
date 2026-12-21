// node tests/endless.cjs — Open Sea legs, difficulty curve, calls, and layout-independent keys.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
process.chdir(__dirname+'/../docs')
const f=n=>fs.readFileSync(n+'.js','utf8')
const src=[f('engine').split('const levels')[0],f('game').slice(f('game').indexOf('const refs='),f('game').indexOf('missions[0].tip=')),...['voyage','patrol','route','motion','lines','field/voice'].map(f),f('local').split('const lexicon')[0],f('alternate'),f('watch'),f('bank'),f('endless')].join('\n')
const main=()=>{
 // Korean layout: E sends key 'ㄷ' and P sends 'ㅔ', but the physical codes stay KeyE and KeyP.
 assert.equal(gameKey({code:'KeyE',key:'ㄷ'}),'e');assert.equal(gameKey({code:'KeyP',key:'ㅔ'}),'p')
 assert.equal(gameKey({code:'KeyE',key:'Process'}),'e');assert.equal(gameKey({code:'KeyW',key:'ㅈ'}),'w')
 assert.equal(gameKey({code:'Digit2',key:'2'}),'2');assert.equal(gameKey({code:'Numpad3',key:'3'}),'3')
 assert.equal(gameKey({code:'Space',key:' '}),' ');assert.equal(gameKey({code:'',key:'ArrowUp'}),'arrowup')
 assert.equal(typing({target:{tagName:'INPUT'}}),true);assert.equal(typing({target:{tagName:'CANVAS'}}),false)
 const legs={}
 for(const style of ['perfect','sloppy','idle'])for(let trial=0;trial<6;trial++){
  let seed=trial*7919+11,rng=()=>((seed=seed*16807%2147483647)/2147483647)
  const g=makeEndless(rng);g.state='sailing'
  while(g.state==='sailing'&&g.t<900){
   const e=g.events.find(e=>!e.done)
   if(e&&style!=='idle'){
    const t=e.at-g.t
    if(e.type==='gate'&&t<5){e.steered=true;g.lane=style==='sloppy'&&rng()<.35?(e.lane+1)%3:e.lane}
    else if(e.type==='reef'){if(t<1.5)g.lane=[0,1,2].find(x=>x!==e.lane&&x!==e.other)}
    else if(e.type==='wall'){if(t<1&&!g.cool)boostRide(g)}
    else if(t<1.5)g.lane=e.lane
    if(!g.cool&&g.gap<70&&!(e.type==='wall'&&t<8))boostRide(g)
   }
   sail(g,.1,()=>{})
  }
  assert.equal(g.state,'lost',[style,trial])
  assert.equal(new Set(g.history.map(h=>h.id)).size,g.history.length)
  const gates=g.events.filter(e=>e.type==='gate')
  for(const e of gates){
   assert.equal(e.answers.filter(a=>a===calls[e.question][1]).length,1)
   assert.equal(e.answers[e.lane],calls[e.question][1])
   const before=g.events.filter(x=>x!==e&&x.at<e.at&&x.at>e.at-8)
   assert.equal(before.length,0,'clear water before a call')
  }
  ;(legs[style]=legs[style]||[]).push(g.endless.cleared)
 }
 const avg=k=>legs[k].reduce((a,b)=>a+b,0)/legs[k].length
 assert.ok(avg('perfect')>=12&&avg('perfect')<=25,legs.perfect)
 assert.ok(avg('sloppy')<avg('perfect'),legs)
 assert.ok(avg('idle')<=3,legs.idle)
 console.log('Open Sea legs ·',Object.entries(legs).map(([k,v])=>k+' '+v.join('/')).join(' · '),'· keys OK')
}
let memory={}
vm.runInNewContext(src+'\n;('+main.toString()+')()',{assert,console,ko:false,fs,read:(k,m)=>Math.min(m,memory[k]||0),save:(k,v)=>memory[k]=v,unlocked:1,T:(a,b)=>a,still:{matches:true},laneY:n=>126+n*62,bowX:138,ride:null,marineFX:()=>{},portReport(){},reviewCall(){},addEventListener(){},$:()=>({}),seaMode:false,beginRace(){},renderSail(){},launchMenu(){}})
