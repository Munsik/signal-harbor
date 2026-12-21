// The campaign is shared across the island stations, sea patrol and the grid finale.
// Each new question carries the reference shown in the radio log after the run.
const fieldType='reference/elasticsearch/mapping-reference/field-data-types'
const esCommand='reference/query-languages/esql/commands/'
const processor='reference/ingest-processor/'
const patrolQuestions=[
 ['Which field type keeps the buoy ID B-17 in one piece?','keyword','text','integer','A keyword keeps the entire ID as a single value by default.',fieldType],
 ['Which field type lets us search a report for individual words?','text','keyword','boolean','A text field is analyzed into searchable terms.',fieldType],
 ['Which field type should we use to filter timestamps by date?','date','keyword','boolean','A date field supports time comparisons and date math.',fieldType],
 ['Which processor splits “east 93 HOT” using a fixed pattern?','dissect','lowercase','convert','Dissect captures named fields using a pattern and delimiters.',processor+'dissect-processor'],
 ['Which processor turns the string “93” into an integer?','convert','rename','lowercase','Use convert with type integer to change the value from a string to a number.',processor+'convert-processor'],
 ['Which processor changes both EAST and East to east?','lowercase','dissect','convert','Lowercase normalizes the label before Elasticsearch indexes it.',processor+'lowercase-processor'],
 ['Which filter keeps temperatures t of 70 or higher?','WHERE t >= 70','WHERE t > 70','WHERE t < 70','The >= operator includes the threshold. WHERE keeps rows that match.',esCommand+'where'],
 ['What goes after STATS n = COUNT(*) to count events per zone?','BY zone','BY n','LIMIT 3','BY zone forms one group for each zone before computing the count.',esCommand+'stats-by'],
 ['How do we put the zone with the highest count n first?','SORT n DESC','SORT n ASC','SORT zone ASC','Descending numeric order puts the largest count first.',esCommand+'sort'],
 ['Which query finds an exact ID in a keyword field?','term','match_all','exists','A term query looks for the exact value. An exists query checks whether the field has an indexed value.','reference/query-languages/query-dsl/query-dsl-term-query'],
 ['Which query analyzes the search terms for a text field?','match','term','exists','Match analyzes the input when searching a text field. Term searches an indexed term directly.','reference/query-languages/query-dsl/query-dsl-match-query'],
 ['Which field can we use to group reports by full port name?','port.keyword','report (text)','wind (float)','The keyword subfield represents the whole port name for aggregation.','reference/elasticsearch/mapping-reference/keyword'],
 ['Which service delivers the new policy when an agent checks in?','Fleet Server','Logstash','Discover','Fleet Server delivers policy changes when agents check in.','reference/fleet/fleet-server'],
 ['What can relay events from Elastic Agent to Elasticsearch?','Logstash','Kibana','Discover','A Logstash relay can bridge networks for Agent event traffic.',refs[3]],
 ['With a direct Elasticsearch output, where do the logs go?','Elasticsearch','Fleet Server','Kibana','The output sends event data to Elasticsearch. Fleet Server manages check-ins.',refs[1]],
 ['Ports are sorted by damage, worst first. How do we keep just the first row?','LIMIT 1','LIMIT 0','KEEP port','LIMIT 1 keeps one row. KEEP selects columns.',esCommand+'limit'],
 ['Which command filters out cooler readings before STATS?','WHERE','SORT','KEEP','WHERE filters the incoming rows before STATS groups and counts them.',esCommand+'where'],
 ['A primary shard is unassigned. What color is the cluster status?','Red','Yellow','Green','Red indicates at least one unassigned primary. If only replicas are missing, the status is yellow.',refs[6]]
]
for(const [q,a,b,d,why,url] of patrolQuestions){
 if(!refs.includes(url))refs.push(url)
 calls.push([q,a,b,d,why,refs.indexOf(url)])
}
const patrolBadges=['Lifeline','Silver star','Relay pin','Ice compass','Ember seal','Neon chart','Fog lens','Reef key','Sun crown']
const specialties=[
 ['Orca','Hull guard','Absorb the first impact on each crossing.','#ec654f'],
 ['Kestrel','Turbo drive','Recharge Boost two seconds faster.','#3fd9e4'],
 ['Otter','Long line','Reach rafts 0.65 sailing seconds earlier.','#c18aff']
]

