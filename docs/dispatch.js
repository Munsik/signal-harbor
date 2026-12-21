// Voice recordings are shipped locally. Web Audio shares the game's unlocked context.
const vhfFiles={},vhfDecoded={}
let vhfSource=null,voiceToken=0,voiceKey='',voiceLevel=0,voiceUntil=0,voiceTimeout,voiceStamp=0,latestLevel=0
const vhfNow=()=>performance.now()/1000
const onAir=()=>!!voiceKey&&vhfNow()<voiceUntil
function loadVoice(k){
 if(!vhfFiles[k])vhfFiles[k]=fetch('radio/'+k+'.mp3').then(r=>{if(!r.ok)throw Error('voice unavailable');return r.arrayBuffer()}).catch(()=>null)
 return vhfFiles[k]
}
for(const intro of ['mayday','night','last'])loadVoice(intro)
function unlockVHF(){
 if(!sound)return
 try{ctx=ctx||new AudioContext();if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})
 const warm=ctx.createBufferSource();warm.buffer=ctx.createBuffer(1,12,ctx.sampleRate);warm.connect(ctx.destination);warm.start()
 }catch{}
}
function resetRadio(){
 haltGuide()
 voiceToken++;clearTimeout(voiceTimeout)
 if(vhfSource){try{vhfSource.stop()}catch{}vhfSource=null}
 voiceKey='';voiceUntil=0;voiceLevel=0
 $('subtitles').hidden=true
 $('broadcast')?.classList.remove('live')
 if($('checkLine'))$('checkLine').textContent=T('Play SOS','구조 요청 듣기')
}
async function say(k,priority=2,force=false,englishOnly=false){
 if(!window.atSea||!radioLines[k])return
 if(!force&&onAir()&&voiceLevel>=priority)return
 resetRadio()
 const myToken=voiceToken,[who,words,len]=radioLines[k]
 voiceKey=k;voiceLevel=priority;voiceStamp=vhfNow();voiceUntil=voiceStamp+len+.12
 $('subtitles').innerHTML='<b>'+who+'</b> '+words;$('subtitles').hidden=false
 $('broadcast')?.classList.add('live')
 if($('checkLine'))$('checkLine').textContent=T('Stop radio','무전 끄기')
 if($('speakerName'))$('speakerName').textContent=who
 if($('liveText'))$('liveText').textContent=words
 voiceTimeout=setTimeout(()=>{if(voiceToken===myToken)resetRadio()},(len+.18)*1000)
 if(!sound)return
 if(!englishOnly&&speakGuide(words,()=>{if(myToken===voiceToken&&sound)say(k,priority,true,true)})){
  clearTimeout(voiceTimeout)
  const sec=Math.min(/^q/.test(k)?7.5:5.7,Math.max(len,words.length*.126+.35))
  voiceUntil=vhfNow()+sec
  if(ride.state==='call'&&k===ride.firstLine)ride.openLength=ride.openTime+sec+.15
  voiceTimeout=setTimeout(()=>{if(voiceToken===myToken)resetRadio()},(sec+.12)*1000)
  return
 }
 try{
 if(!ctx)unlockVHF()
 if(!vhfDecoded[k]){
 const bytes=await loadVoice(k)
 if(!bytes||!ctx)throw Error('no buffer')
 vhfDecoded[k]=await ctx.decodeAudioData(bytes.slice(0))
 }
 if(myToken!==voiceToken||!sound||!window.atSea)return
 const source=ctx.createBufferSource(),mix=ctx.createGain()
 source.buffer=vhfDecoded[k];mix.gain.value=.77;source.connect(mix);mix.connect(ctx.destination)
 source.start();vhfSource=source
 clearTimeout(voiceTimeout)
 voiceUntil=vhfNow()+source.buffer.duration+.08
 voiceTimeout=setTimeout(()=>{if(voiceToken===myToken)resetRadio()},(source.buffer.duration+.12)*1000)
 if(ride.state==='call'&&k===ride.firstLine)ride.openLength=ride.openTime+source.buffer.duration+.22
 }catch{
 // Keep the timed captions if playback fails. Retry the local clip on next use.
 if(!vhfDecoded[k])delete vhfFiles[k]
 }
}
function checkLine(){
 if(onAir()){resetRadio();return}
 if(!sound)$('sound').click()
 unlockVHF();say(ride.watch.voice,9,true)
}
function showRainCall(g){
 g.state='call';g.openTime=0;g.firstLine=g.watch.voice
 g.openLength=radioLines[g.firstLine][2]+.27
 $('rescue').dataset.state='call'
 $('race').className='calling';$('gateLabels').innerHTML=''
 $('cover').innerHTML='<div id="calling"><span class="radioSignal">● CH 16 &nbsp; / &nbsp; '+radioLines[g.firstLine][0]+'</span><strong>MAYDAY</strong><div class="meter">'+Array.from({length:28},(_,i)=>'<i style="--n:'+i+'"></i>').join('')+'</div><button onclick="depart()">Skip call</button></div>'
 $('telemetry').innerHTML=''
 $('radio').innerHTML='<div class="bar"><div class="mono">Incoming call</div><span class="radioSignal">● CH 16</span></div><h1>'+g.spec.place+'</h1><div class="dispatch">'+icon(6,49)+'<div><b>Captain Mira</b><p>We’ve got a distress call. Get ready!</p></div></div><div class="requirements"><div><i class="ring"></i>'+T('Rescue '+g.spec.goal+' people',g.spec.goal+'명 구조')+'</div><div><i class="signalIcon">▥</i>'+T('Radio · '+g.spec.fix+' of 3','무전 3문제 중 '+g.spec.fix+'개')+'</div></div><div class="readyActions"><div class="minor bar">Launching rescue…</div><div class="track"><i id="launchProgress"></i></div><button class="primary launch" onclick="depart()">Take the helm</button></div>'
 controls();unlockVHF();say(g.firstLine,10,true)
 for(const name of Object.keys(radioLines))if(!/^(watch|alert|q)/.test(name)||g.events.some(e=>e.type==='gate'&&name==='q'+e.question))loadVoice(name)
 if(innerWidth<881)$('race').scrollIntoView({block:'start',behavior:'instant'})
}
function depart(){
 if(ride.state!=='call')return
 resetRadio();$('cover').innerHTML=''
 ride.state='ready';beginRace(ride.lane);say(ride.index===0?'launch':'ready',6,true)
}
function dispatcher(kind,e){
 let g=ride
 if(kind==='finish'){say(g.state==='won'?'win':g.gap<=0?'fail':'return',10,true);return}
 if(kind==='cue'){
 if(extraEvent(e))say(e.type,5,true)
 if(e.type==='raft'&&e.at>4)say(['up','mid','low'][e.lane],4)
 if(e.type==='reef'&&!e.breaker)say(e.other==null?'reef':e.at>30?'storm':'rocks',4)
 if(e.type==='cell'&&!e.bonus)say('cell',1)
 if(e.type==='gate')say('q'+e.question,8,true)
 }else if(kind==='hit')say('hit',5)
 else if(kind==='collect'&&e.type==='raft')say(e.pulled?'winch':g.crew%2?'safe':'aboard',3)
 else if(kind==='collect'&&e.type==='cell'&&!e.starred)say('charge',1)
 else if(kind==='miss'&&e.type==='raft')say('miss',2)
 else if(e.type==='gate')say(kind==='collect'?'bridge':'wrong',4,true)
}
function marineFX(type){
 if(!sound||!ctx)return
 const impact=type==='hit'||type==='smash',boosting=type==='boost',thunder=type==='storm'
 const duration=impact?.48:boosting?1:thunder?1.48:.31
 let now=ctx.currentTime,src=ctx.createBufferSource(),b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate)
 const d=b.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=(Math.random()-.5)*2
 let eq=ctx.createBiquadFilter(),amp=ctx.createGain()
 src.buffer=b;eq.type='lowpass';eq.frequency.setValueAtTime(thunder?305:impact?2200:boosting?280:3400,now)
 eq.frequency.exponentialRampToValueAtTime(boosting?2300:thunder?64:300,now+duration)
 amp.gain.setValueAtTime(.001,now)
 amp.gain.exponentialRampToValueAtTime(thunder?.55:impact?.39:boosting?.17:.135,now+(boosting?.25:.025))
 amp.gain.exponentialRampToValueAtTime(.0001,now+duration)
 src.connect(eq);eq.connect(amp);amp.connect(ctx.destination);src.start()
 if(impact||boosting){
 let o=ctx.createOscillator(),a=ctx.createGain();o.type='triangle'
 o.frequency.setValueAtTime(impact?152:72,now);o.frequency.exponentialRampToValueAtTime(impact?28:388,now+duration)
 a.gain.setValueAtTime(.18,now);a.gain.exponentialRampToValueAtTime(.001,now+duration)
 o.connect(a);a.connect(ctx.destination);o.start();o.stop(now+duration)
 }
}

