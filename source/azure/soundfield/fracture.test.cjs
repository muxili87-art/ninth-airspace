const assert=require('node:assert/strict'),THREE=require('three')
const js=require('esbuild').buildSync({entryPoints:['fracture.js'],bundle:true,format:'cjs',external:['three'],write:false})
const mod={}
new Function('module','require',js.outputFiles[0].text)(mod,require)
for(const heavy of [false,true]){
 const g=new THREE.BufferGeometry()
 g.setAttribute('position',new THREE.Float32BufferAttribute([-12,0,0,12,0,0,0,0,4],3))
 g.setAttribute('color',new THREE.Float32BufferAttribute([0,0,0,1,1,1,.5,.5,.5],3))
 g.computeVertexNormals()
 const pieces=mod.exports.split(g,heavy),cut=heavy?6:2.5
 let area=0
 pieces.forEach((q,k)=>{
  const pos=q.attributes.position
  for(let n=0;n<pos.count;n++){
   const x=pos.getX(n)
   assert.ok(k===0?x<=-cut:k===2?x>=cut:Math.abs(x)<=cut)
   assert.ok(Math.abs(q.attributes.color.getX(n)-(x+12)/24)<1e-6)
   if(n%3===0){
    const v=[0,1,2].map(i=>new THREE.Vector3().fromBufferAttribute(pos,n+i))
    area+=new THREE.Triangle(...v).getArea()
   }
  }
 })
 assert.ok(Math.abs(area-48)<1e-5)
}
