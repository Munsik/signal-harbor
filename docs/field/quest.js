// Signal Harbor • Field expedition. Each station is replayable on its own.
;(()=>{
const root=$('academy'),dlg=$('modal');
const island=[
 ['Pine Ridge','Collect','Elastic Agent','Pilot the drone','Fly Pip to three forest towers. Bring the weather logs online before the next storm.','An agent runs on a host. Its configured inputs determine which events it collects. Its output determines where they go.','Fly to a tower. Find the file with a zone, a temperature and a status. Each tower uses a different file name.','Weather readings are event records. An Agent can also collect metrics, but CPU usage cannot tell us the outside temperature.','reference/fleet','Which change would stop the tower from collecting weather logs?',['Disable the weather log input','Close a Kibana dashboard','Change the chart color'],0],
 ['Ember Works','Transform','Ingest pipelines','Build a sorting line','A crate of raw log messages has arrived. Install processors in the factory to produce searchable fields.','An Elasticsearch ingest pipeline runs processors in order before indexing. Each step receives the previous result.','Dissect the message first. Once the fields exist, convert the temperature to an integer and lowercase the zone in either order.','Dissect extracts fields using a pattern. Convert changes a value’s type. Lowercase normalizes labels so EAST and East group together.','manage-data/ingest/transform-enrich/ingest-pipelines','Why can’t we convert temp_c before we split this message?',['The data is too hot','temp_c does not exist yet','Kibana must be open'],1],
 ['Frost Vault','Index','Elasticsearch','Crack the ice locks','Rotate the vault dials to give four fields the right capabilities. Index all nine readings.','One JSON record becomes one document. An index holds documents. A mapping defines how each field is indexed and searched.','Dates support time windows. Use integer for whole degrees, keyword for exact groups and text for the message body.','A mapping is the field schema. The vault uses a preflight check before creating the index, so you can safely correct a choice.','reference/elasticsearch/mapping-reference/field-data-types','Which field lets us group readings by the full station name?',['A text description','A date field','A keyword field'],2],
 ['Star Dome','Explore','Kibana Discover','Track the heat','Use ES|QL to isolate dangerous heat readings. Send a cooling crew to the ridge with the most alerts.','Kibana is the interface. Elasticsearch executes the query. In Discover, FROM chooses data, WHERE filters rows and STATS groups the survivors.','Use temp_c >= 70. Count events by zone, then select the tallest bar’s ridge.','WHERE runs before STATS here. Only readings of 70°C or higher count. Discover lets you explore the result without changing the source.','explore-analyze/discover','You narrow the time range in Discover. What changes?',['The results on screen','The stored documents','The Agent policy'],0],
 ['Echo Dunes','Manage','Fleet Server','Repair the relay','Rewire the relay station and test an outage. Keep readings moving while the policy link is down.','Agents check in with Fleet Server for policies. Their collected events use the configured output. This site sends data directly to Elasticsearch.','Pair the data port with Elasticsearch and the management port with Fleet Server. Disconnect management, test both paths and reconnect.','A running agent can continue sending data with its current configuration while Fleet Server is unavailable, if the data path stays healthy. New policy updates wait.','reference/fleet/fleet-server','Logs are coming in, but the new policy hasn’t arrived. Which connection would you check first?',['The dashboard','Agent to Fleet Server','The message analyzer'],1],
 ['Beacon Bay','Harbor','Harbor arcade','Return to the harbor','Answer the distress call. Save crews across nine seas, from Glacier Sound to Crown Strait.','Nine rescue courses, nine original academy domeMissions and Storm Run.']
];
if(ko)localIsles(island,fieldVoice)
const slug=['pine','ember','frost','star','echo','harbor','blackout','rush'];

const scenePos=i=>'--pos:'+(i%2?100:0)+'% '+Math.floor(i/2)*50+'%';
const pip=(cls='')=>'<img src="field/pip.png" alt="" class="'+cls+'">';
const B=(label,act,cl='',extra='')=>'<button type="button" class="'+cl+'" data-a="'+act+'" '+extra+'>'+label+'</button>';

const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const docs=i=>'<a class="docurl" target="_blank" rel="noopener noreferrer" href="https://www.elastic.co/docs/'+island[i][8]+'">Elastic Docs · '+island[i][2]+'</a>';
if(!read('hotZone',3))save('hotZone',1+Math.floor(Math.random()*3));
let completed=read('fieldDone',31),stars=read('fieldStars',31),champ=read('blackout',9999),current=0,page='map',state={},speech,raf,keys={},pending,ost=0,melTime=0;
const score=()=>career(completed,stars,unlocked,champ).exp;

function hear(id,englishOnly=false){
 haltGuide();
 speech?.pause();
 if(!sound)return;
 if(!englishOnly&&speakGuide(fieldVoice[id],()=>{if(!root.hidden&&sound)hear(id,true)}))return;
 speech=new Audio('field/v'+id+'.mp3');speech.volume=.92;speech.play().catch(()=>{});
}
function music(){
 if(!sound||!ctx||root.hidden||document.hidden||dlg.open||page==='map'||state.finished||state.paused)return;
 let t=ctx.currentTime;if(t<melTime)return;
 let fast=page==='blitz'||page==='rush',notes=[[0,7,12,16,14,7,11,7],[5,12,16,19,16,12,9,12],[9,12,16,19,24,19,16,12],[7,14,19,23,21,14,11,7]];
 let chord=notes[(ost>>3)%4],n=chord[ost%8];melTime=t+(fast?.17:.31);
 function play(note,v,d,type){
  let o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=220*2**(note/12);o.connect(g);g.connect(ctx.destination);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*(speech&&!speech.paused?.22:1),t+.023);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d+.01)
 }
 if(ost%2===0)play(chord[0]-12,.041,.49,'triangle');
 if(ost%8!==7)play(n+current%3,.015,.44,'sine');
 ost++;
}
setInterval(music,75);
const hideModal=()=>{if(dlg.open)dlg.close()};
function cleanup(){
 cancelAnimationFrame(raf);clearTimeout(pending);clearInterval(clockTimer);haltGuide();speech?.pause();keys={};hideModal();pauseWave();if(window.atSea)leaveSea()
}
function legacy(what){
 cleanup();page='legacy';root.hidden=true;document.body.className='';history.replaceState(null,'','#harbor');
 $('training').hidden=false;if(what==='storm')arcade();else start(Math.min(progress,8))
}
function shell(html){
 root.hidden=false;document.body.className='expedition';
 root.innerHTML=`<div class="expTop"><div class="expBar">
 <div class="qbrand">${icon(5,50)}<div>Signal Harbor<small>RESCUE ACADEMY</small></div></div>
 <div class="qnav">${B(svg('map')+'<span>'+T('Route','항로')+'</span>','map','','aria-label="'+T('Route','항로')+'"')}${B(svg('book')+'<span>'+T('Field guide','현장 안내서')+'</span>','book','','aria-label="'+T('Field guide','현장 안내서')+'" ')}</div>
 <div class="qtools"><div class="qstamp">${icon(7,28)}<b>${score()} XP</b></div>${B(svg('book'),'book','sq smallOnly','aria-label="'+T('Field guide','현장 안내서')+'" ')}${B(svg(sound?'sound':'mute'),'audio','sq','id="qAudio" aria-label="'+T('Toggle audio','소리 켜기 또는 끄기')+'" title="'+T('Toggle audio','소리 켜기 또는 끄기')+'" ')}</div>
 </div></div><div class="shell">${html}
 <div class="qrow bottomline"><span>Elastic Stack 9.x · Unofficial learning game</span><div class="lineup">${B(T('Crew','대원 정보'),'roster','minimal')}${B(T('How to play','도움말'),'help','minimal')}</div></div></div>`;
 window.scrollTo(0,0)
}

