const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
let browser=await chromium.launch({channel:'chrome',headless:true});
try{
let p=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
p.on('pageerror',e=>{console.log('ERR',e);errors.push(e.message)});
p.setDefaultTimeout(4200);
const loc=a=>p.locator('[data-a="'+a+'"]:visible').first(),tap=async a=>loc(a).click(),wait=t=>p.waitForTimeout(t),pic=async name=>{if(process.env.SHOTS){await wait(350);await p.screenshot({path:process.env.SHOTS+'/'+name+'.jpg',quality:85,fullPage:true})}};
const base=process.argv[2]||'http://127.0.0.1:8781/';
// A fresh browser context starts with the sea checkpoints already earned.
await p.addInitScript(()=>localStorage.setItem('signalHarbor:sailing','9'))
await p.goto(base+'?lang=en');await pic('route')
const land=async()=>p.locator('#launch').click()
await land();await pic('ridge')
await tap('trace');await tap('other');await tap('traceStage:3');await tap('close');await tap('audio');await tap('audio');
for(let i=0;i<3;i++){await tap('fly:'+i);if(!i)await tap('input:1');await tap('input:0')}
await tap('quiz:0');await tap('next');await land();await pic('factory');
for(let k of ['conv','dis1','low'])await tap('part:'+k);await tap('process');await wait(260);assert.match(await p.locator('#preview').innerText(),/jammed/);
await tap('remove:0');await tap('part:conv');await tap('process');await tap('quiz:0');await tap('next');await land();await pic('ice');
for(let [f,t] of Object.entries({zone:'keyword',temp_c:'integer',message:'text','@timestamp':'date'}))await p.selectOption('[data-field="'+f+'"]',t)
await tap('index');await tap('quiz:0');await tap('next');await land();
await tap('block:w70');await tap('block:cz');await tap('query');await pic('stars');
let winner=await p.evaluate(()=>[...document.querySelectorAll('#bars div')].find(d=>d.firstChild.textContent==='3').lastChild.textContent);
await tap('dispatch:'+['north','east','west'].indexOf(winner));await tap('quiz:0');await tap('next');await land();
await tap('target:1');await tap('target:0');await pic('cable');await tap('wire');await tap('predict:0');await tap('wire');await tap('wire');await tap('quiz:0');await tap('next');await land();
await pic('rush');await tap('pause');await tap('pause');
for(let i=0;i<5;i++){
 const opts=await p.locator('[data-a^="repair:"]').allInnerTexts();
 let choice=opts.findIndex(t=>/Enable an Elastic Agent|The file path|Dissect the message|Lowercase the zone$|date$|integer$|WHERE temp_c >=|STATS n = COUNT\(\*\) BY zone|Fleet Server$|Elasticsearch$/.test(t));
 if(opts.some(t=>/Elasticsearch$/.test(t)))choice=opts.findIndex(t=>/Elasticsearch$/.test(t));
 let text=await p.locator('#blast h3').innerText();
 if(text.includes('@timestamp'))choice=opts.findIndex(t=>t.endsWith('date'));
 if(text.includes('whole degrees'))choice=opts.findIndex(t=>t.endsWith('integer'));
 if(text.includes('NORTH'))choice=opts.findIndex(t=>t.endsWith('Lowercase the zone'));
 console.log('Drill',text,choice);
 assert.ok(choice>=0);await tap('repair:'+choice)
}
await p.getByText('All stations are back online').waitFor()
await p.locator('#modal [data-a="map"]').last().click();await p.reload();assert.match(await p.locator('#chart').innerText(),/1625 XP/)
await p.setViewportSize({width:390,height:844})
for(let i=0;i<5;i++){
 await p.locator('.ports button').nth(i).click()
 await p.getByText('Replay island',{exact:true}).click()
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Mobile overflow '+i)
 await tap('map')
}
await p.setViewportSize({width:1024,height:768});await pic('tablet')
await p.locator('#radio').getByText('Blackout',{exact:true}).click()
await p.keyboard.press('p');assert.equal(await loc('pause').innerText(),'Resume');await tap('pause')
assert.deepEqual(errors,[]);console.log('PASS')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
