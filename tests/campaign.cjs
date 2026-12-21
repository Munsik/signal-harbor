// node tests/campaign.cjs — deterministic simulation, no browser state required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
process.chdir(__dirname+'/../docs')
const src="function read(k){return k==='specialist'?id:snapshot[k]||0}\n"+['voyage','patrol','lines','motion','route'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n')
const run=()=>{
 assert.equal(courses.length,9)
 assert.equal(calls.length,27)
 assert.equal(career(31,31,9,0).won,false)
 assert.equal(career(31,31,8,1).won,false)
 assert.equal(career(27,31,9,1).won,false)
 assert.equal(career(31,31,9,1).won,true)
 assert.equal(career(31,31,9,1).exp,1625)
 assert.equal(career(0,0,0,0).title,'Cadet')
 for(const name of Object.keys(radioLines))assert.ok(fs.existsSync('radio/'+name+'.mp3'),name)
 for(let i=0;i<calls.length;i++)assert.ok(radioLines['q'+i]&&refs[calls[i][5]])
 for(const type of ['wall','crate','ring']){
  const g=createRide(0);g.state='sailing';g.events=[{type,lane:1,at:1}]
  if(type==='wall')boostRide(g)
  for(let i=0;i<12;i++)sail(g,.1,()=>{})
  assert.equal(g.extra,1);assert.equal(g.points,150)
 }
 let runs=0
 for(let i=0;i<9;i++)for(let easy of [true,false])for(let actor=0;actor<3;actor++)for(let test=0;test<24;test++){
  id=actor
  let seed=test*276311+7,rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const quick=test%2===0,g=ride=createRide(i,easy,rand)
  assert.equal(g.pilot,actor);assert.equal(g.shield,actor===0)
  assert.equal(g.reload,actor===1?6:8);assert.equal(g.reach,actor===2?2.5:1.85)
  let earned=0
  const emit=(k,e)=>{
   impactFX(k,e)
   if(k==='collect'){e.taken=true;earned+=e.earned}
   if(k==='smash')earned+=75
   if(k==='dodge')earned+=25
  }
  g.state='sailing'
  while(g.state==='sailing'){
   const e=g.events.find(e=>!e.done)
   if(e){
    if(e.type==='gate')e.steered=true
    g.lane=e.type==='reef'?[0,1,2].find(l=>l!==e.lane&&l!==e.other):e.lane
    if(e.type==='wall'&&e.at-g.t<1.2&&!g.cool)boostRide(g)
   }
   const act=actionTarget(g)
   if(quick&&act&&(act.type==='gate'||act.at-g.t<.58))commitAction(g,emit)
   sail(g,.02+rand()*.14,emit)
  }
  assert.equal(g.state,'won',JSON.stringify({i,test,reason:g.reason,extra:g.extra}))
  assert.equal(g.points,earned+Math.round(g.gap*4),'points must include each pickup and finish bonus')
  assert.equal(g.repairs,3);assert.equal(g.crew,g.events.filter(e=>e.type==='raft').length)
  for(const row of g.history)assert.equal(row.answer,calls[row.id][1])
  if(i>=3)assert.equal(g.extra,3)
  if(quick){assert.equal(g.perfects,g.crew);assert.equal(g.events.filter(e=>e.bonus).length,3)}
  if(g.spec.quota){g.extra=g.spec.quota-1;assert.ok(endReason(g))}
  runs++
 }
 for(let i=0;i<9;i++){
  const g=createRide(i);g.state='sailing'
  while(g.state==='sailing')sail(g,.02,()=>{})
  assert.equal(g.state,'lost')
 }
 for(const rank of [0,1,2,3,4,5]){
  const saved=snapshot
  saved.fieldDone=rank===0?0:rank===1?3:31
  saved.blackout=rank===5?100:0
  unlocked=[0,0,0,3,7,9][rank]
  const g=createRide(0);assert.equal(g.rank,rank);assert.equal(g.gilded,rank===5)
  assert.equal(g.gap,rank>=1?84:78)
  assert.equal(g.reload,rank>=2?7.5:8);assert.equal(g.reach,rank>=3?2.75:2.5)
  g.state='sailing';g.gap=19;sail(g,0,()=>{})
  assert.equal(g.gap,rank>=4?37:19)
 }
 console.log(runs,'complete patrols, 9 idle failures, 27 voiced questions and captain rank OK')
}
vm.runInNewContext(src+'\n;('+run.toString()+')()', {console,assert,fs,ko:false,T:english=>english,id:0,snapshot:{},refs:Array(9).fill('doc'),still:{matches:true},laneY:n=>126+n*62,marineFX:()=>{},bowX:138,ride:null,unlocked:0})