window.expeditionExit=()=>{cleanup();page='legacy';root.hidden=true;document.body.className=''}
window.fieldLanding=i=>{if(!seaDone(i))return goStage(i);if(i===8)blitz();else enter(i)}
window.showCaptain=()=>{if(root.hidden){cleanup();page='prize';shell('<h1>Signal Harbor</h1>'+B(T('Captain rewards','최종 보상'),'crown','hot')+B(T('Route','항로'),'map'))}ceremony()}
window.extraGame=i=>{if(i<2)legacy(i?'storm':'original');else{cleanup();page='drill';shell('<h1>Signal Rush</h1>'+B('Start','rush','hot')+B('Route','map'));rushInfo()}}
const ribbons=ko?['숲의 정찰대원','파이프라인 기술자','금고지기','하늘의 감시자','중계소장']:['Forest Scout','Pipeline Smith','Vault Keeper','Sky Watcher','Relay Chief']
function ceremony(){
 if(!career().won)return
 info(T('Harbor Captain','선장 취임'),`<div class="royal heroBadge"><canvas id="trophy" width="400" height="113" aria-label="${T('Your golden rescue cutter','황금 구조선')}"></canvas><h2>${T('All stations are back online','모든 기지가 다시 켜졌어요')}</h2><p>${T('Nine stages. Fifteen missions. One coast back online.','9개 스테이지, 15개 임무를 마치고 해안 전체를 되살렸어요.')}</p><b>${specialties[pilotId()][0]} · ${score()} XP</b></div>
 <p>${T('“You got everyone home. Look at those lights, Captain.” — Mira','“모두 무사히 돌아왔어요. 저 불빛 좀 보세요, 선장님.” — 미라')}</p>${captainSummary()}${deeperBox()}
 ${B(T('Make captain certificate','선장 인증서 만들기'),'badge','qp hot')}${B(T('Sail the golden cutter','황금 구조선 타기'),'map','qp')}${B(T('Route','항로'),'map','qp')}`)
 let t0=performance.now()
 const trophy=$('trophy')
 function showBoat(now){
  if(!dlg.open||!trophy.isConnected)return
  const old=c;c=trophy.getContext('2d')
  const t=still.matches?1.4:(now-t0)/1000
  c.clearRect(0,0,400,113)
  for(let j=0;j<36;j++){
   rect((416+(j*37-t*32)%416)%416,88+j*23%23+j%15,5+j%17,1,'#56e9f554')
  }
  for(let j=0;j<3;j++){
   let x=[60,330,183][j],y=[41,42,22][j],r=(t*.68+.31*j)%1
   c.globalAlpha=1-r
   for(let a=0;a<24;a++)rect(x+Math.cos(a*Math.PI/12)*r*56,y+Math.sin(a*Math.PI/12)*r*56+15*r*r,3,3,[gold,white,'#68efbb'][a%3])
   c.globalAlpha=1
  }
  c.save();c.translate(Math.min(202,-40+t*220),86+Math.sin(t*3)*2);c.scale(1.6,1.6)
  cutter(0,0,t,{gilded:true,rank:5,pilot:pilotId()});c.restore();c=old
  if(!still.matches)requestAnimationFrame(showBoat)
 }
 showBoat(t0)
 chime('won')
}
function tip(txt,error=false){
 let el=$('coach');if(!el)return;
 el.textContent=txt;el.className='noteBox '+(error?'err shake':'pop');
 if(error){chime('hit');state.mistakes++}
 if($('localMsg')){$('localMsg').textContent=txt;$('localMsg').className='smallOnly '+(error?'redtxt':'aqua')}
}
function meter(n,max,title){
 if(ko){
  const unit=['관측탑 연결','프로세서 배치','필드 타입 확인','조사 진행','연결 점검'][current]
  title=unit+' · '+n+' / '+max
 }
 $('progtext').textContent=title;$('donebar').style.width=100*n/max+'%'
}
function info(title,body){modal(title,'<div class="qmodal">'+body+'</div>')}
function guide(){
 info('Field guide',`<p>Follow one event from a host to a chart.</p>${island.slice(0,5).map((m,i)=>`<details ${i===current?'open':''}><summary>0${i+1} · ${m[2]}</summary><p>${m[5]}</p><p>${m[7]}</p>${docs(i)}</details>`).join('')}
 <details><summary>Where does Logstash fit?</summary><p>Logstash is an optional processing or routing service. An Agent can send events through it to Elasticsearch. This expedition uses a direct output and an Elasticsearch ingest pipeline.</p>${link(3)}</details>
 <details><summary>What is real in this simulation?</summary><p>All events are local examples. The pipeline and query builder model a small set of operations. No agent, live cluster or real sensors are connected.</p></details>${B('Back','close','qp hot full')}`)
}
const zones=['North','East','West'];
const towerName=i=>T(zones[i],['북쪽','동쪽','서쪽'][i])
function samples(){
 const hot=read('hotZone',3)||2,series=read('sampleSet',10000);
 return zones.flatMap((z,i)=>[[35,46,68],[71,84,93],[47,68,72]][(i-hot+5)%3].map((deg,j)=>({
  '@timestamp':'2026-06-01T09:0'+(3*i+j)+':00Z',
  message:[z,z.toUpperCase(),z.toLowerCase()][j]+' '+(series?(deg>=70?70+(deg+series*7+j*5)%28:24+(deg+series*5+j*7)%46):deg)+' '+(deg>=70?'HOT':'OK')
 })))
}
function process(doc,order=[0,1,2]){
 let d={...doc};
 for(let id of order){
  if(id===0)[d.zone,d.temp_c,d.status]=d.message.split(' ');
  if(id===1){if(!('temp_c' in d))return null;d.temp_c=Number(d.temp_c)}
  if(id===2){if(!d.zone)return null;d.zone=d.zone.toLowerCase()}
 }
 return d
}
function enter(i,lv){
 cleanup();page='field';current=i;history.replaceState(null,'','#'+slug[i]);state={mistakes:0,hints:0,finished:false,level:Math.max(1,Math.min(levelOf(i),lv||levelOf(i)))};
 state.visit=read('isleVisit'+i,99999)
 save('isleVisit'+i,state.visit+1)
 if((i===3||i===0)&&state.visit>0){
  save('hotZone',1+((read('hotZone',3)||2)+Math.floor(Math.random()*2))%3)
  save('sampleSet',1+read('sampleSet',10000)%9999)
 }
 let m=island[i];
 shell(`<div class="qrow introline"><div><div class="label">${stageName(i)} / 09 · ${m[0]}</div><h1>${m[3]}</h1></div>${B(svg('map')+' '+T('Route','항로'),'map')}</div>
 ${phaseTrail(i,true)}<div class="room"><div class="lift pop" id="station"></div>
 <div class="lift"><div class="speaker">${pip()}<div><div class="label">Pip · Field radio</div><p>${fieldVoice[i]}</p></div></div>
 <div class="pad silo"><div class="qrow"><h3>${m[2]}</h3>${B(svg('sound'),'replay','sq','aria-label="'+T('Replay briefing','안내 다시 듣기')+'" ')}</div><p>${m[5]}</p>
 <div class="silo" style="gap:7px"><b id="progtext" class="little"></b><div class="progressfill"><i id="donebar"></i></div></div>
 <div id="coach" class="noteBox" role="status"></div>
 <div class="qrow">${B(svg('bulb')+'Hint','hint')}${B(svg('reset')+'Reset','reset')}</div><div class="qrow">${docs(i)}${B(T('Trace an event','이벤트 추적'),'trace','minimal')}</div>
 </div></div></div>`);
 chime('launch');hear(i);[forest,factory,vault,dome,relay][i]();startClock()
}
function vista(i,content=''){
 return '<div class="illustration" style="'+scenePos(i)+'">'+content+'</div>'
}
const local='<div class="smallOnly" id="localMsg"></div>';
function win(proof){
 if(state.finished)return;state.finished=true;
 cancelAnimationFrame(raf);clearInterval(clockTimer);chime('won');hear(5+current);
 const s=state,lv=s.level,secs=Math.max(1,Math.round(s.elapsed||0)),clean=!s.mistakes&&!s.hints,fast=secs<=par[current][lv-1],got=1+clean+fast;
 const before=career(),fresh=!(completed>>current&1);completed|=1<<current;save('fieldDone',completed);
 const oldStars=bestStars(current,lv),oldTime=read('isleTime'+current+'_'+lv,9999);
 if(got>oldStars)save('isleBest'+current+'_'+lv,got);
 const record=!!oldTime&&secs<oldTime;if(!oldTime||record)save('isleTime'+current+'_'+lv,secs);
 let opened=0;if(lv===levelOf(current)&&lv<3){save('isleClears'+current,lv);opened=lv+1}
 s.report={proof,fresh,before,got,secs,clean,fast,record,opened,lv,best:Math.max(got,oldStars),bestTime:record||!oldTime?secs:oldTime};
 $('academy').querySelector('.qstamp b').textContent=score()+' XP';
 showWin();burst(50,5,true);
 if(opened)celebrate(T('Level '+opened+' unlocked on '+island[current][0],island[current][0]+' Lv '+opened+' 열림'),'wave');
 else if(lv===3&&got===3&&oldStars<3)celebrate(T(island[current][0]+' mastered','★★★ '+island[current][0]+' 정복'));
 if(record)celebrate(T('New best time · ','최고 기록 · ')+clockText(secs),'streak');
 $('station').innerHTML=vista(current)+`<div class="workpad"><h2>${T('Mission complete','임무 완료')}</h2><div class="starRow big">${starLine(got)}</div><p>${proof}</p>${B(T('Review & continue','결과 보고 계속하기'),'review','hot')}${lv<levelOf(current)?B(T('Play Lv ','Lv ')+(lv+1)+T('',' 도전'),'lv:'+(lv+1),'qp'):B(T('Play again','다시 하기'),'reset','qp')}</div>`;
 state.proof=proof;
}
function showWin(){
 const r=state.report,m=island[current],rank=career(),qz=isleQuiz[current][r.lv-1],order=shuffle([0,1,2]);
 state.quiz=qz;
 info(stageName(current)+T(' cleared!',' 완료!'),`<div class="qrow"><div class="golden" style="font:bold 23px monospace">${r.fresh?'+100 XP':'✓ '+T('Replay complete','다시 하기 완료')}</div>${icon(7,39)}</div>
 <div class="crest">${ribbons[current]} · ${rank.level>r.before.level?T('Promoted to ','승진 · '):''}${rank.title} · ${rank.clears}/15</div>
 <div class="starCard"><div class="starRow big">${starLine(r.got)}</div><ul class="starWhy"><li class="ok">★ ${T('Cleared Lv ','Lv ')+r.lv+T('',' 완료')}</li><li class="${r.clean?'ok':''}">${r.clean?'★':'☆'} ${T('No mistakes or hints','실수·힌트 없이')}</li><li class="${r.fast?'ok':''}">${r.fast?'★':'☆'} ${T('Under ','')}${clockText(par[current][r.lv-1])}${T('',' 안에')} · ${clockText(r.secs)}</li></ul>
 <small class="little">${T('Best on Lv ','Lv ')+r.lv+T(': ',' 최고: ')+starLine(r.best)+' · '+clockText(r.bestTime)}${r.opened?' · '+T('Lv '+r.opened+' is open','Lv '+r.opened+' 열림'):''}</small></div>
 <p><b>${r.proof}</b></p><p>${m[7]}</p><div class="summaryBox">${fieldVoice[current+5]}</div>
 <div class="label">${T('Bonus check · ','보너스 문제 · ')}${stars>>current&1?'★ '+T('Earned','획득'):'+25 XP'}</div><b>${qz[0]}</b>
 ${order.map(j=>B(qz[1][j],'quiz:'+j,'qp answer')).join('')}<div id="qfeedback" role="status"></div>
 <div class="quizrow">${B(T('Route','항로'),'map','qp')}${r.lv<levelOf(current)?B('Lv '+(r.lv+1),'lv:'+(r.lv+1),'qp'):''}${B(rank.won?T('Captain rewards','최종 보상'):T('Next stage','다음 스테이지'),'next','qp hot')}</div>${docs(current)}`);
}
function quiz(i,btn){
 const qz=state.quiz;if(!qz)return;let ok=i===0;btn.classList.add(ok?'hit':'miss');
 if(!ok){$('qfeedback').textContent=T('Not quite. Try another answer.','아쉬워요. 다른 답을 골라 보세요.');chime('warn');btn.disabled=true;return}
 let fresh=!(stars>>current&1);stars|=1<<current;save('fieldStars',stars);root.querySelector('.qstamp b').textContent=score()+' XP';
 $('qfeedback').textContent=fresh?'★ '+T('Correct! +25 XP','정답! +25 XP'):'★ '+T('Correct! Star already collected.','정답! 별은 이미 모았어요.');
 $('qfeedback').insertAdjacentHTML('afterend',proofBox(qz[3],'https://www.elastic.co/docs/'+qz[2]));
 dlg.querySelectorAll('.answer').forEach(b=>b.disabled=true);chime('cell')
}
// Each island has three levels. A clear opens the next one, and every level keeps its own stars and best time.
const par=[[50,60,70],[45,70,95],[40,60,75],[45,65,75],[40,60,80]]
const levelOf=i=>Math.min(3,1+read('isleClears'+i,9))
const bestStars=(i,lv)=>read('isleBest'+i+'_'+lv,3)
const starLine=n=>'★'.repeat(n)+'☆'.repeat(3-n)
const clockText=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
let clockTimer=0
function startClock(){
 clearInterval(clockTimer);let s=state,last=performance.now();s.elapsed=0
 clockTimer=setInterval(()=>{
  let now=performance.now();if(state!==s||s.finished){clearInterval(clockTimer);return}
  if(!dlg.open&&!document.hidden)s.elapsed+=(now-last)/1000;last=now
  let el=$('isleClock');if(el){let p=par[current][s.level-1];el.textContent='⏱ '+clockText(s.elapsed)+' / ★ '+clockText(p);el.classList.toggle('over',s.elapsed>p)}
 },250)
}
function goalCard(goal,steps){
 const lv=state.level,open=levelOf(current)
 return `<div class="goalCard"><div class="qrow"><b class="label">${T('Goal','목표')}</b><span class="lvRow">${[1,2,3].map(n=>B('Lv '+n+(bestStars(current,n)?' '+'★'.repeat(bestStars(current,n)):''),'lv:'+n,'lvChip'+(n===lv?' on':''),n>open?'disabled title="'+T('Clear the level before it','이전 레벨을 먼저 깨세요')+'"':'')).join('')}</span><span id="isleClock" class="isleClock"></span></div>
 <p class="goalText">${goal}</p><ol class="howto">${steps.map(s=>'<li>'+s+'</li>').join('')}</ol></div>`
}
function nextHint(list){
 const s=state;s.hints=(s.hints||0)+1;let n=Math.min(list.length-1,s.hintAt||0);s.hintAt=n+1
 tip('💡 '+list[n]);$('coach').classList.add('hinted')
}

