import type { Game } from './Game'
import { ACTIONS, binds } from '@/engine/bindings'
import { current, missions } from '@/content/hope'

export const effects=[
  'Pemulihan kesehatan','Tambah air','Ransum','Amunisi','Perlindungan','Kecepatan','Medkit','Sumber daya','Stamina','Petunjuk misi',
  'Patroli tambahan','Kurangi kesehatan','Kurangi air','Pandangan kabur','Gerak lambat','Badai pasir','Lampu redup','Kurangi stamina','Kurangi amunisi','Alarm keamanan',
  'Suara radio','Cahaya biru','Pesan penonton','Cuaca berdebu','Senja sementara'
]
const key='basara.live.v1'
const defaults=()=>effects.map((_,i)=>'Shift+Alt+Key'+String.fromCharCode(65+i))
let keys=defaults()
try{
  const saved=JSON.parse(localStorage.getItem(key)||'null')
  if(Array.isArray(saved)&&saved.length===25&&saved.every(x=>typeof x==='string'))keys=saved
}catch{/* private browsing */}
function chord(e:KeyboardEvent){
  return (e.ctrlKey?'Ctrl+':'')+(e.shiftKey?'Shift+':'')+(e.altKey?'Alt+':'')+e.code
}
function conflict(k:string){
  return !/^(Ctrl\+)?(Shift\+)?(Alt\+)?(Key[A-Z]|Digit[0-9]|Numpad[0-9]|F(?:[1-9]|1[0-9]|2[0-4]))$/.test(k) ||
    ACTIONS.some(a=>binds.keys(a.id).includes(k)) || /^(F1|F5|F11|F12|Alt\+F4|Ctrl\+Key[WRTN])$/.test(k)
}
let session:Live|undefined
export function liveSettings(){
  const d=document.createElement('dialog')
  d.style.cssText='background:#10191e;color:#fff;border:1px solid #e9a650;width:min(620px,92vw);max-height:85vh;padding:22px;pointer-events:auto;font:16px sans-serif'
  d.innerHTML='<button class="btn" style="float:right">Tutup</button><h2>BLESSFINITY / LIVE</h2><p>Tekan tombol untuk mengubah pintasan. Esc untuk batal. Kirim kombinasi yang sama dari aplikasi live saat game aktif.</p><p>Jeda 15 detik per efek · maks. 3 efek aktif. Simulasi di dalam game dengan tombol yang tertera.</p><output></output>'
  const msg=d.querySelector('output')!
  d.querySelector('button')!.onclick=()=>d.close()
  let edit=-1
  function paint(){
    d.querySelectorAll('section').forEach(x=>x.remove())
    effects.forEach((name,i)=>{
      const row=document.createElement('section')
      if([0,10,20].includes(i)){
        const heading=document.createElement('h3')
        heading.textContent=i===0?'Bantuan':i===10?'Gangguan':'Netral'
        heading.style.color='#ffc375'
        row.append(heading)
      }
      const btn=document.createElement('button')
      btn.style.cssText='float:right;background:#243e44;color:white;padding:5px;cursor:pointer;min-width:150px'
      btn.textContent=edit===i?'Tekan kombinasi…':keys[i]
      btn.onclick=()=>{edit=i;paint()}
      if(session?.running){
        const test=document.createElement('button')
        test.style.cssText='float:right;padding:5px 10px;background:#b8e1d7;color:#152324;cursor:pointer;margin-right:6px'
        test.textContent='Uji'
        test.onclick=()=>{session?.enqueue(i);test.textContent='Cek saat lanjut'}
        row.append(test)
      }
      row.append(btn,(i+1)+'. '+name)
      row.style.cssText='line-height:34px;border-bottom:1px solid #354249'
      d.append(row)
    })
  }
  const listen=(e:KeyboardEvent)=>{
    e.stopImmediatePropagation()
    if(edit<0)return
    e.preventDefault()
    if(e.code==='Escape'){edit=-1;paint();return}
    if(/Shift|Control|Alt|Meta/.test(e.code))return
    const k=chord(e)
    if(conflict(k)||keys.some((v,j)=>v===k&&j!==edit)){msg.textContent='Tombol tidak tersedia atau sudah digunakan.';return}
    keys[edit]=k;edit=-1;paint()
    try{localStorage.setItem(key,JSON.stringify(keys));msg.textContent='Tersimpan.'}catch{msg.textContent='Hanya tersimpan untuk sesi ini.'}
  }
  window.addEventListener('keydown',listen,true)
  d.onclose=()=>{window.removeEventListener('keydown',listen,true);d.remove()}
  paint();document.body.append(d);d.showModal()
}

