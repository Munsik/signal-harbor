// Pearls, fever, near misses, the boatyard and the kraken.
// This layer wraps the route and Open Sea rules. It never moves a raft, a reef or a radio call on the route.

// ---- Saved locker: pearls, paint and everyone rescued so far ----
const deckKey='signalHarbor:deck'
let deckCache=null
function deck(){
 if(deckCache)return deckCache
 let data=null
 try{data=JSON.parse(localStorage.getItem(deckKey))}catch{}
 deckCache=Object.assign({pearls:0,own:{},paint:0,wake:0,bow:0,met:{},krakens:0},data||{})
 return deckCache
}
function storeDeck(){try{localStorage.setItem(deckKey,JSON.stringify(deck()))}catch{}}
const metCount=()=>passengers.filter(p=>deck().met[p[0]]).length

// ---- One sailing: what this run has picked up ----
const feverLength=6,band=n=>Math.max(0,Math.min(2,n))
function funOf(g){
 return g.fun||(g.fun={pearls:[],count:0,got:0,run:0,lastPearl:-9,charge:0,hot:0,slow:0,lane:g.lane,left:null,near:0,aboard:[],fresh:0,sunk:0})
}
const riskyLane=e=>e.type==='reef'
function laneToward(e,from){
 if(!riskyLane(e))return e.lane
 const open=[0,1,2].filter(n=>n!==e.lane&&n!==e.other)
 return open.includes(from)?from:open.sort((a,b)=>Math.abs(a-from)-Math.abs(b-from))[0]
}
// Lay trails between events, so the open water always points at the next good move.
// Radio calls keep clear water: nothing is placed while an answer is due.
function stringPearls(g,rng=Math.random){
 const f=funOf(g),list=g.events.filter(e=>!e.bonus).sort((a,b)=>a.at-b.at)
 let from=1,start=.8
 for(const e of list){
  if(e.type==='gate'){start=e.at+.7;from=null;continue}
  const to=laneToward(e,from??1)
  if(!e.strung&&e.at>g.t){
   e.strung=true
   const end=e.at-(riskyLane(e)?.62:.3),first=Math.max(start,g.t+.5),turn=first+(end-first)*.42
   for(let at=first;at<=end;at+=.27)f.pearls.push({at,lane:from!=null&&at<turn?from:to,v:1})
   // A big pearl right in front of a reef. Grab it, then swerve.
   if(riskyLane(e)&&rng()<.45)f.pearls.push({at:e.at-.42,lane:e.lane,v:5})
  }
  from=to;start=e.at+.45
 }
 f.pearls=f.pearls.filter(p=>!p.done||p.at>g.t-1)
}
// An early right answer used to leave empty water until the old deadline. Fill it with a winding trail.
function bonusTrail(g,from,to){
 const next=g.events.find(e=>!e.done&&!e.bonus&&e.at>g.t),end=Math.min(to,(next?next.at:g.spec.end)-.5),f=funOf(g)
 let k=0
 for(let at=from;at<end;at+=.24,k++)f.pearls.push({at,lane:[1,0,1,2][(Math.floor(k/4)+g.lane)%4],v:1,gold:true})
 return k
}
function pearlShower(g){
 for(let k=0;k<9;k++)for(let lane=0;lane<3;lane++)funOf(g).pearls.push({at:g.t+.6+k*.24+lane*.06,lane,v:1,gold:true})
}
function heat(g,n){
 const f=funOf(g)
 if(f.hot>0)return
 f.charge=Math.max(0,Math.min(100,f.charge+n))
 if(f.charge>=100)startFever(g)
}
function startFever(g){
 const f=funOf(g)
 f.charge=0;f.hot=feverLength;f.fevers=(f.fevers||0)+1
 g.shine=1.6;chime('fever');marineFX('boost');kick(g,3)
 floater(T('FEVER! Pearls ×2','피버 타임! 진주 2배'),-.42,'#ffe27a')
}
function takePearls(g){
 const f=funOf(g)
 for(const p of f.pearls){
  if(p.done||p.at>g.t)continue
  p.done=true
  if(f.hot<=0&&Math.abs(g.y-p.lane)>=.5)continue
  p.taken=true
  const n=p.v*(f.hot>0?2:1)
  f.run=g.t-f.lastPearl<1.3?f.run+1:0;f.lastPearl=g.t
  f.got+=n;g.points+=n*10;deck().pearls+=n
  pearlTick(f.run,p.v>1);heat(g,p.v>1?6:2)
  if(p.v>1)floater('● +'+n,g.y-.3,'#fff3c4')
 }
}
function pearlTick(step,big){
 if(typeof ctx==='undefined'||!ctx||!sound)return
 const scale=[0,2,4,7,9,12,14,16,19,21,24],now=ctx.currentTime,osc=ctx.createOscillator(),amp=ctx.createGain()
 osc.type='sine';osc.frequency.value=(big?392:587)*2**(scale[Math.min(step,scale.length-1)]/12)
 amp.gain.setValueAtTime(big?.09:.045,now);amp.gain.exponentialRampToValueAtTime(.0001,now+(big?.3:.12))
 osc.connect(amp);amp.connect(ctx.destination);osc.start();osc.stop(now+.32)
}
// ---- Who was on that raft? ----
function drawPassenger(rng=Math.random){
 const roll=rng(),tier=roll<.06?2:roll<.28?1:0,met=deck().met
 const all=passengers.filter(p=>p[1]===tier),fresh=all.filter(p=>!met[p[0]])
 const pool=fresh.length&&rng()<.75?fresh:all
 return pool[Math.floor(rng()*pool.length)]
}
function welcome(g){
 const p=drawPassenger(),f=funOf(g),d=deck(),isNew=!d.met[p[0]]
 d.met[p[0]]=(d.met[p[0]]||0)+1;f.aboard.push(p[0])
 let gift=0
 if(isNew){gift=[5,15,40][p[1]];d.pearls+=gift;f.got+=gift;f.fresh++}
 return {p,isNew,gift}
}
// ---- Rules shared by the route and Open Sea ----
function funEvent(kind,e,g){
 const f=funOf(g)
 if(kind==='collect'&&e.type==='raft'){heat(g,e.perfect?22:14);showPassenger(g,welcome(g))}
 if(kind==='collect'&&e.type==='gate')heat(g,22)
 if(kind==='smash')heat(g,6)
 if(kind==='hit'||kind==='miss')heat(g,-15)
 if(kind==='dodge'&&f.left&&e.at-f.left.t<.5&&(f.left.lane===e.lane||f.left.lane===e.other)){
  f.near++;g.points+=80;heat(g,14)
  if(!still.matches)f.slow=.4
  chime('cell');floater(T('Close call! +80','아슬아슬! +80'),band(g.y)-.42,'#ffd36b')
 }
 const k=g.krakens?.find(k=>k.up&&!k.over)
 if(k&&kind==='collect'&&(e.type==='cell'||e.type==='gate')&&!e.starred)strike(g,k,e.type==='gate'?2:1)
 if(k&&!k.over&&e.type==='gate'&&(kind==='miss'||kind==='collect')){k.over=g.t;k.fled=true;tell(T('The kraken got away. It comes back in three legs.','크라켄이 달아났어요. 세 구간 뒤에 다시 나타나요.'))}
}
const seaSail=sail
sail=function(g,dt,emit){
 if(g.state!=='sailing')return seaSail(g,dt,emit)
 const f=funOf(g)
 if(f.slow>0){f.slow-=dt;dt*=.4}
 if(f.count!==g.events.length){stringPearls(g);f.count=g.events.length}
 if(g.lane!==f.lane){f.left={lane:f.lane,t:g.t};f.lane=g.lane}
 // Fever waits while a radio call is open, so an answer never burns it.
 if(f.hot>0&&!imminent(g)){f.hot=Math.max(0,f.hot-dt*(g.easy?.66:1));g.boost=Math.max(g.boost,.4)}
 const k=g.krakens?.find(k=>!k.up&&g.t>=k.from)
 if(k){k.up=true;raiseKraken(g)}
 const out=seaSail(g,dt,emit)
 takePearls(g)
 return out
}
const winchOrLock=commitAction
commitAction=function(g,emit){
 const target=actionTarget(g),due=target?.at
 winchOrLock(g,emit)
 if(target?.type==='gate'&&target.done&&g.state==='sailing'&&g.history.at(-1)?.correct&&due-g.t>2)bonusTrail(g,g.t+.9,due)
}