// Pine Ridge: fly to each tower before the storm and point the log input at the right files.
const listing=['ridge','north','east']
function towerTask(i){
 const s=state,dir=listing[(i+s.visit)%3],day=1+(i+s.visit)%27,d1='weather-06'+String(day).padStart(2,'0')+'.log',d2='weather-06'+String(day+1).padStart(2,'0')+'.log'
 if(s.level===1){
  const file=['weather.log','sensors.log','ridge.log'][(i+s.visit)%3],other=['access.log','weather.log','sensors.log'][(i+s.visit)%3]
  return {ask:T('Which file holds the weather readings?','기상 관측값이 들어 있는 파일은?'),
   view:shuffle([file.padEnd(14)+samples()[3*i].message,other.padEnd(14)+['GET /status 200','INFO file rotated','Camera heartbeat'][i],'cpu.json      system.cpu.total.pct 0.24']).join('\n'),
   opts:[file,'cpu.json',other],why:[0,T('cpu.json holds host metrics. Outside temperature is in a log line with a zone, degrees and HOT or OK.','cpu.json은 호스트 메트릭이에요. 바깥 기온은 구역, 온도, HOT/OK가 함께 적힌 로그 줄에 있어요.'),T('Check the sample line, not the file name.','파일 이름 말고 샘플 줄을 보세요.')]}
 }
 const files=s.level===2?[d1,d2,'cpu.json','rotate.conf']:[d1,d2,'weather-notes.txt','debug.log','cpu.json']
 const opts=s.level===2?['/var/log/'+dir+'/weather-*.log','/var/log/'+dir+'/*.json','/var/log/'+dir+'/'+d1]:['/var/log/'+dir+'/weather-*.log','/var/log/'+dir+'/*.log','/var/log/'+dir+'/weather-*']
 const why=s.level===2?[0,T('*.json only matches cpu.json, the host metrics.','*.json은 호스트 메트릭인 cpu.json만 읽어요.'),T('One exact file misses '+d2+'. A new file appears every day.','파일 하나만 지정하면 '+d2+'를 놓쳐요. 파일은 매일 새로 생겨요.')]:[0,T('*.log also reads debug.log.','*.log는 debug.log까지 읽어요.'),T('weather-* also reads weather-notes.txt, which isn’t a log.','weather-*는 로그가 아닌 weather-notes.txt까지 읽어요.')]
 return {ask:T('Pick the paths pattern for the log input. Read every new weather file and nothing else.','로그 입력의 paths 패턴을 고르세요. 매일 생기는 기상 로그만 빠짐없이 읽어야 해요.'),
  view:'$ ls /var/log/'+dir+'\n'+files.join('   '),opts,why}
}
function forest(){
 const f=state,lv=f.level;
 Object.assign(f,{x:49,y:79,tx:49,ty:79,found:[],near:-1,charge:100,clock:0,storm:[85,70,60][lv-1],orbs:lv+1,speed:[1,1.3,1.6][lv-1]});
 f.spots=f.visit?shuffle([[19,26+Math.random()*32],[81,30+Math.random()*32],[49,29+Math.random()*19]]):[[16,39],[82,38],[46,59]];
 $('station').innerHTML=`<div class="flightdeck" id="sky"><canvas width="760" height="472" id="flight"></canvas>
 ${f.spots.map(([x,y],i)=>B(towerName(i)+'<small>OFFLINE</small>','fly:'+i,'beacon','style="--x:'+x+'%;--y:'+y+'%" id="tower'+i+'"')).join('')}
 <div class="drone" id="pilot">${pip()}</div><div class="dockHud"><span id="charge"></span><span id="haul">0 / 9 events</span><span id="stormEta" class="stormEta"></span></div><i id="stormFront" class="stormFront"></i></div>
 <div class="workpad">${goalCard(T('Connect all three towers before the storm reaches the ridge.','폭풍이 오기 전에 관측탑 세 곳을 모두 연결하세요.'),[T('Tap a tower or use the arrow keys to fly','관측탑을 누르거나 방향키로 날아가요'),lv===1?T('Pick the file with the weather lines','기상 로그가 든 파일을 골라요'):T('Pick the paths pattern for the log input','로그 입력의 paths 패턴을 골라요'),T('Dodge the ⚡ orbs. The storm bar is your clock.','⚡ 구슬을 피하세요. 폭풍 게이지가 남은 시간이에요.')])}
 <div id="dock" class="dockCard"></div>${local}</div>`;
 tip(T('Fly to any tower. Each one sends three weather records once its input is right.','아무 관측탑으로 날아가요. 입력을 맞게 설정하면 탑마다 기록 3건이 들어와요.'));meter(0,3,'0 / 3 towers reporting');dock();
 const sky=$('sky'),canvas=$('flight'),c=canvas.getContext('2d');
 canvas.onpointerdown=e=>{let r=sky.getBoundingClientRect();f.tx=(e.clientX-r.left)*100/r.width;f.ty=(e.clientY-r.top)*100/r.height};
 let last=performance.now();
 function frame(now){
  if(f!==state||page!=='field'||f.finished)return;
  raf=requestAnimationFrame(frame);let dt=Math.min(.12,(now-last)/1000);last=now;
  if(dlg.open||document.hidden)return;
  f.clock+=dt;
  const kx=Number(!!keys.arrowright)-Number(!!keys.arrowleft),ky=Number(!!keys.arrowdown)-Number(!!keys.arrowup);
  if(kx||ky){f.tx=f.x+kx*10;f.ty=f.y+ky*10}
  f.tx=Math.max(5,Math.min(95,f.tx));f.ty=Math.max(14,Math.min(91,f.ty));
  let dx=f.tx-f.x,dy=f.ty-f.y,d=Math.hypot(dx,dy*.62);
  if(d>.1){let step=Math.min(1,dt*41/d);f.x+=dx*step;f.y+=dy*step}
  $('pilot').style.cssText='left:'+f.x+'%;top:'+f.y+'%';
  c.clearRect(0,0,760,472);
  if(d>1){c.beginPath();c.moveTo(f.x*7.6,f.y*4.72);c.lineTo(f.tx*7.6,f.ty*4.72);c.lineWidth=3;c.strokeStyle='#fff9a2';c.setLineDash([6,6]);c.stroke()}
  for(let j=0;j<f.orbs;j++){
   // Orbs stay above the launch pad, so a reset never lands Pip in a hit loop.
   let t=f.clock*f.speed,x=22+j*(56/Math.max(1,f.orbs-1))+Math.cos(t*1.2+j*1.7)*6,y=49+21*Math.sin(t*1.65+j*2.1);
   c.save();c.translate(x*7.6,y*4.72);c.shadowBlur=15;c.shadowColor='#fa4f77';c.fillStyle='#8e1841';c.beginPath();c.arc(0,0,17+Math.sin(f.clock*9)*2,0,Math.PI*2);c.fill();c.font='bold 21px sans-serif';c.fillStyle='#ffe577';c.fillText('⚡',-11,8);c.restore();
   if(Math.hypot(f.x-x,(f.y-y)*.62)<4&&f.clock>(f.shield||0)){
    f.shield=f.clock+1.2;f.charge-=25;chime('hit');$('pilot').classList.add('zap');setTimeout(()=>$('pilot')?.classList.remove('zap'),400);
    if(f.charge<=0){Object.assign(f,{x:49,y:79,tx:49,ty:79,charge:100,shield:f.clock+2});tip(T('Battery empty. Pip is back at the launch pad. Connected towers stay online.','배터리가 떨어져서 Pip이 출발점으로 돌아왔어요. 연결한 관측탑은 그대로예요.'),true)}
   }
  }
  const left=Math.max(0,f.storm-f.clock);
  $('charge').textContent='⚡ '+f.charge+'%';$('stormEta').textContent='🌩 '+clockText(left);$('stormEta').classList.toggle('near',left<15);
  $('stormFront').style.width=Math.min(100,100*f.clock/f.storm)+'%';
  if(left<=0){
   const lost=f.found.pop();f.clock=f.storm*.45;chime('warn');
   if(lost!=null){$('tower'+lost).classList.remove('done');$('tower'+lost).innerHTML=towerName(lost)+'<small>OFFLINE</small>';$('haul').textContent=f.found.length*3+' / 9 events';meter(f.found.length,3,f.found.length+' / 3 towers reporting')}
   tip(lost!=null?T('The storm knocked '+towerName(lost)+' offline. Reconnect it.','폭풍에 '+towerName(lost)+' 관측탑이 끊겼어요. 다시 연결하세요.'):T('The storm passed over. Hurry before the next one.','폭풍이 지나갔어요. 다음 폭풍 전에 서두르세요.'),true);dock()
  }
  let n=f.spots.findIndex(([x,y])=>Math.hypot(x-f.x,(y-f.y)*.62)<6);
  if(n!==f.near){f.near=n;dock()}
 }
 frame(last)
}
function dock(){
 const f=state,i=f.near;
 if(i<0){$('dock').innerHTML='<b>'+T('Fly to an offline tower.','꺼진 관측탑으로 날아가세요.')+'</b>';return}
 if(f.found.includes(i)){$('dock').innerHTML='<b class="aqua">'+towerName(i)+T(' · 3 events shipped',' · 이벤트 3건 전송')+'</b><pre class="terminal">'+samples().slice(3*i,3*i+3).map(r=>r.message).join('\n')+'</pre>';return}
 const t=towerTask(i);f.task=t;f.order=shuffle([0,1,2]);
 $('dock').innerHTML=`<div class="silo pop"><b>${towerName(i)} · ${t.ask}</b><pre class="terminal">${t.view}</pre><div class="lineup wrap">${f.order.map(k=>B(t.opts[k],'input:'+k,'mono')).join('')}</div></div>`
}
function capture(n){
 const f=state,i=f.near;if(i<0||f.found.includes(i)||!f.task)return;
 if(n!==0){tip(f.task.why[n],true);return}
 f.found.push(i);chime('cell');$('tower'+i).classList.add('done');$('tower'+i).innerHTML=towerName(i)+'<small>✓ ONLINE</small>';
 let num=f.found.length;$('haul').textContent=num*3+' / 9 events';meter(num,3,num+' / 3 towers reporting');
 dock();tip(T('Each log line becomes an event. Here’s one from this tower: ','로그 한 줄이 이벤트 하나가 돼요. 방금 받은 기록: ')+samples()[i*3].message);
 if(num===3)win(T('Three agents collected nine weather readings.','Agent 세 개가 관측 기록 9건을 수집했어요.'))
}

