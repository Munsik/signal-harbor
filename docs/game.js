const paths={
 book:'M12 6Q7 2 2 5V20Q7 17 12 21Q17 17 22 20V5Q17 2 12 6V21',
 map:'M3 5L9 2L15 5L21 2V19L15 22L9 19L3 22ZM9 2V19M15 5V22',
 mute:'M11 4L5 9H2V15H5L11 20ZM16 9L22 15M16 15L22 9',
 sound:'M11 4L5 9H2V15H5L11 20ZM15 9Q18 12 15 15M18 5Q25 12 18 19',
 cube:'M12 2L22 7V17L12 22L2 17V7ZM2 7L12 12L22 7M12 12V22M7 4.5L17 9.5',
 reset:'M3 4V10H9M3 10A9 9 0 1 1 5 18',
 pin:'M12 22S4 14 4 9A8 8 0 1 1 20 9Q20 14 12 22ZM15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9',
 bulb:'M9 17C9 13 5 13 5 9A7 7 0 1 1 19 9C19 13 15 13 15 17ZM10 21H14',
 play:'M6 3V21L21 12Z',ok:'M3 12L9 18L21 5',alert:'M12 3L22 21H2ZM12 9V14M12 17V18'
}
const svg=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="'+(k==='play'?'currentColor':'none')+'"><path d="'+paths[k]+'"/></svg>'
const products=['Elastic Agent','Elasticsearch','Kibana','Logstash','Fleet Server']
const desc=['Collects logs and metrics on a host and ships events to a configured output.','Indexes documents, stores them and runs searches and aggregations.','Lets the crew search data in Discover and build dashboards. It queries Elasticsearch.','Receives and forwards events. It can bridge networks or process and route data.','Handles check-ins and delivers policies to managed agents. Event traffic uses the configured output.']
const refs=['get-started/the-stack','reference/fleet/elasticsearch-output','reference/fleet/fleet-server','manage-data/ingest/ingest-reference-architectures/ls-networkbridge','explore-analyze/query-filter/filtering','explore-analyze/discover/try-esql']
const link=(i,t='Elastic docs')=>'<a href="https://www.elastic.co/docs/'+refs[i]+'" target="_blank" rel="noopener noreferrer">'+t+'</a>'
const missions=[
 {title:'First light',story:'A storm knocked out the harbor dashboard. Help me get the lighthouse logs back on screen before the next ship arrives.',goals:['Collect logs at the lighthouse','Index them for search','Explore them in a dashboard'],tip:'Select a component below the map to fill the highlighted site. Tap any site to edit it.',take:'Elastic Agent ships events directly to Elasticsearch here. Kibana queries Elasticsearch to display them. The last link represents a query, not another ingest hop.',proof:'120 logs collected · 120 indexed · 120 visible'},
 {title:'One policy, 40 piers',story:'Our 40 collectors run standalone. We need to manage them from Fleet in Kibana. Add the service they’ll check in with. Keep their log output direct.',goals:['Add the policy service','Keep event delivery direct'],tip:'Fill the policy site on the control route. The game handles enrollment and policy setup for you.',take:'Fleet in Kibana saves policies in Elasticsearch. Fleet Server picks up changes and delivers them when agents check in. Logs still travel directly to Elasticsearch.',proof:'40 of 40 agents checked in · Direct output intact'},
 {title:'Bridge the fog',story:'Pier 7 can reach a relay host, but it can’t reach Elasticsearch directly. The relay can reach the cluster. Get logs flowing again without changing Fleet.',goals:['Place a relay on the data path','Keep the control route intact'],tip:'Use a supported Elastic Agent output that can also forward events to Elasticsearch.',take:'For this pier, Agent sends events to Logstash, which forwards them to Elasticsearch. Fleet Server still handles policy updates on a separate path. The game assumes TLS, integration assets and the pipeline are configured.',proof:'Pier 7 · 120 of 120 events delivered via relay'},
 {title:'The empty screen',story:'A rescue crew needs the storm logs. Discover shows zero hits at 10:00. The data view uses @timestamp. Find the smallest fix.',tip:'Compare the event time with the selected time range. All times are UTC on the same day.',take:'The events were already indexed. The last 15 minutes started at 09:45 and excluded the storm. Expanding the time range made the original events visible.',proof:'09:00–10:00 · 120 storm events visible',options:['Restart Fleet Server','Show the last hour','Replay the log batch']},
 {title:'Find the fault',story:'The storm left one pier with the most errors. Build an ES|QL query that counts errors per pier and returns only the worst one.',tip:'Select commands in execution order. Tap a selected command to remove it and all later steps.',take:'WHERE keeps errors, STATS counts them by pier, SORT puts the largest count first, and LIMIT returns one row. The crew can now inspect Pier 7.',proof:'pier = "Pier 7"   ·   errors = 18',options:['SORT errors DESC','LIMIT 1','WHERE log.level == "error"','STATS errors = COUNT(*) BY pier']}
]
refs.push('troubleshoot/elasticsearch/red-yellow-cluster-status','deploy-manage/production-guidance/optimize-performance/indexing-speed','deploy-manage/distributed-architecture/clusters-nodes-shards')
const docs=[1,2,3,4,5,6,8,7,7]
const quizzes=[
 ['Agent sends data straight to Elasticsearch. Is Kibana on that data path?',['Yes','No'],1,'The data path runs from Agent to Elasticsearch. Kibana reads the data from Elasticsearch.'],
 ['Where does the Fleet UI save a new agent policy?',['In Kibana','In Elasticsearch'],1,'The Fleet UI saves the policy to a Fleet index in Elasticsearch. Fleet Server sends it to the agents.'],
 ['A pier now has direct access and needs no relay. Is Logstash mandatory?',['No','Yes'],0,'Agent can use the Elasticsearch output directly.'],
 ['An event arrived at 09:59 with @timestamp of 09:12. Does it appear in the last 15 minutes at 10:00?',['Yes','No'],1,'This view filters on event time, not arrival time.'],
 ['Which order finds the busiest pier reliably?',['LIMIT, then SORT','SORT, then LIMIT'],1,'Sort the complete set of groups before taking the top row.'],
 ['Every primary is assigned, but one requested replica is missing. What is the health status?',['Yellow','Red'],0,'Red means a primary is unassigned. Yellow means missing replicas only.'],
 ['A shard plan worked well in testing. Will it scale the same way in production?',['Yes','No'],1,'A strategy that works in one environment may not scale in another. Benchmark with production data.'],
 ['What operation makes indexed changes visible to search?',['Refresh','Snapshot'],0,'Snapshots back up data. Refresh opens new segments for search.'],
 ['New archive data can take 30 seconds to show up in search. Which setting may speed up indexing?',['Refresh after every write','A longer refresh interval, like 30s'],1,'Fewer refreshes leave more resources for indexing. New documents take longer to appear in search.']
]
missions[0].tip='Drag a component to an island or tap a card to fill the gold site. Watch the counters change.'
missions[1].tip='Fill the policy site. Enrollment is simulated. Watch the check-ins and event counts separately.'
missions[3].story='The rescue crew needs all 120 storm logs. Discover shows zero at 10:00 UTC. Find the shortest lookback that covers the entire storm.'
missions[3].tip='Move the time slider. Bright bars are included in the current view.'
missions[3].proof='09:10–10:00 UTC · 120 of 120 visible'
missions[3].take='The first event was at 09:10. A 50-minute lookback from 10:00 includes it. Discover filters this view by @timestamp, not the time the event was indexed.'
missions[4].tip='Build the pipeline one command at a time. Tap a selected command to undo from there.'
missions.push({title:'Power cut',story:'Island A will lose power. We have two primary shards, P0 and P1. Place one replica of each on a different node from its primary. Leave no node empty.',tip:'Tap R0 or R1, then choose its island. Two slots per node. Try cutting the power to test your plan.',proof:'2 of 2 shard groups available after the cut',take:'The in-sync copy of P0 can take over on another node. This assumes a functioning master quorum. Missing replicas can leave health yellow until recovery. Elasticsearch handles allocation automatically in a real cluster.'})
levels.forEach((s,i)=>missions.push({title:s.name,story:s.story,tip:'Each node costs one credit per beat. Finish all eight beats with an empty queue.',take:[
'More nodes can help when work is distributed across them. The steady per-node capacity here is a game rule. In production, measure actual throughput and shard distribution.',
'A longer refresh interval can reduce indexing overhead at the cost of slower search visibility. The game uses a fixed bonus to illustrate this trade-off.',
'The rescue service needed fast search visibility during two peaks. Separate workloads with different freshness requirements and measure the result. A refresh interval alone cannot guarantee end-to-end latency.'
][i]}))
const field=['Collect','Index','Explore'],pos=[[16,64],[50,73],[84,62],[28,86]]
let level=0,slots=[],focus=0,choice=[],passed=false,issue=-1,sound=false,ctx,progress=0,attempts=0,
 bonus=0,high=0,w=null,runMode=false,round=1,score=0,timer=null,lookback=15,rep=[-1,-1],active=0,selected=false,flash=0,stamp=0
