// A single numbered itinerary. Sea progress is a prefix, existing island saves are bit flags.
const portNames=['Pine Ridge','Ember Works','Frost Vault','Star Dome','Echo Dunes','Neon Delta','Mist Narrows','Coral Atoll','Crown Strait']
const stageCards=[
 ['Ferry Seven is taking on water. Rescue the crew, then send Pip to check on three weather towers.','여객선 7호에 물이 차고 있어요. 선원들을 구한 뒤 드론 핍을 보내 관측탑 세 곳을 점검하세요.','Fly to three towers','관측탑 3곳 연결'],
 ['Ash is burying the docks. Bring the engineers ashore and help them turn raw logs into searchable fields.','화산재가 부두를 뒤덮고 있어요. 기술팀을 구하고 함께 로그에서 필요한 값을 뽑아내세요.','Build an ingest pipeline','수집 파이프라인 조립'],
 ['The vault is freezing shut. Rescue the crew and set the field types to open the vault.','금고 문이 얼어붙었어요. 대원들을 구하고 필드마다 알맞은 타입을 골라 잠금을 푸세요.','Map four fields','필드 타입 4개 설정'],
 ['Sail through the gold ring. At the observatory, find out which ridge has the most heat alerts.','금빛 링을 통과해 관측소로 가세요. 고온 경보가 가장 자주 울린 곳은 어디일까요?','Dispatch the cooling crew','냉각팀 파견'],
 ['Pick up two supply crates. At the relay station, find out why the agents are still using an old policy.','보급 상자 두 개를 챙겨 중계소로 가세요. Agent가 왜 아직도 예전 정책을 쓰는지 알아내야 해요.','Reconnect Fleet Server','Fleet Server 연결 복구'],
 ['The tracks are under water. Use Boost to break through a wave, then search the distress reports.','철로가 물에 잠겼어요. 부스트로 큰 파도를 뚫고 조난 기록을 검색하세요.','Search reports','조난 기록 검색'],
 ['We lost the convoy in the fog. Sail through two gold rings and get the data flowing again.','안개 속에서 선단을 놓쳤어요. 금빛 링 두 개를 통과해 끊어진 통신을 복구하세요.','Route telemetry','데이터 경로 복구'],
 ['The reef station is losing power. Pick up two crates and answer all three calls about the cluster.','산호초 기지에 전력이 부족해요. 상자 두 개를 회수하고 클러스터 문제 세 개를 모두 맞히세요.','Restore cluster health','클러스터 상태 점검'],
 ['The last ferry is trapped. Grab the crate, sail through the ring and use Boost to break through the wave.','마지막 여객선이 갇혔어요. 상자를 챙기고 링을 통과한 뒤 부스트로 파도를 뚫으세요.','Restore power','전력 복구']
]
const topics=['Elastic Agent',T('Ingest pipelines','수집 파이프라인'),T('Mappings','매핑'),'ES|QL','Fleet Server','Query DSL','Logstash',T('Shards','샤드'),T('Incident response','장애 대응')]
const stageOrder=[0,4,3,1,2,5,6,7,8]
const shoreTasks=[
 ['Your crew is safe. Fly to each tower and select the file that contains weather readings.','선원들은 무사해요. 이제 핍을 조종해 관측탑마다 기온이 기록된 파일을 찾으세요.'],
 ['The crew recovered nine log entries. Split each one into a zone, a temperature and a status.','기술팀이 로그 9건을 복구했어요. 각 로그에서 구역과 온도, 상태를 분리하세요.'],
 ['All nine readings are safe. Set the field types to unlock the vault.','관측 기록 9건을 무사히 가져왔어요. 필드 타입을 맞춰 금고를 여세요.'],
 ['The observatory has power again. Count events at or above 70°C in each zone.','관측소에 다시 불이 들어왔어요. 구역별로 기온이 70°C 이상이었던 횟수를 세어 보세요.'],
 ['The crates are ashore. Reconnect both Agent paths and test what happens when Fleet Server stops.','보급품이 도착했어요. 두 경로를 연결한 뒤 Fleet Server가 멈춰도 로그가 들어오는지 확인하세요.'],
 null,null,null,
 ['The last ferry is safe. Restore five systems before backup power runs out. You have three fuses.','마지막 여객선도 무사해요. 비상 전력이 끊기기 전에 다섯 곳을 복구하세요. 퓨즈가 세 개 남았어요.']
]
const questionOrder=[0,4,3,5,1,6,7,2,8]
const originalBadges=patrolBadges.slice()
patrolBadges.splice(0,9,...stageOrder.map(i=>originalBadges[i]))
courses.forEach((s,i)=>{
 let j=0
 for(const ev of s.events)if(ev[1]==='gate')ev[2]=questionOrder[i]*3+j++
 // Avoid a perfect radio requirement until the advanced rescue stages.
 if(i===2){s.fix=2;s.goal=3}
 s.name=portNames[i];s.place=portNames[i];s.intro=stageCards[i][ko?1:0]
})
function seaDone(i){return i<unlocked}
function hasLanding(i){return i<5||i===8}
function landed(i){return i<5?!!(read('fieldDone',31)&1<<i):i===8?!!read('blackout',9999):true}
function cleared(i){return seaDone(i)&&landed(i)}
function nextStage(){let i=courses.findIndex((_,n)=>!cleared(n));return i<0?8:i}
function canSail(i){return i<=nextStage()||seaDone(i)}
function phase(i){return !canSail(i)?T('Preview','미리 보기'):cleared(i)?T('Cleared','완료'):seaDone(i)?T('Docked','도착'):T('Ready','출항 준비')}
function stageName(i){return T('Stage ','스테이지 ')+String(i+1).padStart(2,'0')}
// Stars collected across the three island levels.
const isleStars=i=>[1,2,3].reduce((n,lv)=>n+read('isleBest'+i+'_'+lv,3),0)
function phaseTrail(i,ashore=false){
 return '<div class="phaseTrail"><span class="'+(seaDone(i)?'ok':'live')+'">'+(seaDone(i)?'✓ ':'① ')+T('Sea rescue','해상 구조')+'</span>'+
 (hasLanding(i)?'<i></i><span class="'+(landed(i)?'ok':ashore?'live':'')+'">'+(landed(i)?'✓ ':'② ')+stageCards[i][ko?3:2]+(landed(i)&&i<5?' · ★ '+isleStars(i)+'/9':'')+'</span>':'')+'</div>'
}
function notesButton(i,extra=''){
 return '<button class="flat guideStage '+extra+'" onclick="primer('+i+')">'+svg("book")+T("Field notes","핵심 개념")+' · '+topics[i]+'</button>'
}
function stageStrip(i){
 const p=career()
 $('chart').innerHTML=`<div class="bar"><b class="mono">${T('Coastal route','해안 항로')} · ${courses.filter((_,n)=>cleared(n)).length}/9</b><button class="flat" onclick="roster()">${specialties[pilotId()][0]} · ${p.title} · ${p.exp} XP</button></div>
 <div class="ports">${courses.map((s,n)=>`<button aria-label="${stageName(n)} · ${s.name} · ${phase(n)}" title="${s.name} · ${phase(n)}" class="${n===i?'picked':''} ${canSail(n)?'':'future'}" aria-pressed="${i===n}" onclick="launchMenu(${n},innerWidth<=880)"><span>${n+1}</span><small>${cleared(n)?'✓':seaDone(n)?'⚓':canSail(n)?'◆':'◇'}</small></button>`).join('')}</div>
 <div class="bar minor">${notesButton(i,'chartNotes')}<button class="flat" onclick="how()"><span>?</span> ${T('How to play','조작 방법')}</button></div>`
}
function goStage(i=nextStage()){
 if(!window.atSea)expeditionExit()
 history.replaceState(null,'',location.pathname+location.search)
 launchMenu(i)
}
function proceed(i){
 if($('modal').open)$('modal').close()
 if(!canSail(i))return goStage()
 if(!seaDone(i))return setSail()
 if(!landed(i))return fieldLanding(i)
 if(career().won)return showCaptain()
 goStage(nextStage())
}
function briefStage(i){
 let done=cleared(i),pending=seaDone(i)&&!done&&!ride.replay,locked=!canSail(i),spec=courses[i],p=career()
 const primary=locked?T('Back to stage '+(nextStage()+1),'스테이지 '+(nextStage()+1)+' 계속하기'):pending?(i===8?T('Restore power','정전 복구 시작'):T('Go ashore','섬으로 가기')):done?T('Replay rescue','다시 출동하기'):T('Start rescue','출동하기')
 const shore=hasLanding(i)&&seaDone(i)&&(!ride.replay||done)
 const best=read((seaMode?'school':'ride')+i,99999)
 $('radio').innerHTML=`<div class="bar"><b class="mono">${stageName(i)} / 09</b><span class="minor">${phase(i)}</span></div>
 <h1>${spec.name}</h1>
 ${hasLanding(i)?`<div class="shoreArt" style="--shore:${i<5?i%2*100:100}% ${i<5?Math.floor(i/2)*50:100}%">${phaseTrail(i,pending)}</div>`:`<div class="crest">${topics[i]} · ${patrolBadges[i]}</div>`}
 ${!pending&&!locked&&ride.watch?.kind>=0?watchBrief(ride):'<p class="missionBrief">'+(pending?shoreTasks[i][+ko]:spec.intro)+'</p>'}
 <div class="requirements"><div><i class="ring"></i>${T('Rescue '+spec.goal+' people',spec.goal+'명 구조')}</div><div><i class="signalIcon">▥</i>${T('Radio · '+spec.fix+' of 3','무전 3문제 중 '+spec.fix+'개')}</div>${spec.job?'<div>'+(spec.job==='mix'?jobName(spec):jobName(spec)+' × '+spec.quota)+'</div>':''}</div>
 <div class="readyActions">
 <div class="bar"><button id="checkLine" onclick="checkLine()">${T('Play SOS','구조 요청 듣기')}</button><div id="paces"><button aria-pressed="${!seaMode}" onclick="pace(false)" class="${!seaMode?'picked':''}">${T('Arcade','일반')}</button><button aria-pressed="${seaMode}" onclick="pace(true)" class="${seaMode?'picked':''}">${T('Training','연습')}</button></div></div>
 <button class="primary launch" id="launch" onclick="${locked?'goStage()':pending?'proceed('+i+')':'setSail()'}">${svg('play')}${primary}</button>
 <div class="bar minor"><span>${seaMode?'91':'60'}${T('s','초')}${best?T(' · Best ',' · 최고 기록 ')+best:''}</span>
 ${p.won?'<button class="flat" onclick="showCaptain()">★ '+T('Rewards','보상')+'</button>':''}
 ${!shore?notesButton(i,'phoneNotes'):''}
 ${shore?'<button class="flat" onclick="'+(pending?'launchMenu('+i+',true,true)':'fieldLanding('+i+')')+'">'+(pending?T('Replay rescue','다시 출동하기'):i===8?T('Blackout','정전 복구'):T('Replay island','섬 임무 다시 하기'))+'</button>':'<span class="missionPrize">'+T('Reward · ','보상 · ')+patrolBadges[i]+'</span>'}</div></div>`
 if(!pending&&!locked&&ride.watch?.kind>=0&&ride.watch.missed)$('radio').querySelector('.watchBrief').title=T('A new question on your last mistake comes first.','지난번에 틀린 개념부터 새 문제로 복습해요.')
 if(!persistent)$('radio').insertAdjacentHTML('beforeend','<p class="storageWarning" role="status">'+storageNotice()+'</p>')
 if(locked)$('telemetry').firstChild.textContent=T('PREVIEW','미리 보기')
 if(pending){
  $('telemetry').firstChild.textContent=T('DOCKED','상륙 준비')
  $('telemetry').firstChild.className='docked'
  $('gateLabels').innerHTML='<div class="playerMark">✓ '+T('SAFE','구조 완료')+'</div>'
  $('radio').querySelector('.requirements').innerHTML='<div class="saved">'+(persistent?T('✓ Progress saved · 100 XP for the next task','✓ 진행 상황 저장 완료 · 다음 임무 보상 100 XP'):T('✓ Crew safe · 100 XP for the next task','✓ 구조 완료 · 다음 임무 보상 100 XP'))+'</div>'
  $('radio').querySelector('.readyActions>.bar').remove()
  $('radio').querySelector('.readyActions>.minor span').textContent=topics[i]
 }else if(!locked){
  const note=document.createElement('div');note.className='paceNote'
  note.textContent=seaMode?T('More time to steer. The game pauses to explain mistakes.','시간이 더 주어져요. 틀린 문제는 잠시 멈추고 해설을 볼 수 있어요.'):T('Tap a lane to reach a raft. Dodge the rocks.','뗏목 쪽을 눌러 이동하고 암초는 피하세요.')
  if(ride.watch?.kind>=0)note.textContent=ride.watch.missed?T('First up, a new question on a topic you missed.','지난번에 틀린 주제부터 새 문제로 풀어 보세요.'):T('Complete the bonus and reach port to earn a pin.','추가 목표를 달성하고 입항하면 휘장을 받아요.')
  $('launch').before(note)
 }
}
function routeModal(){
 const list=courses.map((s,i)=>`<button class="pathRow ${i===nextStage()?'now':''}" onclick="goStage(${i})"><b>0${i+1}</b><span>${s.name}<small>${topics[i]}</small></span><em>${phase(i)}</em></button>`).join('')
 modal(T('Coastal route','해안 항로'),'<div class="routeMap"></div><div class="paths">'+list+'</div>')
}
function how(){
 modal(T('Pilot briefing','출동 안내'),`<div class="how">
 <b>${T('1 · Bring the crew home','1 · 조난자를 구조하세요')}</b><p>${T('Tap a lane or press 1, 2 or 3. Line up with a raft to pick up the crew. You can also use the winch (E) from any lane. Wait for the gold ring for a perfect rescue.','화면을 누르거나 숫자 키 1, 2, 3으로 뗏목과 같은 항로에 들어가세요. 다른 항로에서도 구조줄(E)을 던질 수 있어요. 뗏목 둘레의 원이 금색일 때 던지면 추가 점수를 받아요.')}</p>
 <b>${T('2 · Answer the radio','2 · 무전에 답하세요')}</b><p>${T('Tap an answer or press 1, 2 or 3. Press E to submit early. If you don’t choose, the call counts as missed. Finish with three correct answers and a perfect rescue to earn a star.','답을 누르면 시간이 다 됐을 때 자동으로 제출돼요. 먼저 제출하려면 확정(E)을 누르세요. 답을 고르지 않으면 오답으로 처리돼요. 무전 세 문제를 모두 맞히고 금색 원이 떴을 때 한 명 이상 구조하세요. 임무를 마치면 별을 받아요.')}</p>
 <b>${T('3 · Outrun the wave','3 · 파도를 따돌리세요')}</b><p>${T('Dodge the rocks or use Boost (Space) to break through. Watch for rings, crates and breaking waves. Press P to pause. Training gives you more time and the same rewards.','암초는 피하거나 부스트(스페이스 바)로 뚫고 지나가세요. 스테이지에 따라 링을 통과하거나 상자를 챙겨야 해요. P를 누르면 잠시 멈춰요. 연습 모드에서는 시간이 더 주어지고 보상은 같아요.')}</p>
 <b>${T('4 · Restore the coast','4 · 해안을 복구하세요')}</b><p>${T('In stages 1–5, finish the island task after each rescue to open the next route. Stages 6–8 take place at sea. Stage 9 ends with Blackout.','1~5단계에서는 해상 구조를 마치고 섬에서 임무를 완수하면 다음 항로가 열려요. 6~8단계는 바다에서 끝나요. 마지막 9단계에서는 항구에 도착한 뒤 전력까지 복구하세요.')+' '+(persistent?T('Your browser saves each completed task.','임무를 마치면 이 브라우저에 기록이 저장돼요.'):storageNotice())}</p>
 <b>${T('5 · Take a new assignment','5 · 특별 임무에 도전하세요')}</b><p>${T('On a return trip, look for the diamond. Complete that extra task for 300 points. It’s optional. Finish the rescue to keep the pin. Lock in a correct answer with at least 3.5 seconds on the radio clock to choose between a star (+240) and a battery (Boost).','다시 출동하면 ◆ 표시와 함께 추가 목표가 나와요. 성공하면 300점을 더 받고, 입항까지 마치면 휘장을 받아요. 추가 목표를 놓쳐도 다음 단계로 갈 수 있어요. 무전 타이머가 3.5초 이상 남았을 때 정답을 확정하면 별(240점)과 배터리(부스트 충전) 중 하나를 고를 수 있어요.')}</p>
 <b>${T('6 · Collect the calls','6 · 무전을 모으세요')}</b><p>${T('A new call shows NEW. A ★ call is harder and pays 150 extra points. Every call you solve goes into the call log, and finishing a topic earns its medal. Today’s watch brings five new calls every day. After stage 1, Open Sea runs until the wave catches you. Each island has three levels with up to three stars: clear it, make no mistakes or hints, and beat the clock.','처음 받는 무전에는 NEW, 어려운 무전에는 ★가 붙어요. ★ 무전을 맞히면 150점을 더 받아요. 맞힌 무전은 도감에 쌓이고, 한 주제를 모두 풀면 메달을 받아요. 오늘의 당직에서는 날마다 새 문제 5개가 나와요. 1단계를 마치면 파도에 따라잡힐 때까지 계속 달리는 무한 항해가 열려요. 섬마다 레벨이 3개 있고, 깨기, 실수·힌트 없이 끝내기, 기준 시간 안에 끝내기로 별을 최대 3개 받아요.')}</p>
 <button class="primary" onclick="$('modal').close()">${T('Got it','확인')}</button></div>`)
}
function introKey(i){const n=stageOrder[i];return ['mayday','night','last'][n]||'alert'+n}
function practice(){
 modal(T('Optional drills','추가 훈련'),'<p>'+T('Your patrol progress is safe. Pick a skill to practice.','본편에서 마친 임무는 그대로 남아요. 연습할 내용을 고르세요.')+'</p>'+[T('Academy · Elastic architecture','아카데미 · Elastic 구성하기'),T('Storm Run · Ingest tuning','폭풍 해협 · 수집량 조절하기'),'Signal Rush · ES|QL'].map((a,i)=>'<button class="pathRow" onclick="extraGame('+i+')">'+a+'</button>').join(''))
}
// Radio primer groups only the three concepts used at this stop.
function primer(i){
 const cards=(ride.index===i&&ride.watch?ride.watch.keys:cardIds(i)).map(id=>calls[id])
 const rows=cards.map((c,j)=>'<section><b>0'+(j+1)+' · '+c[1]+'</b><p>'+c[4]+'</p>'+link(c[5],T('Elastic docs','공식 문서'))+'</section>').join('')
 modal(stageName(i)+' · '+topics[i],'<div class="primer">'+rows+'</div><button class="primary" onclick="this.closest(&quot;dialog&quot;).close()">'+T('Back to the boat','구조선으로 돌아가기')+'</button>')
}

