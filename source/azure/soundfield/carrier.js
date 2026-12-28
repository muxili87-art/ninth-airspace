import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const shipAngle=.37
function asphalt(){
 const c=document.createElement('canvas');c.width=384;c.height=1536
 const g=c.getContext('2d');g.scale(3.84,4);g.translate(50,192)
 g.fillStyle='#424953';g.fillRect(-50,-192,100,384)
 function strip(x,z,w,l,col){g.fillStyle=col;g.fillRect(x,z,w,l)}
 for(let i=0;i<28000;i++)strip(Math.random()*100-50,Math.random()*384-192,.09+Math.random()*.6,Math.random()*1.3,i%2?'#83889721':'#11172823')
 for(let z=-180;z<=180;z+=5)strip(-50,z,100,.07,'#a1a5ab55')
 for(let x=-45;x<=45;x+=5)strip(x,-180,.055,360,'#070f1c59')
 const white='#e7e7d9',gold='#f0b549'
 for(let j=0;j<2;j++){
 g.save()
 if(j){g.translate(-10,0);g.rotate(.123)}
 const z=j?-45:-170,end=j?174:48
 for(const x of [-13,13]){
 strip(x,z,.53,end-z,white)
 strip(x+1,z,.24,end-z,j?gold:white)
 }
 strip(-.26,z,.52,end-z,gold)
 for(let i=z;i<end;i+=6)strip(-1.14,i,.52,3.2,white)
 for(let i=0;i<550;i++)strip((Math.random()-.5)*12,Math.random()*118+end-138,.11,Math.random()*21,'#141d2740')
 g.restore()
 }
 for(let z of [82,91,100,109])strip(-20,z,39,.22,'#121922')
 g.font='bold 18px Arial';g.fillStyle=white;g.fillText('08',-10,-138)
 for(const side of [-1,1]){
 for(let z=-112;z<148;z+=23){
 strip(side*28,z,7*side,.26,gold);strip(side*28,z,.28,17,white)
 }
 for(let z=-165;z<166;z+=6)strip(18*side,z,.52,3.5,white)
 }
 for(let j=0;j<15;j++)strip(-13+j*1.8,159,.75,7,white)
 for(let j=0;j<2;j++){
 g.strokeStyle=white;g.lineWidth=.45;g.beginPath();g.arc(-30,80+j*30,9,0,Math.PI*2);g.stroke()
 g.font='bold 10px Arial';g.fillText('H',-33.5,84+j*30)
 }
 strip(13,-32,23,105,'#09122169')
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
}
export function carrier(){
 const group=new T.Group(),parts=[],lamps=[]
 group.rotation.y=shipAngle
 const steel=0x737f85,edge=0x9da8a9,gun=0x38434c,black=0x19272f
 function add(geo,x,y,z,color,ry=0,lit=false){
  const a=geo.index?geo.toNonIndexed():geo
  a.deleteAttribute('uv');a.rotateY(ry);a.translate(x,y,z)
  const col=new T.Color(color),buf=new Float32Array(a.attributes.position.count*3)
  for(let i=0;i<buf.length;i+=3)col.toArray(buf,i)
  a.setAttribute('color',new T.BufferAttribute(buf,3));(lit?lamps:parts).push(a)
 }
 function box(x,y,z,w,h,d,col,ry,lit=false){add(new T.BoxGeometry(w,h,d),x,y,z,col,ry,lit)}
 function pole(x,y,z,r,h,col){add(new T.CylinderGeometry(r*.82,r,h,10),x,y,z,col)}
 const outline=[[-23,177],[24,177],[31,161],[31,108],[43,92],[43,7],[34,-10],[34,-86],[24,-106],[22,-162],[16,-178],[-16,-178],[-23,-162],[-25,-116],[-43,-79],[-45,64],[-37,82],[-36,138]]
 function hull(y0,y1,k0,k1,color){
  const pts=[]
  for(let j=0;j<outline.length;j++){
   let [x,z]=outline[j],[a,b]=outline[(j+1)%outline.length]
   const lo=[x*k0,y0,z*(.8+.2*k0)],hi=[x*k1,y1,z*(.8+.2*k1)],lo2=[a*k0,y0,b*(.8+.2*k0)],hi2=[a*k1,y1,b*(.8+.2*k1)]
   pts.push(...lo,...hi,...lo2,...hi,...hi2,...lo2)
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.computeVertexNormals();add(g,0,0,0,color)
 }
 hull(-2,1.6,.58,.63,0x552e2a);hull(1.6,13,.63,.76,gun);hull(13,19,.76,.97,steel);hull(19,21,.97,1,black);hull(21,22,1,1,edge)
 const shape=new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z)))
 const deck=new T.ShapeGeometry(shape),uv=deck.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,.5+uv.getX(j)/100,.5+uv.getY(j)/384)
 deck.rotateX(-Math.PI/2)
 const surface=new T.Mesh(deck,new T.MeshStandardMaterial({map:asphalt(),roughness:.83,side:T.DoubleSide}))
 surface.position.y=22;group.add(surface)
 for(let j=0;j<outline.length;j++){
  const [x,z]=outline[j],[a,b]=outline[(j+1)%outline.length],l=Math.hypot(a-x,b-z)
  for(let i=0;i<l;i+=6){
   const X=x+(a-x)*i/l,Z=z+(b-z)*i/l
   box(X,22.2,Z,.43,.29,.65,j<10?0x94efff:0xffbb62,0,true)
   box(X*.94,17,Z*.98,2.1,1.55,2.9,black)
  }
 }
 for(const side of [-1,1])for(let z of [-65,-27,35,81,135]){
  const x=side*(z>100?31:side<0?43:38)
  box(x,17,z,8,3,15,steel);box(x,18.6,z,8.4,.65,15.2,gun)
  pole(x,20,z,2.1,3,edge);add(new T.SphereGeometry(1.55,10,6),x,21,z,0xc9d1ce)
 }
 // Island, glazed bridges, radar arrays and communications mast.
 for(let [x,y,z,w,h,d,c] of [[27,29,25,14,14,51,steel],[27,37,27,12,9,39,edge],[27,45,31,9,8,20,steel],[27,49,30,12,1,21,black]]){
  box(x,y,z,w,h,d,c)
 }
 for(let [y,z,w,d] of [[34,12,19,32],[40,20,17,29],[46,29,15,22]]){
  box(27,y,z,w,2.8,d,black);box(27,y+1.58,z,w+1,.6,d+1,edge)
  for(let s of [-1,1])for(let i=-d/2;i<d/2;i+=2.8)box(27+s*w/2,y,z+i,.32,3,.32,edge)
 }
 pole(27,57,32,1,19,gun)
 for(let i=0;i<4;i++){
  box(27,51+i*3.8,32,14-i*2,.48,3,edge)
  pole(22+i*3,53+i*3.8,32,.15,9,black)
 }
 box(27,66,32,11,2.7,.75,gun,.35);box(27,69,32,.65,.65,.65,0xff4120,0,true)
 for(let z of [1,46,60]){
  pole(27,37,z,1.4,13,steel);add(new T.SphereGeometry(2.9,14,10),27,44,z,0xd6deda)
 }
 // Folded parked aircraft
 for(let [x,z,side] of [[-34,-54,1],[-34,-35,1],[-34,-16,1],[-34,3,1],[-34,22,1],[26,106,-1],[26,128,-1],[25,-67,-1],[25,-48,-1]]){
  box(x,22.1,z,12,.08,9,gun)
  box(x,23.2,z,13,1.12,1.84,edge)
  for(let a of [-1,1]){
   box(x-side*1.2,23.2,z+2.7*a,4.5,.44,5.7,steel,a*side*-.43)
   box(x-side*5,24.25,z+a,2.2,2.6,.29,gun)
  }
  box(x+side*3,23.9,z,3,.77,1,black)
 }
 for(let i=0;i<4;i++)box(-26,22.8,41+6*i,2.5,1.55,4,0xdd8b23)
 group.add(new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.7})))
 group.add(new T.Mesh(mergeGeometries(lamps),new T.MeshBasicMaterial({vertexColors:true})))
 return group
}