const jobs=[
 ['Icebound','Glacier Sound','The ice shelf has split. Bring home the stranded crew and steer through a gold ring to recover the chart.','ring',1,3,2],
 ['Ashfall','Caldera Bay','The observatory is cut off. Sail into two supply crates before the ash buries the pier.','crate',2,3,2],
 ['City Surge','Neon Delta','A flood is rushing through the city. Break through at least one wall of water with Boost.','wall',1,4,2],
 ['Ghost Fleet','Mist Narrows','A convoy has disappeared into the mist. Recover both navigation rings and search the reports.','ring',2,4,3],
 ['Reef Relay','Coral Atoll','The relay is drifting. Secure two crates and get every signal through the reef.','crate',2,4,3],
 ['Daybreak','Crown Strait','Escort the last ferry. Recover the crate, cross the ring and boost through the wave wall. Every link counts.','mix',3,5,3]
]
const patrolExtra={crate:'Crates',ring:'Rings',wall:'Walls',mix:'Crate + ring + wall'}
for(let i=0;i<jobs.length;i++){
 let [name,place,intro,job,quota,goal,fix]=jobs[i],q=9+i*3
 let [a,b,d]=[[1,0,2],[0,2,1],[2,1,0],[2,0,1],[1,2,0],[0,1,2]][i]
 let [u,v,w]=job==='mix'?['crate','ring','wall']:[job,job,job]
 courses.push({name,place,intro,job,quota,goal,fix,drain:1.87+i*.087,speed:82+i*5,end:60,events:[
  [3,'raft',a],[5.6,'reef',a,b],[8,u,d],[16,'gate',q],
  [18.5,'raft',b],[21,'cell',d],[23.5,v,a],[26,'reef',b,d],[28.5,'raft',d],[36.5,'gate',q+1],
  [39,'raft',d],[41,'reef',d,a],[43,'cell',b],[45.5,w,b],[47.5,'raft',a],[49.2,'raft',b],[57.5,'gate',q+2]
 ]})
}
const ranks=['Cadet','Deckhand','Navigator','First Officer','Commander','Harbor Captain']
function career(fieldMask=read('fieldDone',31),starMask=read('fieldStars',31),sea=unlocked,boss=read('blackout',9999)){
 const bits=m=>m.toString(2).split('1').length-1
 const shore=bits(fieldMask),clears=shore+sea+(boss?1:0),medals=bits(starMask)+bits(read('medals',511))
 let level=[0,2,5,8,12,15].filter(n=>n<=clears).length-1
 return {shore,sea,clears,medals,boss:!!boss,title:ranks[level],level,exp:clears*100+medals*25,won:clears===15}
}
function pilotId(){return read('specialist',2)}
function jobName(s){return patrolExtra[s.job]||''}
function jobLabel(g){return g.spec.job?jobName(g.spec)+' '+g.extra+'/'+g.spec.quota:''}
function extraEvent(e){return e.type==='ring'||e.type==='crate'||e.type==='wall'}
function newPilot(g){
 g.pilot=pilotId()
 g.shield=g.pilot===0
 g.reload=g.pilot===1?6:8
 g.reach=g.pilot===2?2.5:1.85
 g.extra=0
 const m=career()
 g.rank=m.level
 if(g.rank>=1)g.gap+=6
 if(g.rank>=2)g.reload-=.5
 if(g.rank>=3)g.reach+=.25
 if(g.rank>=4)g.reserve=1
 g.gilded=m.won
 return g
}
function badgeSave(){
 const p=career();if(!p.won)return
 const sheet=document.createElement('canvas');sheet.width=1200;sheet.height=700
 const pen=sheet.getContext('2d')
 const gradient=pen.createLinearGradient(0,0,1000,700)
 gradient.addColorStop(0,'#193b62');gradient.addColorStop(1,'#071426')
 pen.fillStyle=gradient;pen.fillRect(0,0,1200,700)
 pen.strokeStyle='#ffcb6b';pen.lineWidth=4;pen.strokeRect(20,20,1160,660)
 pen.lineWidth=1;pen.strokeRect(30,30,1140,640)
 pen.textAlign='center'
 const print=(s,y,size,color)=>{pen.fillStyle=color;pen.font='bold '+size+'px sans-serif';pen.fillText(s,600,y)}
 print('S I G N A L   H A R B O R    /    C O A S T   P A T R O L',112,24,'#75efdb')
 const prev=c;c=pen;pen.save();pen.translate(603,234);pen.scale(2.08,2.08)
 cutter(0,0,1.45,{gilded:true,pilot:pilotId(),rank:5})
 pen.restore();c=prev
 print('★                 ★',206,52,'#ffce6a')
 print('Harbor Captain',329,104,'#fff5db')
 print('Call sign  ·  '+specialties[pilotId()][0],402,36,'#79efdb')
 print('5 islands   /   9 sea rescues   /   Blackout cleared',484,32,'#fff5db')
 print(p.exp+' XP    •    '+p.medals+' / 14 bonus stars    •    Golden cutter unlocked',547,24,'#ffce6a')
 print('Unofficial game achievement. No professional certification is implied.',630,19,'#c1ddec')
 const img=new Image();img.alt='Harbor Captain badge for '+specialties[pilotId()][0];img.className='souvenir'
 const a=document.createElement('a');a.download='Signal-Harbor-Captain.png';a.textContent=T('Download PNG','PNG로 저장');a.className='primary downloadBadge'
 const host=$('content')
 const help=document.createElement('p');help.textContent=T('On mobile, you can also touch and hold the image to save it.','휴대폰에서는 이미지를 길게 눌러 저장할 수도 있어요.')
 const back=document.createElement('button');back.textContent=T('Back to rewards','보상으로 돌아가기')
 const previous=Array.from(host.childNodes)
 back.onclick=()=>{host.replaceChildren(...previous);$('heading').textContent=previousTitle;$('modal').scrollTop=0}
 const previousTitle=$('heading').textContent
 $('heading').textContent=T('Captain badge','선장 배지')
 img.src=sheet.toDataURL('image/png')
 a.href=img.src
 host.replaceChildren(img,help,a,back);$('modal').scrollTop=0
 sheet.toBlob(blob=>{
  if(!blob||!host.contains(a))return
  const href=URL.createObjectURL(blob)
  a.href=href
  const release=()=>URL.revokeObjectURL(href)
  $('modal').addEventListener('close',release,{once:true})
 },'image/png')
}
// Shift the obstacles between patrols as the player crosses into a new biome.
for(let i=3;i<courses.length;i++){
 const spec=courses[i]
 const routes=[
 [[6,'cell',1],[20.5,'reef',1],[42,'reef',0]],
 [[6,'reef',1],[20.5,'cell',0],[41,'cell',1]],
 [[6,'reef',2,1],[21,'reef',0,1],[41,'reef',1,2]],
 [[6,'cell',0],[21,'reef',2,0],[41,'reef',0,1]],
 [[6,'reef',1,2],[21,'reef',0,2],[41,'cell',2]],
 [[6,'reef',1,0],[21,'reef',0,2],[41,'reef',1,2]]
 ][i-3]
 spec.events=spec.events.filter(([at])=>![5.6,21,41].includes(at)).concat(routes).sort((a,b)=>a[0]-b[0])
}
function roster(){
 const m=career(),active=pilotId()
 const next=[2,5,8,12,15][m.level]
 modal(m.won?'Captain’s log':'Ranger log',`<div class="logbook">
 <div class="royal"><div class="mono">${T('Missions complete','완료한 임무')} · ${m.clears} / 15</div><h2>${m.title}</h2>
 <div class="xpRail"><div style="width:${m.clears/15*100}%"></div></div>
 <p>${m.exp} XP · ${T('Stars','별')} ${m.medals} / 14</p>
 <small>${m.won?'Golden cutter equipped on every patrol.':T((next-m.clears)+' more '+(next-m.clears===1?'mission':'missions')+' until you make '+ranks[m.level+1]+'.','임무를 '+(next-m.clears)+'개 더 마치면 '+ranks[m.level+1]+' 계급으로 진급합니다.')}</small></div>
 ${m.won?captainSummary()+'<button onclick="badgeSave()" class="primary">Make captain certificate</button>':'<button class="flat" onclick="callLog()">'+T('Call log','무전 도감')+' · '+bookStats().solved+' / '+callCount+'</button>'}
 <div class="bar"><b>Choose a call sign</b><span class="minor">Special skill</span></div>
 ${specialties.map(([name,title,desc,color],i)=>`<button class="persona ${active===i?'chosen':''}" style="--paint:${color}" aria-pressed="${i===active}" onclick="choosePilot(${i})"><i>${name.slice(0,1)}</i><span><b>${name} · ${ko?['보호막','고속 충전','긴 구조줄'][i]:title}</b><small>${desc}</small></span></button>`).join('')}
 <details><summary>Rank upgrades · ${m.level}/5</summary>
 ${['Start each patrol 6 m farther from the wave.','Boost recharges 0.5 seconds faster.','Extend winch range by 0.25 seconds.','Use an emergency battery once below 20 m.','Fly the crown flag on a gold cutter.'].map((line,i)=>`<p><b>${m.level>i?'✓ ':''}${ranks[i+1]} · ${T([2,5,8,12,15][i]+' missions','임무 '+[2,5,8,12,15][i]+'개 완료')}</b><br>${line}</p>`).join('')}</details>
 ${watchLog()}<div class="bar"><b>Rescue patches</b><span class="minor">${m.sea}/9</span></div>
 <div class="badges">${patrolBadges.map((name,i)=>`<div class="${i<m.sea?'earned':''}"><b>${read('medals',511)>>i&1?'★':i<m.sea?'✓':i+1}</b>${name}</div>`).join('')}</div>
 <p class="minor">Clear five islands, nine patrols and Blackout to earn your gold cutter and captain badge. Each clear grants 100 XP. Bonus stars add 25 XP once. Your log stays in this browser.</p>
 <button onclick="$('modal').close()">Back</button></div>`)
}
function choosePilot(i){
 save('specialist',i);$('modal').close();chime('cell')
 if(window.atSea)launchMenu(ride.index,false,ride.replay)

}
