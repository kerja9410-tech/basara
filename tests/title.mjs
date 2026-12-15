import {launch} from '../scripts/dev/browser.mjs'
import assert from 'node:assert/strict'
const b=await launch('soft')
try{
 const p=await b.newPage({viewport:{width:960,height:540}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 await p.goto((process.env.BASE||'http://localhost:5191')+'/play/?webgl')
 const wait=selector=>p.waitForSelector(selector,{timeout:420000})
 const click=selector=>p.evaluate(s=>document.querySelector(s).click(),selector)
 await wait('#title')
 await p.waitForTimeout(8000)
 console.log('title',await p.innerText('#title'))
 await p.screenshot({path:'../title.png',timeout:120000})
 await p.evaluate(()=>[...document.querySelectorAll('#title button')].find(b=>b.textContent.includes('Blessfinity')).click())
 assert.equal(await p.locator('dialog section').count(),25)
 await click('dialog button')
 await p.evaluate(()=>[...document.querySelectorAll('#title button')].find(b=>b.textContent.trim()==='New Game').click())
 await wait('#charselect .go')
 await click('#charselect .go')
 await wait('.panel.brief .next')
 for(let i=0;i<7;i++){
   console.log(await p.innerText('.panel.brief p'))
   await click('.panel.brief .next')
 }
 await p.waitForFunction(()=>localStorage.getItem('basara.hope.save.v1'),null,{timeout:90000})
 console.log('saved',await p.evaluate(()=>JSON.parse(localStorage.getItem('basara.hope.save.v1')).flags))
 await p.waitForTimeout(3000)
 await p.screenshot({path:'../game.png',timeout:120000})
 assert.deepEqual(errors,[])
}finally{await b.close()}
