import * as T from 'three'
import { random } from './random'

export function makeEffects(lite) {
  const group=new T.Group(),rng=random(1225)
  const meteorGeometry=new T.BufferGeometry()
  const meteorPositions=new Float32Array(8*2*3)
  meteorGeometry.setAttribute('position',new T.BufferAttribute(meteorPositions,3))
  const meteors=new T.LineSegments(meteorGeometry,new T.LineBasicMaterial({color:'#a8eaff',transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}))
  meteors.frustumCulled=false
  group.add(meteors)
  const count=lite?180:420
  const rows=Array.from({length:count},()=>({a:rng()*Math.PI*2,z:rng()*2-1,s:.6+rng()*.8}))
  const geo=new T.BufferGeometry(),positions=new Float32Array(count*3),colors=new Float32Array(count*3)
  rows.forEach((r,i)=>new T.Color().setHSL(.03+rng()*.85,.65,.7).toArray(colors,i*3))
  geo.setAttribute('position',new T.BufferAttribute(positions,3));geo.setAttribute('color',new T.BufferAttribute(colors,3))
  const fireworks=new T.Points(geo,new T.PointsMaterial({size:.13,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  fireworks.frustumCulled=false
  group.add(fireworks)
  return {group,frame(time,settings,reduce){
    meteors.visible=Boolean(settings.meteors)&&!reduce
    fireworks.visible=Boolean(settings.fireworks)&&!reduce
    if(meteors.visible){
      for(let i=0;i<8;i++){
        const phase=(time*.18+i*.618)%1,active=phase<.22
        const x=18-i*4.2-phase*70,y=19-phase*35,z=-15-i%3*3
        meteorPositions.set([x,y,z,x+(active?1.9:0),y+(active?.95:0),z],i*6)
      }
      meteorGeometry.attributes.position.needsUpdate=true
    }
    if(fireworks.visible){
      const age=time%5,cycle=Math.floor(time/5),expand=Math.min(age,2.5)*3
      const cx=Math.sin(cycle*7.1)*12,cy=6+Math.cos(cycle*3)*3
      rows.forEach((r,i)=>{
        const side=Math.sqrt(1-r.z*r.z),radius=expand*r.s
        positions.set([cx+Math.cos(r.a)*side*radius,cy+r.z*radius-age*age*.4,-9+Math.sin(r.a)*side*radius],i*3)
      })
      fireworks.material.opacity=age<.1?age*10:Math.max(0,1-(age-.5)/3)
      geo.attributes.position.needsUpdate=true
    }
  },dispose(){group.removeFromParent();meteorGeometry.dispose();meteors.material.dispose();geo.dispose();fireworks.material.dispose()}}
}
