import {demo} from './asset.js'
import {makeModel} from './model.js'
import {Box3,Vector3} from 'three'
const rigs={}
function rig(g){
 if(rigs[g])return rigs[g]
 const model=makeModel(g==='F')
 // Allocate every optional part before assigning stable geometry numbers.
 const fields=demo()
 model.pose(k=>k.toLowerCase().includes('pole')?20:fields[g+k]?.base??1,'head','B',['L','R','BL','BR'])
 const items=[],geometry=new Map(),blocks=[],desc=[]
 let byte=0
 function put(a){
   const start=byte
   byte+=a.byteLength
   blocks.push(new Uint8Array(a.buffer,a.byteOffset,a.byteLength))
   return start
 }
 model.root.traverse(obj=>{
   if(!obj.isMesh)return
   const geo=obj.geometry
   if(!geometry.has(geo)){
     const p=geo.getAttribute('position'),n=geo.getAttribute('normal')
     const indices=geo.index?Uint32Array.from(geo.index.array):Uint32Array.from({length:p.count},(_,i)=>i)
     geo.computeBoundingBox()
     const r={p:put(p.array),n:put(n.array),i:put(indices),vertices:p.count,count:indices.length,lines:!!geo.userData.lines,min:geo.boundingBox.min.toArray(),max:geo.boundingBox.max.toArray()}
     geometry.set(geo,desc.length);desc.push(r)
   }
   let owner=obj
   while(owner&&!owner.userData.part)owner=owner.parent
   items.push({obj,id:items.length,geo:geometry.get(geo),part:owner?.userData.part||'torso',side:owner?.userData.side||'B'})
 })
 const shapes=desc.map(({p,n,i,vertices,count,lines})=>({p,n,i,vertices,count,lines}))
 return rigs[g]={model,items,blocks,desc,shapes,byte}
}
// Node on the build machine writes the buffers. JavaScriptCore only computes transforms.
export function bake(g){
 const r=rig(g),out=new Uint8Array(r.byte)
 let i=0
 for(const b of r.blocks){out.set(b,i);i+=b.length}
 return out
}
const tr=a=>a.map(x=>Math.round(x*1e6)/1e6)
export function pose(g,get,part,side,shown,spread=false){
 const {model,items,shapes:desc}=rig(g)
 model.pose(get,part,side,shown,spread)
 const pieces=[],box=new Box3(),bounds=new Box3()
 for(const item of items){
  const {obj,id,geo,part,side}=item
  let parent=obj
  while(parent&&parent.visible)parent=parent.parent
  if(parent)continue
  const material=obj.material
  pieces.push({id,geo,part,side,color:material.color.getHex(),lit:material.name==='Signal',m:tr(obj.matrixWorld.elements)})
  if(!item.obj.parent.name.includes(' signal')&&!item.obj.parent.name.startsWith('Column ')){
   bounds.copy(obj.geometry.boundingBox).applyMatrix4(obj.matrixWorld)
   box.union(bounds)
  }
 }
 const span=box.getSize(new Vector3())
 return {pieces,desc,spread,center:tr(box.getCenter(new Vector3()).toArray()),width:Math.max(span.x,span.z,.2),height:Math.max(span.y,.2)}
}
export function gltf(g,frame,settings){
 const {byte,desc,model,items}=rig(g)
 let doc={asset:{version:'2.0',generator:'Infinity 10'},scene:0,scenes:[{nodes:[0]}],nodes:[{name:'Forma_'+g,scale:[.224,.224,.224],children:[],extras:{forma:settings}}],meshes:[],materials:[],accessors:[],bufferViews:[],buffers:[{byteLength:byte}]}
 const mats=new Map(),meshes=new Map(),access=new Map()
 function field(off,count,isIndex=false,limits){
  if(access.has(off))return access.get(off)
  const view=doc.bufferViews.push({buffer:0,byteOffset:off,byteLength:count*(isIndex?4:12),target:isIndex?34963:34962})-1
  const a=doc.accessors.push({bufferView:view,componentType:isIndex?5125:5126,count,type:isIndex?'SCALAR':'VEC3',...limits})-1
  access.set(off,a);return a
 }
 // Keep local transforms rather than folding scaled, rotated ancestors into a shear.
 const hierarchy=new Map([[model.root,0]])
 function nodeFor(obj){
   if(hierarchy.has(obj))return hierarchy.get(obj)
   const parent=nodeFor(obj.parent),index=doc.nodes.length
   const node={name:obj.name||'Forma '+index,translation:obj.position.toArray(),rotation:obj.quaternion.toArray(),scale:obj.scale.toArray()}
   doc.nodes.push(node);hierarchy.set(obj,index)
   if(!doc.nodes[parent].children)doc.nodes[parent].children=[]
   doc.nodes[parent].children.push(index)
   return index
 }
 for(const x of frame.pieces){
   const d=desc[x.geo],k=x.color,key=x.geo+'-'+k
   if(!mats.has(k)){
     const rgb=[k>>16,(k>>8)&255,k&255].map(n=>(n/255)**2.2)
     mats.set(k,doc.materials.push({pbrMetallicRoughness:{baseColorFactor:[...rgb,1],metallicFactor:.22,roughnessFactor:.39},doubleSided:true,...(x.lit?{emissiveFactor:rgb}:{})})-1)
   }
   if(!meshes.has(key)){
     const attributes={POSITION:field(d.p,d.vertices,false,{min:d.min,max:d.max}),NORMAL:field(d.n,d.vertices)}
     meshes.set(key,doc.meshes.push({primitives:[{mode:d.lines?1:4,attributes,indices:field(d.i,d.count,true),material:mats.get(k)}]})-1)
   }
   const index=nodeFor(items[x.id].obj)
   Object.assign(doc.nodes[index],{mesh:meshes.get(key),extras:{part:x.part,side:x.side}})
 }
 return doc
}