export class Live {
  private pending:number[]=[]
  private timers=new Map<number,number>()
  private cooldown=new Map<number,number>()
  private tint=document.createElement('div')
  private delay=0
  constructor(){
    session=this
    this.tint.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2'
    window.addEventListener('keydown',e=>{
      if(!this.running||e.metaKey||e.repeat||document.querySelector('dialog[open]'))return
      const k=chord(e), i=keys.indexOf(k)
      if(i<0||conflict(k))return
      e.preventDefault();e.stopImmediatePropagation()
      this.enqueue(i)
    },true)
  }
  running=false
  enqueue(i:number){
    if(Number.isInteger(i)&&i>=0&&i<25&&this.pending.length<5&&!this.pending.includes(i)&&!this.cooldown.has(i))this.pending.push(i)
  }
  reset(g:Game){
    if(this.timers.has(15)||this.timers.has(23))g.weather.auto()
    if(g.state)g.state.protectedByLive=false
    this.running=false;this.pending=[];this.delay=0
    this.timers.clear();this.cooldown.clear();this.tint.remove()
  }
  tick(g:Game,dt:number){
    const s=g.state!,p=g.player!
    for(const map of [this.timers,this.cooldown]){
      for(const [i,t] of map){
        if(t>dt)map.set(i,t-dt)
        else{map.delete(i);if(map===this.timers&&(i===15||i===23))g.weather.auto()}
      }
    }
    this.delay-=dt
    if(this.pending.length&&this.delay<=0&&this.timers.size<3){
      const i=this.pending.shift()!
      const hold=(seconds=8)=>this.timers.set(i,seconds)
      this.delay=2;this.cooldown.set(i,15)
      const ammo=['ammo38','ammo22'].find(a=>s.count(a)>0)??'ammo38'
      switch(i){
        case 0:s.heal(25);break
        case 1:s.satisfy(0,25);break
        case 2:s.addItem('ration',1);break
        case 3:s.addItem(ammo,6);break
        case 4:hold();break
        case 5:this.timers.delete(14);hold();break
        case 6:s.addItem('medkit',1);break
        case 7:s.addItem('lockpick',2);break
        case 8:p.stamina=1;break
        case 9:g.ui.toast(missions[current(k=>s.has(k))]?.goal??'Air sudah mengalir.', 'info');break
        case 10:
          if(!g.bunkers.some(b=>b.playerInside)&&p.position.distanceTo(g.landmarks.campPosition)>65)
            g.recovery.summon(p.position,p.yaw,32,1)
          else g.ui.toast('Patroli dibatalkan di dalam ruangan atau kamp.', 'info')
          break
        case 11:if(!s.protectedByLive)s.data.health-=Math.min(10,Math.max(0,s.data.health-10));break
        case 12:s.data.thirst-=Math.min(14,Math.max(0,s.data.thirst-10));break
        case 13:case 16:case 21:hold(4);break
        case 14:this.timers.delete(5);hold(5);break
        case 15:case 23:this.timers.delete(15);this.timers.delete(23);g.weather.storm(i===15?0.85:0.25);hold(12);break
        case 17:p.stamina=Math.max(0,p.stamina-0.4);break
        case 18:s.removeItem(ammo,Math.min(3,s.count(ammo)));break
        case 19:{
          const nearest=g.bunkers.reduce((a,b)=>a.b.origin.distanceTo(p.position)<b.b.origin.distanceTo(p.position)?a:b)
          if(nearest.b.origin.distanceTo(p.position)<100)nearest.alarm=Math.max(nearest.alarm,6)
          g.audio.play('deny');break
        }
        case 20:g.audio.play('uiConfirm');break
        case 22:g.ui.banner('LIVE','Penonton mendukungmu, Leo!','good');break
        case 24:hold(10);break
      }
      if(i!==9)g.ui.toast('LIVE / '+effects[i],i>=10&&i<20?'bad':'info')
    }
    const on=(i:number)=>this.timers.has(i)
    s.protectedByLive=on(4)
    if(on(13)||on(16)||on(21)){
      this.tint.style.background=on(16)?'#08092377':on(21)?'#159cff33':'transparent'
      this.tint.style.backdropFilter=on(13)?'blur(2px)':'none'
      if(!this.tint.isConnected)document.body.append(this.tint)
    }else if(this.tint.isConnected)this.tint.remove()
    return on(5)?1.25:on(14)?0.75:1
  }
  get dusk(){return this.timers.has(24)}
}
