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
}finally{await vite.close()}
