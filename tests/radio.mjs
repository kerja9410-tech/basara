import {launch} from '../scripts/dev/browser.mjs'
const b=await launch('soft')
try {
 const p=await b.newPage()
 await p.goto((process.env.BASE||'http://localhost:5173')+'/robots.txt')
 const result=await p.evaluate(async()=>{
   const {Game}=await import('/src/game/Game.ts')
   const {GameState,saveGame,loadGame}=await import('/src/game/State.ts')
   const {missions,proof,checkpoint}=await import('/src/content/hope.ts')
   const {Story}=await import('/src/game/Story.ts')
   const g=Object.create(Game.prototype), log=[]
   g.state=GameState.fresh('engineer',[0,0,0])
   g.state.set('briefed')
   const quiet=()=>{}
   let prompt,calls=0,end=0
   g.ui={camp:async()=>'radio',pages:async a=>log.push(...a.map(x=>x.text)),toast:quiet,banner:quiet,setObjectiveLabel:quiet,endCard:async()=>end++,choose:async o=>{
      if(++calls>40)throw Error('retry loop')
      return o.choices[0].id.startsWith('signal')?prompt.shift():'leverage'
   }}
   g.audio={play:quiet,sting:quiet}
   g.bunkers=[];g.atmo={hour:10}
   g.save=()=>saveGame(g.state)
   let task
   g.withMinigame=(_,fn)=>task=fn()
   const radio=async()=>{g.openCamp();await task}
   const check=(x,msg)=>{if(!x)throw Error(msg)}
   for(const [i,m] of missions.entries()){
     const s=g.state
     g.story=new Story(s,g.ui,g.audio)
     for(const k of m.requires)s.set(k)
     prompt=[null]
     await radio()
     check(!s.has(proof(i))&&!s.has(checkpoint(i)),'cancel '+i)
     prompt=['signal'+((m.correct+1)%3),'signal'+m.correct]
     await radio()
     check(s.has(proof(i))&&s.has(checkpoint(i)),'checkpoint '+i)
     if(i===6)await radio()
     g.story.dispose()
     g.state=new GameState(loadGame())
     check(g.state.has(proof(i)),'reload '+i)
   }
   check(end===1,'end card')
   check(log.some(l=>l.includes('masa depan')),'ending')
   return [calls,log.length,g.state.data.flags.filter(x=>x.startsWith('hope.'))]
 })
 console.log(result)
}finally{await b.close()}
