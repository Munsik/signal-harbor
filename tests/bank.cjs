// node tests/bank.cjs — the question bank, its official-doc evidence and how calls are picked.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
process.chdir(__dirname+'/../docs')
const f=n=>fs.readFileSync(n+'.js','utf8')
const src=[f('game').slice(f('game').indexOf('const refs='),f('game').indexOf('missions[0].tip=')),...['voyage','patrol','route','motion','lines','field/voice'].map(f),f('local').split('const lexicon')[0],f('alternate'),f('watch'),f('bank')].join('\n')
const main=()=>{
 const total=81+bankCalls.length
 assert.equal(calls.length,total)
 assert.equal(callProof.length,81)
 assert.equal(new Set(calls.map(c=>c[0])).size,total)
 assert.equal(new Set(bankCalls.map(r=>r.key)).size,bankCalls.length)
 for(let id=0;id<total;id++){
  const c=calls[id],m=callMeta[id]
  assert.equal(c.length,6,id)
  assert.equal(new Set(c.slice(1,4)).size,3,id)
  assert.ok(c[4],id)
  const path=refs[c[5]]
  assert.match(path,/^(reference|get-started|manage-data|explore-analyze|troubleshoot|deploy-manage)\/[a-z0-9\-\/]+(#[a-z0-9\-]+)?$/,id+' '+path)
  assert.ok(m.quote&&m.quote.length>12&&!/\{\{/.test(m.quote),id)
  assert.ok(callTopics.some(t=>t[0]===m.topic),id)
  assert.ok(radioLines['q'+id]&&fs.existsSync('radio/q'+id+'.mp3'),id)
  if(ko)assert.equal(radioLines['q'+id][1],c[0],id)
 }
 for(const r of bankCalls){
  assert.ok(!r.wrong.includes(r.answer),r.key)
  assert.ok(r.wrong.length>=2&&new Set(r.wrong).size===r.wrong.length,r.key)
  if(r.wrongKo){assert.equal(r.wrongKo.length,r.wrong.length,r.key);assert.ok(!r.wrongKo.includes(r.answerKo),r.key)}
  assert.ok(r.ko&&r.whyKo&&r.spoken&&r.block>=0&&r.block<9,r.key)
  assert.ok(/[가-힣]/.test(r.ko)&&/[가-힣]/.test(r.whyKo),r.key)
 }
 for(const [key] of callTopics)assert.ok(calls.filter((_,id)=>callMeta[id].topic===key).length>=8,key)
 for(const k of ['quizzes','island','faults'])for(const [path,quote] of sideProof[k])assert.ok(path&&!path.startsWith('http')&&quote.length>12,k)
 assert.equal(sideProof.quizzes.length,quizzes.length);assert.equal(sideProof.island.length,5);assert.equal(sideProof.faults.length,10)

 let seed=99,rng=()=>((seed=seed*16807%2147483647)/2147483647),runs=0
 for(let i=0;i<9;i++){
  const base=cardIds(i),pool=poolFor(i,false)
  assert.ok(pool.length>=11,i)
  // First trip: one version of each of the stage's three skills.
  const first=incidentPlan(i,0,0,rng)
  assert.deepEqual(first.keys.map(id=>id%27),base)
  first.keys.forEach(id=>noteAnswer(id,true,1000+runs++))
  // Replays: three different calls, and nothing repeats until the stage pool runs out of unseen calls.
  const seen=new Set(first.keys),fresh=pool.length-3
  for(let n=1;n<=Math.floor(fresh/3);n++){
   const p=incidentPlan(i,n,0,rng)
   assert.equal(p.keys.length,3)
   assert.equal(new Set(p.keys).size,3)
   if(n===1)assert.equal(new Set(p.keys.map(id=>callMeta[id].family)).size,3)
   p.keys.forEach(id=>{assert.ok(!seen.has(id),[i,n,id]);assert.ok(pool.includes(id));seen.add(id);noteAnswer(id,true,1000+runs++)})
  }
  // A missed call brings its skill back first, as another version when one exists.
  const miss=[...seen].find(id=>id<81)
  noteAnswer(miss,false,1000+runs++)
  const back=incidentPlan(i,9,0,rng)
  assert.equal(callMeta[back.keys[0]].family,callMeta[miss].family)
  assert.notEqual(back.keys[0],miss)
  // Once the skill is answered correctly again, it no longer jumps the queue.
  noteAnswer(back.keys[0],true,1000+runs++)
  const after=incidentPlan(i,10,0,rng)
  assert.ok(after.keys.every(id=>callMeta[id].family!==callMeta[miss].family||id===miss))
  // Gates carry the planned call, and the right answer sits in exactly one lane.
  for(const easy of [false,true]){
   const g=prepareVoyage(i,easy,back,rng)
   const gates=g.events.filter(e=>e.type==='gate')
   assert.deepEqual(gates.map(e=>e.question),back.keys)
   for(const e of gates){
    assert.equal(e.answers.filter(a=>a===calls[e.question][1]).length,1)
    assert.equal(!!e.hard,callMeta[e.question].hard)
    const check={...g,state:'sailing',history:[],events:[{...e,steered:true}],t:e.at-.02,lane:e.answers.indexOf(calls[e.question][1]),points:0,chain:0}
    sail(check,.08,()=>{})
    assert.equal(check.history[0].correct,true)
    accountForCall(g,check.history[0])
   }
  }
 }
 // The first trip still works for a new player on every stage.
 bookCache={seen:{},right:{},wrong:{},last:{},streak:0,best:0,daily:{}}
 for(let i=0;i<9;i++){const p=incidentPlan(i,0);assert.deepEqual(p.keys.map(id=>id%27),cardIds(i))}
 // Today's watch: same five calls for a date, five topics, one correct option each.
 const a=dailySet('2027-01-04'),b=dailySet('2027-01-04'),c=dailySet('2027-01-05')
 assert.deepEqual(a,b);assert.notDeepEqual(a.map(q=>q.id),c.map(q=>q.id))
 for(const day of ['2027-01-01','2027-02-14','2027-12-31']){
  const set=dailySet(day)
  assert.equal(new Set(set.map(q=>callMeta[q.id].topic)).size,5)
  for(const q of set){assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.equal(q.options[q.answer],calls[q.id][1])}
 }
 const s=bookStats()
 assert.equal(s.total,total);assert.equal(s.topics.reduce((n,t)=>n+t.total,0),total)
 assert.equal(captainTier({solved:total,total}),2);assert.equal(captainTier({solved:Math.ceil(total*.6),total}),1);assert.equal(captainTier({solved:3,total}),0)
 console.log(ko?'KO':'EN',total,'calls with official quotes,',runs,'answers across 9 stage pools OK')
}
for(let ko of [false,true]){
 let memory={}
 vm.runInNewContext(src+'\n;('+main.toString()+')()',{assert,console,ko,fs,read:(k,m)=>Math.min(m,memory[k]||0),save:(k,v)=>memory[k]=v,unlocked:0,T:(a,b)=>ko?b:a,still:{matches:true},laneY:n=>126+n*62,bowX:138,ride:null,marineFX:()=>{},portReport(){},reviewCall(){},addEventListener(){},$:()=>({})})
}