// Ember Works: install the processors that turn each raw line into the target document.
const procs={
 dis1:['dissect','message → %{zone} %{temp_c} %{status}',['message'],d=>{let p=d.message.split(' ');[d.zone,d.temp_c,d.status]=p}],
 dis2:['dissect','message → %{zone}|%{temp_c}|%{status}|%{time}',['message'],d=>{[d.zone,d.temp_c,d.status,d.time]=d.message.split('|')}],
 dis3:['dissect','message → Zone=%{zone} t=%{t} st=%{status} dbg=%{dbg}',['message'],d=>{let m=d.message.match(/^Zone=(\S+) t=(\S+) st=(\S+) dbg=(\S+)$/);[,d.zone,d.t,d.status,d.dbg]=m}],
 conv:['convert','temp_c → integer',['temp_c'],d=>{d.temp_c=parseInt(d.temp_c,10)}],
 low:['lowercase','zone',['zone'],d=>{d.zone=d.zone.toLowerCase()}],
 date:['date','time → @timestamp',['time'],d=>{d['@timestamp']=d.time.replace(' ','T')+':00.000Z'}],
 ren:['rename','t → temp_c',['t'],d=>{d.temp_c=d.t;delete d.t}],
 rem:['remove','dbg',['dbg'],d=>{delete d.dbg}],
 set:['set','env = prod',[],d=>{d.env='prod'}]
}
const recipes=[[['dis1','conv','low'],['ren','rem']],[['dis2','conv','low','date'],['set','rem']],[['dis3','ren','conv','low','rem'],['set','date']]]
function rawLine(k){
 const r=samples()[k],[z,t,st]=r.message.split(' '),time=r['@timestamp'].slice(0,16).replace('T',' ');
 if(state.level===1)return r;
 if(state.level===2)return {message:z.toUpperCase()+'|'+t+'|'+st+'|'+time};
 return {message:'Zone='+z+' t='+t+' st='+st+' dbg='+(4096+k*397).toString(16)}
}
function pipe(doc,order){
 let d=JSON.parse(JSON.stringify(doc));
 for(let n=0;n<order.length;n++){const [name,,need,run]=procs[order[n]];const miss=need.find(k=>!(k in d));if(miss)return {fail:n,miss,d};run(d)}
 return {d}
}
const goalDoc=k=>pipe(rawLine(k),recipes[state.level-1][0]).d
function factory(){
 const s=state,[need,decoy]=recipes[s.level-1];s.order=[];s.samp=s.visit%9;s.palette=s.visit||s.level>1?shuffle([...need,...decoy]):['conv','low','ren','dis1','rem'];
 $('station').innerHTML=vista(1,'<div class="belt"></div><div class="crate" id="crate">{ }</div>')+`<div class="workpad">${goalCard(T('Turn the raw line into the target document. Every field must match, and nothing extra.','원본 로그를 목표 문서로 바꾸세요. 필드가 모두 같아야 하고 남는 필드도 없어야 해요.'),[T('Compare the raw line with the target','원본과 목표 문서를 비교해요'),T('Tap processors in the order they should run','실행할 순서대로 프로세서를 눌러요'),T('Run the line. A failed step shows which field is missing.','라인을 돌려요. 실패하면 어떤 필드가 없는지 알려 줘요.')])}
 <div class="flowPair"><div><div class="qrow"><b class="label">${T('Raw line','원본')}</b>${B(T('Next sample','다음 샘플'),'sample','minimal')}</div><pre class="terminal" id="raw"></pre></div><div><b class="label">${T('Target document','목표 문서')}</b><pre class="terminal target" id="goalDoc"></pre></div></div>
 <div><b class="label">${T('Processor rack','프로세서 선반')}</b><div class="machine rack">${s.palette.map(k=>B(procs[k][0]+'<small>'+procs[k][1]+'</small>','part:'+k,'','draggable="true"')).join('')}</div></div>
 <div><b class="label">${T('Your pipeline','내 파이프라인')}</b><div id="belt" class="pipeRow"></div></div>
 <pre id="preview" class="terminal"></pre>${local}${B(svg('play')+T('Run pipeline','파이프라인 실행'),'process','hot full','id="process"')}</div>`;
 for(let el of root.querySelectorAll('[draggable]'))el.ondragstart=e=>e.dataTransfer.setData('text/plain',el.dataset.a);
 $('belt').ondragover=e=>e.preventDefault();$('belt').ondrop=e=>{e.preventDefault();let v=e.dataTransfer.getData('text/plain');if(/^part:\w+$/.test(v))part(v.slice(5))};
 tip(T('Read both boxes first. Which fields does the target have that the raw line doesn’t?','먼저 두 상자를 비교해 보세요. 목표 문서에는 있고 원본에는 없는 필드가 뭘까요?'));
 belt()
}
function show(d){return JSON.stringify(d,null,1).replace(/\n\s*/g,' ')}
function belt(){
 let s=state,raw=rawLine(s.samp);$('raw').textContent=raw.message;$('goalDoc').textContent=show(goalDoc(s.samp));
 $('belt').innerHTML=s.order.length?s.order.map((k,i)=>B('0'+(i+1)+' '+procs[k][0]+'<small>'+procs[k][1]+'</small>','remove:'+i,'slot filled','id="slot'+i+'"')).join('<span class="arrowR">→</span>'):'<span class="little">'+T('Empty. Tap a processor above.','비어 있어요. 위에서 프로세서를 누르세요.')+'</span>';
 root.querySelectorAll('.rack button').forEach(el=>el.disabled=s.order.includes(el.dataset.a.slice(5)));
 let out=pipe(raw,s.order);
 $('preview').textContent=out.fail!=null?T('Step '+(out.fail+1)+' · '+procs[s.order[out.fail]][0]+' needs '+out.miss+', but it doesn’t exist yet.',(out.fail+1)+'단계 · '+procs[s.order[out.fail]][0]+'에 필요한 '+out.miss+' 필드가 아직 없어요.'):show(out.d);
 $('preview').classList.toggle('bad',out.fail!=null);
 $('process').disabled=!s.order.length;meter(s.order.length,recipes[s.level-1][0].length,s.order.length+' / '+recipes[s.level-1][0].length+' processors')
}
function part(k){if(state.busy||!procs[k]||state.order.includes(k)||!state.palette.includes(k))return;state.order.push(k);chime('move');belt()}
function diff(got,want){
 for(const k of Object.keys(got))if(!(k in want))return T('The target has no '+k+' field. Remove the processor that adds it, or add one that drops it.','목표 문서에는 '+k+' 필드가 없어요. 이 필드를 만드는 프로세서를 빼거나 지우는 프로세서를 넣으세요.');
 for(const k of Object.keys(want)){
  if(!(k in got))return T(k+' is still missing.',k+' 필드가 아직 없어요.');
  if(got[k]!==want[k])return typeof want[k]!==typeof got[k]?T(k+' is a '+typeof got[k]+'. The target needs a '+typeof want[k]+'.',k+'의 타입이 '+typeof got[k]+'예요. 목표는 '+typeof want[k]+'예요.'):T(k+' is “'+got[k]+'”. The target says “'+want[k]+'”.',k+' 값이 “'+got[k]+'”예요. 목표는 “'+want[k]+'”예요.')
 }
 return ''
}
function runLine(){
 const s=state;if(s.busy||!s.order.length)return;s.busy=true;$('process').disabled=true;
 let step=0;
 function next(){
  if(state!==s)return;
  if(step===s.order.length){
   for(let k=0;k<9;k++){let out=pipe(rawLine(k),s.order),why=out.fail!=null?'':diff(out.d,goalDoc(k));if(why){s.samp=k;belt();$('preview').textContent=why;$('preview').classList.add('bad');tip(T('Sample '+(k+1)+' doesn’t match the target. ','샘플 '+(k+1)+'이 목표와 달라요. ')+why,true);s.busy=false;$('process').disabled=false;return}}
   win(T('All nine raw lines now match the target document.','원본 로그 9건이 모두 목표 문서와 같아졌어요.'));return
  }
  let out=pipe(rawLine(s.samp),s.order.slice(0,step+1));
  $('slot'+step)?.classList.add('live');$('crate').style.left=(10+step*(70/s.order.length))+'%';chime('raft');
  if(out.fail!=null){
   $('slot'+step)?.classList.add('jam');$('preview').textContent=T('Step '+(step+1)+' jammed: '+procs[s.order[step]][0]+' needs '+out.miss+'.',(step+1)+'단계 멈춤: '+procs[s.order[step]][0]+'에 필요한 '+out.miss+' 필드가 없어요.');
   tip(T('A processor failed, so the pipeline stopped. Tap a step to take it out.','프로세서가 실패해서 파이프라인이 멈췄어요. 단계를 눌러 빼고 순서를 바꾸세요.'),true);
   s.busy=false;$('process').disabled=false;return
  }
  $('preview').textContent=show(out.d);step++;pending=setTimeout(next,520)
 }
 next()
}

// Frost Vault: each field shows how the crew will use it. Pick the mapping type that supports that use.
const uses={words:['🔍',T('Search words','단어로 검색')],group:['📊',T('Group by exact value','정확한 값으로 묶기')],range:['📏',T('Numeric range','숫자 범위로 거르기')],time:['🕒',T('Time range','시간 범위로 거르기')],map:['📍',T('Show on a map','지도에 표시')],flag:['✔',T('Filter true or false','참/거짓으로 거르기')],exact:['🔑',T('Exact ID lookup, keep 007','ID 그대로 조회, 007 유지')]}
const vaultFields=[
 ['zone','keyword','group'],['temp_c','integer','range'],['message','text','words'],['@timestamp','date','time'],
 ['location','geo_point','map'],['online','boolean','flag'],['sensor_id','keyword','exact'],['wind_ms','float','range']
]
const typeSets=[['text','keyword','integer','date','boolean'],['text','keyword','integer','float','date','boolean','geo_point'],['text','keyword','integer','float','date','boolean','geo_point']]
function vaultValue(k){
 const d=process(samples()[2]);
 return {zone:d.zone,temp_c:d.temp_c,message:d.message,'@timestamp':d['@timestamp'].replace('2026-06-01T',''),location:'"37.56,126.97"',online:'true',sensor_id:'"007"',wind_ms:'7.5'}[k]
}
function vault(){
 const s=state,n=[4,6,8][s.level-1];s.fields=vaultFields.slice(0,n);s.pick={};s.rows=s.visit?shuffle(s.fields.map((_,i)=>i)):s.fields.map((_,i)=>i);
 $('station').innerHTML=vista(2,'<div class="cold" id="ice"></div><div id="cracks" class="cracks"></div>')+`<div class="workpad">${goalCard(T('Give every field the type its job needs, then index nine documents.','필드마다 쓰임새에 맞는 타입을 골라 문서 9건을 색인하세요.'),[T('Read the icon: how will the crew use this field?','아이콘을 보고 이 필드를 어떻게 쓸지 확인해요'),T('Pick a mapping type for each field','필드마다 매핑 타입을 골라요'),T('Index. Wrong rows turn red.','색인을 눌러요. 틀린 줄은 빨갛게 표시돼요.')])}
 <div><b>${T('Index · forest-readings','인덱스 · forest-readings')}</b></div><div id="locks" class="silo"></div>${local}${B(T('Check mapping & index','매핑 확인 후 색인'),'index','hot full')}</div>`;
 tip(T('Each row says what the crew will do with the field. The value alone can mislead.','줄마다 대원이 이 필드로 할 일이 적혀 있어요. 값만 보고 고르면 틀릴 수 있어요.'));locks(false)
}
function locks(check){
 const s=state,set=typeSets[s.level-1];let good=0;
 $('locks').innerHTML=s.rows.map(i=>{const [k,type,use]=s.fields[i],ok=s.pick[k]===type;good+=+ok;
  return `<div class="lockline vaultRow ${check?ok?'goodrow':'badrow':''}"><div><b>${k}</b><small>${String(vaultValue(k))}</small><span class="useChip">${uses[use][0]} ${uses[use][1]}</span></div>
  <select data-field="${k}" aria-label="${k} type"><option value="">${T('type…','타입…')}</option>${set.map(t=>'<option'+(s.pick[k]===t?' selected':'')+'>'+t+'</option>').join('')}</select></div>`}).join('');
 root.querySelectorAll('#locks select').forEach(el=>el.onchange=()=>{s.pick[el.dataset.field]=el.value;chime('move');locks(false)});
 const total=s.fields.length,chosen=Object.values(s.pick).filter(Boolean).length;
 $('ice').style.opacity=check?1-good/total:1-chosen/total*.35;
 meter(check?good:chosen,total,(check?good:chosen)+' / '+total+(check?' fields ready':' fields set'));
 if(!check)return;
 if(good===total){$('cracks').classList.add('open');win(T('Nine documents are now in the forest-readings index.','forest-readings 인덱스에 문서 9건을 저장했어요.'));return}
 const [k,,use]=s.fields.find(([k,type])=>s.pick[k]!==type),p=s.pick[k];
 const why={words:T('Search words needs analyzed text.','단어 검색에는 분석되는 text가 필요해요.'),group:T('Grouping needs the exact value kept as is.','정확한 값으로 묶으려면 값을 그대로 두는 타입이 필요해요.'),range:T('A range filter needs a numeric type. Check whether the value has decimals.','범위 필터에는 숫자 타입이 필요해요. 소수점이 있는지도 보세요.'),time:T('Time ranges need a date field.','시간 범위에는 date 필드가 필요해요.'),map:T('A map needs a latitude-longitude pair.','지도에는 위도·경도 쌍을 담는 타입이 필요해요.'),flag:T('true or false fits a boolean.','참/거짓 값은 boolean이 맞아요.'),exact:T('An ID is looked up exactly, never by range. A number type would drop the leading zeros.','ID는 범위가 아니라 정확한 값으로 찾아요. 숫자 타입이면 앞의 0이 사라져요.')}[use];
 tip(k+(p?' · '+p:'')+' · '+why,true)
}

