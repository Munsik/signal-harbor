// Drawing and screens for pearls, passengers, the boatyard and the kraken.
audioPhrases.fever=[523,659,784,1047,784,1047,1319,1568]
const yard={
 paint:[['Default','기본 색',0],['Coral','산호',60,'#ff7f9f'],['Mint','민트',60,'#4fd3a4'],['Midnight','한밤',100,'#39406b'],['Bumblebee','꿀벌',160,'#ffcf33'],['Rainbow','무지개',320,'rainbow']],
 wake:[['Foam','물거품',0],['Hearts','하트',80],['Stars','별',120],['Notes','음표',160],['Rainbow','무지개',320]],
 bow:[['Empty','없음',0],['Rubber duck','고무 오리',80],['Snowman','눈사람',120],['Cat','고양이',160],['Penguin','펭귄',160],['Baby kraken','아기 크라켄',0]]
}
const yardTitles={paint:['Paint','선체 색'],wake:['Wake','물결'],bow:['Mascot','뱃머리 마스코트']}
const owns=(kind,i)=>kind==='bow'&&i===5?deck().krakens>0:!yard[kind][i][2]||!!deck().own[kind+i]
const pixelHeart='.x.x./xxxxx/xxxxx/.xxx./..x..',pixelStar='..x../.xxx./xxxxx/.xxx./.x.x.',pixelNote='..xx/..xx/..x./xxx./xxx.'
const rainbowInk=n=>'hsl('+Math.floor(n%360)+' 90% 66%)'

