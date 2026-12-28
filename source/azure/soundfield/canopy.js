import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Bake a single branched crown at startup. Orthogonal fins share one mipmapped mask.
export function canopy(u){
 const tile=document.createElement('canvas');tile.width=128;tile.height=192
 const g=tile.getContext('2d')
 let seed=7244
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 g.fillStyle='#726458';g.fillRect(62,6,4,186)
 for(let k=0;k<148;k++){
  const level=rand(),sign=k%2?1:-1
  const y=4+level*146
  const size=(6+level**.68*49)*(.52+.53*rand())
  const light=(.84-.41*level)*(.48+.7*rand())
  for(let n=0;n<28;n++){
   const t=n/28,a=64+sign*t*size,b=y+size*(.56*t-.21*t*t)
   const gray=Math.round(Math.min(255,300*light*(.49+.8*t+.37*rand())))
   g.fillStyle='rgb('+gray+','+gray+','+gray+')'
   const len=2+(1-t)*size*(.16+.27*rand())
   g.beginPath();g.moveTo(a,b+3);g.lineTo(a+sign*(3+rand()*4),b)
   g.lineTo(a+sign*len*.45,b-len);g.fill()
  }
 }
 const map=new T.CanvasTexture(tile)
 const geometry=mergeGeometries([new T.PlaneGeometry(2.6,1),new T.PlaneGeometry(2.6,1).rotateY(Math.PI*.5)])
 const material=new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.22})
 material.onBeforeCompile=s=>{
  s.uniforms.sunset=u.day
  s.vertexShader='varying float crownLight;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   crownLight=.8+uv.y*.38+uv.x*.19;`)
  s.fragmentShader='uniform float sunset; varying float crownLight;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   diffuseColor.rgb*=mix(vec3(1.14,1.19,1.23),vec3(1.,.89,.78),sunset)*crownLight;`)
 }
 return {geometry,material}
}