const key='signalHarbor:'
const sessionScores=Object.create(null)
let persistent=true
try{
 localStorage.setItem(key+'test','ok')
 localStorage.removeItem(key+'test')
}catch{persistent=false}
function read(k,max){
 let value=sessionScores[k]
 if(value==null)try{value=localStorage.getItem(key+k)}catch{}
 return Math.min(max,Math.max(0,parseInt(value,10)||0))
}
function save(k,val){
 sessionScores[k]=val
 if(persistent)try{localStorage.setItem(key+k,val)}catch{persistent=false}
}
progress=read('done',9);bonus=read('bonus',511);high=read('best',1e9)
function beep(ok=true){if(!sound)return;try{ctx=ctx||new AudioContext();if(ctx.state==='suspended')ctx.resume();(ok?[523,659,784]:[294,220]).forEach((f,i)=>{let t=ctx.currentTime+i*.08,b=ctx.createOscillator(),g=ctx.createGain();b.type='triangle';b.frequency.value=f;b.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+.18);b.start(t);b.stop(t+.19)})}catch{}}
$('sound').onclick=()=>{sound=!sound;$('sound').innerHTML=svg(sound?'sound':'mute');$('sound').title=(sound?'Disable':'Enable')+' sound';$('sound').setAttribute('aria-label',$('sound').title);beep()}
$('mark').innerHTML=icon(5,49);$('sound').innerHTML=svg('mute');$('levels').innerHTML=svg('map')+'Missions';$('guide').innerHTML=svg('book')+'Field guide'
$('area').innerHTML=svg('pin')+'BEACON BAY'
$('captain').innerHTML=icon(6,56)+'<div><b>Captain Mira</b><span>Harbor master</span></div>'
function modal(title,body){if(window.atSea)holdSea();pauseWave();$('heading').textContent=title;$('content').innerHTML=body;$('modal').showModal();$('modal').scrollTop=0}
$('modal').onclick=e=>{if(e.target===$('modal')){let b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('modal').close()}}
$('run').innerHTML='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 1L3 14h8l-1 9 11-14h-8z"/></svg>Storm Run'
$('run').onclick=()=>runMode?runHelp():modal('Storm Run','<p>Race through changing traffic forecasts. Protect the queue, meet search targets and earn 25 points for every unused credit.</p><div class="reward">Best score · '+high+'</div><p class="minor">A separate challenge. Your campaign XP stays safe. Use Missions to return.</p><button class="primary" onclick="arcade()">Start a run</button>')
function arcade(){score=0;round=1;start(6,true)}
function runHelp(){modal('How to sail','<p>Choose a node count for the next beat. Each node costs one credit per beat. Extra events wait in the queue. Finish with zero waiting.</p><br><p><b>1s</b> gives 45 events per node. <b>10s</b> gives 60 but delays search visibility. Set 1s for every gold beat. Use Step for manual control or Run for a beat every 3 seconds.</p><br><p class="minor">These are fictional rates. Production scaling and refresh behavior vary. Changing nodes instantly is a game shortcut.</p><br>'+link(7,'Indexing and refresh guidance')+(runMode?'<button class="primary" onclick="start(Math.min(progress,8))">Return to campaign</button>':''))}
$('guide').onclick=()=>modal('Field guide',products.map((n,i)=>'<div class="entry">'+icon(i,46)+'<div><b>'+n+'</b><p>'+desc[i]+'</p>'+link([1,0,0,3,2][i])+'</div></div>').join('')+[
 ['Discover and ES|QL','Check the time field first. Filter with WHERE, aggregate with STATS and order groups before limiting results.',4],
 ['Primary and replica','A replica is another copy of a shard. It must live on a different node from its primary. Red means a missing primary. Yellow means only replicas are missing.',6],
 ['Capacity and refresh','A longer refresh interval may speed indexing but delay search visibility. More data nodes help only when work can spread across them.',7]
].map(([t,d,i])=>'<div class="entry"><div><b>'+t+'</b><p>'+d+'</p>'+link(i)+(i===4?' · '+link(5,'ES|QL tutorial'):'')+'</div></div>').join(''))
$('about').onclick=()=>w?runHelp():modal('How to play','<p>Restore Beacon Bay in nine missions. Drag cards to islands or select an open site and tap a card. Follow Captain Mira’s clues, then test your solution.</p><br><p>Each new mission earns 100 XP. Solve its optional radio question for another 25 XP. Your best progress stays in this browser when local storage is available.</p><br><p>Try Storm Run at any time for a randomized challenge. All events and rates are simulated.</p><br>'+link(0,'Explore the Elastic Stack'))
$('levels').onclick=()=>modal('Missions',missions.map((m,i)=>(i===0||i===3||i===6?'<div class="eyebrow chapter">'+['I · Build the harbor','II · Investigate & recover','III · Survive the storm'][i/3]+'</div>':'')+'<button class="level" '+(i>progress?'disabled':'')+' onclick="start('+i+')"><span>0'+(i+1)+' &nbsp; '+m.title+'</span><span class="minor">'+(i<progress?((bonus>>i)&1?'★ 125 XP':'✓ 100 XP'):i>progress?'Locked':'Play')+'</span></button>').join('')+'<p class="minor">Replay a mission to collect its radio star. Replays keep your XP.</p>')
function rank(){
 $('rank').innerHTML=icon(7,28)+'<strong>'+xp()+' XP</strong><span>'+['Cadet','Operator','Operator','Navigator','Navigator','Engineer','Engineer','Captain','Captain','Harbor Architect'][progress]+'</span>'
}
function xp(){return progress*100+(bonus.toString(2).match(/1/g)||[]).length*25}
function start(i,arc=false,spec=null){
 if(window.atSea)leaveSea()
 pauseWave();$('modal').close();level=i;runMode=arc;w=i<6?null:newWave(spec||(arc?rollWave(round):levels[i-6]))
 slots=i===0?[-1,-1,-1]:i<3?[0,1,2,-1]:[0,1,2,3];focus=i===0?0:i<3?3:-1;choice=[];passed=false;issue=-1;attempts=0
 lookback=15;rep=[-1,-1];active=0;selected=false;flash=0;$('fx').innerHTML=''
 let m=missions[i];document.body.className=w?'storm':i===5?'shards':''
 $('name').textContent=w?w.name:m.title;$('brief').textContent=w?w.story:m.story
 $('number').textContent=arc?'VOYAGE '+round:'MISSION 0'+(i+1)+' / 09'
 $('inventory').innerHTML=svg('cube')+(['Components','Components','Components','Discover · time filter','ES|QL commands','Replica placement'][i]||'Engine room')
 $('area').innerHTML=svg('pin')+(w?'STORM STRAIT':i===5?'SHARD ISLES':'BEACON BAY')
 $('reset').innerHTML=svg('reset')+(runMode?'New run':w?'Retry':'Reset')
 $('cards').className=i<=2?'':i===4?'options':'special'
 $('about').textContent=w?'Storm rules':'How to play'
 $('extras').innerHTML=''
 $('test').onclick=test
 render();if(!w)note(m.tip);else if(forecast(w).left<=w.limit)note('Use Step to play at your pace. Each node costs 1 credit per beat. Clear the queue by beat 8.');window.scrollTo(0,0)
}
$('reset').onclick=()=>{if(runMode){arcade()}else start(level)}
function note(s,cls=''){$('note').className=cls;$('note').innerHTML=svg(cls==='pass'?'ok':cls==='issue'?'alert':'bulb')+'<span>'+s+'</span>'}
function site(i){return field[i]||(level===1?'Policy':'Relay')}
function select(i){focus=i;render();note('Choose a component for <b>'+site(i)+'</b>.'+(slots[i]>=0?' '+desc[slots[i]]:''))}
function pick(i,target=focus){
 if(passed)return
 issue=-1
 if(level<3){
 if(target<0){note('Tap a site to replace its component or drag a card directly to it.');return}
 slots[target]=i;focus=slots.indexOf(-1)
 render();burst(...pos[target],false);note('<b>'+products[i]+'</b> · '+desc[i])
 }else if(level===4){
 let z=choice.indexOf(i);if(z>=0)choice.splice(z);else choice.push(i);render()
 let result=previewQuery(choice)
 note(typeof result==='string'?result:missions[4].tip,typeof result==='string'?'issue':'')
 }
}
function metrics(){
 const collected=slots[0]===0?120:0,indexed=slots[1]===1&&(level!==2||slots[3]===3)?collected:0
 return level===1?[[120,'Collected'],[120,'Indexed'],[slots[3]===4?40:0,'Check-ins']]:level===2?[[40,'Check-ins'],[indexed,'Relayed'],[indexed,'Indexed']]:[[collected,'Collected'],[indexed,'Indexed'],[slots[2]===2?indexed:0,'Visible']]
}
function render(){
 rank()
 $('steps').innerHTML=missions.map((_,i)=>'<i class="'+(i<progress?'done':i===level?'now':'')+'"></i>').join('')
 $('reward').innerHTML=icon(7,24)+(runMode?score+' pts':level<progress?'Complete':'+100 XP')
 $('test').className='primary'+(passed?' pass':'');$('test').disabled=false
 $('test').innerHTML=svg(passed?'ok':'play')+(passed?nextLabel():level===3?'Confirm window':level===4?'Run query':level===5?'Cut power to A':'Test signal')
 if(w){renderWave();return}
 if(level===5){renderShards();return}
 $('status').textContent=passed?'ONLINE':['BUILD MODE','CONTROL PATH','DATA PATH','INVESTIGATION','QUERY LAB'][level]
 $('pins').innerHTML=slots.map((s,i)=>{
 if(level>=3&&i===3)return ''
 let editable=!passed&&(level===0||i===3&&level<3)
 return '<button class="pin '+(i===focus?'focus ':'')+(s>=0?'filled ':'')+(i===issue?'bad':'')+'" style="left:'+pos[i][0]+'%;top:'+pos[i][1]+'%" aria-label="'+site(i)+(s>=0?' · '+products[s]:' · empty')+'" '+(editable?'data-drop="'+i+'" onclick="select('+i+')"':'disabled')+'>'+(s<0?'<b>+</b>'+site(i):icon(s,22)+products[s])+'</button>'}).join('')
 if(level===3){drawTime();return}
 const m=missions[level]
 $('cards').innerHTML=(level<3?products:m.options).map((n,i)=>{
 let p=level<3?slots.includes(i):choice.includes(i)
 return '<button class="'+(level<3?'card':'code')+(p?' picked':'')+'" '+(passed?'disabled':'')+' onclick="pick('+i+')" '+(level<3?'data-drag="'+i+'" title="'+desc[i]+'"':'')+'>'+(level<3?icon(i)+(p?'<em>✓</em>':''):p?(choice.indexOf(i)+1)+'. ':'')+n+'</button>'}).join('')
 if(level===4){
 let result=previewQuery(choice)
 let preview=typeof result==='string'?'Command error':result[0]?.errors!==undefined?result.map(r=>r.pier+' · '+r.errors).join('  /  '):result.length+' events'
 $('goals').innerHTML='<div class="eyebrow">Query editor · '+choice.length+' / 4</div><pre class="log">FROM logs-harbor\n'+(choice.map(i=>'| '+m.options[i]).join('\n')||'| …')+'</pre><div class="eyebrow">Live preview</div><p class="result">'+preview+'</p>'
 return
 }
 let data=metrics()
 $('goals').innerHTML='<div class="eyebrow">Live signal</div><div class="counts">'+data.map(([n,label])=>'<div><b class="'+(n?'good':'')+'">'+n+'</b>'+label+'</div>').join('')+'</div>'+m.goals.map((t,i)=>{
 let done=level===0?data[i][0]:i===1||slots[3]===(level===1?4:3)
 return '<div class="goal '+(done?'ok':'')+'"><i>'+(done?'✓':'')+'</i>'+t+'</div>'}).join('')+(level?'<p class="wires"><strong>Control</strong> · Agent check-in via '+(level===1?(products[slots[3]]||'?'):'Fleet Server')+'<br><b>Data</b> · Agent → '+(level===2?(products[slots[3]]||'?')+' → ':'')+'Elasticsearch</p>':'')
}
function drawTime(){
 $('cards').innerHTML='<div class="bar"><label for="range">Last <b id="minutes"></b></label><b id="times"></b></div><div id="hist"></div><input id="range" aria-label="Lookback in minutes" type="range" min="0" max="60" step="5" value="'+lookback+'" '+(passed?'disabled':'')+'><div class="bar minor"><span>09:00 · 60 min ago</span><span>10:00 · Now</span></div>'
 $('range').oninput=e=>{lookback=Number(e.target.value);updateTime();note(missions[3].tip)}
 updateTime()
}
function updateTime(){
 let boundary=60-lookback,match=rows.filter(r=>r.minute>=boundary).length
 $('minutes').textContent=lookback+' min';$('times').textContent='09:'+String(boundary).padStart(2,'0')+' – 10:00 UTC'
 $('hist').innerHTML=Array.from({length:60},(_,i)=>'<i class="'+(i>=boundary?'in':'')+'" style="height:'+(4+rows.filter(r=>r.minute===i).length*6)+'px"></i>').join('')
 $('goals').innerHTML='<div class="eyebrow">Discover · @timestamp</div><pre class="log">Indexed at 09:31     120 docs\nEvent times     09:10–09:30\nMatching events    '+match+' / 120</pre><progress value="'+match+'" max="120"></progress>'
 $('status').textContent=match+' OF 120'
}
function renderShards(){
 $('status').textContent=passed?'A OFFLINE':rep.includes(-1)?'YELLOW':'GREEN'
 $('pins').innerHTML=[0,1,2].map(i=>{
 let contents=[i<2?'P'+i:'',...rep.map((n,r)=>n===i?(passed&&r===0?'P0':'R'+r):'')].filter(Boolean)
 return '<button data-drop="'+i+'" class="pin node '+(passed&&i===0?'bad':'')+'" style="left:'+pos[i][0]+'%;top:'+pos[i][1]+'%" '+(passed?'disabled':'')+' onclick="place('+i+')"><b>Node '+('ABC'[i])+'</b><span>'+(passed&&i===0?'Offline':contents.join(' · ')||'Empty')+'</span></button>'
 }).join('')
 $('cards').innerHTML='<div class="replicas">'+rep.map((n,i)=>'<button data-drag="'+i+'" class="'+(active===i?'picked':'')+'" onclick="active='+i+';renderShards()" '+(passed?'disabled':'')+'>'+icon(1,32)+'R'+i+' · '+(n<0?'Place':'Node '+'ABC'[n])+'</button>').join('')+'</div><p class="minor">Drag a replica to a node or tap a replica and then its destination.</p>'
 $('goals').innerHTML=passed?'<div class="eyebrow">After failover</div><div class="log">P0 promoted on '+('ABC'[rep[0]])+'<br>P1 active on B<br>Health · Yellow</div><p class="minor">Before replica recovery</p>':'<div class="eyebrow">Allocation plan</div><div class="log">P0 on A · P1 on B<br>'+rep.map((v,i)=>'R'+i+' · '+(v<0?'Unassigned':'Node '+'ABC'[v])).join('<br>')+'</div><p class="minor">P = primary · R = replica<br>Game rule · use all three nodes.</p>'
}
function place(i,index=active){
 if(passed)return
 if(i===index){fail('P'+index+' already lives here. Elasticsearch keeps each replica on a different node from its primary.');return}
 rep[index]=i;active=1-index;renderShards();burst(...pos[i],false)
 note(rep.includes(-1)?'Place the other replica. A different node protects each shard.':rep.includes(2)?'Both copies are assigned. Simulate a node loss to check your design.':'Both replicas are assigned, but C is empty. Move a replica to C to balance the load.')
}
function renderWave(){
 let f=forecast(w),live=!w.error&&!passed,lock=live?'':'disabled'
 $('test').classList.toggle('counting',w.running)
 $('test').classList.toggle('pass',passed)
 $('status').textContent=passed?'DELIVERED':w.error?'STRANDED':w.running?'SAILING':'PLANNING'
 $('steps').innerHTML=w.loads.map((_,i)=>'<i class="'+(i<w.beat?'done':i===w.beat?'now':'')+'"></i>').join('')
 $('pins').innerHTML='<div class="seaHUD">'+[['Incoming',f.load],['Capacity',f.cap],['Delivered',w.sent]].map(([l,n],i)=>'<div style="left:'+pos[i][0]+'%;top:'+pos[i][1]+'%">'+l+'<b>'+n+'</b></div>').join('')+'</div>'
 $('reward').textContent=runMode?score+' pts':'Beat '+Math.min(8,w.beat+1)+' / 8'
 $('cards').innerHTML='<div class="machinery"><div><div class="eyebrow">Data nodes</div><div class="row"><button aria-label="Remove node" onclick="tune(-1)" '+(w.nodes===1?'disabled':lock)+'>−</button><b>'+w.nodes+'</b><button aria-label="Add node" onclick="tune(1)" '+(w.nodes===4?'disabled':lock)+'>+</button></div></div><div><div class="eyebrow">Refresh</div><div class="row">'+[1,10].map(n=>'<button aria-pressed="'+(n===w.refresh)+'" class="'+(w.refresh===n?'picked':'')+'" onclick="tune(0,'+n+')" '+(n===10&&!w.slow?'disabled':lock)+'>'+n+'s</button>').join('')+'</div></div><button aria-label="Storm rules" onclick="runHelp()" class="flat">'+svg('bulb')+' Rules</button></div><div class="minor rates">Game rates · 1s = 45 events/node'+(w.slow?' · 10s = 60 events/node':' · 10s unlocks next mission')+'</div>'
 $('goals').innerHTML='<div class="bar"><span class="eyebrow">Traffic forecast</span><span class="minor">'+(w.quick?'Gold = 1s':'8 beats')+'</span></div><div class="forecast">'+w.loads.map((n,i)=>'<div class="'+(w.quick?.includes(i+1)?'urgent ':'')+(i<w.beat?'past':i===w.beat?'curr':'')+'"><b>'+n+'</b><i style="height:'+n/3.8+'px"></i><span>'+(i+1)+'</span></div>').join('')+'</div><div class="bar"><b>Queue</b><b>'+w.queue+' / '+w.limit+'</b></div><progress max="'+w.limit+'" value="'+w.queue+'"></progress><div class="bar"><b>Credits left</b><b>'+(w.budget-w.spent)+' / '+w.budget+'</b></div><progress value="'+(w.budget-w.spent)+'" max="'+w.budget+'"></progress>'
 $('extras').innerHTML=live?'<button id="step" onclick="stepWave()">'+svg('ok')+'Step</button>':''
 $('test').innerHTML=passed?nextLabel():w.error?(runMode?'New run':'Retry wave'):w.running?'Pause':svg('play')+(w.beat?'Resume':'Run wave')
 if(!live)return
 let tip='Beat '+(w.beat+1)+' · '+f.load+' incoming, '+f.sent+' processed, '+f.left+' waiting. Cost '+w.nodes+' credits.'
 if(f.need&&w.refresh!==1)tip='Search target! Switch to 1s for this beat.'
 else if(f.left>w.limit)tip='Overflow predicted. Add capacity before the next beat.'
 else if(f.remaining<0)tip='Insufficient credits. Reduce the node count.'
 else if(f.remaining<7-w.beat)tip+=' Too few credits for later beats.'
 else if(w.beat===7&&f.left)tip='Increase capacity to empty the queue before docking.'
 note(tip,(f.need&&w.refresh!==1)||f.left>w.limit||f.remaining<7-w.beat?'issue':'')
}
function tune(delta,n){if(!w||passed||w.error)return;w.nodes=Math.min(4,Math.max(1,w.nodes+delta));if(n)w.refresh=n;renderWave()}
function pauseWave(){clearInterval(timer);timer=null;if(w?.running){w.running=false;renderWave()}}
function stepWave(){pauseWave();tick()}
function tick(){
 if(!w||passed||w.error)return
 advance(w)
 if(w.error){pauseWave();renderWave();beep(false);flash=performance.now();note(w.error+(runMode?' Run ended at '+score+' points.':''),'issue');return}
 if(w.beat===8){
 pauseWave()
 if(runMode){score+=w.sent+25*(w.budget-w.spent);high=Math.max(high,score);save('best',high)}
 win();return
 }
 $('test').classList.remove('counting')
 void $('test').offsetWidth
 renderWave()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseWave()})
