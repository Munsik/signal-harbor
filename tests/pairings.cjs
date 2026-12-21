// Run with node tests/pairings.cjs. No DOM, live data or real user saves.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
process.chdir(__dirname+'/../docs')
const file=f=>fs.readFileSync(f+'.js','utf8'),slice=(f,a,b)=>{const s=file(f),i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j)}
const script=[
 slice('game','const refs=',"missions[0].tip="),
 ...['voyage','patrol','route','lines','field/voice'].map(file),
 slice('local','const englishRadio','const lexicon'),
 slice('field/quest','const island=','const slug='),
 slice('field/quest','const faults=','function rushInfo'),
 slice('field/quest','const rules=','function runRush'),
 slice('field/quest','const zones=','function enter'),
 slice('field/quest','const types=','function vault'),
 slice('field/quest','function quiz(','function forest'),
 slice('field/quest','function repair(','function results'),
 slice('field/quest','function newWaveRush()','function updateRace()'),
 slice('field/quest','const shuffle=','const docs='),
 "if(ko){"+slice('training-ko',' const quizKo=', ' const phrasesKo')+"}",
 slice('game','function quiz(ans','function finish(').replace('function quiz','function academyCheck')
].join('\n')
function validate(){
 const lanes=['Elastic Agent','Elasticsearch','Kibana','Fleet Server','Logstash',ko?'최근 1시간':'Last hour','Yellow',ko?'B 노드':'Node B',ko?'refresh 간격 늘리기':'Refresh less often','keyword','text','date','dissect','convert','lowercase','WHERE t >= 70','BY zone','SORT n DESC','term','match','port.keyword','Fleet Server','Logstash','Elasticsearch','LIMIT 1','WHERE','Red']
 const shore=ko?['기상 로그 입력 비활성화','아직 temp_c 필드가 없다','keyword 필드','화면에 보이는 결과','Agent → Fleet Server']:['Disable the weather log input','temp_c does not exist yet','A keyword field','The results on screen','Agent to Fleet Server']
 const grid=[...(ko?['Agent 로그 입력 켜기','로그 입력 파일 경로','dissect로 분리','zone을 소문자로 변환']:['Enable an Elastic Agent log input','The file path in the log input','Dissect the message','Lowercase the zone']),'date','integer','WHERE temp_c >= 70','STATS n = COUNT(*) BY zone','Fleet Server','Elasticsearch']
 const extras=ko?['아니요','Elasticsearch에','아니요','아니요','SORT 다음 LIMIT','Yellow','아니요','Refresh','색인 속도와 검색 반영 시간 측정']:['No','In Elasticsearch','No','No','SORT, then LIMIT','Yellow','No','Refresh','Measure speed and search visibility']
 assert.equal(calls.length,27);assert.equal(faults.length,10);assert.equal(quizzes.length,9)
 let total=0,deck=new Set()
 for(let q=0;q<27;q++){
  assert.equal(calls[q][1],lanes[q])
  assert.equal(new Set(calls[q].slice(1,4)).size,3)
  assert.ok(refs[calls[q][5]]&&calls[q][4]&&radioLines['q'+q])
  if(ko)assert.equal(calls[q][0],radioLines['q'+q][1])
 }
 for(let i=0;i<9;i++){
  assert.ok(radioLines[introKey(i)])
  for(let a of [.12,.45,.8])for(let b of [.1,.7])for(let mode of [false,true])for(let lane of [0,1,2]){
   let n=0;const sample=createRide(i,false,()=>n++%2? a:b)
   for(let e of sample.events.filter(e=>e.type==='gate')){
    let g=createRide(i);g.state='sailing';g.lane=lane;g.events=[e];e.steered=true;g.t=e.at-.1
    let q=e.question,answer=e.answers[lane]
    deck.add(q+':'+e.ids.join(''))
    if(mode)commitAction(g,()=>{});else sail(g,.15,()=>{})
    assert.equal(g.history.length,1)
    let row=g.history[0]
    assert.equal(row.id,q);assert.equal(row.answer,answer)
    assert.equal(row.correct,lanes[q]===answer);assert.equal(row.choice===1,row.correct)
    assert.equal(g.repairs,Number(row.correct));total++
   }
  }
 }
 assert.equal(total,972);assert.equal(deck.size,162)
 for(current=0;current<5;current++){
  let m=island[current];assert.equal(m[10][m[11]],shore[current]);assert.ok(m[9]&&m[7]&&m[8])
  for(let j=0;j<3;j++){
   stars=0;quiz(j,button);assert.equal(!!stars,m[10][j]===shore[current])
  }
 }
 for(level=0;level<9;level++){
  let m=quizzes[level];assert.ok(refs[docs[level]]&&m[3]);assert.equal(m[1][m[2]],extras[level])
  for(let k=0;k<2;k++){bonus=0;academyCheck(k);assert.equal(!!bonus,m[1][k]===extras[level])}
 }
 let cases=0
 faults.forEach((f,k)=>{
  assert.equal(f[2],grid[k]);assert.ok(f[5]);assert.equal(new Set(f.slice(2,5)).size,3)
  for(let opts of [[2,3,4],[2,4,3],[3,2,4],[3,4,2],[4,2,3],[4,3,2]])for(let i=0;i<3;i++){
   state={deck:[f],n:0,opts,lives:3};repair(i,{...button})
   const hit=f[opts[i]]===grid[k]
   assert.equal(state.n,+hit);assert.equal(state.lives,hit?3:2);assert.ok(state.feedback.includes(grid[k]));cases++
  }
 })
 for(let n=0;n<120;n++){
  state={n:n%12};newWaveRush()
  const pass=[v=>v.t>=70,v=>v.t<40,v=>v.zone==='east'&&v.t>=70][state.round]
  assert.equal(state.pack.filter(pass).length,1);assert.ok(pass(state.pack[state.goal]))
 }
 assert.equal(fields.map((k,i)=>k+':'+types[correct[i]]).join(','),'zone:keyword,temp_c:integer,message:text,@timestamp:date')
 for(let z=1;z<=3;z++){
  memory.hotZone=z
  for(let x of samples()){
   assert.equal(process(x,[1,0,2]),null);assert.equal(process(x,[2,1,0]),null)
   assert.deepEqual(process(x,[0,1,2]),process(x,[0,2,1]))
  }
  let hot=samples().map(x=>process(x)).filter(x=>x.temp_c>=70)
  assert.equal(hot.length,4);assert.equal(hot.filter(x=>x.zone===zones[z-1].toLowerCase()).length,3)
 }
 for(let sea=0;sea<=9;sea++)for(let mask=0;mask<32;mask++)for(let end of [0,1]){
  unlocked=sea;memory.fieldDone=mask;memory.blackout=end
  let expect=Array.from({length:9},(_,i)=>i<sea&&(i<5?!!(mask&(1<<i)):i===8?!!end:true))
  assert.equal(nextStage(),expect.includes(false)?expect.indexOf(false):8)
  assert.equal(career().won,expect.every(Boolean))
  expect.forEach((v,i)=>{assert.equal(cleared(i),v);assert.equal(canSail(i),i<sea||i===nextStage())})
 }
 console.log(ko?'KO':'EN',total,'radio submissions,',cases,'blackout submissions, 15 island choices, 18 academy choices, 120 Rush waves, 640 saves OK')
}
for(let ko of [false,true]){
 const memory={},node={style:{},classList:{add:()=>{}},insertAdjacentHTML:()=>{}},empty=()=>{}
 vm.runInNewContext(script+'\n;('+validate.toString()+')()',{
  assert,console,ko,read:k=>memory[k]||0,memory,unlocked:0,current:0,stars:0,bonus:0,level:0,state:{},page:'blitz',
  button:node,root:{querySelector:()=>node},dlg:{open:false,querySelectorAll:()=>[]},$:()=>node,task:empty,updateRace:empty,updateDrill:empty,
  score:()=>0,save:empty,beep:empty,rank:empty,chime:empty,T:(a,b)=>ko?b:a,proofBox:()=>'',sideProof:{island:Array(5).fill(['','']),quizzes:Array(9).fill(['',''])}
 })
}
