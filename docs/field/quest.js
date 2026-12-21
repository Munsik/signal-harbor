// Signal Harbor • Field expedition. Each station is replayable on its own.
;(()=>{
const root=$('academy'),dlg=$('modal');
const island=[
 ['Pine Ridge','Collect','Elastic Agent','Pilot the drone','Fly Pip to three forest towers. Bring the weather logs online before the next storm.','An agent runs on a host. Its configured inputs determine which events it collects. Its output determines where they go.','Fly to a tower. Find the file with a zone, a temperature and a status. Each tower uses a different file name.','Weather readings are event records. An Agent can also collect metrics, but CPU usage cannot tell us the outside temperature.','reference/fleet','Which change would stop the tower from collecting weather logs?',['Disable the weather log input','Close a Kibana dashboard','Change the chart color'],0],
 ['Ember Works','Transform','Ingest pipelines','Build a sorting line','A crate of raw log messages has arrived. Install processors in the factory to produce searchable fields.','An Elasticsearch ingest pipeline runs processors in order before indexing. Each step receives the previous result.','Dissect the message first. Once the fields exist, convert the temperature to an integer and lowercase the zone in either order.','Dissect extracts fields using a pattern. Convert changes a value’s type. Lowercase normalizes labels so EAST and East group together.','manage-data/ingest/transform-enrich/ingest-pipelines','Why can’t we convert temp_c before we split this message?',['The data is too hot','temp_c does not exist yet','Kibana must be open'],1],
 ['Frost Vault','Index','Elasticsearch','Crack the ice locks','Rotate the vault dials to give four fields the right capabilities. Index all nine readings.','One JSON record becomes one document. An index holds documents. A mapping defines how each field is indexed and searched.','Dates support time windows. Use integer for whole degrees, keyword for exact groups and text for the message body.','A mapping is the field schema. The vault uses a preflight check before creating the index, so you can safely correct a choice.','reference/elasticsearch/mapping-reference/field-data-types','Which field lets us group readings by the full station name?',['A text description','A date field','A keyword field'],2],
 ['Star Dome','Explore','Kibana Discover','Track the heat','Use ES|QL to isolate dangerous heat readings. Send a cooling crew to the ridge with the most alerts.','Kibana is the interface. Elasticsearch executes the query. In Discover, FROM chooses data, WHERE filters rows and STATS groups the survivors.','Use temp_c >= 70. Count events by zone, then select the tallest bar’s ridge.','WHERE runs before STATS here. Only readings of 70°C or higher count. Discover lets you explore the result without changing the source.','explore-analyze/discover','You narrow the time range in Discover. What changes?',['The results on screen','The stored documents','The Agent policy'],0],
 ['Echo Dunes','Manage','Fleet Server','Repair the relay','Rewire the relay station and test an outage. Keep readings moving while the policy link is down.','Agents check in with Fleet Server for policies. Their collected events use the configured output. This site sends data directly to Elasticsearch.','Pair the data port with Elasticsearch and the management port with Fleet Server. Disconnect management, test both paths and reconnect.','A running agent can continue sending data with its current configuration while Fleet Server is unavailable, if the data path stays healthy. New policy updates wait.','reference/fleet/fleet-server','Logs are coming in, but the new policy hasn’t arrived. Which connection would you check first?',['The dashboard','Agent to Fleet Server','The message analyzer'],1],
 ['Beacon Bay','Harbor','Harbor arcade','Return to the harbor','Answer the distress call. Save crews across nine seas, from Glacier Sound to Crown Strait.','Nine rescue courses, nine original academy missions and Storm Run.']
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
 cancelAnimationFrame(raf);clearTimeout(pending);haltGuide();speech?.pause();keys={};hideModal();pauseWave();if(window.atSea)leaveSea()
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
 <p>${T('“You got everyone home. Look at those lights, Captain.” — Mira','“모두 무사히 돌아왔어요. 저 불빛 좀 보세요, 선장님.” — 미라')}</p>${captainSummary()}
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
function enter(i){
 cleanup();page='field';current=i;history.replaceState(null,'','#'+slug[i]);state={mistakes:0,finished:false};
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
 chime('launch');hear(i);[forest,factory,vault,dome,relay][i]();
}
function vista(i,content=''){
 return '<div class="illustration" style="'+scenePos(i)+'">'+content+'</div>'
}
const local='<div class="smallOnly" id="localMsg"></div>';
function win(proof){
 if(state.finished)return;state.finished=true;
 cancelAnimationFrame(raf);chime('won');hear(5+current);
 const before=career(),fresh=!(completed>>current&1),m=island[current];completed|=1<<current;save('fieldDone',completed);
 $('academy').querySelector('.qstamp b').textContent=score()+' XP'
 const rank=career()
 info(stageName(current)+T(' cleared!',' 완료!'),`<div class="qrow"><div class="golden" style="font:bold 23px monospace">${fresh?'+100 XP':'✓ Replay complete'}</div>${icon(7,39)}</div>
 <div class="crest">${ribbons[current]} · ${rank.level>before.level?'Promoted to ':''}${rank.title} · ${rank.clears}/15</div>
 <p><b>${proof}</b></p><p>${m[7]}</p><div class="summaryBox">${fieldVoice[current+5]}</div>
 <div class="label">Bonus check · ${stars>>current&1?'★ Earned':'+25 XP'}</div><b>${m[9]}</b>
 ${shuffle([0,1,2]).map(j=>B(m[10][j],'quiz:'+j,'qp answer')).join('')}<div id="qfeedback" role="status"></div>
 <div class="quizrow">${B(T('Route','항로'),'map','qp')}${B(rank.won?T('Captain rewards','최종 보상'):T('Next stage','다음 스테이지'),'next','qp hot')}</div>${docs(current)}`);
 burst(50,5,true);
 $('station').innerHTML=vista(current)+`<div class="workpad"><h2>Mission complete</h2><p>${proof}</p><p>${m[7]}</p>${B('Review & continue','review','hot')}</div>`;
 state.proof=proof;
}
function quiz(i,btn){
 let m=island[current],ok=m[11]===i;btn.classList.add(ok?'hit':'miss');
 if(!ok){$('qfeedback').textContent=T('Try again. ','다시 시도하세요. ')+m[5];chime('warn');return}
 let fresh=!(stars>>current&1);stars|=1<<current;save('fieldStars',stars);root.querySelector('.qstamp b').textContent=score()+' XP';
 $('qfeedback').textContent=fresh?'★ Correct! +25 XP':'★ Correct! Star already collected.';
 $('qfeedback').insertAdjacentHTML('afterend',proofBox(sideProof.island[current][1],'https://www.elastic.co/docs/'+sideProof.island[current][0]));
 dlg.querySelectorAll('.answer').forEach(b=>b.disabled=true);chime('cell')
}
function forest(){
 const f=state;
 Object.assign(f,{x:49,y:79,tx:49,ty:79,found:[],near:-1,charge:100,clock:0});
 f.spots=[[16,39],[82,38],[46,59]];
 if(f.visit){f.spots=shuffle([[19,26+Math.random()*32],[81,30+Math.random()*32],[49,29+Math.random()*19]])}
 $('station').innerHTML=`<div class="flightdeck" id="sky"><canvas width="760" height="472" id="flight"></canvas>
 ${f.spots.map(([x,y],i)=>B(towerName(i)+'<small>OFFLINE</small>','fly:'+i,'beacon','style="--x:'+x+'%;--y:'+y+'%" id="tower'+i+'"')).join('')}
 <div class="drone" id="pilot">${pip()}</div><div class="dockHud"><span id="charge"></span><span id="haul">0 / 9 events</span></div></div>
 <div class="workpad"><div id="dock"><b>Tap a tower to send Pip over.</b> Try the arrow keys or tap the sky. Avoid the electric orbs.</div>${local}</div>`;
 tip('Fly close to a tower to configure the Agent. Each tower has three weather records.');meter(0,3,'0 / 3 towers reporting');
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
  if(d>1){
   c.beginPath();c.moveTo(f.x*7.6,f.y*4.72);c.lineTo(f.tx*7.6,f.ty*4.72);c.lineWidth=3;c.strokeStyle='#fff9a2';c.setLineDash([6,6]);c.stroke()
  }
  for(let j=0;j<2;j++){
   let x=30+j*34+Math.cos(f.clock*1.2+j)*4,y=56+24*Math.sin(f.clock*1.65+j);
   c.save();c.translate(x*7.6,y*4.72);c.shadowBlur=15;c.shadowColor='#fa4f77';c.fillStyle='#8e1841';c.beginPath();c.arc(0,0,17+Math.sin(f.clock*9)*2,0,Math.PI*2);c.fill();c.font='bold 21px sans-serif';c.fillStyle='#ffe577';c.fillText('⚡',-11,8);c.restore();
   if(Math.hypot(f.x-x,(f.y-y)*.62)<4&&d>1&&f.clock>(f.shield||0)){
    f.shield=f.clock+1.2;f.charge-=25;chime('hit');$('pilot').style.filter='brightness(2.3)';
    if(f.charge<=0){Object.assign(f,{x:49,y:79,tx:49,ty:79,charge:100});tip('Emergency recharge! Your connected towers are still online.',true)}
   }
  }
  $('charge').textContent='⚡ '+f.charge+'%';
  let n=f.spots.findIndex(([x,y])=>Math.hypot(x-f.x,(y-f.y)*.62)<6);
  if(n!==f.near){f.near=n;dock()}
 }
 frame(last)
}
function dock(){
 const f=state,i=f.near;
 if(i<0){$('dock').innerHTML='Fly to any offline tower. Use arrow keys or tap a destination.';return}
 let m=samples().slice(3*i,3*i+3);
 if(f.found.includes(i)){$('dock').innerHTML='<b class="aqua">'+towerName(i)+' · 3 events shipped</b><pre class="terminal">'+m.map(r=>r.message).join('\n')+'</pre>Choose another tower.';return}
 const file=['weather.log','sensors.log','ridge.log'][(i+f.visit)%3];
 const distractor=['access.log','weather.log','sensors.log'][(i+f.visit)%3];
 const opts=shuffle([file,'CPU metrics',distractor]);
 const rows=shuffle([file.padEnd(14)+m[0].message, distractor.padEnd(14)+['GET /status 200','INFO file rotated','Camera heartbeat'][i],'CPU metrics   system.cpu.total.pct  0.24']);
 $('dock').innerHTML=`<div class="silo pop"><b>${towerName(i)} · Which file contains the weather readings?</b><pre class="terminal">${rows.join('\n')}</pre><div class="lineup wrap">${opts.map(s=>B(s,'input:'+[file,'CPU metrics',distractor].indexOf(s))).join('')}</div></div>`;chime('move')
}
function capture(n){
 const f=state,i=f.near;if(i<0||f.found.includes(i))return;
 if(n!==0){tip(n===1?'CPU is a host metric. The temperature is in a log file.':'Check the sample, not the file name. Find the line with a zone, degrees and HOT or OK.',true);return}
 f.found.push(i);chime('cell');$('tower'+i).classList.add('done');$('tower'+i).innerHTML=towerName(i)+'<small>✓ ONLINE</small>';
 let num=f.found.length;$('haul').textContent=num*3+' / 9 events';meter(num,3,num+' / 3 towers reporting');
 dock();tip(T('Each log line becomes an event. Here’s one from this tower. ','로그 한 줄이 이벤트 하나가 돼요. 방금 받은 기록을 볼까요? ')+samples()[i*3].message);
 if(num===3)win(T('Three agents collected nine weather readings.','Agent 세 개가 관측 기록 9건을 수집했어요.'))
}
const ops=['dissect','convert','lowercase'];
function factory(){
 state.order=[];state.samp=state.visit%9;
 $('station').innerHTML=vista(1,'<div class="belt"></div><div class="crate" id="crate">{ }</div>')+`<div class="workpad"><div class="qrow"><b>Incoming message</b>${B('Next sample','sample','minimal')}</div>
 <pre class="terminal" id="raw"></pre><b>Install three processors in order</b><div class="machine">${(state.visit?shuffle([0,1,2]):[1,2,0]).map(i=>B(ops[i]+'<small>'+['split message','temp_c → int','zone → abc'][i]+'</small>','part:'+i,'','draggable="true"')).join('')}</div><div class="sorter" id="belt"></div>
 <div id="preview" class="terminal"></div>${local}${B(svg('play')+'Run pipeline','process','hot full','id="process"')}</div>`;
 for(let el of root.querySelectorAll('[draggable]'))el.ondragstart=e=>e.dataTransfer.setData('text/plain',el.dataset.a);
 $('belt').ondragover=e=>e.preventDefault();$('belt').ondrop=e=>{e.preventDefault();let v=e.dataTransfer.getData('text/plain');if(/^part:[012]$/.test(v))part(+v.slice(-1))};
 tip('Tap processors or drag them onto the line. Tap an installed processor to remove it. Aim for a lowercase zone and a numeric temp_c.');
 belt()
}
function belt(){
 let s=state,raw=samples()[s.samp];$('raw').textContent=raw.message;
 $('belt').innerHTML=[0,1,2].map(i=>B('0'+(i+1)+'<span>'+(ops[s.order[i]]||'Empty')+'</span>','remove:'+i,'slot '+(ops[s.order[i]]?'filled':''),'id="slot'+i+'" '+(s.order.length<=i?'disabled':''))).join('');
 root.querySelectorAll('.machine button').forEach(el=>el.disabled=s.order.includes(+el.dataset.a.slice(-1)));
 let doc=process(raw,s.order);$('preview').textContent=doc?JSON.stringify(doc):T('A field is missing. Which processor creates it?','필드가 없어요. 어떤 프로세서가 이 필드를 만드는지 확인하세요.');
 $('process').disabled=s.order.length!==3;meter(s.order.length,3,s.order.length+' / 3 processors installed')
}
function part(i){if(state.busy||state.order.includes(i))return;state.order.push(i);chime('move');belt()}
function runLine(){
 const s=state;if(s.busy||s.order.length!==3)return;s.busy=true;
 $('process').disabled=true;
 let step=0;
 function next(){
  if(state!==s)return;
  if(step===3){win(T('All nine temperatures are now integers.','기온 9개를 모두 정수로 변환했어요.'));return}
  let batch=samples().map(row=>process(row,s.order.slice(0,step+1)));let d=batch[s.samp];
  $('slot'+step).classList.add('live');$('crate').style.left=(14+step*33)+'%';chime('raft');
  if(!d){
   $('preview').textContent=T('Step '+(step+1)+' failed. A field is missing for '+ops[s.order[step]]+'.',(step+1)+'단계 실패 · '+ops[s.order[step]]+'에 필요한 필드가 없어요.');
   tip('The crate jammed. Extract zone and temp_c from message before processing them. Remove a processor to reorder.',true);
   s.busy=false;$('process').disabled=false;return
  }
  $('preview').textContent=JSON.stringify(d);step++;pending=setTimeout(next,720)
 }
 next()
}
const types=['text','keyword','date','integer'],fields=['zone','temp_c','message','@timestamp'],correct=[1,3,0,2];
function vault(){
 state.locks=correct.map(v=>(v+1+Math.floor(Math.random()*3))%4);
 $('station').innerHTML=vista(2,'<div class="cold" id="ice"></div>')+`<div class="workpad"><div><b>Index · forest-readings</b><p class="little">Tap each dial to change its mapping type.</p></div><div id="locks" class="silo"></div>${local}${B('Check mapping & index','index','hot')}</div>`;
 tip('Group by zone. Compare whole degrees. Search message words. Filter by event time. Change the four dials before you index.');locks(false)
}
function locks(check){
 let doc=process(samples()[2]),n=0;
 state.dials=state.dials||(state.visit?shuffle([0,1,2,3]):[0,1,2,3]);
 $('locks').innerHTML=state.dials.map(i=>{let k=fields[i];
  let good=state.locks[i]===correct[i];n+=+good;
  return `<div class="lockline ${check?good?'goodrow':'badrow':''}"><div><b>${k}</b><small>${String(doc[k]).replace('2026-06-01T','')}</small></div>${B(types[state.locks[i]],'dial:'+i,'','aria-label="'+k+' type '+types[state.locks[i]]+'"')}</div>`
 }).join('');
 if(!check){meter(n,4,n+' / 4 field requirements met');$('ice').style.opacity=1-n/4;return}
 $('ice').style.opacity=1-n/4;meter(n,4,n+' / 4 field requirements met');
 if(n===4){win(T('Nine documents are now in the forest-readings index.','forest-readings 인덱스에 문서 9건을 저장했어요.'));return}
 let j=state.locks.findIndex((x,i)=>x!==correct[i]);
 tip(fields[j]+' · '+(ko?['구역을 정확하게 구분해야 합니다.','범위로 필터링할 정수입니다.','전체 텍스트 검색이 필요합니다.','시간 범위를 선택할 때 사용하는 필드입니다.']:['Group by the exact category.','This is a whole number used in a range filter.','This field needs full-text search.','This field drives a time picker.'])[j],true)
}
function dome(){
 state.query=[0,0];state.result=null;
 $('station').innerHTML=vista(3,'<div id="bars" class="bars"></div>')+`<div class="workpad"><div><b>Discover · ES|QL</b><p>Count readings of <b>70°C or higher</b> per zone.</p></div><div class="querytop">
 <label>Minimum °C<select id="threshold">${[0,50,70,90].map(v=>'<option>'+v+'</option>').join('')}</select></label>
 <label>Group by<select id="group"><option>status</option><option>zone</option></select></label>
 ${B(svg('play')+'Run','query','hot')}</div><pre class="terminal" id="esql"></pre><div class="little" id="result"></div><div id="dispatchRidge"></div>${local}</div>`;
 tip('Each event is a row. Change the filter and grouping, run the query and compare the counts.');meter(0,2,'0 / 2 investigation steps');
 $('threshold').onchange=$('group').onchange=previewQuery;previewQuery()
}
function previewQuery(){
 state.result=null;$('bars').innerHTML='';$('dispatchRidge').innerHTML='';$('result').textContent='Run to see the matching events.';
 $('esql').textContent='FROM forest-readings\n| WHERE temp_c >= '+$('threshold').value+'\n| STATS alerts = COUNT(*) BY '+$('group').value;
 meter(0,2,'0 / 2 investigation steps')
}
function query(){
 let t=Number($('threshold').value),k=$('group').value,hits=samples().map(d=>process(d)).filter(d=>d.temp_c>=t),groups={};
 for(let row of hits)groups[row[k]]=(groups[row[k]]||0)+1;
 state.result=groups;chime('raft');
 $('bars').innerHTML=Object.entries(groups).map(([name,n])=>'<div><b>'+n+'</b><i style="height:'+Math.min(80,n*13)+'px"></i><b>'+name+'</b></div>').join('');
 $('result').textContent=T(hits.length+' of 9 readings match · ','9건 중 '+hits.length+'건 일치 · ')+Object.entries(groups).map(([x,n])=>x+' '+n).join(' / ');
 if(t!==70||k!=='zone'){tip(t!==70?'The safety rule includes 70°C. Set the minimum to exactly 70.':'Grouping by status shows how many are hot, but not where. Group by zone.',true);return}
 meter(1,2,'1 / 2 · Hot records isolated');tip('Compare the bars. Dispatch a crew to the zone with the highest count.');
 $('dispatchRidge').innerHTML='<div class="silo"><b>Where should we send the crew?</b><div class="lineup wrap">'+zones.map((z,i)=>B(z,'dispatch:'+i)).join('')+'</div></div>'
}
function dispatch(i){
 let data=state.result;if(!data)return;
 if(data[zones[i].toLowerCase()]!==Math.max(...Object.values(data))){tip('A high reading alone is not enough. Look for the largest count of hot events.',true);return}
 win(T('The crew is on its way to '+zones[i]+'. It had the most heat alerts, with three.',towerName(i)+' 구역으로 냉각팀이 출발했어요. 고온 경보가 3건으로 가장 많았어요.'))
}
function relay(){
 Object.assign(state,{links:[-1,-1],port:0,stage:0});
 $('station').innerHTML=vista(4)+`<div class="workpad"><b>Connect the two ports</b><div class="network" id="cables"></div><div id="probe" class="terminal"></div>${local}<div id="relayAction"></div></div>`;
 tip('Choose the Agent port on the left, then a destination on the right. The two links serve different purposes.');cables()
}
function cables(){
 let s=state,linked=s.stage>0;
 let names=['Fleet Server','Elasticsearch'];
 $('cables').innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none">'+s.links.map((x,i)=>x<0||s.stage===2&&i===1?'':'<path d="M30 '+(i?77:23)+' L70 '+(x?77:23)+'" fill="none" stroke="'+(i?'#ffcc67':'#65f7d6')+'" stroke-width="3.5" vector-effect="non-scaling-stroke"/>').join('')+'</svg>'+
 ['Event output','Policy check-in'].map((label,i)=>B(label+'<small>'+(s.stage===2&&i===1?'Offline':names[s.links[i]]||'Select port')+'</small>','port:'+i,i===s.port?'picked':'',linked?'disabled':'')+B(names[i]+'<small>'+(i?'Indexes events':'Manages Agents')+'</small>','target:'+i,'',linked?'disabled':'')).join('');
 $('probe').textContent=ko?['관측값 대기 중 · 정책 v2 대기 중','관측값 도착 · 정책 v2 적용','관측값 도착 · 정책 v3 대기 중\nAgent는 여전히 v2 사용 중','관측값 도착 · 정책 v3 적용'][s.stage]:['New reading: pending  ·  Policy v2: pending','Reading delivered  ·  Policy v2 active','Reading delivered  ·  Policy v3 waiting\nAgent still using v2','Reading delivered  ·  Policy v3 active'][s.stage];
 $('relayAction').innerHTML=B(['Test both paths','Simulate Fleet Server outage','Reconnect & check in','Finish'][s.stage],'wire','hot full');
 meter(s.stage,3,s.stage+' / 3 network checks')
}
function wire(){
 let s=state;
 if(s.stage===0){
  if(s.links[0]!==1||s.links[1]!==0){tip('This Agent needs a direct Elasticsearch output. Fleet Server handles its check-ins. Rewire the ports.',true);return}
  tip('Both links work. Cut only the management link and watch the next event.')
 }else if(s.stage===1){tip('Policy v3 cannot arrive yet. The enrolled Agent still ships readings with v2. Reconnect the policy link.')}
 else {win(T( 'The agent picked up policy v3. The readings kept coming the whole time.','Agent가 새 정책 v3를 받았어요. 그동안에도 로그는 계속 들어왔죠.'));return}
 s.stage++;cables();chime(s.stage===2?'warn':'charge')
}
const faults=[
 [0,'The new tower writes to weather.log. How can we collect those logs?','Enable an Elastic Agent log input','Add a pie chart','Change the index replica count','The log input reads new lines from the file you specify.'],
 [0,'We only see CPU metrics. What should we check in the tower’s log input?','The file path in the log input','The dashboard colors','The chart interval','The input must read the sensor’s file.'],
 [1,'The pipeline sees “west 93 HOT” as one string. What extracts the three fields?','Dissect the message','Convert the whole line to integer','Lowercase the zone first','Dissect splits text according to a pattern.'],
 [1,'NORTH and North appear as separate zones. How can we group future readings together?','Lowercase the zone','Convert zone to date','Delete the zone','Lowercase normalizes the two labels before indexing.'],
 [2,'Which type should we use for @timestamp to filter readings by time?','date','integer','text','Use a date mapping for timestamps.'],
 [2,'Which type lets us filter a range of temperatures recorded in whole degrees?','integer','keyword','text','Integer supports numeric filtering for whole values.'],
 [3,'Emergency crews only need events at 70°C or hotter. Pick the filter.','WHERE temp_c >= 70','WHERE temp_c > 70','WHERE temp_c <= 70','The >= operator includes the threshold itself.'],
 [3,'How do we count the events in each zone?','STATS n = COUNT(*) BY zone','STATS n = COUNT(*)','WHERE zone == "east"','BY zone groups the records before counting.'],
 [4,'Readings are coming in, but the policy hasn’t changed. Which service handles check-ins?','Fleet Server','Kibana Discover','An ingest processor','Check-ins and policy distribution use Fleet Server.'],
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
  case 'hint':tip(island[current][6]);break;
  case 'reset':enter(current);break;
  case 'review':state.finished=false;win(state.proof);break;
  case 'quiz':quiz(i,b);break;
  case 'next':hideModal();if(career().won)ceremony();else goStage();break;
  case 'fly':{[state.tx,state.ty]=state.spots[i];chime('move');break}
  case 'input':capture(i);break;
  case 'part':part(i);break;
  case 'remove':if(!state.busy){state.order.splice(i,1);belt()}break;
  case 'sample':if(!state.busy){state.samp=(state.samp+1)%9;belt()}break;
  case 'process':runLine();break;
  case 'dial':state.locks[i]=(state.locks[i]+1)%4;chime('move');locks(false);break;
  case 'index':locks(true);break;
  case 'query':query();break;
  case 'dispatch':dispatch(i);break;
  case 'port':state.port=i;cables();break;
  case 'target':state.links[state.port]=i;state.port=1-state.port;chime('move');cables();tip('Cable connected. Pair both ports, then test the two paths.');break;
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
 if(root.hidden||dlg.open||e.metaKey||e.ctrlKey||e.altKey)return;
 let k=e.key.toLowerCase();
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
window.addEventListener('keyup',e=>delete keys[e.key.toLowerCase()]);
window.addEventListener('blur',()=>{keys={}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){haltGuide();speech?.pause();if(page==='blitz'&&!state.paused)pauseGame();if(page==='rush'&&!state.paused)pauseRush()}});
$('worldBtn').innerHTML=svg('map')+' '+T('Route','항로');$('worldBtn').onclick=()=>goStage();$('worldBtn').title=T('Route','항로');$('worldBtn').setAttribute('aria-label',$('worldBtn').title)
const deep=slug.indexOf(location.hash.slice(1));
const resumeRoute=location.hash.match(/^#route-([1-9])$/)
if(resumeRoute)goStage(Number(resumeRoute[1])-1);else if(deep>=0&&deep<5&&seaDone(deep))enter(deep);else if(deep===6&&seaDone(8))blitz();else if(deep===7)extraGame(2);else goStage()
document.documentElement.classList.remove("loading")
})();