// Star Dome: build the ES|QL query from blocks and read the live result.
const blocks={
 w70:['WHERE temp_c >= 70','where',r=>r.temp_c>=70],w70x:['WHERE temp_c > 70','where',r=>r.temp_c>70],
 cz:['STATS alerts = COUNT(*) BY zone','stats',['alerts','count','zone']],cs:['STATS alerts = COUNT(*) BY status','stats',['alerts','count','status']],az:['STATS avg_t = AVG(temp_c) BY zone','stats',['avg_t','avg','zone']],
 sd:['SORT alerts DESC','sort',['alerts',-1]],sa:['SORT alerts ASC','sort',['alerts',1]],sad:['SORT avg_t DESC','sort',['avg_t',-1]],l1:['LIMIT 1','limit',1]
}
const domeMissions=[
 [T('Count the readings of 70°C or more in each zone. Then send the crew to the zone with the most.','구역마다 70°C 이상인 기록이 몇 건인지 세고, 가장 많은 구역으로 냉각팀을 보내세요.'),['w70','cz'],['w70','w70x','cz','cs']],
 [T('Show only one row: the zone with the most readings of 70°C or more.','70°C 이상 기록이 가장 많은 구역 한 줄만 결과에 남기세요.'),['w70','cz','sd','l1'],['w70','w70x','cz','sd','sa','l1']],
 [T('Show only one row: the zone with the highest average temperature across all readings.','전체 기록 기준으로 평균 기온이 가장 높은 구역 한 줄만 남기세요.'),['az','sad','l1'],['w70','az','cz','sad','sd','l1']]
]
function esql(list){
 let rows=samples().map(d=>process(d)),cols=['@timestamp','message','zone','temp_c','status'];
 for(let n=0;n<list.length;n++){
  const [text,kind,arg]=blocks[list[n]],col=kind==='where'?'temp_c':kind==='stats'?arg[2]:kind==='sort'?arg[0]:null;
  if(col&&!cols.includes(col))return {error:n,text:T('Unknown column ['+col+']. After STATS only its output columns remain.','['+col+'] 열을 찾을 수 없어요. STATS 다음에는 STATS가 만든 열만 남아요.')};
  if(kind==='where')rows=rows.filter(arg);
  if(kind==='stats'){const [name,fn,by]=arg,g={};for(const r of rows){(g[r[by]]=g[r[by]]||[]).push(r.temp_c)}rows=Object.entries(g).map(([k,v])=>({[name]:fn==='count'?v.length:Math.round(v.reduce((a,b)=>a+b,0)/v.length*10)/10,[by]:k}));cols=[name,by]}
  if(kind==='sort'){const [c,dir]=arg;rows=[...rows].sort((a,b)=>(a[c]-b[c])*dir)}
  if(kind==='limit'){if(!list.slice(0,n).some(k=>blocks[k][1]==='sort'))return {rows:rows.slice(0,arg),cols,unsorted:true};rows=rows.slice(0,arg)}
 }
 return {rows,cols}
}
function dome(){
 const s=state,[goal,,palette]=domeMissions[s.level-1];s.query=[];s.checked=false;s.palette=shuffle(palette);
 $('station').innerHTML=vista(3,'<div id="bars" class="bars"></div><div id="crewShip" class="crewShip">🚁</div>')+`<div class="workpad">${goalCard(goal,[T('Tap blocks to add them to the query','블록을 눌러 쿼리에 추가해요'),T('Watch the result table change as you build','쿼리를 만들 때마다 결과 표가 바로 바뀌어요'),s.level===1?T('Run it, then tap the zone to send the crew','실행한 뒤 냉각팀을 보낼 구역을 눌러요'):T('Run it when the table shows your answer','표에 답만 남으면 실행해요')])}
 <div><b class="label">${T('Blocks','블록')}</b><div class="lineup wrap blockRack">${s.palette.map(k=>B(blocks[k][0],'block:'+k,'mono qblock')).join('')}</div></div>
 <pre class="terminal" id="esql"></pre><div id="result" class="resultTable"></div><div id="dispatchRidge"></div>${local}${B(svg('play')+T('Run query','쿼리 실행'),'query','hot full','id="runQuery"')}</div>`;
 tip(T('Every query starts with FROM. Each block you add runs on the rows from the block above it.','쿼리는 FROM으로 시작해요. 블록은 바로 위 블록이 넘긴 행을 받아서 실행돼요.'));previewQuery()
}
function previewQuery(){
 const s=state,out=esql(s.query);s.result=null;
 $('esql').innerHTML='FROM forest-readings'+s.query.map((k,i)=>'\n| <button type="button" class="qline'+(out.error===i?' bad':'')+'" data-a="unblock:'+i+'">'+blocks[k][0].replace('<','&lt;')+' ✕</button>').join('');
 root.querySelectorAll('.blockRack button').forEach(b=>b.disabled=s.query.includes(b.dataset.a.slice(6)));
 $('dispatchRidge').innerHTML='';$('bars').innerHTML='';
 if(out.error!=null){$('result').innerHTML='<div class="noteBox err">'+out.text+'</div>';return}
 const rows=out.rows.slice(0,9);
 $('result').innerHTML='<table><tr>'+out.cols.map(c=>'<th>'+c+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+out.cols.map(c=>'<td>'+(c==='@timestamp'?String(r[c]).slice(11,16):r[c])+'</td>').join('')+'</tr>').join('')+'</table><small class="little">'+out.rows.length+T(' rows',' 행')+(out.unsorted?' · '+T('LIMIT without SORT returns any rows','SORT 없는 LIMIT은 아무 행이나 돌려줘요'):'')+'</small>';
 if(out.cols.length===2){const [v,k]=out.cols,max=Math.max(1,...out.rows.map(r=>r[v]));$('bars').innerHTML=out.rows.map(r=>'<div><b>'+r[v]+'</b><i style="height:'+Math.round(80*r[v]/max)+'px"></i><b>'+r[k]+'</b></div>').join('')}
 meter(Math.min(s.query.length,domeMissions[s.level-1][1].length),domeMissions[s.level-1][1].length,s.query.length+' / '+domeMissions[s.level-1][1].length+' blocks')
}
function same(a,b,ordered){
 const key=r=>JSON.stringify(Object.keys(r).sort().map(k=>[k,r[k]]));
 const x=a.map(key),y=b.map(key);
 return x.length===y.length&&(ordered?x.every((v,i)=>v===y[i]):x.every(v=>y.includes(v)))
}
// Returns why a query misses the goal, or '' when it answers it.
function judge(list,lv){
 const want=domeMissions[lv-1][1],out=esql(list),goal=esql(want);
 if(out.error!=null)return out.text;
 if(out.unsorted)return T('Without SORT, LIMIT returns any rows. Sort the groups first.','SORT 없이 LIMIT을 쓰면 아무 행이나 나와요. 먼저 정렬하세요.');
 const extra=list.filter(k=>!want.includes(k));
 if(extra.includes('w70x'))return T('The goal says 70°C or more. > 70 leaves out a reading of exactly 70.','목표는 70°C 이상이에요. > 70은 딱 70인 기록을 빼 버려요.');
 if(extra.includes('w70'))return T('The goal is the average across all readings. WHERE would drop rows before AVG runs.','목표는 전체 기록의 평균이에요. WHERE를 쓰면 AVG 전에 행이 빠져요.');
 if(extra.includes('cs'))return T('Grouping by status shows how many are hot, but not where.','status로 묶으면 몇 건인지는 알지만 어느 구역인지는 몰라요.');
 if(extra.includes('cz'))return T('COUNT tells how many readings, not how hot they are.','COUNT는 기록 수를 셀 뿐 얼마나 뜨거운지는 알려 주지 않아요.');
 if(extra.includes('sa'))return T('ASC puts the smallest count first.','ASC는 가장 작은 값을 맨 위에 둬요.');
 if(extra.includes('sd'))return T('Sort by the column you want to rank.','순위를 매길 열로 정렬하세요.');
 if(extra.length||!same(out.rows,goal.rows,lv>1)||out.cols.join()!==goal.cols.join())return list.length<want.length?T('The table still has more than the goal asks for.','결과 표에 목표보다 많은 내용이 남아 있어요.'):T('The numbers don’t answer the goal yet. Check what each block keeps or drops.','숫자가 아직 목표와 달라요. 블록마다 무엇을 남기고 버리는지 확인하세요.');
 return ''
}
function query(){
 const s=state,why=judge(s.query,s.level),out=esql(s.query);chime('raft');
 if(why){tip(why,true);return}
 s.result=Object.fromEntries(out.rows.map(r=>[r.zone,r[out.cols[0]]]));
 if(s.level===1){
  meter(1,2,'1 / 2 · Hot records isolated');tip(T('Now tap the zone that should get the crew.','이제 냉각팀을 보낼 구역을 누르세요.'));
  $('dispatchRidge').innerHTML='<div class="silo"><b>'+T('Where should we send the crew?','냉각팀을 어디로 보낼까요?')+'</b><div class="lineup wrap">'+zones.map((z,i)=>B(towerName(i),'dispatch:'+i)).join('')+'</div></div>';return
 }
 const z=out.rows[0].zone;$('crewShip').classList.add('go');
 win(s.level===2?T('One row left: '+z+', with '+out.rows[0].alerts+' hot readings. The crew is on its way.','남은 한 줄은 '+z+'이고 고온 기록이 '+out.rows[0].alerts+'건이에요. 냉각팀이 출발했어요.'):T('One row left: '+z+', averaging '+out.rows[0].avg_t+'°C. The crew is on its way.','남은 한 줄은 '+z+'이고 평균 '+out.rows[0].avg_t+'°C예요. 냉각팀이 출발했어요.'))
}
function dispatch(i){
 let data=state.result;if(!data)return;
 if(data[zones[i].toLowerCase()]!==Math.max(...Object.values(data))){tip(T('A single hot reading isn’t enough. Pick the zone with the most hot readings.','고온 기록 한 건만으로는 부족해요. 고온 기록이 가장 많은 구역을 고르세요.'),true);return}
 $('crewShip').classList.add('go');
 win(T('The crew is on its way to '+zones[i]+'. It had the most heat alerts, with three.',towerName(i)+' 구역으로 냉각팀이 출발했어요. 고온 경보가 3건으로 가장 많았어요.'))
}