function fail(s,i=-1){attempts++;issue=i;render();flash=performance.now();beep(false);note(s,'issue')}
function test(){
 if(passed){next();return}
 if(w){
 if(w.error){if(runMode)arcade();else start(level);return}
 if(w.running){pauseWave();return}
 w.running=true;renderWave();timer=setInterval(tick,3000);return
 }
 if(level<3&&slots.includes(-1)){focus=slots.indexOf(-1);fail('Add a component at <b>'+site(focus)+'</b> before testing.',focus);return}
 if(level===0){
 let n=slots.findIndex((s,i)=>s!==i)
 if(n>=0){focus=n;fail(['0 collected. The lighthouse needs a host collector.','120 collected, 0 indexed. This site needs a search engine.','120 indexed, 0 displayed. The crew needs a dashboard UI.'][n]+' '+products[slots[n]]+' · '+desc[slots[n]],n);return}
 }else if(level===1&&slots[3]!==4){focus=3;fail('Logs still arrive, but 0 agents can check in. '+(slots[3]===2?'Fleet in Kibana edits policies. Which service delivers them?':'Use the service that handles enrollment and policy delivery.'),3);return}
 else if(level===2&&slots[3]!==3){focus=3;fail('40 agents check in, but Pier 7 delivers 0 events. '+(slots[3]===4?'Fleet Server is on the control path.':'The relay needs an input for Agent and an output for Elasticsearch.'),3);return}
 else if(level===3&&lookback!==50){fail(lookback<50?'The first storm event is outside the window. Count back from 10:00 to 09:10.':'All 120 events are visible. Narrow the window to the first event at 09:10.');return}
 else if(level===4){
 let k=[2,3,0,1].findIndex((v,i)=>v!==choice[i])
 if(k!==-1){fail(['Filter raw events by log.level before counting them.','Group the filtered rows by pier and calculate the count before sorting.','Sort all groups before taking the first result.','Return only the first row of the sorted table.'][k]);return}
 }else if(level===5){
 if(rep.includes(-1)){fail(rep[0]===-1?'A went dark. No active copy of shard 0 survived. Power restored. Place R0 on B or C.':'Shard 0 survived, but shard 1 still needs its own replica.');return}
 if(!rep.includes(2)){fail('Both shard groups survived. Move one replica to C to meet the load balancing goal.');return}
 }
 win()
}
function nextLabel(){return runMode?'Next voyage':level===8?'View results':'Next mission'}
function next(){if(runMode){round++;start(6,true)}else if(level===8)finish();else start(level+1)}
function win(){
 let fresh=!runMode&&progress===level
 if(fresh){progress++;save('done',progress)}
 passed=true;focus=-1;issue=-1;render();beep()
 let m=missions[level],proof=w?w.sent+' delivered · '+w.spent+'/'+w.budget+' credits spent':m.proof
 let explain=runMode?'Voyage '+round+' complete. '+w.sent+' points for events and '+(w.budget-w.spent)*25+' for spare credits. Best run · '+high:m.take
 note(proof,'pass')
 let recap=w?'<details><summary>Review each beat</summary><table><tr><th>Beat</th><th>Nodes</th><th>Refresh</th><th>In</th><th>Out</th><th>Queue</th></tr>'+w.history.map((h,i)=>'<tr><td>'+(i+1)+'</td><td>'+h.nodes+'</td><td>'+h.refresh+'s</td><td>'+h.load+'</td><td>'+h.sent+'</td><td>'+h.left+'</td></tr>').join('')+'</table></details>':''
 modal(runMode?'Safe passage':'Mission complete','<div class="reward row">'+icon(7,42)+(fresh?'+100 XP':runMode?score+' points':'Replay complete')+'</div><div class="log">'+proof+'</div><p class="lesson">'+explain+'</p>'+recap+'<div class="guidebtn">'+link(runMode?7:docs[level],'Read the Elastic documentation')+'</div><div id="quiz"></div><button class="primary" onclick="next()">'+nextLabel()+'</button>')
 if(!runMode)quiz()
 burst(50,18,true)
}
function quiz(ans=-1){
 const [q,answers,correct,why]=quizzes[level]
 if(ans===correct){bonus|=1<<level;save('bonus',bonus);rank();beep()}
 let earned=(bonus>>level)&1
 $('quiz').innerHTML='<div class="eyebrow">'+(earned?'★ Radio star · 25 XP':'Optional radio call · +25 XP')+'</div><b>'+q+'</b>'+(earned?'<p class="good">'+answers[correct]+'. '+why+'</p>'+(typeof proofBox==='function'?proofBox(sideProof.quizzes[level][1],'https://www.elastic.co/docs/'+sideProof.quizzes[level][0]):''):'<div class="row">'+answers.map((v,i)=>'<button onclick="quiz('+i+')">'+v+'</button>').join('')+'</div>'+(ans>=0?'<p>'+why+' Try again.</p>':''))
}
function finish(){modal('Harbor Architect','<div class="reward row">'+icon(5,58)+xp()+' XP · 9/9 missions</div><p>All ships are home. You rebuilt the data path, investigated a storm and kept the harbor online.</p><br><p>Radio stars · '+((xp()-900)/25)+' / 9. Replay any mission to earn missed stars.</p><br>'+link(5,'Try ES|QL with real sample data')+'<button class="primary" onclick="arcade()">Enter Storm Run</button>')}
function burst(x,y,big){
 let parent=big?$('modal'):$('fx')
 for(let i=0;i<(big?32:9);i++){
 let e=document.createElement('i');e.className='spark';e.style.cssText='left:'+x+'%;top:'+y+'%;background:'+['#ffe589','#76fbd5','#ff9870','#b4abff'][i%4]+';--x:'+(Math.random()-.5)*(big?440:115)+'px;--y:'+(big?Math.random()*350:Math.random()*-90)+'px'
 parent.appendChild(e);setTimeout(()=>e.remove(),1050)
 }
}
let drag=null,ghost=null
$('cards').addEventListener('pointerdown',e=>{
 const b=e.target.closest('[data-drag]');if(!b||passed||e.button!==0)return
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,card:b,n:Number(b.dataset.drag)}
 b.setPointerCapture(e.pointerId)
})
function dropTarget(x,y){
 let el=document.elementFromPoint(x,y)?.closest('[data-drop]')
 if(el)return el
 let b=$('scene').getBoundingClientRect(),u=(x-b.left)/b.width,v=(y-b.top)/b.height
 if(u<0||u>1||v<0.2||v>1)return null
 let i=level===1||level===2?3:Math.min(2,Math.floor(u*3))
 if(i===3&&(v<.55||u>.55))return null
 return $('pins').querySelector('[data-drop="'+i+'"]')
}
document.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 if(!ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return
 if(!ghost){ghost=document.createElement('div');ghost.className='ghost';ghost.textContent=level===5?'R'+drag.n:products[drag.n];document.body.appendChild(ghost)}
 ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'
 document.querySelector('.hovering')?.classList.remove('hovering');dropTarget(e.clientX,e.clientY)?.classList.add('hovering')
})
function endDrag(e){
 if(!drag||e.pointerId!==drag.id)return
 if(ghost){
 let t=dropTarget(e.clientX,e.clientY)
 ghost.remove();ghost=null;stamp=performance.now()
 document.querySelector('.hovering')?.classList.remove('hovering')
 if(e.type==='pointerup'&&t){let i=Number(t.dataset.drop);if(level===5)place(i,drag.n);else pick(drag.n,i)}
 }
 drag=null
}
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag)
$('cards').addEventListener('click',e=>{if(stamp&&performance.now()-stamp<100&&e.detail){e.preventDefault();e.stopPropagation()}},true)
start(Math.min(8,progress));requestAnimationFrame(animate)
