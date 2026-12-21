// One campaign. Replays draw a new incident and a fresh question for each skill.
// The first visit to each port keeps its original teaching sequence.
const dispatchTypes=[
 [T('Adrift','표류 구조'),T('Steer into two drifting rafts without using the winch.','흘러가는 뗏목 두 척에 구조줄 없이 직접 다가가세요.')],
 [T('Reef breaker','암초 돌파'),T('Use Boost to break through two reefs.','암초가 가까이 오면 부스트를 쓰세요. 두 번 돌파하면 성공이에요.')],
 [T('Line rescue','정밀 구조'),T('Rescue two rafts with the winch. Wait for each ring to turn gold.','뗏목 두 척을 구조하세요. 원이 금색일 때마다 구조줄을 던지세요.')]
]
const watchSubs=['메이데이! 메이데이! 뗏목이 떠내려가요! 구해 주세요!','앞에 암초가 있어요! 부스트로 뚫고 지나가세요!','도와주세요! 금색 원이 보일 때 구조줄을 던져요!','물살이 거세요! 떠내려가는 뗏목을 따라가세요.','돌풍이 몰려와요! 암초를 향해 부스트를 쓰세요!','구조줄 준비 완료! 금색으로 바뀔 때 당기세요!']
if(ko)watchSubs.forEach((s,i)=>radioLines['watch'+i][1]=s)
function sortieNo(i){return read('sortie'+i,1e8)||(seaDone(i)?1:0)}
function badgesAt(i){return read('watchPins'+i,7)}
function cardIds(i){return courses[i].events.filter(e=>e[1]==='gate').map(e=>e[2])}
// Each digit selects a scenario for one topic. The first three trips cover
// every card. Adjacent rows share no card, including at the wraparound.
const rotation=['000','121','212','100','021','112','200','012','221','102','010','201','122','011','202','120','211','020','101','222','110','001','220','002','210','022','111']
function incidentPlan(i,n,missed=0,rng=Math.random){
 const base=cardIds(i)
 if(!n)return {n,kind:-1,keys:base,missed:0,voice:introKey(i)}
 const kind=([0,1,2,1,0,2][(n-1)%6]+i)%3
 const order=base.map((id,k)=>({missed:!!(missed&(1<<k)),salt:rng(),
  // Separate adjacent variants even at the boundary between two cycles.
  id:id+27*Number(rotation[n%rotation.length][k])}))
 order.sort((a,b)=>Number(b.missed)-Number(a.missed)||a.salt-b.salt)
 return {n,kind,keys:order.map(x=>x.id),missed,voice:'watch'+(kind+3*(Math.floor((n-1)/3)%2))}
}
function nextIncident(i){
 return incidentPlan(i,sortieNo(i),read('mistakes'+i,7))
}
function prepareVoyage(i,easy,plan,rng=Math.random){
 const g=createRide(i,easy,rng)
 g.watch=plan;g.tally=0;g.trail=badgesAt(i)===7
 if(!plan.n)return g
 // Keep a clear interval for every radio call. Vary arrival times within each
 // group, swapping the pickup order but never the prerequisites of the course.
 const slots=g.events.filter(e=>e.type==='gate')
 const blocks=[[],[],[]]
 for(const e of g.events){
  if(e.type==='gate')continue
  let b=slots.findIndex(a=>a.at>e.at)
  if(b>=0)blocks[b].push(e)
 }
 let last=-1
 for(const [j,part] of blocks.entries()){
  const gate=slots[j],qid=plan.keys[j]
  Object.assign(gate,{question:qid,answers:gate.ids.map(k=>calls[qid][k])})
  const originalAt=gate.at
  gate.at=Math.min(58.3,originalAt+.18+rng()*.32)
  const start=j===0?3.2+rng()*.7:slots[j-1].at+2.05+rng()*.36
  const end=gate.at-8.15-rng()*.16
  // Never open with a reef. Avoid two moving hazards arriving together.
  let pool=part.slice()
  if(!j)pool.splice(0,1)
  for(let k=pool.length-1;k>0;k--){
   const other=Math.floor(rng()*(k+1));[pool[k],pool[other]]=[pool[other],pool[k]]
  }
  if(!j)pool.unshift(part[0])
  for(const [k,e] of pool.entries()){
   const first=j===0&&k===0
   e.at=start+k*(end-start)/(pool.length-1)
   e.lane=first?(plan.n+i)%3:(last+1+Math.floor(rng()*2))%3
   if(e.other!=null)e.other=(e.lane+1+Math.floor(rng()*2))%3
   if(plan.kind===0&&e.type==='raft')e.drift=e.lane===1?(rng()<.5?0:2):1
   if(plan.kind===1&&e.type==='reef')e.breaker=true
   last=e.lane
  }
 }
 g.events.sort((a,b)=>a.at-b.at)
 return g
}
function openWatch(g){
 if(!g.watch||g.departed)return
 g.departed=true
 save('sortie'+g.index,Math.max(g.watch.n+1,sortieNo(g.index)))
}
function accountForCall(g,h){
 const bit=1<<cardIds(g.index).indexOf(h.id%27),old=read('mistakes'+g.index,7)
 save('mistakes'+g.index,h.correct?old&~bit:old|bit)
}
function markWatch(g,kind,e){
 if(!e||!g.watch||g.watch.kind<0||g.tally>=2)return false
 let good=[e.drift!=null&&kind==='collect'&&!e.pulled,e.breaker&&kind==='smash',e.perfect&&kind==='collect'][g.watch.kind]
 if(!good)return false
 g.tally++
 if(g.tally===2){g.points+=300;g.crownTime=g.t}
 return true
}
function awardWatch(g){
 if(g.state!=='won'||g.tally!==2)return ''
 const before=badgesAt(g.index),after=before|(1<<g.watch.kind)
 save('watchPins'+g.index,after)
 return before!==7&&after===7?T('Aurora wake unlocked!','오로라 물결을 획득했어요!'):before!==after?T('New pin · ','새 휘장 · ')+dispatchTypes[g.watch.kind][0]:T('Bonus complete','추가 목표 달성')
}
function wakeCount(){
 return courses.filter((_,i)=>badgesAt(i)===7).length
}
function watchLog(){
 return '<details class="pins"><summary>'+T('Special missions','특별 임무')+' · '+courses.map((_,i)=>badgesAt(i).toString(2).split('1').length-1).reduce((a,b)=>a+b,0)+'/27</summary><p>'+T('Each port has three pins. Complete the bonus and reach port to earn one. Collect a full set to leave an aurora wake on that route.','항구마다 특별 임무가 세 가지 있어요. 추가 목표를 달성하고 입항하면 휘장을 받아요. 한 항구에서 세 개를 모두 모으면 그 항로에서 배 뒤로 오로라가 펼쳐져요.')+'</p>'+courses.map((s,i)=>'<div class="pinrow"><b>'+s.name+'</b>'+dispatchTypes.map(([title],k)=>'<span class="'+(badgesAt(i)&1<<k?'earned':'')+'">'+(badgesAt(i)&1<<k?'✓ ':'')+title+'</span>').join('')+'</div>').join('')+'</details>'
}
function watchLabel(g){
 const kind=g.watch?.kind
 return kind>=0?'◆ '+dispatchTypes[kind][0]+' '+g.tally+'/2':''
}
function watchBrief(g){
 const w=g.watch
 if(!w||w.kind<0)return ''
 return '<div class="watchBrief"><b>◆ '+T('Bonus · ','추가 목표 · ')+dispatchTypes[w.kind][0]+' · +300</b> '+dispatchTypes[w.kind][1]+'</div>'
}
function raftLane(e,g){
 if(e.drift==null||still.matches)return e.lane
 const f=clamp((e.at-g.t-.84)/2.05,0,1)
 return e.lane+(e.drift-e.lane)*f*f*(3-2*f)
}
function watchScene(g,t){
 if(!g.watch)return
 const k=g.watch.kind
 if(k===1){
  rect(0,0,W,H,'#130e423c')
  if(!still.matches)for(let j=0;j<54;j++){
   let x=(j*47+W-(t*76)%W)%W,y=(j*89+t*139)%H
   line(x,y,x-7,y+8,'#aad9f89f')
  }
 }else if(k===0){
  for(let j=0;j<24;j++){
   const x=(j*41+W-(t*56)%W)%W,y=112+j*79%151+Math.sin(t*3+j)*6
   rect(x,y,12,1,'#87fffa80');rect(x+5,y+2,13,1,'#d5fffb60')
  }
 }else if(k===2){
  rect(0,0,W,93,'#ec6c531f')
  for(let j=0;j<38;j++)rect((W+j*89-t*18%W)%W,95+(j*61+5*Math.sin(t+j))%183,3,1,'#ffc254')
 }
 if(g.trail){
  for(let n=0;n<100;n++){
   const y=laneY(g.y)+Math.sin(n*.15+t*7)*n*.103
   rect(bowX-31-n,y-1,2,3,'#93ffef');rect(bowX-31-n,y-6,3,2,'#e095ff');rect(bowX-31-n,y+5,3,2,'#ffdf73')
  }
 }
}
