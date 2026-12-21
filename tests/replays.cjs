const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
process.chdir(__dirname+'/../docs')
const f=n=>fs.readFileSync(n+'.js','utf8')
const src=[f('game').slice(f('game').indexOf('const refs='),f('game').indexOf('missions[0].tip=')),...['voyage','patrol','route','motion','lines','field/voice'].map(f),f('local').split('const lexicon')[0],f('alternate'),f('watch')].join('\n')
const main=()=>{
 const oracle=[
 'Elastic Agent','Elasticsearch','Kibana','Fleet Server','Logstash',T('Last 15 min','최근 15분'),'Green',T('Node A','A 노드'),T('New logs appear later','검색 반영 지연'),
 'keyword','text','date','dissect','convert','lowercase','WHERE w > 40','BY ship','SORT delay ASC','term','match','ship.keyword','Fleet Server','Logstash','Elasticsearch','LIMIT 3','WHERE','Yellow',
 'Elastic Agent','Elasticsearch','Kibana','Fleet Server','Logstash',T('A time field','시간 필드'),'Red',T('Not yet','아직 불가'),'Refresh','integer','boolean','keyword','dissect','convert','lowercase','WHERE d <= 12','BY port','SORT wind DESC','exists','match_all','notes (text)','Elasticsearch','Logstash','Elasticsearch','LIMIT 5','STATS','Green']
 assert.equal(calls.length,81)
 assert.equal(new Set(calls.map(c=>c[0])).size,81)
 for(let i=0;i<calls.length;i++){
  let q=calls[i]
  assert.equal(q.length,6)
  if(i>=27)assert.equal(q[1],oracle[i-27])
  assert.equal(new Set(q.slice(1,4)).size,3)
  assert(refs[q[5]]&&q[4]&&radioLines['q'+i]&&fs.existsSync('radio/q'+i+'.mp3'))
  if(ko)assert.equal(q[0],radioLines['q'+i][1])
 }
 let seed=1234,random=()=>((seed=seed*16807%2147483647)/2147483647),total=0,checks=0
 for(let i=0;i<9;i++){
  let combinations=new Set()
  for(let n=0;n<27;n++){
   const p=incidentPlan(i,n),next=incidentPlan(i,n+1)
   assert(p.keys.every(q=>!next.keys.includes(q)))
   combinations.add([...p.keys].sort((a,b)=>a-b).join(','))
  }
  assert.equal(combinations.size,27)
  let last=null,seen=new Set(),labels=new Set()
  for(let n=0;n<10;n++){
   let p=incidentPlan(i,n,2,random)
   if(last){
    assert.notEqual(p.kind,last.kind)
    assert(!p.keys.some(q=>last.keys.includes(q)))
    assert.equal(p.keys[0]%27,cardIds(i)[1])
   }
   last=p;p.keys.forEach(q=>seen.add(q))
   if(n)labels.add(p.kind)
   for(const easy of [true,false])for(let pilot=0;pilot<3;pilot++)for(let trial=0;trial<3;trial++){
    save('specialist',pilot)
    let g=ride=prepareVoyage(i,easy,p,random)
    assert.equal(g.pilot,pilot)
    if(n){
     for(let k=1;k<g.events.length;k++){
      let a=g.events[k-1],b=g.events[k]
      assert(b.at-a.at>(b.type==='gate'?8:1.22),[i,n,a.type,b.type,b.at-a.at])
     }
    }
    for(let e of g.events.filter(e=>e.type==='gate')){
     if(pilot+trial===0&&!easy&&n<=2){
      for(let lane=0;lane<3;lane++)for(let mode=0;mode<3;mode++){
       let check={...g,state:'sailing',history:[],events:[{...e,steered:mode!==0}],t:e.at-.02,lane}
       if(!mode){commitAction(check,()=>{});assert.equal(check.history.length,0)}
       if(mode===2)commitAction(check,()=>{})
       else sail(check,.08,()=>{})
       const h=check.history[0]
       assert.equal(h.correct,mode!==0&&e.answers[lane]===calls[e.question][1])
       if(!mode)assert.equal(h.choice,null)
       accountForCall(g,h)
       assert.equal(!!(read('mistakes'+i,7)&1<<cardIds(i).indexOf(e.question%27)),!h.correct)
       checks++
      }
     }
    }
    const emit=(kind,e)=>{impactFX(kind,e);markWatch(g,kind,e)}
    g.state='sailing'
    while(g.state==='sailing'){
     let e=g.events.find(e=>!e.done)
     if(e){
      let t=e.at-g.t
      if(e.type==='gate')e.steered=true
      g.lane=e.starLane!=null&&pilot===1?e.starLane:e.lane
      if(e.type==='reef'){
       if(p.kind===1&&t<.99&&!g.cool)boostRide(g)
       if(!g.boost&&!(p.kind===1&&!g.cool))g.lane=[0,1,2].find(x=>x!==e.lane&&x!==e.other)
      }
      if(e.type==='wall'&&t<1&&!g.cool)boostRide(g)
      if(e.type==='raft'&&p.kind===2&&t<.6)commitAction(g,emit)
      if(e.type==='gate'&&trial===1&&imminent(g))commitAction(g,emit)
     }
     sail(g,.083+random()*.115,emit)
    }
    assert.equal(g.state,'won',[i,n,g.reason])
    if(n){
     assert.equal(g.tally,2,[i,n,p.kind,pilot,trial,g.tally,g.events.filter(e=>e.type==='reef').map(e=>e.at)])
     if(trial===1){
      let offers=g.events.filter(e=>e.starLane!=null)
      assert.equal(offers.length,3)
      for(const e of offers){
       assert.notEqual(e.lane,e.starLane)
       assert.equal(!!e.starred,pilot===1)
       assert(pilot===1?e.earned===240:e.earned>0&&e.earned<=160)
      }
     }
     awardWatch(g)
    }
    assert.equal(g.repairs,3)
    total++
   }
  }
  assert.equal(labels.size,3);assert.equal(seen.size,9);assert.equal(badgesAt(i),7)
 }
 assert.equal(wakeCount(),9)
 console.log(ko?'KO':'EN',total,'patrols and bonus goals,',checks,'answer checks including no-response, all 27 pins and 9 wakes OK')
}
for(let ko of [false,true]){
 let memory={}
 vm.runInNewContext(src+'\n;('+main.toString()+')()',{assert,console,ko,fs,read:(k,m)=>Math.min(m,memory[k]||0),save:(k,v)=>memory[k]=v,unlocked:0,T:(a,b)=>ko?b:a,still:{matches:true},laneY:n=>126+n*62,bowX:138,ride:null,marineFX:()=>{}})
}
