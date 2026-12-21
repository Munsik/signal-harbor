const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 let p=await browser.newPage({viewport:{width:1280,height:800}});
 let errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log('ERR',e.message)});
 const base=process.argv[2]||'http://127.0.0.1:8781/';
 await p.goto(new URL('?lang=en#rush',base).href);
 await p.locator('[data-a="rush"]:visible').click();
 await p.waitForTimeout(800);
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/rush2.jpg',fullPage:true});
 await p.keyboard.press('p');assert.equal(await p.locator('#stopRush').innerText(),'Resume');
 await p.keyboard.press('p');
 for(let i=0;i<12;i++){
  await p.locator('#wav').getByText('Wave '+(i+1)+' / 12',{exact:true}).waitFor({timeout:8000});
  let items=await p.locator('#payload div').allInnerTexts();
  let idx=items.findIndex(t=>i<4?parseInt(t)>=70:i<8?parseInt(t)<40:t.includes('east')&&parseInt(t)>=70);
  assert.ok(idx>=0);await p.keyboard.press(String(idx+1));console.log('Wave',i+1,items[idx].replace('\n',' '));
 }
 await p.getByText('All waves cleared!').waitFor({timeout:8000});
 assert.match(await p.locator('#arena').innerText(),/12 \/ 12 matching/);
 await p.setViewportSize({width:390,height:844});await p.locator('[data-a="rush"]:visible').click();await p.locator('[data-a="lane:2"]').click();
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/m-rush.jpg',fullPage:true});assert.deepEqual(errors,[]);
 console.log('Rush PASS')
 }finally{await browser.close()}
})().catch(e=>{console.log(e);process.exitCode=1});