// Optional playback on the player's device. No system voice data is recorded.
let koVoiceLine=null
function nativeGuide(){
 if(!ko||!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window))return null
 try{return window.speechSynthesis.getVoices().find(v=>v.localService===true&&/^ko(?:-|_|$)/i.test(v.lang))||null}catch{return null}
}
function haltGuide(){
 if(!koVoiceLine)return
 koVoiceLine=null
 try{window.speechSynthesis.cancel()}catch{}
}
function speakGuide(words,onFailure){
 if(!ko||!read('speakKo',1))return false
 const voice=nativeGuide()
 if(!voice||!/[가-힣]/.test(words))return false
 haltGuide()
 try{
  const line=new SpeechSynthesisUtterance(words.replaceAll('ES|QL','이에스 큐엘').replaceAll('>=',' 이상 ').replaceAll('<=',' 이하 '))
  koVoiceLine=line;line.voice=voice;line.lang=voice.lang;line.rate=1.08
  line.onend=()=>{if(koVoiceLine===line)koVoiceLine=null}
  line.onerror=()=>{if(koVoiceLine===line){koVoiceLine=null;onFailure?.()}}
  window.speechSynthesis.speak(line)
  return true
 }catch{koVoiceLine=null;return false}
}
function voicePreference(){
 if(!ko)return ''
 return '<div class="guideChoice"><button id="speakKo" onclick="toggleGuide()"></button><p id="voiceNote"></p></div>'
}
function refreshGuide(){
 const b=$('speakKo')
 if(!b)return
 const voice=nativeGuide(),active=!!voice&&!!read('speakKo',1)
 b.disabled=!voice;b.setAttribute('aria-pressed',String(active))
 b.textContent=active?'한국어 음성 안내 켜짐':'한국어 음성 안내 켜기'
 $('voiceNote').textContent=voice?'이 기기에 설치된 한국어 음성으로 무전과 섬 안내를 읽어 줍니다.':'이 브라우저에서 기기의 한국어 음성을 찾지 못했어요. 영어 무전과 한국어 자막으로 진행합니다.'
}
function toggleGuide(){
 if(!nativeGuide())return refreshGuide()
 haltGuide();save('speakKo',read('speakKo',1)?0:1);refreshGuide()
 if(sound&&read('speakKo',1))speakGuide('여기는 구조대입니다. 잘 들리시나요?')
}
if(ko&&'speechSynthesis' in window)window.speechSynthesis.addEventListener?.('voiceschanged',refreshGuide)