// Echo Dunes: wire the agent, then predict what an outage does before you watch it happen.
const relayPlans=[
 {dest:['Fleet Server','Elasticsearch'],want:[1,0],rule:T('The tower can reach Elasticsearch directly.','이 관측탑은 Elasticsearch에 바로 연결할 수 있어요.'),
  checks:[[T('Fleet Server goes down for a while. What happens to the readings?','Fleet Server가 잠시 멈췄어요. 관측값은 어떻게 될까요?'),[T('They keep arriving','계속 들어온다'),T('They stop','멈춘다'),T('They queue in Fleet Server','Fleet Server에 쌓인다')],0,T('Readings keep arriving. Only policy v3 waits for Fleet Server.','관측값은 계속 들어와요. 새 정책 v3만 Fleet Server를 기다려요.'),'fleet']]},
 {dest:['Fleet Server','Logstash','Elasticsearch'],want:[1,0],rule:T('This tower can’t reach Elasticsearch. A Logstash host on the bridge can.','이 관측탑은 Elasticsearch에 직접 닿지 않아요. 브리지에 있는 Logstash 호스트는 닿아요.'),
  checks:[[T('The Logstash bridge goes down. What still works?','Logstash 브리지가 멈췄어요. 그래도 동작하는 것은?'),[T('Policy check-ins','정책 체크인'),T('Event delivery','이벤트 전송'),T('Nothing','아무것도 없음')],0,T('Check-ins take the control path through Fleet Server. Only events wait for Logstash.','체크인은 Fleet Server를 거치는 별도 경로예요. 이벤트만 Logstash를 기다려요.'),'logstash']]},
 {dest:['Fleet Server','Logstash','Elasticsearch'],want:[1,0],rule:T('This tower can’t reach Elasticsearch. A Logstash host on the bridge can.','이 관측탑은 Elasticsearch에 직접 닿지 않아요. 브리지에 있는 Logstash 호스트는 닿아요.'),
  checks:[[T('The Logstash bridge goes down. What still works?','Logstash 브리지가 멈췄어요. 그래도 동작하는 것은?'),[T('Policy check-ins','정책 체크인'),T('Event delivery','이벤트 전송'),T('Nothing','아무것도 없음')],0,T('Check-ins take the control path through Fleet Server. Only events wait for Logstash.','체크인은 Fleet Server를 거치는 별도 경로예요. 이벤트만 Logstash를 기다려요.'),'logstash'],
   [T('Now Elasticsearch is down. Can the agent get policy v3?','이번에는 Elasticsearch가 멈췄어요. Agent가 정책 v3를 받을 수 있을까요?'),[T('No, Fleet Server reads it from Elasticsearch','아니요, Fleet Server가 Elasticsearch에서 읽어 와요'),T('Yes, Fleet Server keeps a copy','네, Fleet Server에 사본이 있어요'),T('Yes, through Logstash','네, Logstash를 거쳐요')],0,T('Fleet Server retrieves updated policies from Elasticsearch, so v3 waits for it.','Fleet Server는 바뀐 정책을 Elasticsearch에서 가져와요. 그래서 v3는 Elasticsearch가 돌아올 때까지 기다려요.'),'es']]}
]
function relay(){
 const s=state,p=relayPlans[s.level-1];Object.assign(s,{links:[-1,-1],port:0,stage:0,down:''});
 $('station').innerHTML=vista(4)+`<div class="workpad">${goalCard(T('Wire both agent ports, then predict what each outage does.','Agent의 두 포트를 연결하고, 장애가 나면 어떻게 될지 예측하세요.'),[T('Pick a port, then the place it should reach','포트를 고르고 연결할 곳을 눌러요'),T('Test both paths','두 경로를 시험해요'),T('Answer the outage drill before it runs','장애 훈련이 돌기 전에 결과를 맞혀요')])}
 <div class="noteBox rule">📡 ${p.rule}</div><div class="network${p.dest.length>2?' three':''}" id="cables"></div><div id="probe" class="terminal"></div>${local}<div id="relayAction"></div></div>`;
 tip(T('Event output carries readings. Policy check-in carries configuration. They don’t have to go to the same place.','이벤트 출력은 관측값을, 정책 체크인은 설정을 나릅니다. 두 선이 같은 곳으로 갈 필요는 없어요.'));cables()
}
function cables(){
 const s=state,p=relayPlans[s.level-1],n=p.dest.length,linked=s.stage>0,y=j=>n===2?(j?77:23):[15,50,85][j];
 const dead=k=>s.down===k||(s.down==='fleet'&&k==='Fleet Server')||(s.down==='logstash'&&k==='Logstash')||(s.down==='es'&&k==='Elasticsearch');
 $('cables').innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none">'+s.links.map((x,i)=>x<0?'':'<path class="'+(dead(p.dest[x])?'cut':'')+'" d="M30 '+(i?77:23)+' L70 '+y(x)+'" fill="none" stroke="'+(i?'#ffcc67':'#65f7d6')+'" stroke-width="3.5" vector-effect="non-scaling-stroke"/>').join('')+'</svg>'+
 '<div class="silo">'+[T('Event output','이벤트 출력'),T('Policy check-in','정책 체크인')].map((label,i)=>B(label+'<small>'+(p.dest[s.links[i]]||T('Select port','포트 선택'))+'</small>','port:'+i,i===s.port?'picked':'',linked?'disabled':'')).join('')+'</div>'+
 '<div class="silo">'+p.dest.map((d,j)=>B(d+'<small>'+({'Fleet Server':T('Manages agents','Agent 관리'),'Elasticsearch':T('Indexes events','이벤트 색인'),'Logstash':T('Bridge to Elasticsearch','Elasticsearch로 중계')})[d]+(dead(d)?' · ⛔':'')+'</small>','target:'+j,dead(d)?'downBox':'',linked?'disabled':'')).join('')+'</div>';
 const events=s.stage===0?T('waiting','대기'):s.down==='logstash'?T('✗ stopped at the bridge','✗ 브리지에서 멈춤'):s.down==='es'?T('✗ Elasticsearch down, events wait','✗ Elasticsearch 중단, 전송 대기'):T('✓ arriving','✓ 도착 중');
 const policy=s.stage===0?T('waiting','대기'):s.down==='fleet'?T('v2 · v3 waiting for Fleet Server','v2 사용 중 · v3는 Fleet Server 대기'):s.down==='es'?T('v2 · v3 waiting for Elasticsearch','v2 사용 중 · v3는 Elasticsearch 대기'):s.stage>p.checks.length?T('✓ v3 applied','✓ v3 적용'):T('✓ check-ins OK · v2','✓ 체크인 정상 · v2');
 $('probe').textContent=T('Readings: ','관측값: ')+events+'\n'+T('Policy: ','정책: ')+policy;
 const c=p.checks[s.stage-1];
 if(s.stage>0&&s.stage<=p.checks.length&&!s.answered){
  $('relayAction').innerHTML='<div class="silo drill"><b>🧯 '+c[0]+'</b>'+shuffle([0,1,2]).map(k=>B(c[1][k],'predict:'+k,'qp')).join('')+'</div>'
 }else $('relayAction').innerHTML=B(s.stage===0?T('Test both paths','두 경로 시험'):s.stage>p.checks.length?T('Finish','완료'):T('Restore and continue','복구하고 계속'),'wire','hot full');
 meter(s.stage,p.checks.length+1,s.stage+' / '+(p.checks.length+1)+' network checks')
}
function wire(){
 const s=state,p=relayPlans[s.level-1];
 if(s.stage===0){
  if(s.links[0]!==p.want[0]||s.links[1]!==p.want[1]){
   const ev=p.dest[s.links[0]],why=s.links[0]<0||s.links[1]<0?T('Connect both ports first.','두 포트를 먼저 모두 연결하세요.'):ev==='Fleet Server'?T('Fleet Server manages agents. It doesn’t index readings.','Fleet Server는 Agent를 관리해요. 관측값을 색인하지 않아요.'):ev==='Elasticsearch'&&p.dest.length>2?T('The rule says this tower can’t reach Elasticsearch directly.','규칙을 보세요. 이 관측탑은 Elasticsearch에 직접 닿지 않아요.'):T('Policies come from Fleet Server.','정책은 Fleet Server에서 받아요.');
   tip(why,true);return
  }
  s.stage=1;s.answered=false;s.down=p.checks[0][4];chime('warn');tip(T('Both paths work. Now the drill: one service goes down. Predict the result.','두 경로 모두 정상이에요. 이제 훈련이에요. 서비스 하나가 멈춥니다. 결과를 예측하세요.'));cables();return
 }
 if(s.stage>p.checks.length){win(T('The agent picked up policy v3, and you called every outage right.','Agent가 새 정책 v3를 받았고, 장애 결과도 모두 맞혔어요.'));return}
 s.stage++;s.answered=false;s.down=s.stage<=p.checks.length?p.checks[s.stage-1][4]:'';chime(s.down?'warn':'charge');cables()
}
function predict(k){
 const s=state,c=relayPlans[s.level-1].checks[s.stage-1];if(!c||s.answered)return;
 if(k!==c[2]){tip(T('Not quite. Watch the probe: ','아쉬워요. 점검 결과를 보세요: ')+c[3],true)}else{tip('✓ '+c[3]);chime('cell')}
 s.answered=true;cables()
}

// Bonus checks after a clear. One per level, each tied to the sentence in the docs that answers it.
const isleQuiz=[
 [[T('Where do we set the path to the weather log file?','기상 로그 파일 경로는 어디에서 지정할까요?'),[T('In the integration’s log input','integration의 로그 입력'),T('In the index mapping','인덱스 매핑'),T('In the Kibana data view','Kibana data view')],'reference/fleet','When you add an integration, you configure inputs for logs and metrics, such as the path to your Nginx access logs.'],
  [T('You add an integration to an agent policy. Which agents start collecting its data?','agent policy에 integration을 추가했어요. 어떤 Agent가 데이터를 수집하기 시작할까요?'),[T('Agents enrolled in that policy','그 정책에 등록된 Agent'),T('Every agent in Fleet','Fleet의 모든 Agent'),T('Only agents enrolled later','나중에 등록한 Agent만')],'reference/fleet/add-integration-to-policy','Add an integration to one or more Elastic Agent policies so that the Elastic Agents enrolled in those policies start collecting the integration\'s data.'],
  [T('What does the filestream input’s paths setting take?','filestream 입력의 paths 설정에는 무엇을 넣을까요?'),[T('Glob-based paths','glob 기반 경로 목록'),T('One exact file only','정확한 파일 하나만'),T('Directory names only','디렉터리 이름만')],'reference/beats/filebeat/filebeat-input-filestream#filestream-input-paths','A list of glob-based paths that will be crawled and fetched.']],
 [[T('Why does convert fail if it runs before dissect?','dissect보다 convert가 먼저 실행되면 왜 실패할까요?'),[T('temp_c doesn’t exist yet','아직 temp_c 필드가 없어서'),T('convert only runs after indexing','convert는 색인 뒤에만 실행돼서'),T('convert needs a keyword mapping','convert는 keyword 매핑이 있어야 해서')],'manage-data/ingest/transform-enrich/ingest-pipelines','Each processor runs sequentially, making specific changes to incoming documents.'],
  [T('The date processor parses time. Where does the result go by default?','date 프로세서로 time을 파싱하면 결과는 기본적으로 어디에 들어갈까요?'),[T('A new @timestamp field','새 @timestamp 필드'),T('It replaces time','time 필드를 덮어씀'),T('A new field called date','date라는 새 필드')],'reference/ingest-processor/date-processor','By default, the date processor adds the parsed date as a new field called @timestamp.'],
  [T('One processor fails on a document. What does the pipeline do by default?','문서 하나에서 프로세서가 실패했어요. 파이프라인은 기본적으로 어떻게 할까요?'),[T('It stops processing','처리를 멈춘다'),T('It skips that processor','그 프로세서만 건너뛴다'),T('It indexes the raw line','원본 줄을 그대로 색인한다')],'manage-data/ingest/transform-enrich/ingest-pipelines#handling-pipeline-failures','By default, pipeline processing stops when one of these processors fails or encounters an error.']],
 [[T('Which field lets us group readings by the full station name?','관측소 이름 전체로 기록을 묶으려면 어떤 필드를 쓸까요?'),[T('A keyword field','keyword 필드'),T('A text field','text 필드'),T('A float field','float 필드')],'reference/elasticsearch/mapping-reference/keyword','Keyword fields are often used in sorting, aggregations, and term-level queries, such as term.'],
  [T('sensor_id 007 is never searched by range. Which type keeps lookups fast?','센서 ID 007은 범위로 검색하지 않아요. 조회가 빠른 타입은?'),['keyword','integer','long'],'reference/elasticsearch/mapping-reference/keyword','Fast retrieval is important. term query searches on keyword fields are often faster than term searches on numeric fields.'],
  [T('temp_c was mapped as keyword by mistake. How do we make it an integer?','temp_c가 keyword로 잘못 매핑됐어요. integer로 바꾸려면?'),[T('New index, then reindex','새 인덱스를 만들고 reindex'),T('Edit the type in place','기존 필드 타입을 바로 수정'),T('Refresh the index','인덱스 refresh')],'manage-data/data-store/mapping/update-mappings-examples','You cannot change the field type of an existing field. Instead, create a new index with the desired mapping and reindex your data.']],
 [[T('You narrow the time range in Discover. What changes?','Discover에서 시간 범위를 줄이면 무엇이 달라질까요?'),[T('The results on screen','화면에 보이는 결과'),T('The stored documents','저장된 문서'),T('The agent policy','agent policy')],'explore-analyze/query-filter/filtering#time-filter','The global time filter limits the time range of data displayed.'],
  [T('A query has LIMIT 1 but no SORT. Which row comes back?','SORT 없이 LIMIT 1만 쓰면 어떤 행이 나올까요?'),[T('Any one row','아무 행 하나'),T('The newest row','가장 최근 행'),T('The largest value','값이 가장 큰 행')],'explore-analyze/discover/try-esql','Without SORT, LIMIT 10 returns any 10 results.'],
  [T('WHERE runs before STATS. What happens to rows that don’t match?','STATS 앞에 WHERE를 두면 조건에 안 맞는 행은 어떻게 될까요?'),[T('They’re dropped before grouping','묶기 전에 빠진다'),T('They form their own group','따로 그룹이 된다'),T('They count as zero','0으로 집계된다')],'reference/query-languages/esql/commands/stats-by','Compare this to filtering with WHERE before STATS, where rows are excluded before grouping, so non-matching groups don\'t appear in the output at all']],
 [[T('Readings arrive, but the new policy doesn’t. Which link do you check first?','관측값은 오는데 새 정책이 안 와요. 어느 연결부터 확인할까요?'),[T('Agent to Fleet Server','Agent → Fleet Server'),T('Agent to its event output','Agent → 이벤트 출력'),T('Kibana to the dashboard','Kibana → 대시보드')],'reference/fleet/fleet-server','Elastic Agent checks in with Fleet Server for updates, maintaining an open connection.'],
  [T('Who opens the connection between an agent and Fleet Server?','Agent와 Fleet Server 사이의 연결은 누가 먼저 맺을까요?'),[T('The agent','Agent'),T('Fleet Server','Fleet Server'),T('Kibana','Kibana')],'reference/fleet/fleet-server','Elastic Agent always initiates the connection to Fleet Server using an HTTP long polling request to retrieve its configuration.'],
  [T('No agent runs the Fleet Server integration anymore. What still works?','Fleet Server integration을 실행하는 Agent가 하나도 없어요. 그래도 되는 것은?'),[T('Agents keep sending data','Agent가 데이터를 계속 보낸다'),T('New policies reach agents','새 정책이 Agent에 전달된다'),T('Nothing. Agents stop.','아무것도 안 된다')],'troubleshoot/ingest/fleet/common-problems#fleet-server-integration-removed','However, the Elastic Agents will continue to send data to their configured output.']]
]
const hintsFor=(i,lv)=>[
 [T('Fly into a tower’s glow to open its log input.','관측탑 빛 안으로 들어가면 로그 입력 설정이 열려요.'),lv===1?T('Weather lines look like “east 93 HOT”.','기상 로그는 “east 93 HOT” 같은 모양이에요.'):T('The pattern must match every weather-*.log file and nothing else.','패턴은 weather-*.log 파일을 모두 읽고, 다른 파일은 읽지 않아야 해요.')],
 [T('Compare the two boxes. Which field does every other step need?','두 상자를 비교해 보세요. 다른 단계가 모두 기다리는 필드는 무엇일까요?'),[T('dissect runs first. convert and lowercase need its fields.','dissect가 먼저예요. convert와 lowercase는 dissect가 만든 필드를 써요.'),T('dissect first. date needs time, which dissect creates. Nothing in the target adds env.','dissect가 먼저예요. date는 dissect가 만든 time이 필요해요. 목표에는 env가 없어요.'),T('dissect makes t, so rename t to temp_c before convert. remove takes dbg out.','dissect가 t를 만들어요. convert 전에 t를 temp_c로 rename하고, remove로 dbg를 지워요.')][lv-1]],
 [T('Read each row’s icon, not just the value.','값만 보지 말고 줄마다 있는 아이콘을 보세요.'),T('Exact groups and IDs: keyword. Words: text. Range: integer or float. Time: date. Map: geo_point.','정확한 값·ID는 keyword, 단어 검색은 text, 범위는 integer나 float, 시간은 date, 지도는 geo_point예요.')],
 [T('Rows flow from top to bottom. Each block only sees what the block above kept.','행은 위에서 아래로 흘러요. 블록은 바로 위 블록이 남긴 것만 받아요.'),[T('Filter first, then group by zone.','먼저 거르고, 그다음 구역별로 묶으세요.'),T('Filter, group, sort the counts, then LIMIT 1.','거르고, 묶고, 건수로 정렬한 다음 LIMIT 1이에요.'),T('An average across all readings means no WHERE. Group, sort, then LIMIT 1.','전체 기록의 평균이니 WHERE는 쓰지 않아요. 묶고, 정렬하고, LIMIT 1이에요.')][lv-1]],
 [T('Readings go to the event output. Policies come from Fleet Server.','관측값은 이벤트 출력으로, 정책은 Fleet Server에서 받아요.'),lv===1?T('Elasticsearch indexes the readings in this setup.','이 구성에서는 Elasticsearch가 관측값을 색인해요.'):T('Elasticsearch is out of reach here. Send events through Logstash.','여기서는 Elasticsearch에 직접 닿지 않아요. 이벤트를 Logstash로 보내세요.')]
][i]

