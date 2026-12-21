// Original teaching routes in sailing seconds. Replays use a different schedule.
const courses=[
 {name:'Rogue Wave',place:'Beacon Bay',intro:'Mayday! A ferry broke apart at the reef. Pick up the crew and restore the harbor links before the wave catches you.',
 goal:2,fix:2,drain:1.6,speed:68,events:[[4,'raft',0],[7,'reef',0],[10,'raft',2],[19,'gate',0],[23,'reef',2],[26,'raft',1],[29,'cell',0],[38,'gate',1],[42,'reef',1],[45,'raft',2],[48,'reef',2],[57,'gate',2]],end:60},
 {name:'Radio Silence',place:'North Channel',intro:'A relay has gone silent. Find the stranded pilots, dodge drifting debris and bring their stations back online.',
 goal:3,fix:2,drain:2,speed:84,events:[[3,'raft',2],[6,'reef',2,1],[9,'raft',1],[17,'gate',3],[20,'cell',1],[23,'raft',0],[26,'reef',0,2],[29,'raft',2],[37,'gate',4],[40,'reef',0,1],[43,'raft',1],[46,'reef',1],[49,'cell',0],[57,'gate',5]],end:60},
 {name:'Last Light',place:'Tempest Point',intro:'The outer breakwater is failing. We have one minute to reach the last ferry. Keep the cluster online all the way home.',
 goal:4,fix:3,drain:2.35,speed:99,events:[[3,'raft',1],[5.5,'reef',1,2],[8,'raft',0],[16,'gate',6],[19,'reef',0,2],[21,'raft',1],[23,'cell',2],[25,'reef',2,0],[27,'raft',0],[35,'gate',7],[38,'reef',0,1],[40,'raft',2],[42,'reef',2],[44,'cell',0],[46,'raft',1],[49,'reef',0,1],[57,'gate',8]],end:60}
]
// [radio message, correct lane label, distractors, explanation, field guide index]
const calls=[
 ['What should we install on the ship’s server to collect logs?','Elastic Agent','Kibana','Elasticsearch','Elastic Agent collects events on the server and sends them to the destination you configure.',1],
 ['Where do we index and search the ship’s logs?','Elasticsearch','Fleet Server','Kibana','Elasticsearch stores and indexes the logs for search.',0],
 ['Which app lets the captain see rescue calls on a dashboard?','Kibana','Logstash','Elastic Agent','Kibana displays dashboards backed by Elasticsearch queries.',0],
 ['Which service do Fleet-managed agents check in with?','Fleet Server','Logstash','Discover','Policy check-ins use Fleet Server. Log output travels separately.',2],
 ['Which output can relay logs if Agent can’t reach Elasticsearch directly?','Logstash','Kibana','Fleet Server','Logstash can bridge a restricted route to Elasticsearch.',3],
 ['Discover filters by time. Which field does it use in most cases?','Data view time field','Indexing time','Agent start time','In most cases, the time filter uses the time field set in the data view.',4],
 ['Only one replica is unassigned. What color is the cluster status?','Yellow','Green','Red','Yellow means only replica shards are unassigned.',6],
 ['The primary is on node A. Node B is eligible. Where can its replica go?','Node B','Node A','No replica allowed','Copies of a shard must reside on different nodes.',8],
 ['New logs can wait to appear in search. What could speed up indexing?','Refresh less often','Refresh more often','Refresh on every write','A longer refresh interval can reduce indexing work and delay search visibility.',7]
]
function createRide(index,easy=false,rnd=Math.random){
 let spec=courses[index]
 let flip=rnd()<.5
 let events=spec.events.map(([at,type,n,other])=>{
 if(type==='gate'){
 let card=calls[n],ids=[1,2,3]
 for(let i=2;i>0;i--){let j=Math.floor(rnd()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 return {type,at,question:n,ids,answers:ids.map(id=>card[id]),lane:ids.indexOf(1)}
 }
 let side=u=>flip?2-u:u
 return {type,at,lane:side(n),other:other==null?null:side(other)}
 })
 return newPilot({index,easy,spec,events,t:0,gap:78,lane:1,y:1,crew:0,repairs:0,points:0,chain:0,bestChain:0,boost:0,cool:0,history:[],state:'ready',hurt:0,combo:0})
}
function imminent(g){return g.events.find(e=>e.type==='gate'&&!e.done&&e.at-g.t<=7.6)}
function boostRide(g){
 if(g.cool>0||g.state!=='sailing')return false
 g.boost=Math.max(g.boost,1.75);g.cool=g.reload
 const wave=g.events.find(e=>e.type==='wall'&&!e.done&&e.called)
 if(wave&&wave.at-g.t<3)g.boost=Math.max(g.boost,wave.at-g.t+.25)
 g.gap=Math.min(100,g.gap+14);return true
}
function endReason(g){
 if(g.gap<=0)return 'The wave caught us. Boost to gain distance or break through a reef.'
 if(g.extra<g.spec.quota)return g.spec.job==='mix'?'Recover the crate, sail through the ring and boost through the wave wall.':g.spec.job==='wall'?'Use Boost just before a wave wall reaches the bow.':g.spec.job==='ring'?'Steer through the center of the gold rings.':'Sail into the floating supply crates.'
 if(g.crew<g.spec.goal)return 'We reached shore without enough crew. Follow the orange SOS rafts.'
 if(g.repairs<g.spec.fix)return 'We missed too many calls. Pick an answer before each timer runs out.'
 return ''
}
function sail(g,dt,emit){
 if(g.state!=='sailing')return
 dt*=g.easy?.66:1
 g.t=Math.min(g.spec.end,g.t+dt)
 for(let k of ['cool','boost','hurt','combo'])g[k]=Math.max(0,g[k]-dt)
 g.gap-=g.spec.drain*dt*(g.easy?.72:1)
 g.y+=Math.max(-dt*6,Math.min(dt*6,g.lane-g.y))
 for(let e of g.events){
 if(e.done)continue
 if(e.at>g.t){
 if(e.breaker&&!e.charged&&e.at-g.t<=1.55){e.charged=true;g.cool=0}
 if(!e.called&&e.at-g.t<(e.type==='gate'?7.6:Math.min(3,330/g.spec.speed))){e.called=true;if(e.type==='wall')g.cool=0;emit('cue',e)}
 continue
 }
 e.done=true
 let on=e.type==="gate"?g.lane===e.lane:Math.abs(g.y-e.lane)<.51,hit=on||(e.other!==null&&Math.abs(g.y-e.other)<.51)
 if(e.starLane!=null&&Math.abs(g.y-e.starLane)<.5){
  // One decision and one pickup. A star trades the battery's recharge for points.
  e.starred=e.taken=true;e.earned=240;g.points+=e.earned
  g.chain++;g.bestChain=Math.max(g.bestChain,g.chain);g.combo=1.3
  emit('collect',e);continue
 }
 if(e.type==='gate'){
 const picked=!!(e.locked||e.steered)
 on=picked&&on
 g.history.push({id:e.question,choice:picked?e.ids[g.lane]:null,correct:on,answer:picked?e.answers[g.lane]:T('No answer','응답 없음')})
 if(on)g.repairs++
 }else if(e.type==='raft'&&on)g.crew++
 if(e.type==='reef'){
 if(hit&&!g.boost&&g.shield){g.shield=false;e.taken=true;emit('shield',e)}
 else if(hit&&!g.boost){g.hurt=.55;g.gap-=g.easy?12:23;g.chain=0;emit('hit',e)}
 else if(hit){g.points+=75;emit('smash',e)}
 else{g.points+=25;emit('dodge',e)}
 }else if(extraEvent(e)){
 const ok=e.type==='wall'?g.boost>0:on
 if(ok){
 g.extra++;g.chain++;g.bestChain=Math.max(g.bestChain,g.chain);g.gap+=8
 e.earned=150;g.points+=e.earned;e.taken=true;emit('collect',e)
 }else{
 g.chain=0
 if(e.type==='wall'){
 if(g.shield){g.shield=false;emit('shield',e)}
 else{g.hurt=.55;g.gap-=g.easy?10:19;emit('hit',e)}
 }else emit('miss',e)
 }
 }else if(on){
 g.chain++;g.bestChain=Math.max(g.bestChain,g.chain);g.combo=1.3
 let gain=e.type==='cell'?18:e.type==='gate'?9:5
 g.gap+=gain
 if(e.type==='cell')g.cool=0
 e.earned=(e.type==='gate'?200+(e.hard?150:0):e.type==='raft'?120:60)+Math.min(5,g.chain-1)*20
 if(e.locked)e.earned+=Math.floor(e.saved*15);g.points+=e.earned;emit('collect',e)
 }else if(e.type!=='cell'){
 g.chain=0
 if(e.type==='gate')g.gap-=g.easy?6:12
 emit('miss',e)
 }
 }
 if(g.reserve&&g.gap<20){g.reserve=0;g.gap+=18;g.cool=0;emit('reserve',{})}
 g.gap=Math.min(100,Math.max(0,g.gap))
 if(g.gap<=0||g.t>=g.spec.end){
 g.reason=endReason(g);g.state=g.reason?'lost':'won'
 if(!g.reason)g.points+=Math.round(g.gap*4)
 emit('finish')
 }
}

// Optional actions reward timing. Keeping to the right lane still works.
function actionTarget(g){
 if(g.state!=='sailing')return null
 return imminent(g)||g.events.find(e=>e.type==='raft'&&!e.done&&e.at>g.t&&e.at-g.t<=g.reach)
}
function commitAction(g,emit){
 const target=actionTarget(g)
 if(!target||(target.type==='gate'&&!target.steered))return
 if(target.type==='raft'){
 let remaining=target.at-g.t
 target.perfect=remaining<=.68;target.pulled=true;target.done=true;target.taken=true
 target.earned=target.perfect?320:170;g.points+=target.earned;g.crew++
 g.chain++;g.bestChain=Math.max(g.bestChain,g.chain);g.gap=Math.min(100,g.gap+(target.perfect?12:5))
 g.cable={time:g.t,x:bowX+remaining*g.spec.speed,y:laneY(target.lane)}
 emit('collect',target)
 }else{
 let spare=target.at-g.t
 // Lock the chosen channel now. An early lock can uncover a floating power cell.
 target.locked=true;target.saved=spare;target.at=g.t
 if(spare/(g.easy?.66:1)>=3.5&&target.lane===g.lane){
 target.offered=true
 const newLane=(g.lane+1+(g.index+g.repairs+(g.watch?.n||0))%2)%3
 const starLane=g.watch?.n?3-g.lane-newLane:null
 g.events.push({at:g.t+2.9,type:'cell',lane:newLane,other:null,bonus:true,starLane})
 g.events.sort((a,b)=>a.at-b.at)
 }
 sail(g,0,emit)
 }
}