const plainCutter=cutter
cutter=function(x,y,t,g){
 const d=deck(),keep=specialties[g.pilot][3],paint=yard.paint[d.paint]?.[3]
 if(d.wake)for(let i=0;i<20;i++){
  const age=(i*.243+t*.55)%1,X=x-34-age*98,Y=y-1+(i%2?-1:1)*age*(8+i%9)+Math.sin(i+t*4)*3
  if(d.wake===4)for(let j=0;j<5;j++)rect(x-34-i*5,y-7+j*3+Math.sin(i*.5+t*7)*3,6,3,rainbowInk(j*62))
  else if(age<.9)sprite([,pixelHeart,pixelStar,pixelNote][d.wake],X,Y-3,{x:[,['#ff7da8','#ffc2d6'],['#ffd75e','#fff4b8'],['#8df8dc','#d3b8ff']][d.wake][i%2]})
 }
 if(paint)specialties[g.pilot][3]=paint==='rainbow'?rainbowInk(t*90):paint
 plainCutter(x,y,t,paint&&g.gilded?Object.create(g,{gilded:{value:false}}):g)
 specialties[g.pilot][3]=keep
 if(g.hurt&&Math.floor(t*12)%2)return
 if(d.paint===4)for(let i=0;i<5;i++)rect(x-24+i*10,y-6,5,4,'#2a2230')
 // Everyone rescued on this trip rides along.
 ;(g.fun?.aboard||[]).slice(-5).forEach((id,i)=>{
  const k=passengers.find(p=>p[0]===id)[6],X=x-13+i*6,Y=y-13-Math.max(0,Math.sin(t*6+i*1.3))*2
  rect(X-1,Y-1,6,6,ink)
  if(k.kind&&k.kind!=='server'){rect(X,Y,4,5,{cat:'#f7f1e6',penguin:'#1b2740',ghost:'#eef4ff',astronaut:'#eef1f7'}[k.kind]);rect(X+1,Y+2,1,1,k.kind==='penguin'?white:ink);rect(X+3,Y+2,1,1,k.kind==='penguin'?white:ink)}
  else{rect(X,Y,4,4,'#ffc49a');rect(X,Y-1,4,2,k.hair||k.hatColor||(k.hat==='chef'?white:'#2a2430'));rect(X,Y+4,4,1,k.shirt||'#8fa3c0')}
 })
 bowBuddy(d.bow,x+30,y-10+Math.sin(t*5),t)
}
function bowBuddy(n,x,y,t){
 if(n===1){box(x-4,y-3,8,4,'#ffd23e');box(x+1,y-8,5,5,'#ffd23e');rect(x+3,y-7,1,1,ink);rect(x+6,y-6,3,2,'#ff8a3c')}
 if(n===2){box(x-4,y-5,8,6,'#f4faff');box(x-3,y-10,6,5,'#f4faff');rect(x-1,y-9,1,1,ink);rect(x+2,y-9,1,1,ink);rect(x+1,y-8,4,1,'#ff8a3c');rect(x-3,y-5,6,1,red);rect(x-3,y-13,6,3,ink)}
 if(n===3){box(x-4,y-4,8,5,'#e79a4a');box(x-1,y-9,7,5,'#e79a4a');rect(x-1,y-11,2,2,'#e79a4a');rect(x+4,y-11,2,2,'#e79a4a');rect(x+1,y-7,1,1,ink);rect(x+4,y-7,1,1,ink);line(x-5,y-3,x-7,y-8+Math.sin(t*4)*2,'#e79a4a',2)}
 if(n===4){box(x-3,y-9,7,10,'#1b2740');rect(x-1,y-5,4,6,white);rect(x,y-7,1,1,white);rect(x+3,y-7,1,1,white);rect(x+2,y-6,3,1,'#ff9a3c')}
 if(n===5){ell(x,y-6,5,5,'#c065d8');for(let i=0;i<4;i++)rect(x-5+i*3,y-1+Math.sin(t*6+i),2,3,'#c065d8');rect(x-2,y-7,2,2,white);rect(x+2,y-7,2,2,white);rect(x-1,y-6,1,1,ink);rect(x+3,y-6,1,1,ink)}
}
function pearlAt(x,y,p){
 const big=p.v>1,r=big?6:3
 if(big||p.gold)glow(x,y,big?18:10,big?'#fff2b8aa':'#ffdc6a80')
 ell(x,y,r+1,r+1,'#17406a');ell(x,y,r,r,p.gold?'#ffd45e':'#ffe9f2');rect(x-r/2,y-r/2-1,big?3:2,big?3:2,'#ffffff')
}
const calmScene=watchScene
watchScene=function(g,t){
 calmScene(g,t)
 if(g.state!=='sailing'&&g.state!=='paused')return
 const f=funOf(g)
 if(f.hot>0){
  rect(0,0,W,H,'#ffb0371c')
  if(!still.matches)for(let i=0;i<26;i++)rect(500-((i*61+t*420)%540),100+i*41%180,20+i%18,1,i%2?'#ffe48bb0':'#ff9fd0a0')
 }
 krakenBody(g,t)
 for(const p of f.pearls){
  if(p.done)continue
  const left=p.at-g.t,x=bowX+left*g.spec.speed
  if(x>496)continue
  const pull=f.hot>0?clamp(1-left/.55,0,1):0
  pearlAt(x,laneY(p.lane+(g.y-p.lane)*pull)-2+Math.sin(t*4+p.at*3)*2,f.hot>0?{...p,gold:true}:p)
 }
}
// Tentacles strike where the boat is. They are not scenery that drifts in from the right.
const calmOcean=drawOcean
drawOcean=function(g,t){
 const all=g.events
 g.arms=all.filter(e=>e.tentacle);g.events=g.arms.length?all.filter(e=>!e.tentacle):all
 try{calmOcean(g,t)}finally{g.events=all}
}
const calmTackle=drawTackle
drawTackle=function(g,t){
 for(const e of g.arms||[])arm(g,e,t)
 calmTackle(g,t)
}
function krakenBody(g,t){
 const k=g.krakens?.find(k=>k.up&&(!k.over||g.t-k.over<1.5))
 if(!k)return
 const rise=k.over?1-clamp((g.t-k.over-.3)/1.1,0,1):clamp((g.t-k.from)/1.1,0,1)
 const hurt=k.shot!=null&&g.t-k.shot>.3&&g.t-k.shot<.75,x=398+(hurt?Math.sin(t*90)*4:0),y=(g.state==='sailing'&&imminent(g)?84:94)+(1-rise)*62+Math.sin(t*2)*2
 const skin=hurt?'#ffd0ea':'#a63fc0',dark=hurt?'#ff9fcb':'#6c2390'
 c.save();c.beginPath();c.rect(300,30,180,86);c.clip()
 for(let i=0;i<6;i++){
  const X=x+(i-2.5)*24,sway=Math.sin(t*3+i)*5
  for(let j=0;j<16;j++)rect(X+sway*(1-j/16)-3+(i<3?-1:1)*(16-j)*.6,y+24-(16-j)*2.4,6-(15-j)*.22,3,j%4===0?'#ff9fd6':dark)
 }
 ell(x,y-6,31,27,ink);ell(x,y-6,29,25,skin);ell(x-8,y-17,9,6,hurt?white:'#c86be0')
 for(const [a,b] of [[-20,-14],[17,-19],[22,-8]])ell(x+a,y+b,3,2,dark)
 for(const s of [-1,1]){
  ell(x+s*11,y,8,8,ink);ell(x+s*11,y,7,7,white);ell(x+s*11-2,y+1,3,4,k.sunk?red:ink)
  line(x+s*18,y-11,x+s*5,y-7,ink,3)
 }
 rect(x-5,y+11,10,2,ink)
 c.restore()
 for(let i=0;i<14;i++)rect(x-46+i*7,113+Math.sin(t*5+i)*2,6,2,'#d9fbff')
 if(!k.over)for(let i=0;i<krakenHealth;i++)sprite(pixelHeart,x-60,y-20+i*8,{x:i<krakenHealth-k.hp?'#40305a':'#ff6d9c'})
 if(k.shot!=null&&g.t-k.shot<.8){
  const u=(g.t-k.shot)/.32
  for(let n=0;n<k.shots;n++){
   const v=u-n*.3
   if(v>0&&v<1){const X=bowX+20+(x-bowX-20)*v,Y=laneY(g.y)-20+(y-laneY(g.y)+20)*v-40*Math.sin(v*Math.PI);glow(X,Y,14,'#ffb84caa');ell(X,Y,4,4,ink);ell(X-1,Y-1,1,1,white)}
  }
  if(u>1)for(let n=0;n<16;n++){const a=n*Math.PI/8,r=(u-1)*32;rect(x+Math.cos(a)*r,y-4+Math.sin(a)*r,4,4,n%2?'#ffdf80':'#ff8f5c')}
 }
}
function arm(g,e,t){
 const left=e.at-g.t
 if(left>1.75||left<-.5)return
 for(const lane of [e.lane,e.other]){
  if(lane==null)continue
  const x=bowX+8,y=laneY(lane)
  if(left>.16){
   const u=1-left/1.75,w=14+u*22
   ell(x,y+2,w,7,Math.sin(t*(12+u*20))>0?'#ff5a5a70':'#3a0f5080')
   c.lineWidth=2;c.strokeStyle='#ff8a7a';c.beginPath();c.ellipse(x,y+2,w,8,0,0,Math.PI*2);c.stroke()
   for(let i=0;i<6;i++)rect(x-w+((i*17+t*30)%(w*2)),y-2-((i*7+t*26)%12),2,2,'#e6fbff')
   rect(x-2,y-27,4,11,'#ffdf6a');rect(x-2,y-13,4,4,'#ffdf6a')
  }else{
   const u=left>0?1-left/.16:1-clamp((-left-.12)/.38,0,1),h=74*u
   for(let j=0;j<h;j+=2){const w=5+j*.1,X=x+18+Math.sin(j*.07+t*5)*6*(1-u*.5);rect(X-w-1,y+4-j,w*2+2,3,ink);rect(X-w,y+4-j,w*2,2,'#a63fc0');if(j%10===0)rect(X-w,y+4-j,4,3,'#ff9fd6')}
   for(let i=0;i<10;i++)rect(x+i*4,y+3-Math.abs(Math.sin(i*2+t*9))*12*u,3,3,'#d9fbff')
  }
 }
}

