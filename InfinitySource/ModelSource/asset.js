import rest from './rest.json'
import knownBones from './ids.json'
import {Vector3,Quaternion,Matrix4,Matrix3} from 'three'
// Layout descriptors for the supported UMA UnityFS base meshes.
// Match by names, hierarchy and the serialized bind-pose hash list.
const groups = {
 arm:[['arm','Chiều dài tay','*Arm','x'],['fore','Dài cẳng tay','*ForeArm','x'],['width','Độ dày tay','*Arm','yz'],['palm','Cỡ bàn tay','*Hand','xyz'],['pole','Tay cột','*_Finger#','w']],
 shoulder:[['shoulder','Độ dài vai','*Clav','x'],['shoulderW','Độ dày vai','*Clav','yz'],['shoulderPole','Vai cột','*Clav','w']],
 head:[['headMode','Gắn đầu','Head','!'],['head','Chiều dài đầu','Head','x'],['wide','Chiều rộng đầu','Head','z'],['depth','Chiều sâu đầu','Head','y'],['neck','Chiều dài cổ','Neck','x'],['neckW','Độ dày cổ','Neck','yz'],['hpX','Vị trí đầu X','Head','X'],['hpY','Vị trí đầu Y','Head','Y'],['hpZ','Vị trí đầu Z','Head','Z'],['headPole','Đầu cột','Head','w']],
 torso:[['stature','Chiều cao toàn thân','Hips','x'],['size','Kích cỡ toàn thân','Bip01','xyz'],['breadth','Chiều rộng toàn thân','Hips','z'],['bodyDepth','Độ dày toàn thân','Hips','y'],['height','Chiều dài thân trên','Spine','x'],['chest','Chiều rộng thân','Spine','z'],['thick','Chiều sâu thân','Spine','y']],
 gun:[['gunX','Chiều dài · X','Weapon','x'],['gunY','Chiều cao · Y','Weapon','y'],['gunZ','Bề dày · Z','Weapon','z']],
 leg:[['leg','Chiều dài chân','*LegUpper','x'],['calf','Dài cẳng chân','*Leg','x'],['legW','Độ dày chân','*LegUpper','yz'],['foot','Cỡ bàn chân','*Ankle','xyz'],['legPole','Chân cột','*Toe','w']]
}
export {groups}
export const sexNames={M:'Nam',F:'Nữ'}, tabs={shoulder:'Vai',arm:'Tay',head:'Đầu',torso:'Cơ thể',leg:'Chân',gun:'Súng'},sideNames={L:'Trái',R:'Phải',B:'Cả hai',BR:'Lưng phải',BL:'Lưng trái'}
export const mounts={R:'Right_Weapon',L:'Left_Weapon',BR:'Right_Spine_Weapon',BL:'Left_Spine_Weapon'}
export const slots={R:'Tay phải',L:'Tay trái',BR:'Lưng phải',BL:'Lưng trái'}
export function fields(cb){
 for(const sex of ['M','F'])for(const [tab,rows] of Object.entries(groups))for(const [key,label,bones,axes] of rows){
  for(const side of tab==='gun'?Object.keys(mounts):['arm','leg','shoulder'].includes(tab)?['L','R']:['']){
   const names=tab==='gun'?[mounts[side]]:[bones].flat().map(s=>s.replace('*',side==='L'?'Left':'Right').replace('#',sex==='M'?'21':'11'))
   cb({id:sex+side+key,sex,tab,side,key,names,axes,label})
  }
 }
}
// Original local positions of the two supported base heads, in the neck's axes.
// The torso-facing controls use percent of an approximately .90 unit avatar.
const ref={
 M:[-.04462028294801712,-.003953742794692516,-5.966066751739163e-9,.236369506],
 F:[-.03881515562534332,-.003953742794692516,-5.9661395823695784e-9,.303573161]
}
export const positions=['hpX','hpY','hpZ']
// Keep the local head pivot at rest when moving the neck subtree. Coordinates
// are relative to Spine1. The two supported rigs have different rest frames.
export const neckKeys=['npX','npY','npZ']
const restNeck={
 M:[-.14370475709438324,-.010202114470303059,-6.007416430975354e-8,6.180791284598336e-14,3.991768551259156e-7,-.14392010867595673,.9895893335342407],
 F:[-.12443061918020248,-.02135535143315792,-6.67748309979288e-8,1.330124161855184e-13,4.947232241647725e-7,-.17836859822273254,.9839637875556946]
}
const restAxis=g=>new Quaternion(...restNeck[g].slice(3)).normalize()
export function groupPosition(g,params,profile,share=1,sizes=[1,1,1]){
 const axis=restAxis(g)
 if(profile){
  if(!Number.isFinite(profile.q.w))
   throw Error('Góc xoay cổ trong tệp khác khung chuẩn. Hãy dùng bản có liên kết đầu và cổ chuẩn.')
 }
 const pivot=ref[g].slice(0,3)
 const delta=new Vector3(...toLocal(g,params)).sub(new Vector3(...pivot))
 check(Number.isFinite(share)&&share>=0&&share<=1,'Tỉ lệ di chuyển cổ không hợp lệ.')
 const root=delta.clone().multiplyScalar(share).applyQuaternion(axis).add(new Vector3(...restNeck[g].slice(0,3)))
 const local=pivot.map((v,i)=>{
  if(share===1)return v
  check(Number.isFinite(sizes[i])&&Math.abs(sizes[i])>=.0001,'Hãy tăng kích thước cổ trước khi di chuyển đầu.')
  return Math.fround(v+delta.getComponent(i)*(1-share)/sizes[i])
 })
 return {pivot:local,neck:root.toArray().map(Math.fround)}
}
function localDelta(g,get){
 const xyz=neckKeys.map(k=>get(k))
 if(!xyz.every(Number.isFinite))return [0,0,0]
 return new Vector3(...xyz).sub(new Vector3(...restNeck[g].slice(0,3))).applyQuaternion(restAxis(g).invert()).toArray()
}

