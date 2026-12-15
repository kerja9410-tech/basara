// npm run dev, then node scripts/dev/basara-live-test.mjs
import assert from 'node:assert/strict'
import {launch} from './browser.mjs'
const browser=await launch('soft')
try {
 const p=await browser.newPage()
 await p.goto((process.env.BASE||'http://localhost:5173')+'/robots.txt')
 const setup=()=>p.evaluate(async()=>{
   const {Live,liveSettings}=await import('/src/game/Live.ts')
   window.live=new Live()
   live.running=true
   liveSettings()
 })
 await setup()
 const keys=p.locator('dialog section button:last-of-type')
 assert.equal(await keys.count(),25)
 await keys.first().click()
 await p.keyboard.press('w')
 assert.match(await p.locator('output').textContent(),/tidak tersedia/)
 await p.keyboard.press('Shift+Alt+b')
 assert.match(await keys.first().textContent(),/Tekan/)
 await p.keyboard.press('F9')
 assert.equal(await keys.first().textContent(),'F9')
 await p.locator('dialog section button:first-of-type').nth(1).click()
 await p.locator('dialog > button').first().click()
 await p.keyboard.press('F9')
 assert.deepEqual(await p.evaluate(()=>live.pending),[1,0])
 await p.reload()
 await setup()
 assert.equal(await keys.first().textContent(),'F9')
 await p.keyboard.press('Escape')
 await p.waitForSelector('dialog',{state:'detached'})
 await p.keyboard.press('Shift+Alt+y')
 assert.deepEqual(await p.evaluate(()=>live.pending),[24])
 console.log('PASS: conflict, duplicate, persistence, simulation, default and custom keys')
}finally{await browser.close()}