// The game runs locally. Product names identify the concepts covered in the missions.
// Where to go after the game: the author's notes on running the Elastic Stack in production.
const notesUrl=()=>'https://munsik.github.io/engineering-notes/'+(ko?'':'en/')+'elastic/'
function deeperBox(){
 return '<div class="deeper"><b>'+T('Want to go deeper?','더 알고 싶다면')+'</b><p>'+
 T('Engineering Notes, written by the maker of this game, covers what you decide yourself when you run the Elastic Stack in production: shard design, ingest, alerting, search and more.','이 게임을 만든 사람이 정리한 Engineering Notes에서 shard 설계, 수집, alerting, 검색처럼 Elastic Stack을 실제로 운영할 때 직접 정해야 하는 기준을 더 볼 수 있어요.')+
 '</p><a class="deeperLink" href="'+notesUrl()+'" target="_blank" rel="noopener noreferrer">'+T('Open Engineering Notes','Engineering Notes 보기')+' ↗</a></div>'
}
function aboutGame(){
 const safe='target="_blank" rel="noopener noreferrer"'
 const notice=['Elasticsearch','Kibana','Logstash'].map(n=>'<p>'+n+' is a trademark of elasticsearch B.V., registered in the U.S. and in other countries.</p>').join('')
 const body='<div class="aboutText"><p>'+T('Signal Harbor is an independent learning game. It is not an official Elastic course or certification.','Signal Harbor는 개인이 만든 학습용 게임입니다. Elastic의 공식 교육이나 인증 과정과는 관련이 없습니다.')+'</p><p>'+
 T('The missions simulate parts of the Elastic Stack with sample data. They never connect to a live cluster.','게임 속 로그는 예시 데이터입니다. 일부 기능을 게임에 맞게 단순화했으며 실제 클러스터에는 연결하지 않습니다.')+'</p><p>'+
 (persistent?T('This browser saves completed missions, scores and settings. Clearing site data erases your progress.','임무 완료 기록과 점수, 설정은 이 브라우저에만 저장됩니다. 사이트 데이터를 지우면 기록도 사라집니다.'):storageNotice())+'</p><p>'+
 T('The campaign and practice drills include English and Korean text. The radio uses synthesized English voices.','본편과 추가 훈련은 한국어와 영어로 즐길 수 있습니다. 기본 무전은 영어 합성 음성입니다.')+'</p>'+
 voicePreference()+deeperBox()+'<details><summary>'+T('Credits and trademarks','제작 정보와 상표 안내')+'</summary><p>English voices · <a href="https://github.com/festvox/flite" '+safe+'>CMU Flite</a> (SLT, RMS, AWB).</p>'+notice+
 '<a href="https://www.elastic.co/legal/trademarks" '+safe+'>'+T('Elastic trademark guidelines','Elastic 상표 사용 지침')+'</a></details></div>'
 modal(T('About Signal Harbor','게임 정보'),body);refreshGuide()
}
