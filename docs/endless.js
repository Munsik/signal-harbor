// Open Sea: an endless run. Each leg adds rafts, reefs, extras and one radio call from the whole bank.
// The sea speeds up and the wave gains ground every leg until it catches the boat.
const legLength=19
const legSpeed=leg=>Math.min(132,76+leg*4.5),legDrain=leg=>Math.min(4.6,1.5+leg*.17)
// Boost still helps, but less each leg, so even a perfect run ends sooner or later.
const harborBoost=boostRide
boostRide=function(g){
 const gap=g.gap,used=harborBoost(g)
 if(used&&g.endless)g.gap=Math.max(gap,g.gap-Math.min(11,g.endless.cleared*.75))
 return used
}
function endlessRecord(){return Object.assign({best:0,legs:0,runs:0},book().endless||{})}
function openSeaReady(){return unlocked>=1}
function endlessCall(g,rng){
 const ranked=rankCalls([...Array(callCount).keys()].filter(id=>!g.endless.used.has(id)),rng)
 const id=(ranked[0]||rankCalls([...Array(callCount).keys()],rng)[0]).id
 g.endless.used.add(id);dealOptions(id,rng)
 const ids=shuffled([1,2,3],rng)
 return {type:'gate',question:id,ids,answers:ids.map(k=>calls[id][k]),lane:ids.indexOf(1),hard:callMeta[id].hard}
}
function appendLeg(g,rng=Math.random){
 const leg=++g.endless.leg,t0=g.spec.end,lane=()=>Math.floor(rng()*3),other=n=>(n+1+Math.floor(rng()*2))%3
 const extra=['crate','ring','crate','wall'][leg%4],twin=leg>=3
 let a=lane(),b=lane(),c=lane(),d=lane()
 const evs=[
  {type:'raft',at:t0+1,lane:a,other:null},
  {type:'reef',at:t0+3.6,lane:b,other:twin?other(b):null},
  {type:leg>=2?extra:'raft',at:t0+6.1,lane:c,other:null},
  {type:leg%2?'cell':'reef',at:t0+8.4,lane:d,other:leg%2||leg<5?null:other(d)},
  {...endlessCall(g,rng),at:t0+17}
 ]
 if(leg>=6)evs.splice(3,0,{type:'raft',at:t0+7.2,lane:other(c),other:null})
 g.events.push(...evs)
 g.spec.end=t0+legLength
}
// Faster water and a hungrier wave each leg reached, with a ceiling so it stays playable.
function reachLeg(g){
 const done=Math.floor(g.t/legLength)
 if(done<=g.endless.cleared)return
 g.endless.cleared=done
 g.spec.speed=legSpeed(done+1);g.spec.drain=legDrain(done+1)
 const bonus=100*done
 g.points+=bonus
 celebrate(T('Leg '+done+' cleared · +'+bonus+' · the sea speeds up',done+'구간 돌파 · +'+bonus+' · 물살이 빨라져요'),'wave')
}
function makeEndless(rng=Math.random){
 const g=createRide(0,seaMode,rng)
 g.spec={name:T('Open Sea','무한 항해'),place:T('Open Sea','무한 항해'),intro:'',goal:0,fix:0,drain:1.55,speed:76,end:0,events:[]}
 g.events=[];g.endless={leg:0,cleared:0,used:new Set()}
 g.watch={n:1,kind:-1,keys:[],missed:0,voice:'mayday'};g.departed=true;g.homing=true;g.newCalls=0
 appendLeg(g,rng);appendLeg(g,rng)
 return g
}
const harborSail=sail
sail=function(g,dt,emit){
 if(g.endless&&g.state==='sailing'&&g.t>g.spec.end-legLength-14)appendLeg(g)
 const answered=g.history.length,out=harborSail(g,dt,emit)
 // Out here the radio decides the run: a right call pushes the wave back harder, a wrong one costs more.
 if(g.endless&&g.history.length>answered){g.gap=Math.max(0,Math.min(100,g.gap+(g.history.at(-1).correct?8:-8)))}
 if(g.endless&&g.state==='sailing')reachLeg(g)
 return out
}
function startEndless(){
 if(!openSeaReady())return
 launchMenu(0,false,true)
 ride=makeEndless();ride.replay=true
 const r=endlessRecord()
 $('telemetry').innerHTML='<div class="distress"><i></i> OPEN SEA</div>'
 $('radio').innerHTML='<div class="bar"><b class="mono">'+T('Endless run','무한 모드')+'</b><span class="minor">'+T('Best ','최고 ')+r.best+'</span></div><h1>'+T('Open Sea','무한 항해')+'</h1>'+
 '<p class="missionBrief">'+T('No harbor this time. Every leg brings a radio call from the whole bank, and the sea gets faster. Stay ahead of the wave as long as you can.','이번에는 항구가 없어요. 구간마다 전체 문제 중 하나가 무전으로 오고, 물살은 점점 빨라져요. 파도에 따라잡히기 전까지 최대한 멀리 가세요.')+'</p>'+
 '<div class="requirements"><div>'+T('Right answers push the wave back','정답을 맞히면 파도와 거리가 벌어져요')+'</div><div>'+T('Each leg cleared pays a growing bonus','구간을 돌파할 때마다 보너스가 커져요')+'</div></div>'+
 '<div class="readyActions"><button class="primary launch" onclick="endlessGo()">'+svg('play')+T('Set sail','출항하기')+'</button><div class="bar minor"><span>'+T('Longest ','최장 기록 ')+r.legs+T(' legs','구간')+'</span><button class="flat" onclick="goStage()">'+T('Back to the route','항로로 돌아가기')+'</button></div></div>'
}
function endlessGo(){
 if(!ride.endless||ride.state!=='ready')return
 unlockVHF();beginRace(1);say('launch',6,true)
}
const routeLeg=beginRace
beginRace=function(lane=1){
 routeLeg(lane)
 if(ride.endless){
  const head=$('radio').querySelector('.patrol .mono');if(head)head.textContent=T('Open Sea · endless','무한 항해')
  tell(T('Rafts, reefs and calls keep coming. Answer right to hold off the wave.','뗏목과 암초, 무전이 끝없이 이어져요. 정답을 맞혀 파도를 밀어내세요.'))
 }
}
const routeRender=renderSail
renderSail=function(force){
 routeRender(force)
 const g=ride
 if(!g?.endless||g.state!=='sailing')return
 const leg=Math.max(1,Math.ceil(g.t/legLength))
 if($('clock'))$('clock').textContent=T('Leg ','구간 ')+leg
 if($('courseBar'))$('courseBar').style.width=100*((g.t%legLength)/legLength)+'%'
}
const routeReport=portReport
portReport=function(){
 if(!ride.endless)return routeReport()
 engineAudio();controls()
 const g=ride,legs=g.endless.cleared,answered=g.history.length,right=g.history.filter(h=>h.correct).length
 const b=book(),r=endlessRecord(),record=g.points>r.best
 b.endless={best:Math.max(r.best,g.points),legs:Math.max(r.legs,legs),runs:r.runs+1};storeBook()
 chime(record?'won':'lost');$('rescue').dataset.state='result';$('gateLabels').innerHTML='';$('radioAlert').innerHTML='';$('race').className='finished'
 $('telemetry').innerHTML='<span>'+g.points+' pts</span>'
 $('cover').innerHTML='<div class="endBanner"><div class="mono">'+(record?T('NEW BEST','최고 기록 경신'):T('CAUGHT BY THE WAVE','파도에 따라잡혔어요'))+'</div><h2>'+T(legs+' legs',legs+'구간 돌파')+'</h2></div>'
 if(record)celebrate(T('New Open Sea best · ','무한 항해 최고 기록 · ')+g.points)
 const share=T('Signal Harbor · Open Sea\n','Signal Harbor · 무한 항해\n')+T(legs+' legs · ',legs+'구간 · ')+g.points+T(' pts · calls ',' 점 · 무전 ')+right+'/'+answered
 $('radio').innerHTML='<div class="bar"><div class="mono">'+T('Open Sea','무한 항해')+'</div><b class="minor">'+T('Best ','최고 ')+Math.max(r.best,g.points)+'</b></div><h1>'+g.points+T(' pts','점')+'</h1>'+
 '<div id="stats"><div>'+T('Legs','구간')+' <b>'+legs+'</b></div><div>'+T('Calls','무전')+' <b>'+right+' / '+answered+'</b></div><div>'+T('Crew','구조')+' <b>'+g.crew+'</b></div></div>'+
 '<div class="minor bar"><span>'+T('Best chain · ','최고 연속 · ')+g.bestChain+'</span><span>'+T('Longest run · ','최장 기록 · ')+Math.max(r.legs,legs)+T(' legs','구간')+'</span></div>'+
 '<div class="results">'+g.history.map(h=>'<button onclick="reviewCall('+h.id+')"><span class="'+(h.correct?'good':'missed')+'">'+(h.correct?'✓ ':'× ')+T('Your answer','내 답')+' · '+escText(h.answer)+'</span>'+(h.correct?'':'<strong>'+T('Correct answer','정답')+' · '+escText(calls[h.id][1])+'</strong>')+'<small>'+T('Review','해설')+'</small></button>').join('')+'</div>'+
 '<div class="readyActions"><button class="primary launch" onclick="startEndless()">'+T('Sail again','다시 출항')+'</button><button class="flat" onclick="copyText(this,'+escText(JSON.stringify(share+'\n'+shareUrl()))+')">'+T('Copy result','결과 복사')+'</button><button class="flat" onclick="goStage()">'+T('Back to the route','항로로 돌아가기')+'</button></div>'
}
const bankBrief=briefStage
briefStage=function(i){
 bankBrief(i)
 const row=$('radio').querySelector('.bankRow')
 if(!row)return
 const r=endlessRecord(),b=document.createElement('button');b.className='flat'
 b.textContent=openSeaReady()?T('Open Sea','무한 항해')+(r.best?T(' · best ',' · 최고 ')+r.best:''):T('Open Sea · after stage 1','무한 항해 · 1단계 후 열림')
 b.disabled=!openSeaReady();b.onclick=startEndless
 row.prepend(b)
}