// ---- The kraken, every third leg of Open Sea ----
const krakenHealth=3
const calmLeg=appendLeg
appendLeg=function(g,rng=Math.random){
 calmLeg(g,rng)
 if(g.endless.leg%3)return
 const from=g.spec.end-legLength,lane=()=>Math.floor(rng()*3),other=n=>(n+1+Math.floor(rng()*2))%3
 const a=lane(),b=lane(),d=lane()
 g.events=g.events.filter(e=>e.at<from||e.type==='gate')
 g.events.push(
  {type:'reef',tentacle:true,at:from+1.9,lane:a,other:null},
  {type:'cell',cannon:true,at:from+3.4,lane:lane(),other:null},
  {type:'reef',tentacle:true,at:from+5,lane:b,other:other(b)},
  {type:'cell',cannon:true,at:from+6.6,lane:lane(),other:null},
  {type:'reef',tentacle:true,at:from+8.5,lane:d,other:g.endless.leg>3?other(d):null})
 g.events.sort((x,y)=>x.at-y.at)
 ;(g.krakens=g.krakens||[]).push({from,hp:krakenHealth})
}
function raiseKraken(g){
 marineFX('storm');kick(g,6);g.thunder=1.2
 celebrate(T('The kraken is here!','크라켄이 나타났어요!'),'kraken')
 tell(T('Dodge the tentacles. Batteries fire the cannon once. A right answer fires it twice.','촉수를 피하세요. 배터리를 먹으면 대포가 한 발, 정답을 맞히면 두 발 나가요.'))
}
function strike(g,k,n){
 k.hp-=n;k.shot=g.t;k.shots=n;marineFX('smash');kick(g,4)
 if(k.hp>0){floater(T('Hit! ','명중! ')+'♥ '+k.hp,band(g.y),'#ffb0d0');return}
 k.over=g.t;k.sunk=true
 const f=funOf(g);f.sunk++;deck().krakens++
 g.points+=500;g.gap=Math.min(100,g.gap+10)
 if(f.hot<=0)startFever(g)
 f.hot=feverLength;pearlShower(g)
 celebrate(T('Kraken defeated! +500','크라켄 격파! +500'))
}