// ---- On-screen layer while sailing ----
const calmEvent=eventAtSea
eventAtSea=function(kind,e){
 if(kind==='cue'&&e.tentacle){marineFX('spray');tell(T('A tentacle is about to strike! Leave the marked lane.','촉수가 내리쳐요! 표시된 항로에서 벗어나세요.'));return}
 calmEvent(kind,e)
 if(kind==='cue'&&e.cannon)tell(T('Grab the battery to fire the cannon at the kraken.','배터리를 먹으면 크라켄에게 대포를 쏴요.'))
 if(kind==='cue'&&e.type==='gate'&&ride.krakens?.some(k=>k.up&&!k.over))tell(T('A right answer fires two shots at the kraken!','정답을 맞히면 크라켄에게 대포 두 발이 나가요!'))
 if(e)funEvent(kind,e,ride)
}
let shoutTimer=0
function showPassenger(g,{p,isNew,gift}){
 const box=$('shout');if(!box)return
 box.className='tier'+p[1];placeShout(g)
 box.innerHTML='<img alt="" src="'+passengerFace(p[0])+'"><div><b>'+passengerName(p)+(isNew?' <em>'+(p[1]?T(...tierNames[p[1]])+' · ':'')+'NEW ●+'+gift+'</em>':'')+'</b><span>'+passengerLine(p)+'</span></div>'
 box.hidden=false;clearTimeout(shoutTimer);shoutTimer=setTimeout(()=>{box.hidden=true},3000)
 if(isNew&&p[1]){g.shine=1.4;chime('gate')}
}
function placeShout(g){
 const box=$('shout')
 box.style.top=laneY(g.y)/H*100+'%';box.classList.toggle('below',g.y<.6)
}
function clearFunHud(){for(const id of ['funHud','shout'])$(id)?.remove();$('race').classList.remove('feverOn');clearTimeout(shoutTimer)}
const calmRace=beginRace
beginRace=function(lane=1){
 const ready=ride.state==='ready'
 calmRace(lane)
 if(!ready||ride.state!=='sailing')return
 clearFunHud()
 $('seaSurface').insertAdjacentHTML('beforeend','<div id="funHud" aria-hidden="true"><span><i class="pearl"></i><b id="pearlCount">0</b></span><div id="feverBar"><i></i><em>'+T('FEVER','피버')+'</em></div></div><div id="shout" role="status" hidden></div>')
}
const calmRender=renderSail
renderSail=function(force){
 calmRender(force)
 const g=ride
 if(g.state!=='sailing'||!$('funHud'))return
 const f=funOf(g),hot=f.hot>0
 if($('pearlCount').textContent!==String(f.got))$('pearlCount').textContent=f.got
 $('feverBar').firstChild.style.width=(hot?f.hot/feverLength*100:f.charge)+'%'
 $('race').classList.toggle('feverOn',hot)
 if(imminent(g))$('shout').hidden=true
 else if(!$('shout').hidden)placeShout(g)
}
// The alert strip names a reef or a battery by its lane. In a kraken fight they need their own words.
const calmText=localText
localText=function(x){
 const next=/^(Avoid reef|Boost cell)/.test(x)&&ride?.krakens?ride.events.find(e=>!e.done&&e.type!=='gate'):null
 if(next?.tentacle)x=x.replace('Avoid reef',T('Tentacle! Leave','촉수 공격! 피하세요'))
 if(next?.cannon)x=x.replace('Boost cell',T('Load the cannon','대포 장전'))
 return calmText(x)
}
const calmScore=underscore
underscore=function(g){
 const beat=g.nextBeat
 calmScore(g)
 if(g.nextBeat!==beat&&funOf(g).hot>0)g.nextBeat=g.t+.13
}
const calmMenu=launchMenu
launchMenu=function(...args){clearFunHud();storeDeck();return calmMenu(...args)}
const calmHold=holdSea
holdSea=function(){storeDeck();return calmHold()}
const calmReport=portReport
portReport=function(){
 const g=ride,f=funOf(g)
 clearFunHud();storeDeck();calmReport()
 const extras=[f.near?T('Close calls ','아슬아슬 회피 ')+f.near:'',f.fevers?T('Fevers ','피버 ')+f.fevers:'',f.sunk?T('Krakens beaten ','크라켄 격파 ')+f.sunk:''].filter(Boolean)
 const faces=[...new Set(f.aboard)].slice(-7).map(id=>'<img alt="'+escText(passengerName(passengers.find(p=>p[0]===id)))+'" title="'+escText(passengerName(passengers.find(p=>p[0]===id)))+'" src="'+passengerFace(id)+'">').join('')
 $('stats')?.insertAdjacentHTML('afterend','<div class="loot"><div class="lootLine"><b><i class="pearl"></i> +'+f.got+'</b><span>'+extras.join(' · ')+'</span></div>'+(faces?'<div class="faces">'+faces+(f.fresh?'<span>NEW '+f.fresh+'</span>':'')+'</div>':'')+yardButtons()+'</div>')
}
function yardButtons(){
 return '<div class="yardRow"><button class="flat" onclick="boatyard()">'+T('Boatyard','배 꾸미기')+' · <i class="pearl"></i> '+deck().pearls+'</button><button class="flat" onclick="passengerBook()">'+T('Passengers ','승객 도감 ')+metCount()+' / '+passengers.length+'</button></div>'
}
const calmBrief=briefStage
briefStage=function(i){
 calmBrief(i)
 $('radio').querySelector('.readyActions')?.insertAdjacentHTML('beforeend',yardButtons())
}
const calmEndless=startEndless
startEndless=function(){
 calmEndless()
 if(ride.endless&&ride.state==='ready')$('radio').querySelector('.requirements')?.insertAdjacentHTML('beforeend','<div>'+T('A kraken attacks every third leg','세 구간마다 크라켄이 덮쳐요')+'</div>')
}
// ---- Boatyard and passenger book ----
function boatyard(note=''){
 const d=deck()
 sheet(T('Boatyard','배 꾸미기'),'<div class="yard"><div class="yardTop"><canvas id="yardBoat" width="190" height="84" aria-hidden="true"></canvas><b><i class="pearl"></i> '+d.pearls+'</b></div><p class="yardNote" role="status">'+(note||T('Collect pearls at sea and spend them here.','바다에서 모은 진주로 배를 꾸미세요.'))+'</p>'+
 Object.keys(yard).map(kind=>'<h3>'+T(...yardTitles[kind])+'</h3><div class="yardItems">'+yard[kind].map((item,i)=>{
  const have=owns(kind,i),on=d[kind]===i,trophy=kind==='bow'&&i===5
  return '<button class="'+(on?'picked':'')+(have?'':' shut')+'" aria-pressed="'+on+'" onclick="yardPick(\''+kind+'\','+i+')">'+(kind==='paint'&&item[3]?'<i class="swatch" style="background:'+(item[3]==='rainbow'?'linear-gradient(90deg,#ff7d7d,#ffd75e,#6ee7a8,#7db4ff,#d08bff)':item[3])+'"></i>':'')+'<span>'+T(item[0],item[1])+'</span><small>'+(on?T('In use','사용 중'):have?T('Use','사용하기'):trophy?T('Beat a kraken','크라켄 격파 보상'):'<i class="pearl"></i> '+item[2])+'</small></button>'
 }).join('')+'</div>').join('')+'</div>')
 previewBoat()
}
function yardPick(kind,i){
 const d=deck(),item=yard[kind][i],name=T(item[0],item[1])
 let note=''
 if(!owns(kind,i)){
  if(kind==='bow'&&i===5){chime('warn');return boatyard(T('Beat the kraken in Open Sea to bring its baby along.','무한 항해에서 크라켄을 이기면 데려올 수 있어요.'))}
  if(d.pearls<item[2]){chime('warn');return boatyard(T((item[2]-d.pearls)+' more pearls for '+name+'.',name+'까지 진주 '+(item[2]-d.pearls)+'개 남았어요.'))}
  d.pearls-=item[2];d.own[kind+i]=1;chime('won');note=T(name+' is yours!',name+' 획득!')
 }else chime('cell')
 d[kind]=i;storeDeck();boatyard(note)
}
function previewBoat(){
 const view=$('yardBoat');if(!view)return
 const pen=view.getContext('2d'),begin=performance.now(),g={boost:0,hurt:0,pilot:pilotId(),rank:0,gilded:career().won,fun:{aboard:[]}}
 const paint=now=>{
  if(!view.isConnected||!$('modal').open)return
  const t=still.matches?1:(now-begin)/1000,prev=c
  c=pen;rect(0,0,190,84,'#1b5f8c');rect(0,0,190,26,'#ff9d76');rect(0,20,190,6,'#ffd181')
  for(let i=0;i<30;i++)rect((i*37+190-(t*30)%190)%190,30+i*17%52,8,1,'#9ee7ff66')
  cutter(122,58+Math.sin(t*3)*2,t,g);c=prev
  if(!still.matches)requestAnimationFrame(paint)
 }
 paint(begin)
}
function passengerBook(){
 const met=deck().met
 sheet(T('Passengers','승객 도감')+' · '+metCount()+' / '+passengers.length,'<p>'+T('Every raft carries someone. Bring them all home.','뗏목마다 다른 사람이 타고 있어요. 모두 만나 보세요.')+'</p><div class="crewBook">'+passengers.map(p=>{
  const n=met[p[0]]
  return '<div class="tier'+p[1]+(n?'':' unmet')+'">'+(n?'<img alt="" src="'+passengerFace(p[0])+'">':'<i>?</i>')+'<div><b>'+(n?passengerName(p):'???')+'</b><small>'+T(...tierNames[p[1]])+(n?' · '+T('met '+n+'×',n+'번 구조'):'')+'</small>'+(n?'<p>'+passengerLine(p)+'</p>':'')+'</div></div>'
 }).join('')+'</div>')
}
const calmHow=how
how=function(){
 calmHow()
 $('content').querySelector('.how>.primary')?.insertAdjacentHTML('beforebegin','<b>'+T('7 · Follow the pearls','7 · 진주를 따라가세요')+'</b><p>'+T('Pearl trails lead to the next raft and around the rocks. Pearls, rescues and right answers fill the fever bar. In a fever, every pearl flies to you, counts double, and rocks can’t stop you. Swerve at the last moment for a close call bonus. Spend pearls at the boatyard. In Open Sea, a kraken attacks every third leg. Batteries fire your cannon once and a right answer fires it twice. Three hits win.','진주를 따라가면 다음 뗏목이 나오고 암초도 피할 수 있어요. 진주를 모으고, 구조하고, 정답을 맞히면 피버 게이지가 차요. 피버 타임에는 진주가 저절로 모이고 2배로 쌓이며 암초도 뚫고 지나가요. 암초를 마지막 순간에 피하면 추가 점수를 받아요. 모은 진주로는 배를 꾸밀 수 있어요. 무한 항해에서는 세 구간마다 크라켄이 나타나요. 배터리를 먹으면 대포가 한 발, 정답을 맞히면 두 발 나가고, 세 발을 맞히면 이겨요.')+'</p>')
}
$('rules').onclick=()=>how()
addEventListener('pagehide',storeDeck)
if(window.atSea&&ride?.state==='ready')briefStage(ride.index)