const faults=[
 [0,'The new tower writes to weather.log. How can we collect those logs?','Enable an Elastic Agent log input','Create a Kibana data view','Change the index replica count','The log input reads new lines from the file you specify.'],
 [0,'We only see CPU metrics. What should we check in the tower’s log input?','The file path in the log input','The index refresh interval','The Elasticsearch output host','The input must read the sensor’s file.'],
 [1,'The pipeline sees “west 93 HOT” as one string. What extracts the three fields?','Dissect the message','Rename message to zone','Lowercase the zone first','Dissect splits text according to a pattern.'],
 [1,'NORTH and North appear as separate zones. How can we group future readings together?','Lowercase the zone','Convert zone to integer','Rename zone to Zone','Lowercase normalizes the two labels before indexing.'],
 [2,'Which type should we use for @timestamp to filter readings by time?','date','integer','text','Use a date mapping for timestamps.'],
 [2,'Which type lets us filter a range of temperatures recorded in whole degrees?','integer','keyword','text','Integer supports numeric filtering for whole values.'],
 [3,'Emergency crews only need events at 70°C or hotter. Pick the filter.','WHERE temp_c >= 70','WHERE temp_c > 70','WHERE temp_c <= 70','The >= operator includes the threshold itself.'],
 [3,'How do we count the events in each zone?','STATS n = COUNT(*) BY zone','STATS n = COUNT(*)','WHERE zone == "east"','BY zone groups the records before counting.'],
 [4,'Readings are coming in, but the policy hasn’t changed. Which service handles check-ins?','Fleet Server','Logstash','An ingest node','Check-ins and policy distribution use Fleet Server.'],
 [4,'Check-ins are working. In this setup, where do the readings go?','Elasticsearch','Fleet Server','Kibana','The event path goes to the configured Elasticsearch output here.']
];
if(ko)localFaults(faults)
function rushInfo(){
 info('Signal Rush',`<p>Intercept the events that match a live ES|QL filter. One of the three incoming packets matches each wave.</p><div class="summaryBox"><b>12 waves · 3 shields · 3 filters</b><p>Move Pip with the arrow keys, 1–3, or tap a lane. You can change lanes until the packets cross the gold line. The filter changes every four waves.</p></div><p>Best · ${read('rushBest',99999)} pts</p>${B('Play Signal Rush','rush','qp hot')}${B(T('Back to the route','항로로 돌아가기'),'map','qp')}`)
}
const rules=[
 ['temp_c >= 70',T('At least 70°C','70°C 이상'),x=>x.t>=70],
 ['temp_c < 40',T('Below 40°C','40°C 미만'),x=>x.t<40],
 ['zone == "east" AND temp_c >= 70',T('East and at least 70°C','동쪽 구역의 70°C 이상 기록'),x=>x.zone==='east'&&x.t>=70]
];
function runRush(){
 cleanup();page='rush';history.replaceState(null,'','#rush');
 state={n:0,lives:3,pts:0,streak:0,best:0,hits:0,lane:1,clock:0,last:performance.now(),paused:false,finished:false};
 shell(`<div class="qrow introline"><div><div class="label">Arcade · ES|QL</div><h1>Signal Rush</h1></div>${B('Pause','pauseRush','','id="stopRush"')}</div>
 <div class="room"><div class="lift" id="arena"><div class="qrow rushStatus"><b id="wav"></b><b class="golden" id="hearts"></b><b id="points"></b></div>
 <div class="terminal" id="rule"></div>
 <div id="raceway"><div id="catchLine"></div><div id="payload"></div><div id="ship2">${pip()}</div><div id="burstText"></div></div>
 <div id="padRush">${[0,1,2].map(i=>B('<kbd>'+(i+1)+'</kbd> '+['Left','Center','Right'][i],'lane:'+i)).join('')}</div><div id="verdict" role="status"></div></div>
 <div class="lift pad silo"><h3>Catch the matching packet</h3><p>Read the WHERE clause. Move Pip under the only matching event before the three packets cross the gold line.</p><p>Tap a lane, use 1–3 or the left and right keys. The rule changes after waves 4 and 8.</p><div class="noteBox">A packet crossing the wrong lane costs a shield. Streaks earn extra points.</div><p class="little">This game tests a simulated filter. A WHERE clause filters query results without deleting events.</p>
 <a class="docurl" href="https://www.elastic.co/docs/reference/query-languages/esql/commands/where" target="_blank" rel="noopener noreferrer">Elastic Docs · WHERE</a>${B(T('Route','항로'),'map')}</div></div>`);
 const track=$('raceway');
 function steerTouch(e){const box=track.getBoundingClientRect();chooseLane(Math.floor(3*(e.clientX-box.left)/box.width))}
 track.onpointerdown=e=>{track.setPointerCapture(e.pointerId);steerTouch(e)};
 track.onpointermove=e=>{if(track.hasPointerCapture(e.pointerId))steerTouch(e)};
 chooseLane(1);chime('launch');newWaveRush();rushLoop(performance.now())
}
function chooseLane(i){
 let s=state;if(page!=='rush'||s.finished||s.paused||dlg.open)return;
 i=Math.max(0,Math.min(2,i));if(s.lane!==i)chime('move');s.lane=i;
 $('ship2').style.left=(i+.5)*100/3+'%';$('raceway').style.setProperty('--lane',i);
 root.querySelectorAll('#padRush button').forEach((b,j)=>b.classList.toggle('on',i===j))
}
function newWaveRush(){
 const s=state;s.round=Math.floor(s.n/4);s.clock=0;s.scored=false;
 const [sql,plain,match]=rules[s.round];
 let hot=70+Math.floor(Math.random()*26),cold=20+Math.floor(Math.random()*20),warm=40+Math.floor(Math.random()*30);
 let stations=shuffle(['east','north','west']);
 let deck=s.round===2?[{zone:'east',t:hot},{zone:'east',t:warm},{zone:stations.find(z=>z!=='east'),t:hot+2}]:
 [cold,warm,hot].map((t,i)=>({zone:stations[i],t}));
 s.pack=shuffle(deck);s.goal=s.pack.findIndex(match);
 s.duration=3.2-s.n*.122+(s.n%4===0?1.6:0)+(s.round===2?.55:0);
 $('rule').innerHTML='<em>WHERE</em> '+sql.replace('<','&lt;')+' <span class="hideS"> · '+plain+'</span>';
 $('payload').innerHTML=s.pack.map(x=>'<div><b>'+x.t+'°C</b><small>'+x.zone+'</small></div>').join('');
 $('payload').style.top='0%';$('burstText').textContent=s.n%4===0?plain:'';
 $('verdict').textContent='Wave '+(s.n+1)+' · '+plain;
 updateRace()
}
function updateRace(){
 let s=state;$('wav').textContent='Wave '+(s.n+1)+' / 12';$('hearts').textContent='◆ '.repeat(s.lives);
 $('points').textContent=s.pts+' pts'
}
function rushLoop(now){
 const s=state;if(page!=='rush'||s.finished)return;
 let dt=Math.min(.08,(now-s.last)/1000);s.last=now;raf=requestAnimationFrame(rushLoop);
 if(dlg.open||s.paused||document.hidden)return;
 s.clock+=dt;let p=s.clock/s.duration;
 if(!s.scored){
  $('payload').style.top='calc('+Math.min(1,p)*80+'% - '+Math.min(1,p)*57+'px)';
  if(s.clock>.95)$('burstText').textContent='';
  if(p<1)return;
  let ok=s.goal===s.lane,hit=s.pack[s.goal];s.scored=true;
  if(ok){s.hits++;s.streak++;s.best=Math.max(s.best,s.streak);s.pts+=100+10*Math.min(10,s.streak-1);chime('cell')}
  else{s.lives--;s.streak=0;chime('hit')}
  Array.from($('payload').children).forEach((el,i)=>el.className=i===s.goal?'rightPacket':i===s.lane?'badPacket':'fadedPacket');
  $('burstText').textContent=ok?'✓ MATCH ×'+s.streak:'−1 SHIELD';
  $('verdict').textContent=(ok?'Matched · ':'Needed · ')+hit.zone+' '+hit.t+'°C · '+rules[s.round][1];updateRace()
 }
 if(s.clock>=s.duration+.82){
  if(!s.lives||s.n===11){endRush();return}
  s.n++;newWaveRush()
 }
}
function endRush(){
 const s=state;s.finished=true;cancelAnimationFrame(raf);$('stopRush').hidden=true;
 const best=Math.max(s.pts,read('rushBest',99999));save('rushBest',best);chime(s.lives?'won':'lost');
 $('arena').innerHTML=vista(3)+`<div class="workpad"><div class="label">Signal Rush</div><h2>${s.lives?'All waves cleared!':'Shields down'}</h2><b class="golden">${s.pts} pts · Best ${best}</b><p>${s.hits} / ${s.n+1} matching events caught. Best streak: ${s.best}.</p><p>${T('Last filter','마지막 조건')} · <code>${rules[s.round][0].replace('<','&lt;')}</code> · ${T('Answer','정답')} ${s.pack[s.goal].zone} ${s.pack[s.goal].t}°C.</p>${B('Play again','rush','hot')}${seaDone(3)?B('Practice in Star Dome','enter:3'):''}${B(T('Route','항로'),'map')}</div>`
}
function pauseRush(){
 if(page!=='rush'||state.finished)return;state.paused=!state.paused;$('stopRush').textContent=state.paused?'Resume':'Pause';
 $('arena').inert=state.paused;$('arena').style.opacity=state.paused?.4:1;state.last=performance.now()
}

