import {canopy} from './canopy.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {cells} from './terrain.mjs'

// Fixed landmarks sit inside the flight controller's 24 m clearance envelope.
export function outposts(fields,ground,noise,u){
 const group=new T.Group(),sheds=[],beacons=[]
 let dome
 const paint=(g,c,position)=>{
  g.translate(...position)
  const colors=new Float32Array(g.attributes.position.count*3),color=new T.Color(c)
  for(let i=0;i<colors.length;i+=3)color.toArray(colors,i)
  g.setAttribute('color',new T.BufferAttribute(colors,3))
  g.deleteAttribute('uv')
  return g.index?g.toNonIndexed():g
 }
 const face=(g,c,...xyz)=>sheds.push(paint(g,c,xyz))
 const box=(w,h,d,color,...xyz)=>face(new T.BoxGeometry(w,h,d),color,...xyz)
 const drum=(r,s,h,c,...xyz)=>face(new T.CylinderGeometry(r,s,h,12),c,...xyz)
 const shell=0xd1d3ca,coal=0x394858,red=0xb64532
 let seed=158
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const {geometry:trunk,material:pine}=canopy(u)
 const pose=new T.Object3D(),tint=new T.Color()
 for(const [id,f] of fields.entries()){
  const {x,z,w,d,values}=f
  let peak=0
  for(let k=0;k<values.length;k++)if(values[k]>values[peak])peak=k
  const X=x+w*(2*(peak%(cells+1))/cells-1),Z=z+d*(2*Math.floor(peak/(cells+1))/cells-1),Y=values[peak]
  if(id%3===0){
   drum(6.5,8.5,10,coal,X,Y-3,Z)
   drum(6.6,6.6,.7,shell,X,Y+2,Z)
   drum(4.6,5,3,0x69717a,X,Y+3.8,Z)
   if(id===0){
    dome=new T.Mesh(new T.IcosahedronGeometry(6,2),new T.MeshStandardMaterial({color:shell,flatShading:true}))
    dome.position.set(X,Y+10,Z);group.add(dome)
   }else face(new T.IcosahedronGeometry(6,2),shell,X,Y+10,Z)
   for(let i=0;i<6;i++)drum(.31,.31,2,i%2?shell:red,X+7,Y+2*i,Z-4)
   for(let j=0;j<2;j++){
    const a=X-11,b=Z+9*j-4,h=ground(a,b)
    box(7,9,7,0x848381,a,h-1,b);box(7.6,.55,7.5,coal,a,h+3.5,b)
    box(5,.85,.4,coal,a,h+2.5,b+3.5)
   }
   beacons.push([X+7,Y+12,Z-4])
  }else if(id%3===1){
   for(let i=0;i<6;i++)drum(2.58-.17*i,2.75-.17*i,3.2,i%2?red:shell,X,Y-1+i*3.2,Z)
   drum(3,3,.6,coal,X,Y+17,Z);drum(1.48,1.48,2,shell,X,Y+18.2,Z)
   drum(.2,2,1,red,X,Y+19.7,Z);beacons.push([X,Y+18,Z+1.6])
  }
  // Cluster canopies by soil and slope. Only draw near individual islands.
  f.shade=new Float32Array(values.length)
  const trees=new T.InstancedMesh(trunk,pine,2800)
  let n=0
  for(let j=0;j<3200&&n<2795;j++){
   const a=x+(rand()*2-1)*w,b=z+(rand()*2-1)*d,y=ground(a,b)
   if(y<7||y>174||noise(a*.014,b*.014)<-.12||Math.abs(a-X)+Math.abs(b-Z)<37)continue
   if(Math.hypot(ground(a+5,b)-y,ground(a,b+5)-y)>2.65)continue
   for(let k=0;k<5;k++){
    const px=a+rand()*16-8,pz=b+rand()*16-8,r=2.2+rand()*2.35,h=r*(2.5+rand()*1.95)
    // Bake a soft dark footprint towards the lee side of each grove.
    const ix=Math.round((1+(px-x-2)/w)*cells/2),iz=Math.round((1+(pz-z+4)/d)*cells/2)
    if(ix>=0&&iz>=0&&ix<=cells&&iz<=cells)f.shade[iz*(cells+1)+ix]+=r*.081
    pose.position.set(px,ground(px,pz)+h*.42,pz)
    pose.rotation.set(0,rand()*6,.08*rand())
    pose.scale.set(r,h,r);pose.updateMatrix()
    trees.setMatrixAt(n,pose.matrix)
    trees.setColorAt(n++,tint.setHex(k===0?0x566c4b:0x3b5140).multiplyScalar(.6+rand()*.9))
   }
  }
  trees.count=n;trees.computeBoundingSphere();group.add(trees)
  trees.userData.total=n;trees.userData.center=[x,z,Math.max(w,d)]
 }
 const structures=new T.Mesh(mergeGeometries(sheds),new T.MeshLambertMaterial({vertexColors:true,flatShading:true}))
 group.add(structures)
 const lamps=new T.InstancedMesh(new T.SphereGeometry(.73,7,5),new T.MeshBasicMaterial({color:0xff5327}),beacons.length)
 beacons.forEach((p,i)=>lamps.setMatrixAt(i,new T.Matrix4().makeTranslation(...p)))
 group.add(lamps)
 group.userData.update=(eye,q,t,site)=>{
  const destroyed=site?.hp===0
  dome.visible=!destroyed
  dome.material.emissive.setRGB(site&&!destroyed?.24+.19*Math.cos(4*t):0,0,0)
  if(lamps.userData.down!==destroyed){
   lamps.userData.down=destroyed
   lamps.setMatrixAt(0,destroyed?new T.Matrix4().makeScale(0,0,0):new T.Matrix4().makeTranslation(...beacons[0]))
   lamps.instanceMatrix.needsUpdate=true
  }
  lamps.visible=t%1.8<.29
  for(const child of group.children){
   if(!child.userData.center)continue
   const [x,z,r]=child.userData.center
   const dist=Math.hypot(eye.x-x,eye.z-z)-r
   const limit=q<.64?1000:1800
   child.visible=dist<limit
   child.count=Math.ceil(child.userData.total*Math.max(0,Math.min(1,(limit-dist)/550)))
  }
 }
 return group
}
