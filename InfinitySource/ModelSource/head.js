// The base matrix is row-major in the serialized UMA layout. The reference
// transforms here were checked in both supplied avatar fixtures. No file offsets.
import {Matrix4, Quaternion, Vector3} from 'three'
import refs from './rest.json'
import {parseFile,offsets,neckKeys} from './asset.js'
const sexes=['M','F']
const bone=(fields,g)=>fields[g+'headMode'].profile.head
const view=b=>new DataView(b)
const read=(b,o,c)=>Array.from({length:c},(_,i)=>view(b).getFloat32(o+i*4,true))
const put=(b,o,a)=>a.forEach((n,i)=>view(b).setFloat32(o+i*4,n,true))
const same=(a,b,t=0)=>a.length===b.length&&a.every((v,i)=>Number.isFinite(v)&&Math.abs(v-b[i])<=t)
const format=a=>a.map(n=>String(+n.toPrecision(7))).join('  ·  ')
const matrix=a=>new Matrix4().fromArray(a).transpose()
const local=a=>new Matrix4().compose(new Vector3(...a.slice(0,3)),new Quaternion(...a.slice(3,7)).normalize(),new Vector3(...a.slice(7)))
const no=()=>{throw Error('Không xác minh được ma trận đầu. Hãy chọn Xương hoặc dùng lại tệp gốc.')}
const ok=x=>{if(!x)no()}
function data(buffer,f,g){
 const h=bone(f,g),at=Number.isInteger(h.bind)?h.bind-60:-1
 return {h,at,t:read(buffer,h.offset,10),b:at>=0?read(buffer,at,16):[],normal:f[g+'headMode'].base===1}
}
function eligible(v,g){
 const r=refs[g]
 return v.normal&&same(v.t.slice(3,7),r.local.slice(3,7),1e-6)&&same(v.b,r.matrix)
}
function candidate(v,g){
 const r=refs[g]
 if(!v.normal||!same(v.t,r.local)||same(v.b,r.matrix)||!same(v.b.slice(12),[0,0,0,1]))return
 const decoded=local(r.local).multiply(matrix(v.b)).multiply(matrix(r.matrix).invert())
 const p=new Vector3(),q=new Quaternion(),s=new Vector3()
 decoded.decompose(p,q,s)
 const result=[...p.toArray(),...r.local.slice(3,7),...s.toArray()].map(Math.fround)
 if(!result.slice(0,3).every(n=>Math.abs(n)<2)||!result.slice(7).every(n=>n>=.00099&&n<10.001))return
 if(!same(local(result).elements,decoded.elements,0.000003))return
 // Reversing a Float32 matrix can introduce sub-micrometre roundoff.
 return result.map((n,i)=>Math.abs(n-r.local[i])<.0000003?r.local[i]:n)
}
export function decodeHeads(source){
 let buffer=source,fields=parseFile(source)
 const mesh={M:false,F:false}
 for(const g of sexes){
  const v=data(source,fields,g),t=candidate(v,g)
  if(!t)continue
  if(buffer===source)buffer=source.slice(0)
  put(buffer,v.h.offset,t)
  put(buffer,v.at,refs[g].matrix)
  mesh[g]=true
 }
 if(buffer!==source)fields=parseFile(buffer)
 return {source,buffer,fields,mesh}
}
export function allowMesh(buffer,fields,g){
 if(!buffer)return false
 const v=data(buffer,fields,g)
 return eligible(v,g)
}
export function adjusted(fields,edits,g){
 const r=refs[g].local
 const value=k=>edits[g+k]??fields[g+k]?.base
 return edits[g+'pitch']!=null||neckKeys.some(k=>edits[g+k]!=null)||value('headMode')!==1||['hpX','hpY','hpZ','head','depth','wide','neck','neckW','headPole'].some((k,i)=>Math.abs(value(k)-(i<3?r[i]:1))>1e-6||edits[g+k]!=null)
}
export function encodeHeads(logical,origin,choice){
 const f=parseFile(logical)
 let out=logical
 for(const g of sexes){
  if(!choice[g])continue
  const r=refs[g],v=data(logical,f,g)
  ok(eligible(v,g)&&v.t.slice(0,3).every(n=>Math.abs(n)<2)&&v.t.slice(7).every(n=>n>=.001&&n<=10))
  if(same(r.local,v.t))continue
  if(out===logical)out=logical.slice(0)
  if(origin.mesh[g]&&same(read(origin.buffer,v.h.offset,10),v.t)){
   // Do not rewrite an untouched imported mesh with recomputed float values.
   put(out,v.at,read(origin.source,v.at,16))
  } else {
   const b=local(r.local).invert().multiply(local(v.t)).multiply(matrix(r.matrix))
   const serialized=b.transpose().toArray().map(Math.fround)
   ok(serialized.every(Number.isFinite))
   put(out,v.at,serialized.slice(0,12))
  }
  put(out,v.h.offset,r.local)
  const back=candidate(data(out,f,g),g)
  ok(back&&same(back,v.t,0.000004))
 }
 if(out!==logical){
  const check=decodeHeads(out)
  for(const g of sexes){
   const decoded=data(check.buffer,check.fields,g),expected=data(logical,f,g)
   ok(same(decoded.t,expected.t,.000004))
  }
 }
 return out
}
export function summary(buffer,original){
 const d=decodeHeads(buffer)
 const out=[]
 for(const g of sexes){
  const f=d.fields,v=data(d.buffer,f,g),mode=f[g+'headMode'].base
  const label=d.mesh[g]?'Lưới':mode===2?'Đã cắt':mode===3?'Gắn thân':'Trên cổ'
  if(original){
   const bytes=new Uint8Array(buffer),before=new Uint8Array(original)
   for(const [offset,len] of [[v.h.offset,40],[f[g+'headMode'].profile.neck.offset,12],[v.at,64],[v.h.end+4,4]]){
    if(offset<0)continue
    for(let i=offset;i<offset+len;i++)if(bytes[i]!==before[i])throw Error('Avatar đã thay đổi phần đầu đang giữ. Không xuất tệp.')
   }
  }
  const move=offsets(g,k=>f[g+k].base)
  out.push((g==='M'?'Nam':'Nữ')+' · '+label,'Hạ / trước / trái (%)   '+format([move.drop,move.front,move.shift]),'Cổ XYZ   '+format(read(d.buffer,f[g+'headMode'].profile.neck.offset,3)),'Đầu XYZ   '+format(v.t.slice(0,3)),'Cúi (+) / ngả (−)   '+Number(f[g+'pitch'].base.toFixed(3))+'°','Xoay XYZW   '+format(v.t.slice(3,7)),'Tỉ lệ XYZ   '+format(v.t.slice(7)))
 }
 return out.join('\n')
}