export function neckOffsets(sex,get){
 const [x,y,z,s]=ref[sex],c=Math.sqrt(1-s*s)
 const [a,b,d]=localDelta(sex,get)
 return {drop:(a*c+b*s)/.009,front:(-a*s+b*c)/.009,shift:d/.009}
}
export function offsets(sex,get){
 const [x,y,z,s]=ref[sex], c=Math.sqrt(1-s*s)
 const attached=get('headMode')===3
 const d=attached?[0,0,0]:localDelta(sex,get)
 const length=attached?1:(get('neck')??1),width=attached?1:(get('neckW')??1)
 const dx=((get('hpX')-x)*length+d[0])/.009,dy=((get('hpY')-y)*width+d[1])/.009
 const round=v=>Math.round(v*1000)/1000||0
 return {drop:round(dx*c+dy*s),front:round(-dx*s+dy*c),shift:round(((get('hpZ')-z)*width+d[2])/.009)}
}
export function toLocal(sex,{drop,front,shift}){
 const [x,y,z,s]=ref[sex], c=Math.sqrt(1-s*s)
 return [x+.009*(c*drop-s*front),y+.009*(s*drop+c*front),z+.009*shift].map(Math.fround)
}
export const eps=Math.fround(.001)
export const maskKeys={head:['head','wide','depth'],arm:['arm','width'],leg:['leg','legW']}
export const poleKeys={arm:'pole',leg:'legPole',shoulder:'shoulderPole',head:'headPole'}
export function invisible(part,get,side=''){
 return (part==='head'&&get('headMode')===2)||maskKeys[part].every(k=>Math.abs(get(k,side))<=.002)
}
export function demo(){
 const out={}
 for(const g of ['M','F'])out[g+'pitch']={id:g+'pitch',sex:g,tab:'head',key:'pitch',side:'',base:0,targets:[]}
 for(const g of ['M','F'])neckKeys.forEach((key,i)=>{
  const id=g+key
  out[id]={id,sex:g,tab:'head',key,side:'',base:restNeck[g][i],targets:[]}
 })
 fields(f=>out[f.id]={...f,base:positions.includes(f.key)?ref[f.sex][positions.indexOf(f.key)]:1,targets:[]});return out
}
const problem='Không đọc được cấu trúc xương. Hãy chọn assetindexer UnityFS có dữ liệu UMA chưa nén như tệp mẫu.'
const check=(v,msg=problem)=>{if(!v)throw Error(msg)}
// Positions are local to the hand in the serialized UMA pose. The component
// order in this rig is right (+X), up (+Z), front (-Y) in the root frame.
export const shiftKeys=['handPosX','handPosY','handPosZ']
const anchors={
 ML:[-.05334024131298065,-.0035147094167768955,-.0007634329376742244],
 FL:[-.05334022268652916,-.0035147476010024548,-.0007634067442268133],
 MR:[-.053340282291173935,-.0035147094167768955,.0007632470224052668],
 FR:[-.05334030091762543,-.0035146712325513363,.0007632446358911693]
}
export function mountMatch(side,xyz){
 const ref=anchors['M'+side]
 if(xyz.every((v,i)=>v===ref[i]))return 'Khớp chính xác'
 if(xyz.every((v,i)=>Math.abs(v-ref[i])<=1e-6))return 'Khớp gần đúng'
 return 'Đang dùng XYZ trong tệp đã chỉnh'
}
function resolveHands(sex,bones,byHash,values){
 const result={}
 for(const side of ['L','R']){
  const left=side==='L',stem=left?'Left':'Right',key=sex+side
  const [hash,parentId]=knownBones[stem+'_Weapon']
  const candidates=bones.filter(b=>{
   if(b.parent!==parentId||!byHash.has(parentId))return false
   // A relabelled slot with the same ID and parent still belongs to this hand.
   // Changed coordinates alone never qualify a different transform.
   if(b.hash!==hash&&(byHash.has(hash)||b.name!=='bone_'+stem+'_Weapon'))return false
   return values(b,0,3).every(v=>Number.isFinite(v)&&Math.abs(v)<100)
  })
  if(candidates.length!==1)continue
  const b=candidates[0],seen=new Set(),mat=new Matrix4()
  let par=byHash.get(b.parent),valid=true
  while(par){
   if(seen.has(par.hash)){valid=false;break}
   seen.add(par.hash)
   const q=new Quaternion(...values(par,3,4)),scale=new Vector3(...values(par,7,3))
   if(scale.x===0||scale.y===0||scale.z===0||Math.abs(q.length()-1)>.005){valid=false;break}
   mat.premultiply(new Matrix4().compose(new Vector3(),q.normalize(),scale))
   if(par.hash===knownBones.Bip01[0])break
   par=byHash.get(par.parent)
  }
  valid=valid&&par?.hash===knownBones.Bip01[0]
  const frame=new Matrix3().set(1,0,0, 0,0,1, 0,-1,0).multiply(new Matrix3().setFromMatrix4(mat))
  const peak=Math.max(...frame.elements.map(Math.abs)),d=frame.determinant()
  const rawOnly=!valid||!Number.isFinite(d)||Math.abs(d)<=Math.max(1e-24,1e-12*peak**3)
  if(rawOnly)frame.identity()
  result[side]={b,frame,rawOnly,inverse:frame.clone().invert(),ref:anchors[key],renamed:b.name!=='bone_'+stem+'_Weapon'}
 }
 return result
}
export function shiftWorld(spec,xyz,base){
 return new Vector3().fromArray(xyz).sub(new Vector3().fromArray(base)).applyMatrix3(spec.frame).toArray()
}
export function shiftLocal(spec,shift,base){
 return new Vector3().fromArray(shift).applyMatrix3(spec.inverse).add(new Vector3().fromArray(base)).toArray().map(Math.fround)
}

