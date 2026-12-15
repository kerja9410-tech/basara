import * as THREE from 'three/webgpu'
import { box, cyl, MeshBatch } from '../world/kit'

const tags=['RADIO / RX','TRANSIT','CCTV / N','LAB / MIKA','BACKUP','TRANSFER','GRID / 12','H2O / MAIN']
/** Attach to a solid surface already covered by the host furniture's collider. */
export function fieldUnit(parent:THREE.Object3D,i:number,x:number,y:number,z:number,yaw=0) {
  const group=new THREE.Group()
  group.position.set(x,y,z)
  group.rotation.y=yaw
  group.name='Aether / '+tags[i]
  const batch=new MeshBatch()
  const shell=new THREE.MeshStandardMaterial({color:0x273438,roughness:.63,metalness:.38})
  const edge=new THREE.MeshStandardMaterial({color:0xe68b37,roughness:.54,metalness:.54})
  batch.add(shell,box(.45,.245,.18,0,.136,0),box(.46,.026,.2,0,.013,0))
  for(const sign of [-1,1]){
    batch.add(edge,box(.021,.26,.194,sign*.214,.132,0))
    for(let j=0;j<3;j++)batch.add(shell,box(.025,.02,.198,sign*.214,.06+.07*j,0))
  }
  for(let j=0;j<2;j++)batch.add(edge,cyl(.027,.027,.034,.15,.075+j*.095,.103,12,Math.PI/2))
  batch.add(shell,cyl(.006,.008,.21,-.17,.35,-.05,8))
  group.add(batch.build('field-unit'))
  const canvas=document.createElement('canvas')
  canvas.width=512;canvas.height=256
  const c=canvas.getContext('2d')!
  c.fillStyle='#08272a';c.fillRect(0,0,512,256)
  c.fillStyle='#74e8d4';c.font='bold 30px monospace';c.fillText('AETHER     //     0'+(i+1),22,47)
  c.fillRect(22,64,466,3)
  c.font='bold 56px monospace';c.fillText(tags[i],22,142)
  for(let j=0;j<46;j++)c.fillRect(22+j*10,199,6,Math.sin(j*.65+i)*Math.cos(j*1.3)*39+7)
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace
  const display=new THREE.Mesh(new THREE.PlaneGeometry(.286,.163),new THREE.MeshBasicMaterial({map}))
  display.position.set(-.045,.14,.092)
  group.add(display);parent.add(group)
}