function blitz(){
 cleanup();page='blitz';history.replaceState(null,'','#blackout');
 const last=read('lastFaults',32),code=last?((last-1)^(1+Math.floor(Math.random()*31))):Math.floor(Math.random()*32)
 save('lastFaults',code+1)
 state={deck:shuffle(Array.from({length:5},(_,i)=>faults[2*i+((code>>i)&1)])),t:60,lives:3,n:0,feedback:'Restore each system. Every second saved is worth 10 points.',ts:performance.now()};
 shell(`<div class="qrow introline"><div><div class="label redtxt">${stageName(8)} · Crown Strait</div><h1>Blackout</h1></div>${B('Pause','pause','','id="pauseDrill"')}</div><div class="room"><div id="blast" class="lift"></div><div class="lift pad silo"><h3>Backup power</h3><div class="progressfill"><i id="battery"></i></div><div class="qrow"><b class="golden" id="fuses"></b><b id="restored"></b></div><div id="response" class="noteBox" role="status"></div><p class="little">${fieldVoice[12]}</p>${B(T('Route','항로'),'map')}</div></div>`);
 hear(12);chime('warn');task();tick(performance.now())
}
function task(){
 let s=state,f=s.deck[s.n];s.opts=shuffle([2,3,4]);
 $('blast').innerHTML=vista(f[0],'<div class="blackout"><div id="ticker" class="ticker"></div></div>')+`<div class="workpad"><div class="label">${island[f[0]][0]} · 0${s.n+1} / 05</div><h3>${f[1].replaceAll('<','&lt;')}</h3>${s.opts.map((v,i)=>B('<kbd>'+(i+1)+'</kbd> '+f[v].replaceAll('<','&lt;'),'repair:'+i)).join('')}<div id="quick" class="smallOnly"></div></div>`;
 updateDrill()
}
function updateDrill(){
 $('fuses').textContent='Fuses '+('◆ '.repeat(state.lives));$('restored').textContent=state.n+' / 5 online';
 $('response').textContent=state.feedback;$('quick').textContent=state.feedback
}
function tick(t){
 let s=state;if(page!=='blitz'||s.finished)return;
 if(!s.paused&&!dlg.open&&!document.hidden)s.t=Math.max(0,s.t-(t-s.ts)/1000);
 s.ts=t;let sec=Math.ceil(s.t);
 if(!sec){results(false);return}
 $('battery').style.width=(s.t/60*100)+'%';$('ticker').textContent='00:'+String(sec).padStart(2,'0');if(sec===60)$('ticker').textContent='01:00';
 if(sec<=12){$('ticker').classList.add('redtxt');if(sec!==s.last&&!s.paused)chime('warn')}
 s.last=sec;raf=requestAnimationFrame(tick)
}
function repair(i,b){
 let s=state;
 if(page!=='blitz'||s.finished||s.paused||!b||b.disabled||dlg.open)return;
 let f=s.deck[s.n];s.feedback=(s.opts[i]===2?'✓ ':'× '+T('You chose ','내 선택 ')+f[s.opts[i]]+' · ')+T('Answer · ','정답 · ')+f[2]+' — '+f[5];
 if(s.opts[i]!==2){s.lives--;chime('hit');b.disabled=true;b.classList.add('shake');updateDrill();if(!s.lives)results(false);return}
 chime('charge');s.n++;if(s.n===5)results(true);else task()
}
function results(ok){
 let s=state;s.finished=true;cancelAnimationFrame(raf);let pts=s.n*100+Math.floor(s.t)*10+s.lives*50,f=s.deck[s.n]||s.deck[4];
 let previous=champ;if(ok){champ=Math.max(champ,pts);save('blackout',champ);hear(13)}else speech?.pause();
 chime(ok?'won':'lost');$('pauseDrill').hidden=true;$('battery').style.width=ok?'100%':'0%';
 $('blast').innerHTML=vista(ok?5:f[0])+`<div class="workpad"><h2>${ok?'Power restored!':s.lives?'Time ran out':'All fuses blown'}</h2><p>${ok?fieldVoice[13]:f[5]}</p>${ok||faults.indexOf(f)<0?'':proofBox(sideProof.faults[faults.indexOf(f)][1],'https://www.elastic.co/docs/'+sideProof.faults[faults.indexOf(f)][0])}<h3>${ok?T(pts+' points · Best '+champ,pts+'점 · 최고 기록 '+champ+'점'):'Systems online · '+s.n+' / 5'}</h3>${B('Play again','blitz','hot')}${ok?'':B(T('Practice at '+island[f[0]][0],island[f[0]][0]+'에서 연습하기'),'enter:'+f[0])}${B(T('Route','항로'),'map')}</div>`;
 $('restored').textContent=s.n+' / 5 online';$('response').textContent=ok?s.feedback:s.lives?f[5]:s.feedback
 if(ok){
  root.querySelector('.qstamp b').textContent=score()+' XP'
  $('blast').querySelector('h3').insertAdjacentHTML('afterend','<b class="crest">'+(previous?'Cleared':'+100 XP')+' · '+career().title+' · '+career().clears+'/15</b>'+(career().won?B('Captain rewards','crown','hot'):B('Continue campaign','resumeCampaign','hot')))
  if(career().won)ceremony()
 }
}
function pauseGame(){
 if(page!=='blitz'||state.finished)return;
 state.paused=!state.paused;$('pauseDrill').textContent=state.paused?'Resume':'Pause';
 $('blast').inert=state.paused;$('blast').style.opacity=state.paused?.28:1;if(state.paused)speech?.pause();state.ts=performance.now()
}
let traceId=0, traceStage=0;
function trace(){
 let raw=samples()[traceId],doc=process(raw),isHot=doc.temp_c>=70;
 let data=[
  ['Elastic Agent','Collect one line from a configured log file. The shipper sends an event with a timestamp and a message.',raw],
  ['Ingest pipeline','Dissect extracts zone, temperature and status. Convert turns a numeric string into an integer. Lowercase normalizes the zone.',doc],
  ['Elasticsearch','Add the JSON document to forest-readings. This is part of the mapping, which describes how its fields can be searched.',{properties:{zone:{type:'keyword'},temp_c:{type:'integer'},message:{type:'text'},'@timestamp':{type:'date'}}}],
  ['Kibana Discover','Elasticsearch runs the query. This event '+(isHot?'passes the filter and contributes one alert to '+doc.zone+'.':'is filtered out. It is still stored in the index.'),'FROM forest-readings\n| WHERE temp_c >= 70\n| STATS alerts = COUNT(*) BY zone\n\n'+doc.temp_c+'°C · '+(isHot?'Included':'Excluded')]
 ][traceStage];
 let row=raw.message;
 if(ko)data[1]=['로그 파일에서 한 줄을 읽어 시각과 메시지가 있는 이벤트로 보냅니다.','dissect로 구역, 온도, 상태를 추출합니다. convert로 온도를 정수로 바꾸고 lowercase로 구역 이름을 통일합니다.','forest-readings에 문서를 추가합니다. 아래 매핑에 필드 타입이 표시됩니다.',isHot?'이 이벤트는 조건에 맞아 '+doc.zone+' 구역의 집계에 포함됩니다.':'조건에서 제외된 이벤트도 인덱스에 그대로 남아 있습니다.'][traceStage]
 info('Follow one event',`<div class="quizrow"><b>${T('Event ','이벤트 ')}${traceId+1} / 9</b>${B('Next event','other','qp')}</div>
 <div class="mono2 golden">${row}</div><div class="quizrow">${['Collect','Parse','Index','Query'].map((w,i)=>B(w,'traceStage:'+i,'qp '+(i===traceStage?'hit':''))).join('')}</div>
 <div class="label">0${traceStage+1} · ${data[0]}</div><p>${data[1]}</p>
 <pre class="traceCode">${typeof data[2]==='string'?data[2]:JSON.stringify(data[2],null,2)}</pre>
 <p>${T('Fleet Server manages policy. The events in this example go straight to Elasticsearch.','Fleet Server는 정책을 관리합니다. 이 예제의 이벤트는 Elasticsearch로 직접 전송됩니다.')}</p>${docs(traceStage)}${B(traceStage<3?'Next step':'Done',traceStage<3?'traceStage:'+(traceStage+1):'close','qp hot')}`)
}
function help(){
 info(T('Field manual','현장 안내'),'<p>'+T('This stop uses the same nine readings across all five islands. Tap Hint for the next move or Trace event to follow a single observation from collection to a query.','섬 다섯 곳에서 같은 관측값 9건을 사용합니다. 힌트로 다음 행동을 확인하거나 이벤트 추적을 눌러 수집부터 쿼리까지 따라가세요.')+'</p><p>'+T('Every rescue and station awards 100 XP once. Earn 25 more by answering the bonus question. Return to the route to replay. Progress is saved when you dock or finish a station.','구조와 섬 복구 임무마다 처음 한 번씩 100 XP를 받습니다. 보너스 문제를 맞히면 25 XP를 추가로 얻습니다. 입항 또는 복구를 마치면 기록이 저장됩니다.')+'</p>'+B(T('Back','돌아가기'),'close','qp hot'))
}
function action(e){
 let b=e.target.closest('[data-a]');if(!b||b.disabled||root.hidden)return;
 let [what,v]=b.dataset.a.split(':'),i=Number(v);
 if(sound&&what!=='audio')unlockVHF();
 if(['roster','help','book'].includes(what)&&!state.finished&&!state.paused){if(page==='blitz')pauseGame();if(page==='rush')pauseRush()}
 switch(what){
  case 'roster':roster();break;
  case 'crown':ceremony();break;
  case 'badge':badgeSave();break;

  case 'resumeCampaign':case 'map':goStage();break;
  case 'close':hideModal();break;
  case 'help':help();break;
  case 'trace':traceId=0;traceStage=0;trace();break;
  case 'traceStage':traceStage=i;trace();break;
  case 'other':traceId=(traceId+1)%9;trace();break;
  case 'book':guide();break;
  case 'enter':enter(i);break;

  case 'audio':$('sound').click();if(!sound){haltGuide();speech?.pause()}$('qAudio').innerHTML=svg(sound?'sound':'mute');break;
  case 'replay':if(!sound)$('qAudio').click();hear(current);break;
  case 'hint':if(!state.finished)nextHint(hintsFor(current,state.level));break;
  case 'reset':enter(current,state.level);break;
  case 'lv':enter(current,i);break;
  case 'review':if(state.report)showWin();break;
  case 'quiz':quiz(i,b);break;
  case 'next':hideModal();if(career().won)ceremony();else goStage();break;
  case 'fly':{[state.tx,state.ty]=state.spots[i];chime('move');break}
  case 'input':capture(i);break;
  case 'part':part(v);break;
  case 'remove':if(!state.busy){state.order.splice(i,1);belt()}break;
  case 'sample':if(!state.busy){state.samp=(state.samp+1)%9;belt()}break;
  case 'process':runLine();break;
  case 'index':locks(true);break;
  case 'query':query();break;
  case 'dispatch':dispatch(i);break;
  case 'block':if(!state.query.includes(v)&&blocks[v]){state.query.push(v);chime('move');previewQuery()}break;
  case 'unblock':state.query.splice(i,1);chime('move');previewQuery();break;
  case 'predict':predict(i);break;
  case 'port':state.port=i;cables();break;
  case 'target':state.links[state.port]=i;state.port=1-state.port;chime('move');cables();tip(T('Cable connected. Wire both ports, then test the paths.','연결했어요. 두 포트를 모두 연결한 뒤 경로를 시험하세요.'));break;
  case 'wire':wire();break;

  case 'rushInfo':rushInfo();break;
  case 'rush':runRush();break;
  case 'pauseRush':pauseRush();break;
  case 'lane':chooseLane(i);break;
  case 'blitz':blitz();break;
  case 'repair':repair(i,b);break;
  case 'pause':pauseGame();break
 }
}
document.addEventListener('click',action);
window.addEventListener('keydown',e=>{
 if(root.hidden||dlg.open||e.metaKey||e.ctrlKey||e.altKey||typing(e))return;
 let k=gameKey(e);
 if(page==='field'&&current===0&&k.startsWith('arrow')){keys[k]=true;e.preventDefault()}
 if(page==='rush'&&!e.repeat){
  if(k==='escape'||k==='p')pauseRush();
  if(k==='arrowleft'||k==='arrowright'){e.preventDefault();chooseLane(state.lane+(k==='arrowright'?1:-1))}
  if(['1','2','3'].includes(k))chooseLane(+k-1)
 }
 if(page==='blitz'&&!e.repeat){
  if(k==='escape'||k==='p')pauseGame();
  if(['1','2','3'].includes(k)){let i=+k-1;repair(i,root.querySelector('[data-a="repair:'+i+'"]'))}
 }
});
window.addEventListener('keyup',e=>delete keys[gameKey(e)]);
window.addEventListener('blur',()=>{keys={}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){haltGuide();speech?.pause();if(page==='blitz'&&!state.paused)pauseGame();if(page==='rush'&&!state.paused)pauseRush()}});
$('worldBtn').innerHTML=svg('map')+' '+T('Route','항로');$('worldBtn').onclick=()=>goStage();$('worldBtn').title=T('Route','항로');$('worldBtn').setAttribute('aria-label',$('worldBtn').title)
const deep=slug.indexOf(location.hash.slice(1));
const resumeRoute=location.hash.match(/^#route-([1-9])$/)
if(resumeRoute)goStage(Number(resumeRoute[1])-1);else if(deep>=0&&deep<5&&seaDone(deep))enter(deep);else if(deep===6&&seaDone(8))blitz();else if(deep===7)extraGame(2);else goStage()
document.documentElement.classList.remove("loading")
})();