export function parseFile(buffer){
 const dv=new DataView(buffer), bytes=new Uint8Array(buffer)
 const u=i=>dv.getUint32(i,true), fl=i=>dv.getFloat32(i,true)
 const text=(i,l)=>String.fromCharCode(...bytes.subarray(i,i+l))
 check(bytes.length>=256 && text(0,8)==='UnityFS\0','Tệp này không phải assetindexer dạng UnityFS.')
 // UnityFS v6 assets may be unaligned in the outer file. Ignore any appended
 // bytes past the declared bundle when identifying records, but preserve them on save.
 let p=12
 for(let i=0;i<2;i++){while(p<128&&bytes[p]!==0)p++;check(p<128);p++}
 const endOfBundle=dv.getUint32(p+4)
 check(dv.getUint32(p)===0&&endOfBundle<=bytes.length&&endOfBundle>p+20,'Kích thước tệp UnityFS không khớp. Hãy thử bản tải đầy đủ.')
 // Search byte sequences directly so binary data is never passed to a text codec.
 const uniqueMesh=word=>{
  let p=-1,match=-1
  while((p=bytes.indexOf(word.charCodeAt(0),p+1))!==-1&&p+word.length<=endOfBundle){
   if(text(p,word.length)!==word||p<4||u(p-4)!==word.length)continue
   check(match===-1,'Tệp có nhiều bộ xương cùng tên. Không thể xác định đúng mục để sửa.')
   match=p
  }
  return match
 }
 const profiles={}
 function rig(sex){
  const mesh=sex==='M'?'BaseBoneMale':'BaseBoneFemale'
  const off=uniqueMesh(mesh+'_Mesh')
  const align=n=>off+4*Math.ceil((n-off)/4)
  check(off>=4 && u(off-4)===mesh.length+5,'Thiếu '+mesh+'_Mesh. Chọn tệp assetindexer UMA có dữ liệu xương chưa nén.')

  let pos=align(off+mesh.length+5)
  check(u(pos)===mesh.length && text(pos+4,mesh.length)===mesh)
  pos=align(pos+4+mesh.length)
  check(u(pos)===0&&u(pos+4)===0)
  const count=u(pos+8), matrices=pos+12
  check(count>10 && count<400 && matrices+count*64<bytes.length)
  let start=matrices+count*64
  // Walk past the empty mesh streams, not into another base mesh.
  while(start<matrices+count*64+256 && u(start)===0)start+=4
  const n=u(start);check(n>=count&&n<=400)
  const byHash=new Map(),bones=[]
  pos=start+4
  for(let j=0;j<n;j++){
   const len=u(pos+40); check(len>=1&&len<=128)
   let name=text(pos+44,len).replace(/\0+$/,'')
   if(!/^[\w .-]+$/.test(name))name='(đã đổi tên)'
   const end=align(pos+44+len)
   const b={name,offset:pos,len,end,hash:u(end),parent:u(end+4)}
   check(!byHash.has(b.hash))
   for(let k=0;k<10;k++) check(Number.isFinite(fl(pos+4*k)))
   bones.push(b);byHash.set(b.hash,b);pos=end+8
  }
  check(pos+12+4*count<=endOfBundle&&u(pos)===n&&u(pos+8)===count)
  for(let k=0;k<count;k++){
   const bone=byHash.get(u(pos+12+4*k));check(bone && !bone.bind)
   bone.bind=matrices+64*k+60
   check([4,8,12].every(n=>Number.isFinite(fl(bone.bind-n))))
  }
  // Identify the real head by its stable identifier. Some samples also
  // have a weapon slot or a neck with the literal name bone_Head.
  const head=byHash.get(0x8221786e),neck=byHash.get(0x05c358a1),chest=byHash.get(0xa41ff7b2)
  check(head&&neck&&chest&&neck.parent===chest.hash&&chest.parent===knownBones.Spine[0]&&byHash.has(chest.parent))
  const cut=neck.name==='bone_Head'&&chest.name==='bone_'&&head.parent===neck.hash
  const attached=head.parent===chest.hash
  check(attached||head.parent===neck.hash,'Liên kết đầu đã thay đổi. Tệp cần có đầu nối với cổ hoặc thân trên.')
  const canCut=neck.len===9&&chest.len===11&&(cut||(neck.name==='bone_Neck'&&chest.name==='bone_Spine1'))
  const sign=cut?-1:1,values=(b,index,n)=>Array.from({length:n},(_,j)=>fl(b.offset+(j+index)*4))
  const q=new Quaternion(...values(neck,3,4));q.w*=sign
  const attitude=new Quaternion(...values(head,3,4))
  const canAttach=Math.abs(q.length()-1)<.01&&Math.abs(attitude.length()-1)<.01
  q.normalize()
  // Chest-parented heads do not inherit translation of the neck.
  const origin=new Vector3(...restNeck[sex].slice(0,3))
  const localPos=new Vector3(...values(head,0,3))
  if(attached)localPos.sub(origin).applyQuaternion(q.clone().invert())
  // A renamed attachment is a distinct transform even when its text matches.
  // Only expose the matching record in the uploaded layout. Leave all other slots alone.
  const item=byHash.get(0xeaf3f835)
  const aux=item?.name==='bone_Head'&&item.parent===chest.hash?item:null
  const named=bones.filter(b=>b.name==='bone_Head').length
  const swapped=neck.name==='bone_Hips'||byHash.get(knownBones.Hips[0])?.name==='bone_Neck'
  const profile=profiles[sex]={swapped,bones,canCut,canAttach,hands:resolveHands(sex,bones,byHash,values),aux,named,head,neck,chest,q,origin,attitude,pos:localPos.toArray().map(Math.fround),mode:cut?2:attached?3:1}
  return name=>{
   if(name==='Head')return head
   if(name==='Neck')return neck
   const canonical=name==='Bip01'?name:'bone_'+name
   const [hash,parent]=knownBones[name]||[]
   const named=bones.filter(b=>b.name===canonical)
   const known=byHash.get(hash)
   const b=known||(named.length===1?named[0]:null)
   if(name.endsWith('_Weapon')){
    if(!b||b.parent!==parent||!byHash.has(parent))return null
   }else check(b&&(b.name===canonical||b.parent===parent),'Không xác định được xương '+name+'.')
   return b
  }
 }
 const map={M:rig('M'),F:rig('F')},data={},seen=new Set()
 fields(f=>{
  const targets=[],profile=profiles[f.sex]
  if(f.key==='headMode'){
   data[f.id]={...f,profile,targets,base:profile.mode};return
  }
  for(const name of f.names){
   const b=map[f.sex](name)
   if(!b&&f.tab==='gun')return
   for(const axis of f.axes){
    const position=positions.includes(f.key)
    const at=axis==='w'?b.bind:b.offset+(position?0:28)+4*'xyz'.indexOf(axis.toLowerCase())
    check(at>0&&at+4<=bytes.length&&!seen.has(at));seen.add(at)
    const orig=fl(at)
    check(Number.isFinite(orig)&&(!position||Math.abs(orig)<100),'Vị trí đầu nằm ngoài phạm vi hỗ trợ.')
    targets.push({at,orig,name:b.name,axis:axis==='w'?'m33':(position?'Vị trí ':'Tỉ lệ ')+axis.toUpperCase()})
   }
  }
  const value=positions.includes(f.key)?profile.pos[positions.indexOf(f.key)]:(profile.mode===2&&neckField(f.key)?Math.abs(targets[0].orig):targets[0].orig),base=(!positions.includes(f.key)&&Math.abs(value-1)<.00001)?1:value
  data[f.id]={...f,targets,base}
 })
 for(const g of ['M','F']){
  neckKeys.forEach((key,i)=>{
   const id=g+key,b=profiles[g].neck,at=b.offset+i*4,axis='XYZ'[i],orig=fl(at)
   check(!seen.has(at)&&Number.isFinite(orig)&&Math.abs(orig)<100)
   seen.add(at)
   data[id]={id,key,sex:g,tab:'head',side:'',label:'Vị trí cổ '+axis,rawPos:true,base:orig,
     targets:[{at,orig,name:b.name,axis:'Vị trí '+axis}]}
  })
  for(const [side,spec] of Object.entries(profiles[g].hands)){
   shiftKeys.forEach((key,i)=>{
    const id=g+side+key,at=spec.b.offset+i*4,axis='XYZ'[i],orig=fl(at)
    check(!seen.has(at)&&Number.isFinite(orig));seen.add(at)
    data[id]={id,sex:g,tab:'gun',side,key,handPos:true,rawPos:true,base:orig,
     label:'AIM · Vị trí '+axis,targets:[{at,orig,name:spec.b.name,axis:'Vị trí '+axis}]}
   })
  }
  const pr=profiles[g],q=pr.attitude.clone()
  if(pr.mode===3)q.premultiply(pr.q.clone().invert())
  data[g+'pitch']={id:g+'pitch',key:'pitch',sex:g,tab:'head',side:'',label:'Cúi / ngả đầu',base:nodAngle(g,q),targets:[]}
  const b=profiles[g].aux
  if(!b)continue
  for(const [i,k] of rawKeys.entries()){
   const key='aux_'+k,id=g+key,axis='XYZ'[i%3],position=i<3,at=b.offset+(position?0:28)+4*(i%3)
   const orig=fl(at)
   check(!seen.has(at)&&Number.isFinite(orig))
   seen.add(at)
   data[id]={id,sex:g,tab:'head',side:'',key,aux:true,rawPos:position,base:orig,
    label:'Mục phụ · '+(position?'Vị trí ':'Tỷ lệ ')+axis,
    targets:[{at,orig,name:b.name,axis:(position?'Vị trí ':'Tỉ lệ ')+axis}]}
  }
 }
 return data
}
export const rawKeys=['hpX','hpY','hpZ','head','depth','wide']
export const modeNames={1:'Trên cổ',2:'Đã cắt',3:'Gắn thân'}
const neckField=k=>k==='neck'||k==='neckW'
export function patched(source,fields,edits){
 const buffer=source.slice(0),d=new DataView(buffer)
 const get=id=>edits[id]??fields[id].base
 const writeText=(bone,name)=>{
  check(name.length<=bone.len)
  for(let i=0;i<bone.len;i++)d.setUint8(bone.offset+44+i,name.charCodeAt(i)||0)
 }
 const writeFloats=(at,a)=>a.forEach((v,i)=>{check(Number.isFinite(v));d.setFloat32(at+4*i,v,true)})
 for(const [id,value] of Object.entries(edits)){
  const f=fields[id]
  check(f&&Number.isFinite(value)&&((f.rawPos||positions.includes(f.key))?Math.abs(value)<100:Math.abs(value)<=100000))
  if(f.key==='headMode'||neckField(f.key)||positions.includes(f.key))continue
  for(const t of f.targets){
   check(d.getFloat32(t.at,true)===t.orig)
   d.setFloat32(t.at,value,true)
  }
 }
 for(const g of ['M','F']){
  const {head,neck,chest,q,origin,attitude,mode,canCut,canAttach}=fields[g+'headMode'].profile
  const next=get(g+'headMode'),cut=next===2,attached=next===3
  check([1,2,3].includes(next))
  if((mode===2)!==cut){
   check(canCut,'Giữ nguyên liên kết cổ đã tùy chỉnh trong tệp này.')
   writeText(neck,cut?'bone_Head':'bone_Neck')
   writeText(chest,cut?'bone_':'bone_Spine1')
   d.setFloat32(neck.offset+24,-d.getFloat32(neck.offset+24,true),true)
  }
  for(const k of ['neck','neckW']){
   const id=g+k
   if((mode===2)===cut&&!(id in edits))continue
   for(const t of fields[id].targets)d.setFloat32(t.at,(cut?-1:1)*(edits[id]??Math.abs(t.orig)),true)
  }
  const reparent=(mode===3)!==attached
  if(reparent){
   check(canAttach,'Góc xoay đã sửa không hỗ trợ đổi điểm gắn đầu.')
   d.setUint32(head.end+4,attached?chest.hash:neck.hash,true)
   const orientation=(attached?q.clone():q.clone().invert()).multiply(attitude).normalize()
   writeFloats(head.offset+12,orientation.toArray())
  }
  if(g+'pitch' in edits){
   const deg=edits[g+'pitch']
   check(Math.abs(deg)<=180&&attitude.length()>1e-7,'Góc đầu không hợp lệ.')
   const local=attitude.clone().normalize()
   if(mode===3)local.premultiply(q.clone().invert())
   local.multiply(new Quaternion().setFromAxisAngle(zAxis,(fields[g+'pitch'].base-deg)*Math.PI/180)).normalize()
   if(attached)local.premultiply(q)
   writeFloats(head.offset+12,local.toArray())
  }
  if(reparent||(attached&&positions.some(k=>(g+k) in edits))){
   const v=new Vector3(...positions.map(k=>get(g+k)))
   if(attached)v.applyQuaternion(q).add(origin)
   writeFloats(head.offset,v.toArray())
  }else{
   positions.forEach((key,i)=>{if(g+key in edits)d.setFloat32(head.offset+i*4,edits[g+key],true)})
  }
 }
 return buffer
}
export function verifyExport(copy,fields,edits){
 const actual=parseFile(copy)
 const verify=v=>check(v,'Giá trị đầu hoặc tỷ lệ sau khi ghi không khớp.')
 for(const g of ['M','F']){
  const get=k=>edits[g+k]??fields[g+k].base
  verify(get('headMode')===actual[g+'headMode'].base)
  for(const k of positions){
   if(get('headMode')===3)verify(Math.abs(get(k)-actual[g+k].base)<.000002+Math.abs(get(k))*2e-7)
   else verify(Math.fround(get(k))===actual[g+k].targets[0].orig)
  }
  for(const k of rawKeys){
   const id=g+'aux_'+k
   if(fields[id])verify(actual[id]?.base===Math.fround(edits[id]??fields[id].base))
  }
 }
 for(const [id,f] of Object.entries(fields))if(f.handPos){
  verify(actual[id]?.handPos&&actual[id].base===Math.fround(edits[id]??f.base))
 }
 for(const [id,val] of Object.entries(edits)){
  const f=actual[id]
  verify(f)
  if(f.key==='pitch'){verify(Math.abs(f.base-val)<.0001);continue}
  if(f.key==='headMode'||positions.includes(f.key))continue
  verify(f.targets.every(t=>(neckField(f.key)&&actual[f.sex+'headMode'].base===2?-t.orig:t.orig)===Math.fround(val)))
 }
}
// A positive nod tilts the top of the head toward local +Y (front).
const zAxis=new Vector3(0,0,1)
function nodAngle(g,attitude){
 const residual=new Quaternion(...rest[g].local.slice(3,7)).normalize().invert().multiply(attitude.clone().normalize())
 const d=-360*Math.atan2(residual.z,residual.w)/Math.PI
 return Math.fround(((d+540)%360)-180)
}
// Extra head records attached to the chest do not inherit the real head's pose.
// Move only those records, once in chest space. Descendants already inherit it.
export function followHeads(reference,copy,filter=0,edits={}){
 const before=parseFile(reference),after=parseFile(copy),src=new DataView(reference),dst=new DataView(copy)
 const read=(d,b,i,n)=>Array.from({length:n},(_,k)=>d.getFloat32(b.offset+4*(i+k),true))
 const position=(d,b)=>new Vector3(...read(d,b,0,3))
 const rotation=(d,b)=>new Quaternion(...read(d,b,3,4)).normalize()
 const scale=(d,b)=>new Vector3(...read(d,b,7,3))
 function frame(d,p){
  const point=position(d,p.head),q=rotation(d,p.head),sz=scale(d,p.head)
  if(p.head.parent===p.neck.hash){
   const neckQ=rotation(d,p.neck),neckS=scale(d,p.neck)
   point.multiply(neckS).applyQuaternion(neckQ).add(position(d,p.neck))
   q.premultiply(neckQ)
   sz.multiply(neckS)
  }
  return {point,q,sz}
 }
 for(const g of ['M','F']){
  const prev=before[g+'headMode'].profile,next=after[g+'headMode'].profile
  if(next.mode===2)continue
  // A preset writes an absolute attachment every time. Its reference is the
  // rest pose, even after reopening an already posed file. Other linked records
  // follow only the change since import and keep their individual offsets.
  function restFrame(){
   const t=rest[g].local,q=restAxis(g)
   const s=g==='M'?new Vector3(1,1,1):new Vector3(1.0000001192092896,1.0000001192092896,1)
   const point=new Vector3(...t.slice(0,3)).multiply(s).applyQuaternion(q).add(new Vector3(...restNeck[g].slice(0,3)))
   return {point,q:q.multiply(new Quaternion(...t.slice(3,7)).normalize()),sz:s.multiply(new Vector3(...t.slice(7)))}
  }
  const a=filter||prev.mode===2?restFrame():frame(src,prev),b=frame(dst,next)
  if(a.point.equals(b.point)&&a.q.equals(b.q)&&a.sz.equals(b.sz))continue
  const delta=b.q.clone().multiply(a.q.clone().invert()).normalize()
  const ratio=b.sz.toArray().map((x,i)=>Math.abs(a.sz.getComponent(i))<1e-7?1:x/a.sz.getComponent(i))
  for(const extra of next.bones){
   if(extra.name!=='bone_Head'||extra.hash===next.head.hash||extra.parent!==next.chest.hash||![3097930275,3941857333].includes(extra.hash))continue
   if(filter&&extra.hash!==filter)continue
   if(!filter&&extra.hash===next.aux?.hash&&rawKeys.some(k=>g+'aux_'+k in edits))continue
   const point=position(dst,extra).sub(a.point).applyQuaternion(a.q.clone().invert())
      .multiply(new Vector3(...ratio)).applyQuaternion(b.q).add(b.point)
   const put=(i,values)=>values.forEach((x,k)=>{
    check(Number.isFinite(x)&&Math.abs(x)<100000,'Phần đầu phụ vượt giới hạn.')
    dst.setFloat32(extra.offset+4*(i+k),x,true)
   })
   put(0,point.toArray())
   // Drag replaces position and scale only. Existing rotations have already
   // followed the incremental pose in checkedCopy and must not rotate twice.
   if(!(filter===3941857333&&prev.aux)&&!a.q.equals(b.q))put(3,delta.clone().multiply(new Quaternion(...read(dst,extra,3,4))).toArray())
   if(!a.sz.equals(b.sz))put(7,scale(dst,extra).multiply(new Vector3(...ratio)).toArray())
  }
 }
 parseFile(copy)
 return copy
}
