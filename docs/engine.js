// Read keys by their physical position so the game works with a Korean (or any other) keyboard layout,
// Caps Lock or an IME that is composing. e.key would report 'ㄷ' instead of 'e' on a Korean layout.
const keyCodes={KeyE:'e',KeyP:'p',KeyW:'w',KeyS:'s',Space:' ',Escape:'escape',Enter:'enter',ArrowUp:'arrowup',ArrowDown:'arrowdown',ArrowLeft:'arrowleft',ArrowRight:'arrowright',Digit1:'1',Digit2:'2',Digit3:'3',Numpad1:'1',Numpad2:'2',Numpad3:'3'}
function gameKey(e){
 if(keyCodes[e.code])return keyCodes[e.code]
 return String(e.key||'').toLowerCase()
}
// Never treat typing in a text field as a game command.
function typing(e){const t=e.target;return !!t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName||''))}
// All units and coefficients below belong to the game, not to an Elastic benchmark.
const levels=[
 {name:'High tide',loads:[40,40,70,90,90,60,40,10],budget:16,limit:60,slow:false,
 story:'Keep the ferry on schedule. Hire enough data nodes to handle each surge. Return them when the tide falls.'},
 {name:'The night shift',loads:[55,75,100,115,120,95,60,20],budget:15,limit:60,slow:true,
 story:'The archive crew can wait for search results. Try a longer refresh interval to handle more events with the same budget.'},
 {name:'Eye of the storm',loads:[90,125,160,180,165,145,120,40],budget:23,limit:65,slow:true,quick:[5,6],
 story:'Rescue crews need fresh search results on beats 5 and 6. Switch to 1s refresh for those beats. Keep the queue under control.'}
]
function rollWave(round){
 let loads=Array.from({length:8},(_,i)=>i===7?20:40+5*Math.floor(Math.random()*Math.min(34,18+round*2)))
 let at=1+Math.floor(Math.random()*5),quick=[at+1,at+2]
 quick.forEach(i=>loads[i-1]=Math.min(175,loads[i-1]))
 let plan=loads.reduce((sum,n,i)=>sum+Math.ceil(n/(quick.includes(i+1)?45:60)),0)
 return {name:'Storm Run',loads,budget:plan+1,limit:Math.max(35,75-5*round),slow:true,quick,story:'Escort the ship through a new forecast. Earn points for each delivery and every credit saved. A failed voyage ends the streak.'}
}
function newWave(spec){
 return {...spec,beat:0,queue:0,spent:0,sent:0,nodes:1,refresh:1,history:[],error:'',running:false}
}
function forecast(w){
 let load=w.loads[w.beat]||0,need=w.quick?.includes(w.beat+1)||false,
 cap=w.nodes*(w.refresh===1?45:60),sent=Math.min(w.queue+load,cap)
 return {load,need,cap,sent,left:w.queue+load-sent,remaining:w.budget-w.spent-w.nodes}
}
function advance(w){
 if(w.error||w.beat>=w.loads.length)return
 let f=forecast(w)
 if(f.remaining<0)w.error='Out of credits. Scale down during quieter beats to save credits for the surge.'
 else if(f.need&&w.refresh!==1)w.error='The crew missed its search target. Set the refresh interval to 1s before each marked beat.'
 else if(f.left>w.limit)w.error='The queue would reach '+f.left+' events. It holds '+w.limit+'. Increase capacity before the spike.'
 if(w.error)return
 w.queue=f.left;w.sent+=f.sent;w.spent+=w.nodes;w.history.push({...f,nodes:w.nodes,refresh:w.refresh});w.beat++
 if(w.beat===w.loads.length&&w.queue)w.error=w.queue+' events are still waiting at the dock. Reserve capacity for the final beat.'
}
const rows=Array.from({length:120},(_,i)=>({
 pier:'Pier '+[3,5,7,9][i%4],
 minute:10+i%21,
 'log.level':Math.floor(i/4)<[5,9,18,2][i%4]?'error':'info'
}))
function previewQuery(tokens){
 let data=rows,grouped=false
 for(const token of tokens){
 if(token===0){if(!grouped)return 'Column errors is missing. Create it with STATS.';data=data.slice().sort((a,b)=>b.errors-a.errors)}
 if(token===1)data=data.slice(0,1)
 if(token===2){if(grouped)return 'STATS removed log.level. Filter the raw events first.';data=data.filter(r=>r['log.level']==='error')}
 if(token===3){
 let groups={}
 for(const row of data)groups[row.pier]=(groups[row.pier]||0)+1
 data=Object.entries(groups).map(([pier,errors])=>({pier,errors}));grouped=true
 }
 }
 return data
}
