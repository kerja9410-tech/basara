import assert from 'node:assert/strict'
import {missions,scene,proof,current,checkpoint,ready} from '../src/content/hope.ts'
let flags=new Set()
const has=k=>flags.has(k)
for(const [i,m] of missions.entries()){
 assert.equal(current(has),i)
 assert.equal(ready(i,has),false)
 assert.ok(m.options[m.correct] && scene(i).every(p=>p.text&&p.speaker))
 for(const f of m.requires)flags.add(f)
 assert.ok(ready(i,has))
 flags.add(proof(i))
 flags=new Set(JSON.parse(JSON.stringify([...flags])))
 flags.add(checkpoint(i))
 assert.ok(!ready(i,has))
}
assert.equal(current(has),-1)
console.log('Passed',missions.length,'chapters')
