import {createServer} from 'vite'
import assert from 'node:assert/strict'
const vite=await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'})
try{
 globalThis.document={};globalThis.location=new URL("http://localhost/");globalThis.window=globalThis;globalThis.matchMedia=()=>({matches:false})
 const load=file=>vite.ssrLoadModule('/src/'+file+'.ts')
 const {GameState,saveGame,loadGame}=await load('game/State')
 const {campRadio,pendingDebrief,journalEntries}=await load('content/story')
 const {missions,ready,current,checkpoint,proof}=await load('content/hope')
 const {QUEST}=await load('content/quests')
 let s=GameState.fresh('infiltrator',[0,0,0])
 const view={has:k=>s.has(k),archetype:s.archetype}
 const store=new Map()
 globalThis.localStorage={setItem:(k,v)=>store.set(k,v),getItem:k=>store.get(k)??null,removeItem:k=>store.delete(k)}
 s.set('briefed')
 for(const [i,m] of missions.entries()){
   assert.equal(current(view.has),i)
   assert.ok(QUEST['act'+(i+1)].start(view))
   assert.ok(!ready(i,view.has))
   for(const f of m.requires)s.set(f)
   assert.ok(ready(i,view.has))
   if(i)assert.ok(!campRadio(view).flags.includes(checkpoint(i)))
   s.set(proof(i))
   if(!i){s.set('act1.leverage');s.set('debriefed')}
   else{
    assert.equal(pendingDebrief(view).flag,checkpoint(i))
    for(const f of campRadio(view).flags)s.set(f)
   }
   if(i===6)for(const f of campRadio(view).flags)s.set(f)
   assert.equal(saveGame(s),'ok')
   s=new GameState(loadGame())
   assert.ok(s.has(proof(i))&&s.has(checkpoint(i)))
   assert.ok(journalEntries(view).some(e=>e.title===m.title))
   console.log('OK',i+1,m.title)
 }
 assert.equal(current(view.has),-1)
 const {Live,effects}=await load('game/Live')
 const {binds}=await load('engine/bindings')
 let listen
 globalThis.addEventListener=(_,cb)=>{listen=cb}
 globalThis.document={createElement:()=>({style:{},remove(){}}),body:{append(){}},querySelector:()=>null}
 const live=new Live()
 const events=[]
 const position={distanceTo:()=>150}
 const g={state:s,player:{position,stamina:0,yaw:0},landmarks:{campPosition:{}},recovery:{summon:()=>events.push('npc')},weather:{storm:()=>events.push('storm'),auto:()=>events.push('auto')},audio:{play:()=>events.push('audio')},ui:{toast:()=>{},banner:()=>events.push('banner')},bunkers:[{alarm:0,b:{origin:{distanceTo:()=>20}}}]}
 assert.equal(effects.length,25)
 live.running=true
 const before=JSON.stringify(s.data.flags)
 for(let i=0;i<25;i++){
   const e={shiftKey:true,altKey:true,code:'Key'+String.fromCharCode(65+i),preventDefault(){},stopImmediatePropagation(){}}
   listen(e);listen(e)
   assert.deepEqual(live.pending,[i])
   const speed=live.tick(g,.1)
   listen(e);assert.equal(live.pending.length,0)
   if(i===4){const hp=s.data.health;s.damage(32);assert.equal(hp,s.data.health)}
   if(i===5)assert.ok(speed>1)
   if(i===14)assert.ok(speed<1)
   if(i===24)assert.ok(live.dusk)
   live.tick(g,16)
   assert.equal(live.timers.size,0)
   assert.equal(JSON.stringify(s.data.flags),before)
 }
 assert.equal(g.bunkers[0].alarm,6)
 assert.ok(events.includes('npc')&&events.includes('banner')&&events.includes('auto'))
 assert.ok(binds.actionsOf('KeyW').length)
 live.reset(g)
 console.log('OK 25 keyboard triggers and cooldowns')
}finally{await vite.close()}
