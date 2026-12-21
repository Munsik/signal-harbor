let ride,seaClock=0,seaTime=0,seaRAF,seaMode=!!read('calm',1),unlocked=read('sailing',courses.length),wind=null
const seaNames=['Upper','Middle','Lower']
const audioPhrases={
 launch:[330,494,659,988],call:[730,488,730],raft:[554,659,831,1108],cell:[660,990],gate:[494,622,740,988],
 hit:[137,93,52],boost:[147,220,330,440,554],lost:[392,330,294,196],won:[330,392,494,659,784,988,1318],move:[420],warn:[196,147]
}
function chime(key){
 if(!sound)return
 try{
 ctx=ctx||new AudioContext()
 if(ctx.state==='suspended')ctx.resume()
 let notes=audioPhrases[key],d=key==='move'?.04:key==='boost'?.04:key==='won'?.13:.09
 notes.forEach((f,i)=>{
 let start=ctx.currentTime+i*d,gain=ctx.createGain(),osc=ctx.createOscillator()
 osc.type=['hit','lost','warn'].includes(key)?'sawtooth':'triangle'
 osc.frequency.setValueAtTime(f,start)
 gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(key==='move'?.024:.066,start+.01)
 gain.gain.exponentialRampToValueAtTime(.0001,start+d*2)
 osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+d*2+.02)
 })
 }catch{}
}
function engineAudio(){
 if(!sound||!window.atSea||ride?.state!=='sailing'){
 if(wind){wind.stop();wind=null}
 return
 }
 try{
 ctx=ctx||new AudioContext();if(wind)return
 let osc=ctx.createOscillator(),gain=ctx.createGain(),lfo=ctx.createOscillator(),depth=ctx.createGain()
 osc.type='triangle';osc.frequency.value=69;lfo.frequency.value=4;depth.gain.value=7;lfo.connect(depth);depth.connect(osc.frequency)
 osc.connect(gain);gain.gain.value=.033;gain.connect(ctx.destination);lfo.start();osc.start()
 wind={stop(){lfo.stop();osc.stop()},osc}
 }catch{}
}
const soundAction=$('sound').onclick
$('sound').onclick=()=>{soundAction();save('seaSound',+sound);engineAudio();updateSoundLabel();if(!sound){resetRadio()}else{unlockVHF();if(ride.state==='call')say(ride.firstLine,10,true)}}
function leaveSea(){
 resetRadio();window.atSea=false;cancelAnimationFrame(seaRAF);engineAudio()
 $('rescue').hidden=true;$('training').hidden=false;$('rescueNav').classList.remove('activeSea')
}
function launchMenu(index=nextStage(),preview=true,replay=false){
 if(!courses[index])return
 resetRadio();pauseWave();$('modal').close();window.atSea=true
 $('rescue').hidden=false;$('training').hidden=true;document.body.className='atSea'
 $('rescueNav').classList.add('activeSea')
 ride=prepareVoyage(index,seaMode,nextIncident(index));ride.replay=replay;coastalSky(stageOrder[index]);engineAudio()
 const locked=!canSail(index)
 loadVoice(ride.watch.voice);stageStrip(index)
 $('water').style.cursor=locked?'default':'crosshair'
 $('floatLayer').innerHTML='';$('radioAlert').innerHTML='';$('radioAlert').className=''
 $('gateLabels').innerHTML='';$('cover').innerHTML=''
 $('race').className='moored'
 $('telemetry').innerHTML='<div class="distress"><i></i> MAYDAY</div><div class="loc">'+svg('pin')+ride.spec.place+'</div>'
 $('gateLabels').innerHTML='<div id="sos">SOS</div><div class="playerMark">YOU</div>'
 briefStage(index)
 $('hintKeys').textContent='Tap the sea or use ↑ ↓ to steer'
 $('rescue').dataset.state='ready'
 controls();cancelAnimationFrame(seaRAF);seaClock=performance.now();seaRAF=requestAnimationFrame(seaFrame)
 if(preview)window.scrollTo(0,0)
}
function pace(easy){seaMode=easy;save('calm',+easy);launchMenu(ride.index,false,ride.replay)}
function setSail(lane=1){
 if(!canSail(ride.index))return
 if(ride.state!=='ready')return
 ride.lane=lane;showRainCall(ride)
}
function beginRace(lane=1){
 if(ride.state!=='ready')return
 openWatch(ride);ride.lane=lane;ride.state='sailing';ride.shout='';ride.lastSecond=61;ride.lastDanger=-1
 $('rescue').dataset.state='sailing';$('race').className='underway';$('gateLabels').innerHTML=''
 $('telemetry').innerHTML='<span id="clock"></span><div id="gapBox"><div class="bar"><b>Wave gap</b><span id="metres"></span></div><div class="track"><i id="gapbar"></i></div></div><span id="atScore"></span><button id="freeze" aria-label="'+T('Pause rescue','구조 일시 정지')+'"  onclick="holdSea()"><svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor"><path d="M4 2h4v16H4zM12 2h4v16h-4z"/></svg></button>'
 $('radio').innerHTML='<div class="bar patrol"><div class="mono">Stage 0'+(ride.index+1)+' · '+ride.spec.place+'</div><span class="minor">LIVE</span></div><h1>'+ride.spec.name+'</h1><div id="stats"></div><div class="dispatch">'+icon(6,47)+'<div><b>Captain Mira</b><p id="transmission" role="status"></p></div></div><div id="broadcast"><div class="bar"><b id="speakerName">CH 16</b><div class="meter"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><span id="liveText">Listening…</span></div><div class="endpoints"><div class="bar minor"><span>To harbor</span><b id="remaining"></b></div><div class="track"><i id="courseBar"></i></div><div class="bar minor"><span id="combo"></span><button class="flat" onclick="holdSea()">Pause</button></div></div>'
 $('hintKeys').textContent=T('E · Winch or lock in','E · 구조줄 던지기 / 답 확정')
 seaClock=performance.now();chime('launch');engineAudio()
 if(ride.watch?.kind>=0)tell(dispatchTypes[ride.watch.kind][1])
 else tell(T('Steer to a raft or use Winch from any lane. Three pickups or fixes in a row trigger a speed surge.','뗏목에 접근하거나 어느 항로에서든 구조줄을 사용하세요. 수집이나 무전 해결에 세 번 연속 성공하면 자동 가속합니다.'))
 renderSail(true);controls()
 if(innerWidth<881)$('race').scrollIntoView({block:'start',behavior:'instant'})
}
function tell(message){if($('transmission'))$('transmission').textContent=message}
function controls(){
 const active=ride.state==='sailing'
 const target=actionTarget(ride)
 $('winch').disabled=!target||(target.type==='gate'&&!target.steered)
 $('winch').className=$('winch').disabled?'':target.type==='raft'&&target.at-ride.t<=.68?'sweet':'armed'
 $('actionName').textContent=target?.type==='gate'?'Lock in':$('winch').className==='sweet'?'Perfect!':'Winch'
 document.querySelectorAll('[data-lane]').forEach((b,i)=>{
 b.disabled=!active&&ride.state!=='ready'
 b.setAttribute('aria-pressed',String(ride.lane===i&&active))
 b.classList.toggle('steer',active&&ride.lane===i)
 })
 $('boost').disabled=!active||ride.cool>0
 $('boostLabel').textContent=ride.boost>0?'Surge!':ride.cool>0?Math.ceil(ride.cool)+'s':'⚡ Boost'
 $('boost').style.setProperty('--fill',100-(ride.cool/ride.reload)*100+'%')
}
function steer(lane){
 if(ride.state==='ready'){if(!ride.replay&&seaDone(ride.index)&&!landed(ride.index))proceed(ride.index);else setSail(clamp(lane,0,2));return}
 if(ride.state!=='sailing')return
 lane=clamp(lane,0,2)
 const q=imminent(ride);if(q){q.steered=true;ride.shownLane=null;if(lane===ride.lane)renderSail(true)}
 if(lane!==ride.lane){ride.lane=lane;marineFX('spray');chime('move');controls();renderSail(true)}
}
function useAction(){
 if(!actionTarget(ride))return
 commitAction(ride,eventAtSea);renderSail(true)
}
function surge(){
 if(!boostRide(ride))return
 marineFX('boost');kick(ride,2);chime('boost');floater('BOOST +14',ride.y,'#83fff1')
 controls();renderSail(true)
}
function floater(label,n,color){
 let div=document.createElement('div');div.className='floatMsg'
 div.style.top=(laneY(n)-12)/H*100+'%';div.style.color=color;div.textContent=label
 $('floatLayer').appendChild(div);setTimeout(()=>div.remove(),1050)
}
function holdSea(){
 if(ride.state==='call'){launchMenu(ride.index,false);return}
 if(ride.state!=='sailing'){resetRadio();return}
 resetRadio();ride.state='paused';engineAudio();controls();$('rescue').dataset.state='paused'
 $('cover').innerHTML='<div class="pausebox"><div class="mono">Patrol paused</div><button class="primary" onclick="resumeRide()">Resume</button><button onclick="launchMenu(ride.index)">Return to port</button></div>'
 $('freeze').disabled=true
}
function resumeRide(){
 if(ride.state!=='paused')return
 $('cover').innerHTML='';$('freeze').disabled=false
 ride.state='sailing';seaClock=performance.now();engineAudio();controls();$('rescue').dataset.state='sailing'
}
function eventAtSea(kind,e){
 dispatcher(kind,e);impactFX(kind,e)
 const g=ride
 if((kind==='collect'||kind==='miss')&&e.type==='gate')accountForCall(g,g.history.at(-1))
 if(markWatch(g,kind,e)){
  chime(g.tally===2?'won':'gate')
  floater(g.tally===2?'◆ +300':'◆ 1 / 2',g.y,'#ffd375')
 }
 if(kind==='finish'){portReport();return}
 if(kind==='reserve'){chime('cell');floater('RESERVE +18',g.y,'#72fce4');tell('Emergency battery engaged. Boost restored.');return}
 if(kind==='shield'){chime('cell');floater('GUARD!',g.y,'#ffdc89');tell('Orca absorbed the impact. Hull guard spent.');return}
 if(extraEvent(e)){
 const item=(ko?{crate:'상자',wall:'파도',ring:'링'}:{crate:'Crate',wall:'Wave',ring:'Ring'})[e.type]
 if(kind==='cue')tell(e.type==='wall'?'Boost recharged! Wait for the wave wall to get close, then hit Boost.':'Steer into the '+(e.type==='ring'?'gold ring':'purple crate')+' to advance the mission.')
 else if(kind==='collect'){chime('cell');floater(item+' +150',g.y,'#ffdc89');tell(T('Got it! ','성공! ')+jobLabel(g))}
 else {if(kind==='hit')chime('hit');floater(item+T(' missed',' 실패'),g.y,'#ffb4a1');tell(T('Missed it! ','아깝네요! ')+jobLabel(g))}
 return
 }
 if(kind==='cue'){
 if(e.type==='gate'){
 chime('call');tell(g.watch?.n?T('Lock in early for a choice of rewards.','정답을 빨리 확정하면 보상을 고를 수 있어요.'):T('Choose your answer. Get it right early for a bonus cell!','답을 고르세요. 빨리 맞히면 보너스 셀이 나와요!'))
 }else if(e.drift!=null&&g.tally<2)tell(T('Meet the raft at the end of the dashed line. Skip the winch for this bonus.','점선 끝에서 뗏목을 만나세요. 구조줄을 쓰면 추가 목표에 포함되지 않아요.'))
 else if(e.breaker&&g.tally<2)tell(T('Head for the reef and boost on the signal.','암초 쪽으로 이동하고 신호가 뜨면 부스트를 쓰세요.'))
 else if(e.type==='raft'&&g.watch?.kind===2&&g.tally<2)tell(dispatchTypes[2][1])
 else if(e.type==='raft')tell('SOS on the '+seaNames[e.lane].toLowerCase()+' lane! Hit Winch as the raft reaches you for a perfect rescue!')
 else if(e.type==='reef')tell('Reef ahead! Change lanes or use boost to punch through.')
 else if(!e.bonus)tell('Grab the lightning cell to recharge your boost and gain sea room.')
 return
 }
 if(kind==='collect'&&e.starred){
  chime('gate');floater('★ +240',e.starLane,'#ffdb70');tell(T('Star recovered! +240 points.','별을 건졌어요! 240점 추가!'));return
 }
 if(kind==='hit'){chime('hit');floater('HIT −'+(g.easy?12:23),g.y,'#ffb7a4');tell('Hull struck! The wave is closer. Try boosting.');return}
 if(kind==='dodge'){floater('Clear +25',g.y,'#d6fdf9');return}
 if(kind==='smash'){chime('cell');e.taken=true;floater('Breakthrough +75',g.y,'#ffdd7e');return}
 if(kind==='collect'){chime(e.type);e.taken=true;floater((e.type==='raft'?(e.perfect?'PERFECT!':e.pulled?'Winched':'Saved'):e.type==='gate'?'Fixed':'Charged')+' +'+e.earned,g.y,'#91ffe6')}
 else chime('hit')
 if(e.type==='gate'){
 if(kind!=='collect'&&g.easy)g.needsReview=e.question
 let [_,answer,,,why]=calls[e.question]
 tell(why+(e.offered&&kind==='collect'?g.watch?.n?T(' Steer for the star to score or the battery to recharge.',' 별을 고르면 추가 점수, 배터리를 고르면 부스트가 충전돼요.'):T(' Grab the bonus cell!',' 보너스 배터리를 챙기세요!'):''));g.reply={text:(kind==='collect'?T('Correct · ','정답 · '):T('Correct answer · ','정답 · '))+answer,until:g.t+2.4,correct:kind==='collect'}
 }else if(e.type==='raft')tell(kind==='collect'?'Crew aboard! Keep moving.':'We passed the raft. Align the bow with the next SOS.')
 else tell('Battery full. Boost is ready!')
}
function tally(n,goal){return n>=goal?n+' ✓':n+' / '+goal}
function renderSail(force=false){
 const g=ride,gate=imminent(g),time=g.spec.end-g.t
 if(g.state!=='sailing')return
 if(g.needsReview!=null){
 const id=g.needsReview;g.needsReview=null
 reviewCall(id)
 $('modal').addEventListener('close',()=>{if(ride===g&&g.state==='paused')resumeRide()},{once:true})
 return
 }
 if(!force&&g.lastPaint===Math.floor(g.t*15))return
 g.lastPaint=Math.floor(g.t*15)
 let gap=Math.ceil(g.gap)
 $('clock').textContent=Math.ceil(time/(g.easy?.66:1))+'s'
 $('atScore').textContent=String(g.points).padStart(4,'0')+' pts'
 $('metres').textContent=gap+' m';$('gapbar').style.width=gap+'%'
 $('gapBox').classList.toggle('closeWave',gap<=30);$('race').classList.toggle('peril',gap<=30)
 if(gap<=30&&Math.floor(g.t/2)!==g.lastDanger){g.lastDanger=Math.floor(g.t/2);chime('warn')}
 if(g.t>57.55&&!g.homing){g.homing=true;say('final',1)}
 if(g.gap<=27&&!g.alerted&&!gate&&!onAir()){g.alerted=true;say('close',4)}
 $('race').classList.toggle('chainRush',g.rush>0)
 if(wind)wind.osc.frequency.value=g.boost?128:68+g.index*8+(100-gap)*.14
 $('remaining').textContent=Math.ceil(time*10)+' m'
 $('combo').textContent=g.watch?.kind>=0?watchLabel(g):g.rush?T('Auto boost','자동 가속 중'):g.chain>1?T('Combo ×','연속 성공 ×')+g.chain:T('Best combo · ','최고 연속 기록 · ')+g.bestChain
 $('courseBar').style.width=100*g.t/60+'%'
 let statKey=[g.crew,g.repairs,g.extra,g.shield].join()
 if(g.statKey!==statKey){
 g.statKey=statKey
 $('stats').innerHTML='<div><i class="ring"></i>Crew <b>'+tally(g.crew,g.spec.goal)+'</b></div><div><i class="signalIcon">▥</i>Calls <b>'+tally(g.repairs,g.spec.fix)+'</b></div>'+(g.spec.job?'<div>'+jobLabel(g)+'</div>':'')
 }
 let alert=$('radioAlert'),layer=$('gateLabels')
 if(gate){
 let left=(gate.at-g.t)/(g.easy?.66:1)
 if(g.lastGate!==gate){
 $('hintKeys').textContent=T('Tap an answer · Auto-lock at 0','답을 고르세요 · 0초에 자동 제출')
 g.lastGate=gate;alert.className='request'+(gate.hard?' hard':'')
 alert.innerHTML='<span></span><b aria-hidden="true" id="deadline"></b>';alert.firstChild.textContent=(gate.hard?T('★ Hard call +150 · ','★ 고난도 +150 · '):'')+calls[gate.question][0]
 if(typeof callIsNew==='function'&&callIsNew(gate.question))alert.insertAdjacentHTML('afterbegin','<em class="newCall">NEW</em>')
 if(gate.hard)chime('call')
 layer.innerHTML=gate.answers.map((n,i)=>'<button onclick="steer('+i+')" class="channel" style="top:'+((laneY(i)-8)/H*100)+'%"><kbd>'+(i+1)+'</kbd>'+n+'</button>').join('')
 }
 if(g.shownLane!==g.lane||g.shownGate!==gate){
  g.shownGate=gate;g.shownLane=g.lane
  tell(gate.steered?T('Your answer · ','내 답 · ')+gate.answers[g.lane]+T(' · Locks in at zero.',' · 0초에 자동으로 제출돼요.'):T('Tap an answer or press 1, 2 or 3.','답을 누르거나 숫자 키 1, 2, 3으로 고르세요.'))
 }
 $('deadline').textContent=left.toFixed(1)+'s'
 Array.from(layer.children).forEach((b,i)=>{b.classList.toggle('locked',!!gate.steered&&g.lane===i);if(b.getAttribute('aria-pressed')!==String(!!gate.steered&&g.lane===i))b.setAttribute('aria-pressed',String(!!gate.steered&&g.lane===i));b.style.setProperty('--travel',(1-(gate.at-g.t)/7.6)*100+'%')})
 }else{
 if(g.lastGate)$('hintKeys').textContent=T('E · Winch or lock in','E · 구조줄 던지기 / 답 확정')
 g.lastGate=null
 let response=g.reply&&g.t<g.reply.until?g.reply:null
 let upcoming=g.events.find(e=>!e.done&&e.type!=='gate'&&(e.at-g.t)*g.spec.speed<338)
 if(upcoming&&upcoming.at-g.t<1.9)response=null
 let text=localText(response?response.text:upcoming?.type==='wall'?(g.boost>=upcoming.at-g.t?'Surge active!':upcoming.called?'BOOST NOW!':'Wave wall · Get ready'):upcoming?({reef:'Avoid reef',raft:'Rescue SOS',cell:'Boost cell',ring:'Cross ring',crate:'Take crate'})[upcoming.type]+' · '+seaNames[upcoming.lane]+(upcoming.other!=null?' + '+seaNames[upcoming.other]:''):time<3?'Approaching harbor':gap<=30?'Wave closing · Boost!':'')
 if(upcoming?.starLane!=null&&upcoming.at-g.t<2.53){
  response=null
  const lanes=ko?['위','가운데','아래']:seaNames
  text='★ '+lanes[upcoming.starLane]+' +240   /   ⚡ '+lanes[upcoming.lane]+T(' Boost',' 충전')
 }
 if(!response&&upcoming?.drift!=null)text=T('Intercept · ','뗏목 도착 지점 · ')+(ko?['위','가운데','아래']:seaNames)[upcoming.lane]
 if(!response&&upcoming?.type==='raft'&&g.watch?.kind===2&&g.tally<2)text=upcoming.at-g.t<=.68?T('Winch now!','지금 구조줄을 던지세요!'):T('Wait for the gold ring','금색 원을 기다리세요')
 if(!response&&upcoming?.breaker&&g.tally<2)text=upcoming.at-g.t>1.55?T('Reef ahead · Get ready','암초 접근 · 부스트 준비'):T('Boost now!','지금 부스트!')+' '+(ko?['위','가운데','아래']:seaNames)[upcoming.lane]
 if(!text&&g.watch?.kind>=0)text=watchLabel(g)
 if(alert.textContent!==text)alert.textContent=text
 alert.className=response?(response.correct?'reply':'warn'):['wall','reef'].includes(upcoming?.type)||gap<=30?'warn':'cue'
 const key=upcoming?.at||0
 if(g.announced!==key||layer.querySelector('.channel')){
 g.announced=key
 layer.innerHTML=upcoming?.type==='raft'?'<div id="sos">SOS</div>':''
 }
 if($('sos')&&upcoming){$('sos').style.left=(bowX+(upcoming.at-g.t)*g.spec.speed)*100/W+'%';$('sos').style.top=(laneY(raftLane(upcoming,g))-44)*100/H+'%'}
 }
 controls()
}
function portReport(){
 engineAudio();controls()
 let g=ride,win=g.state==='won';g.finishTime=0
 chime(g.state);$('rescue').dataset.state='result';$('gateLabels').innerHTML='';$('radioAlert').innerHTML=''
 $('race').className='finished'
 $('telemetry').innerHTML='<span>'+g.points+' pts</span>'
 let id=(g.easy?'school':'ride')+g.index,prev=read(id,99999)
 const prior=career(),fresh=g.index===unlocked,star=g.repairs===3&&g.perfects>=1
 if(win&&star)save('medals',read('medals',511)|(1<<g.index))
 if(win){unlocked=Math.max(unlocked,g.index+1);save('sailing',unlocked);save(id,Math.max(g.points,prev))}
 $('cover').innerHTML='<div class="endBanner"><div class="mono">'+(win?'SAFE IN PORT':'RESCUE FAILED')+'</div><h2>'+(win?'Crew ashore!':g.gap<=0?'Caught by the wave':'Mission incomplete')+'</h2></div>'
 const pin=awardWatch(g)
 const after=career(),adv=after.level>prior.level
 const reward=win?(fresh?T('Earned · ','휘장 획득 · '):T('Patch · ','휘장 · '))+patrolBadges[g.index]+(star?'  ★':'')+(after.exp>prior.exp?' · +'+(after.exp-prior.exp)+' XP':''):g.reason
 const next=win?'proceed('+g.index+')':'launchMenu(ride.index,true,true)'
 const again=win?(!landed(g.index)?(g.index===8?T('Restore power','전력 복구하기'):T('Go ashore at '+portNames[g.index],portNames[g.index]+' 섬으로 가기')):after.won?T('Captain rewards','최종 보상'):T('Next stage','다음 스테이지')):T('New rescue','새 임무로 재도전')
 $('radio').innerHTML=`<div class="bar"><div class="mono">${win?landed(g.index)?T('Stage clear','스테이지 완료'):(persistent?T('In port · Progress saved','입항 완료 · 자동 저장됨'):T('In port','입항 완료')):'Try again'}</div><b class="minor">${g.spec.place}</b></div>
 <h1>${g.points}${T(' pts','점')}</h1>
 ${g.watch?.kind>=0?'<div class="watchResult">'+watchLabel(g)+(pin?' · '+pin:g.tally===2?' · +300':'')+'</div>':''}<p class="${win?'crest':''}">${reward}</p>
 <div class="minor">${adv?'Promoted to ':''}${after.title} · ${after.clears}/15 cleared · ${win&&g.points>prev?'New best!':'Best '+prev}</div>
 <div id="stats"><div>Crew <b>${tally(g.crew,g.spec.goal)}</b></div><div>Calls <b>${tally(g.repairs,g.spec.fix)}</b></div>${g.spec.job?'<div>'+jobLabel(g)+'</div>':''}</div>
 <div class="minor bar"><span>Perfect saves · ${g.perfects||0}</span><span>Best chain · ${g.bestChain}</span></div>
 <div class="results">${g.history.map(h=>'<button onclick="reviewCall('+h.id+')"><span class="'+(h.correct?'good':'missed')+'">'+(h.correct?'✓ ':'× ')+T('Your answer','내 답')+' · '+h.answer+'</span>'+(h.correct?'':'<strong>'+T('Correct answer','정답')+' · '+calls[h.id][1]+'</strong>')+'<small>'+T('Review','해설')+'</small></button>').join('')}</div>
 <div class="readyActions"><button class="primary launch" onclick="${next}">${again}</button>
 ${win?'<button class="flat retryHere" onclick="launchMenu(ride.index,true,true)">'+T('New rescue here','이곳에서 새 임무 받기')+'</button>':''}<button class="flat" onclick="goStage(ride.index)">${T('Back to briefing','임무 안내로 돌아가기')}</button></div>`
 if(!persistent)$('radio').insertAdjacentHTML('beforeend','<p class="storageWarning" role="status">'+storageNotice()+'</p>')
 if(innerWidth<881)requestAnimationFrame(()=>{if(ride===g&&window.atSea)$('radio').scrollIntoView({block:'start',behavior:'instant'})})

 if(win&&!landed(g.index)){
 const nextNote=document.createElement('p');nextNote.className='arrival'
 nextNote.textContent=shoreTasks[g.index][+ko]
 $('radio').querySelector('.readyActions').prepend(nextNote)
 }
 if(win&&adv){
 $('cover').querySelector('h2').textContent=after.title+'!'
 if(after.won&&!prior.won)say('ace',12,true)
}
}
function reviewCall(id){
 let card=calls[id],h=ride.history.find(h=>h.id===id)
 modal(T('Radio log','무전 기록'),'<p>'+card[0]+'</p><div class="log">'+T('Your answer','내 답')+' · '+h.answer+'<br>'+T('Correct answer','정답')+' · '+card[1]+'</div><p>'+card[4]+'</p><br>'+link(card[5],T('Read the Elastic documentation','Elastic 공식 문서'))+'<button class="primary" onclick="this.closest(&quot;dialog&quot;).close()">'+(['sailing','paused'].includes(ride.state)?T('Resume rescue','구조 계속하기'):T('Back','돌아가기'))+'</button>')
}
// A quiet two-voice score accelerates as the wave approaches.
function underscore(g){
 if(!sound||!ctx||g.state!=='sailing'||g.t<(g.nextBeat||0))return
 let step=g.musicStep||0
 g.musicStep=step+1;g.nextBeat=g.t+(g.gap<30?.166:.235)
 let root=[146.83,116.54,130.81,98][Math.floor(step/8)%4]
 let freq=step%2?[2,3,2.3784,3,2,4,3,2][Math.floor(step/2)%8]*root:root/2
 let osc=ctx.createOscillator(),amp=ctx.createGain(),now=ctx.currentTime
 osc.type=step%2?'sine':'triangle';osc.frequency.value=freq
 amp.gain.setValueAtTime(.0001,now);amp.gain.exponentialRampToValueAtTime(onAir()?.008:step%2?.028:.055,now+.015);amp.gain.exponentialRampToValueAtTime(.0001,now+.32)
 osc.connect(amp);amp.connect(ctx.destination);osc.start();osc.stop(now+.34)
}
function seaFrame(ms){
 if(!window.atSea)return
 let dt=clamp((ms-seaClock)/1000,0,.22);seaClock=ms
 if(ride.state==='ready'||ride.state==='sailing'||ride.state==='call'){
 seaTime+=dt
 if(ride.state==='call'){ride.openTime+=dt;$('launchProgress').style.width=Math.min(100,100*ride.openTime/ride.openLength)+'%';if(ride.openTime>=ride.openLength)depart()}
 motionStep(ride,dt)
 if(ride.state==='sailing'){sail(ride,dt,eventAtSea);renderSail();underscore(ride)}
 drawOcean(ride,seaTime)
 }else if(ride.finishTime!=null&&ride.finishTime<3.85){
 ride.finishTime+=dt
 drawOcean(ride,seaTime+ride.finishTime)
 drawFinish(ride,ride.finishTime)
 }
 seaRAF=requestAnimationFrame(seaFrame)
}
$('rescueNav').onclick=()=>{if(window.atSea&&ride.state==='sailing')holdSea();else if(window.atSea&&ride.state==='paused')resumeRide();else goStage()}
$('backCourse').onclick=practice
$('backCourse').textContent=T('Optional drills','추가 훈련')
$('rules').onclick=how

