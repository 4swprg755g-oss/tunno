import {Matrix4, Quaternion, Vector3} from 'three'
import {parseFile} from './asset.js'
import keys from './ids.json'
// Only bake these transforms. Matrix slot 15 belongs to the pillar editor.
const animated=new Set(['Bip01','Hips','Spine','Head','Neck'].map(name=>keys[name][0]))
const bad=msg=>{throw new Error(msg||'Không đối chiếu được lưới. Hãy dùng bản Xương hoặc nạp lại bản gốc.')}
function values(view,offset,n){return Array.from({length:n},(_,i)=>view.getFloat32(offset+4*i,true))}
function local(v){
 const q=new Quaternion(...v.slice(3,7))
 if(q.length()<1e-8||v.slice(7).some(n=>Math.abs(n)<1e-6||Math.abs(n)>100))bad()
 return new Matrix4().compose(new Vector3(...v.slice(0,3)),q.normalize(),new Vector3(...v.slice(7)))
}
function matrix(d,at){
 const a=values(d,at,16)
 if(a.some(x=>!Number.isFinite(x))||a.slice(12,15).some(x=>Math.abs(x)>1e-6))bad()
 a[15]=1
 return new Matrix4().fromArray(a).transpose()
}
function validate(a,b){
 if(!a.elements.every((x,i)=>Number.isFinite(x)&&Math.abs(x-b.elements[i])<=4e-5*(1+Math.abs(b.elements[i]))))bad()
}
export function surface(reference,logical){
 if(!reference||reference.byteLength!==logical.byteLength)bad()
 const old=parseFile(reference),now=parseFile(logical),output=logical.slice(0)
 const src=new DataView(reference),desired=new DataView(logical),out=new DataView(output)
 const counters=[]
 for(const g of ['M','F']){
  const before=old[g+'headMode'].profile,after=now[g+'headMode'].profile
  const bones=after.bones,byID=new Map(bones.map(b=>[b.hash,b]))
  const originalByID=new Map(before.bones.map(node=>[node.hash,node]))
  if(bones.length!==before.bones.length||originalByID.size!==bones.length||byID.size!==bones.length)bad()
  const a=new Map(),b=new Map(),changed=new Set()
  for(let i=0;i<bones.length;i++){
   // Renaming an attachment can move every subsequent record and matrix block.
   // Bind the old transform by ID within the rig, never by byte offset or order.
   const node=bones[i],base=originalByID.get(node.hash)
   if(!base||!!node.bind!==!!base.bind)bad()
   if(node.parent!==base.parent&&![keys.Head[0],3097930275,3941857333].includes(node.hash))bad()
   const pose=values(desired,node.offset,10)
   const from=animated.has(node.hash)?values(src,base.offset,10):pose
   // A structural change stays on the skeleton, including its name and orientation.
   const structural=node.parent!==base.parent||node.name!==base.name
   if(structural&&animated.has(node.hash)){
    if(node.parent!==base.parent)from.splice(0,7,...pose.slice(0,7))
    if(node.name!==base.name)from.splice(3,7,...pose.slice(3))
   }
   if(pose.some((x,i)=>x!==from[i])){
    changed.add(node.hash)
    for(let k=0;k<10;k++)if(from[k]!==pose[k])out.setFloat32(node.offset+4*k,from[k],true)
   }
   a.set(node.hash,from);b.set(node.hash,pose)
  }
  let count=0
  for(const node of bones){
   if(!node.bind||!changed.size)continue
   let cursor=node
   const chain=[],seen=new Set()
   while(cursor){
    if(seen.has(cursor.hash))bad()
    seen.add(cursor.hash);chain.unshift(cursor.hash);cursor=byID.get(cursor.parent)
   }
   if(!chain.some(key=>changed.has(key)))continue
   // Ancestors shared by the original and target poses cancel exactly.
   const tail=chain.slice(chain.findIndex(key=>changed.has(key)))
   const product=table=>tail.reduce((m,key)=>m.multiply(local(table.get(key))),new Matrix4())
   const base=product(a),target=product(b),at=node.bind-60
   const initial=matrix(desired,at)
   const expected=target.clone().multiply(initial)
   if(Math.abs(base.determinant())<1e-12)bad()
   const coeff=base.clone().invert().multiply(expected).transpose().toArray()
   for(let i=0;i<12;i++){
    const value=Math.fround(coeff[i])
    if(!Number.isFinite(value)||Math.abs(value)>1e5)bad()
    out.setFloat32(at+i*4,value,true)
   }
   if(out.getUint32(node.bind,true)!==desired.getUint32(node.bind,true))bad()
   validate(base.multiply(matrix(out,at)),expected)
   count++
  }
  if(changed.size&&!count)bad()
  counters.push((g==='M'?'Nam':'Nữ')+' · '+count+' ma trận')
 }
 parseFile(output)
 return {output,report:counters.join('\n')}
}
