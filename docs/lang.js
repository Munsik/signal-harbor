// Some hosts show the single-file copy in a frame with no address of its own. The address bar is optional there,
// so a refused update must never stop the game. The tab's name carries the language over a reload instead.
const framed=location.protocol==='about:'
function setAddress(url,state=null){try{history.replaceState(state,'',url)}catch{}}
const carried=(()=>{
 if(!framed)return {}
 try{return JSON.parse(window.name).signalHarbor||{}}catch{return {}}
})()
const ko=(()=>{
 const forced=new URL(location.href).searchParams.get('lang')
 if(['ko','en'].includes(forced))return forced==='ko'
 if(carried.lang)return carried.lang==='ko'
 try{let s=localStorage.getItem(key+'lang');if(s)return s==='ko'}catch{}
 return /^ko/i.test(navigator.language)
})()
const T=(a,b)=>ko?b:a
document.documentElement.lang=T('en','ko')
function switchLang(){
 const lang=T('ko','en')
 try{localStorage.setItem(key+'lang',lang)}catch{}
 if(framed){window.name=JSON.stringify({signalHarbor:{lang,scores:persistent?null:{...sessionScores}}});location.reload();return}
 const url=new URL(location.href)
 url.searchParams.set('lang',lang)
 if(window.atSea&&ride){
  url.hash='route-'+(ride.index+1)
 }
 // A blocked storage area must not discard this tab's progress on a language change.
 if(!persistent){
  const copy={}
  for(const [name,value] of Object.entries(sessionScores))if(Number.isFinite(value))copy[name]=value
  setAddress(url,{harborScores:copy})
  location.reload()
  return
 }
 location.replace(url.href)
}
$('language').textContent=T('한국어','English')
$('mapRoute').textContent=T('Route','항로')
$('pilotLog').textContent=T('Crew','대원')
$('callLogNav').textContent=T('Calls','도감')


if(!persistent){
 const snapshot=history.state?.harborScores||carried.scores||{}
 for(const [name,value] of Object.entries(snapshot))if(/^[a-zA-Z0-9]+$/.test(name)&&Number.isFinite(value))sessionScores[name]=value
 progress=read('done',9);bonus=read('bonus',511);high=read('best',1e9)
}
const storageNotice=()=>T('Saving is unavailable. Reloading or closing this tab can erase your progress.','기록을 저장할 수 없어요. 이 탭을 새로 고치거나 닫으면 기록이 사라질 수 있어요.')
for(const button of document.querySelectorAll('.aboutGame'))button.textContent=T('About','게임 정보')
$('water').setAttribute('aria-label',T('Rescue boat. Tap a lane or press 1, 2 or 3 to steer. Press Space to boost.','구조선입니다. 항로를 누르거나 1, 2, 3 키로 이동하세요. 스페이스 바로 부스트를 쓸 수 있습니다.'))
$('modal').querySelector('button').setAttribute('aria-label',T('Close','닫기'))