$('boost').onclick=surge
document.querySelectorAll('[data-lane]').forEach(b=>b.onclick=()=>steer(Number(b.dataset.lane)))
function pointerPilot(e){
 const b=ocean.getBoundingClientRect()
 const target=actionTarget(ride)
 if(e.type==='pointerdown'&&target?.type==='raft'&&target.drift==null&&Math.abs((e.clientX-b.left)/b.width*W-(bowX+(target.at-ride.t)*ride.spec.speed))<35&&Math.abs((e.clientY-b.top)/b.height*H-laneY(target.lane))<38){ocean.releasePointerCapture(e.pointerId);useAction();return}
 steer(clamp(Math.round(((e.clientY-b.top)*H/b.height-126)/62),0,2))
}
ocean.onpointerdown=e=>{if(ride.state==='sailing'){ocean.setPointerCapture(e.pointerId);pointerPilot(e)}}
// A scroll or swipe on the map must never start the timed rescue.
let harborTap=null
ocean.addEventListener('pointerdown',e=>{
 if(ride.state==='ready'&&canSail(ride.index)&&e.isPrimary&&e.button===0)harborTap={ride,x:e.clientX,y:e.clientY,id:e.pointerId}
})
ocean.addEventListener('pointercancel',()=>{harborTap=null})
ocean.addEventListener('pointerup',e=>{
 const tap=harborTap;harborTap=null
 if(tap?.ride===ride&&ride.state==='ready'&&tap.id===e.pointerId&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<9)pointerPilot(e)
})
ocean.onpointermove=e=>{if(ride.state==='sailing'&&ocean.hasPointerCapture(e.pointerId))pointerPilot(e)}
window.addEventListener('keydown',e=>{
 if(!window.atSea||$('modal').open||e.metaKey||e.altKey||e.ctrlKey||typing(e))return
 let k=gameKey(e)
 if(ride.state==='call'&&['escape',' '].includes(k)){e.preventDefault();depart();return}
 if(k==='e'&&ride.state==='sailing'){e.preventDefault();if(!e.repeat)useAction();return}
 if(k==='p'||k==='escape'){e.preventDefault();if(!e.repeat)ride.state==='paused'?resumeRide():holdSea();return}
 if(!['sailing','ready'].includes(ride.state))return
 if(['1','2','3','arrowup','arrowdown','w','s'].includes(k)){
 e.preventDefault();if(e.repeat)return
 steer(Number(k)?Number(k)-1:ride.lane+(['w','arrowup'].includes(k)?-1:1))
 }else if(k===' '&&ride.state==='sailing'){e.preventDefault();if(!e.repeat)surge()}
})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&window.atSea)holdSea()})
window.addEventListener('blur',()=>{if(window.atSea)holdSea()})
let defaultAudio=true
try{defaultAudio=localStorage.getItem(key+'seaSound')!=='0'}catch{}
if(defaultAudio){sound=true;$('sound').innerHTML=svg('sound');$('sound').title='Disable sound';$('sound').setAttribute('aria-label','Disable sound')}

function updateSoundLabel(){
 const label=sound?T('Mute sound','소리 끄기'):T('Enable sound','소리 켜기')
 $('sound').title=label;$('sound').setAttribute('aria-label',label)
}
updateSoundLabel()
