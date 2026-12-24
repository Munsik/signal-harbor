// node tests/frame.cjs offline.html — the single-file copy inside a sandboxed srcdoc frame, as chat and wiki previews show it.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const html=fs.readFileSync(process.argv[2],'utf8'),browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  for(const sandbox of ['allow-scripts allow-same-origin','allow-scripts']){
   const page=await browser.newPage({viewport:{width:1300,height:900}}),errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   // Preview hosts often block network requests, so block them here too.
   const policy="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; media-src data:"
   await page.route('http://preview.test/',r=>r.fulfill({contentType:'text/html',headers:{'content-security-policy':policy},body:'<iframe style="width:1260px;height:860px" sandbox="'+sandbox+'"></iframe>'}))
   await page.goto('http://preview.test/')
   await page.evaluate(html=>{document.querySelector('iframe').srcdoc=html},html)
   const game=page.frameLocator('iframe')
   await game.locator('html:not(.loading)').waitFor({timeout:20000})
   await game.locator('html[lang=en]').waitFor()
   await game.locator('#language').click()
   await game.locator('html[lang=ko]:not(.loading)').waitFor({timeout:20000})
   await game.locator('#launch').click()
   await game.locator('#rescue[data-state=sailing]').waitFor({timeout:20000})
   const frame=page.frames()[1]
   assert.ok(await frame.evaluate(async()=>(await ctx.decodeAudioData(await loadVoice('launch'))).duration)>.5)
   assert.deepEqual(errors,[]);await page.close()
  }
  console.log('Framed copy loads, switches language, sails and decodes the radio OK')
 }finally{await browser.close()}
})().catch(e=>{console.log(e);process.exitCode=1})
