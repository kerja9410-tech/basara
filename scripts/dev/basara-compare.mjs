import {launch} from './browser.mjs'
const browser=await launch('soft')
try{
 for(const port of process.argv.slice(2)){
  const p=await browser.newPage({viewport:{width:960,height:540}})
  p.on('pageerror',e=>console.log('Error',e.message))
  await p.goto('http://localhost:'+port+'/play/?webgl&autostart&hour=17.5&storm=0&q=low')
  await p.waitForFunction(()=>window.game?.mode==='playing'&&game.player&&getComputedStyle(document.querySelector('#fader')).opacity==='0',null,{timeout:540000})
  await p.evaluate(()=>{game.atmo.hour=17.5;game.atmo.paused=true;game.player.frozen=true})
  const stats=await p.evaluate(async()=>{
    const next=()=>new Promise(resolve=>requestAnimationFrame(resolve))
    for(let i=0;i<4;i++)await next()
    const a=game.frames,t=performance.now()
    for(let i=0;i<8;i++)await next()
    return {pos:game.camera.position.toArray(),yaw:game.player.yaw,hour:game.atmo.hour,quality:game.quality.level,ms:(performance.now()-t)/(game.frames-a),heap:performance.memory?.usedJSHeapSize}
  })
  console.log(port,JSON.stringify(stats))
  await p.screenshot({path:'../camp-'+port+'.png',timeout:120000})
  await p.close()
 }
}finally{await browser.close()}
