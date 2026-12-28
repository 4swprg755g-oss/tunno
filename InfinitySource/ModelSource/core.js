import {surface} from './surface.js'
import {decodeHeads,encodeHeads,allowMesh,adjusted,summary} from './head.js'
import {bake,pose,gltf} from './scene.js'
import {followHeads,groups,tabs,slots,offsets,toLocal,positions,neckKeys,groupPosition,maskKeys,poleKeys,rawKeys,shiftKeys,shiftWorld,shiftLocal,parseFile,patched,verifyExport,demo,invisible} from './asset.js'
export {bake}
import {decode,encode} from './base64.js'
export {archive} from './zip.js'
const genders=['M','F'],sides=['L','R'],arms=['arm','shoulder','leg'],modes=['head','shoulder','arm','torso','leg','gun','float','aim']
const xyz=['X','Y','Z'],axes=['drop','front','shift'],moves=['horizontal','vertical','distance']
const places={base:[0,0,0],chest:[19,12,0],belly:[30,10,0],hip:[40,10,0]}
const other=g=>g==='M'?'F':'M'
const fresh=()=>({g:'M',tab:'head',side:'B',linked:true,mesh:{M:false,F:false},edits:{},saved:{},shown:{M:[],F:[]},both:false,extra:false})
let origin=null,S=fresh(),map=demo(),raw=null,filename='',past=[],future=[],group='',cache
const clone=o=>JSON.parse(JSON.stringify(o))
const read=id=>S.edits[id]??map[id]?.base??1
const has=id=>!!map[id]
const gendersIn=()=>S.linked?genders:[S.g]
const sites=g=>Object.keys(slots).filter(k=>has(g+k+'gunX'))
const hands=g=>sides.filter(k=>has(g+k+shiftKeys[0]))
const dual=()=>arms.includes(S.tab)
const lr=()=>dual()?(S.side==='B'?sides:[S.side]):S.tab==='gun'||S.tab==='aim'?[S.side]:['']
const head=g=>offsets(g,k=>read(g+k))
const profile=g=>map[g+'headMode']?.profile
const valid=(v,k)=>Number.isFinite(v)&&(positions.includes(k.replace(/^aux_/,''))||neckKeys.includes(k)||shiftKeys.includes(k)?Math.abs(v)<100:Math.abs(v)<=100000)
function put(id,v){
 const field=map[id]
 if(!field)return
 const n=Math.fround(v)
 if(!valid(n,field.key))throw Error('Giá trị vượt phạm vi hỗ trợ.')
 if(n===Math.fround(field.base)||(field.key==='pitch'&&Math.abs(n-field.base)<.00002))delete S.edits[id];else S.edits[id]=n
}
function shown(g,s,on){const a=new Set(S.shown[g]);if(on)a.add(s);else a.delete(s);S.shown[g]=[...a]}
function normalize(){
 const {g,tab}=S
 if(!profile(g)?.aux)S.extra=S.both=false
 if(tab==='aim'||tab==='gun'){
  const choices=tab==='aim'?hands(g):sites(g)
  if(!choices.includes(S.side))S.side=choices[0]||''
 }else if(!dual()||!['B','R','L'].includes(S.side))S.side='B'
}
function setHead(g,p,whole=false,share=.5,magic=false){
 const rig=profile(g)
 if(whole){
  mode(g,1)
  if(invisible('head',k=>read(g+k)))for(const key of maskKeys.head)put(g+key,1)
  S.mesh[g]=false
 }
 if(magic){
  mode(g,3)
  const target=groupPosition(g,p,rig,share)
  target.neck.forEach((n,i)=>put(g+neckKeys[i],n))
  toLocal(g,p).forEach((n,i)=>put(g+positions[i],n))
 }else if(read(g+'headMode')===1&&!S.mesh[g]){
  const target=groupPosition(g,p,rig,share,[read(g+'neck'),read(g+'neckW'),read(g+'neckW')])
  target.neck.forEach((n,i)=>put(g+neckKeys[i],n))
  target.pivot.forEach((n,i)=>put(g+positions[i],n))
 }else{
  // Keep the separate mesh, detached head and raw editing modes available.
  const start=groupPosition(g,{drop:0,front:0,shift:0})
  start.neck.forEach((n,i)=>put(g+neckKeys[i],n))
  toLocal(g,p).forEach((n,i)=>put(g+positions[i],n))
 }
}
function mode(g,n){
 const p=profile(g)
 if(p&&!p.canCut&&((n===2)!==(p.mode===2)))throw Error('Cổ đã đổi tên. Hãy giữ nguyên liên kết.')
 if(p&&!p.canAttach&&((n===3)!==(p.mode===3)))throw Error('Góc đầu đã sửa. Không thể đổi vị trí gắn.')
 if(n===2&&read(g+'headMode')!==2){S.saved[g+'headMode']=read(g+'headMode');S.saved[g+'headPole']=read(g+'headPole');put(g+'headPole',1)}
 if(n!==2&&read(g+'headMode')===2)put(g+'headPole',S.saved[g+'headPole']??1)
 if(n!==1)S.mesh[g]=false
 put(g+'headMode',n)
}
function hide(g,s,on){
 for(const k of [...maskKeys[S.tab],poleKeys[S.tab]]){
  const id=g+s+k
  if(on){S.saved[id]=read(id);put(id,k===poleKeys[S.tab]?1:.001)}
  else{put(id,S.saved[id]??1);delete S.saved[id]}
 }
}
function currentMap(){return raw&&Object.keys(S.edits).length?parseFile(patched(raw,map,S.edits)):map}
function hand(g,side=S.side,fit=currentMap()){
 const spec=fit[g+'headMode']?.profile?.hands?.[side]
 if(!spec)return null
 const ids=shiftKeys.map(k=>g+side+k),base=ids.map(id=>map[id].base),pos=ids.map(read)
 return {ids,base,pos,spec,delta:shiftWorld(spec,pos,base)}
}
function editHand(k,n){
 const fit=currentMap(),a=hand(S.g,S.side,fit)
 if(!a)throw Error('Không có điểm gắn hợp lệ.')
 const local=shiftKeys.indexOf(k),at=moves.indexOf(k)
 const delta=a.delta.slice(),pos=a.pos.slice()
 if(local>=0){pos[local]=n;delta.splice(0,3,...shiftWorld(a.spec,pos,a.base))}
 else if(at>=0&&!a.spec.rawOnly)delta[at]=n
 for(const g of gendersIn()){
  const h=hand(g,S.side,fit)
  if(!h||g!==S.g&&(a.spec.rawOnly||h.spec.rawOnly))continue
  const out=k==='ref'?h.spec.ref:k==='origin'?h.base:g===S.g&&local>=0?pos:shiftLocal(h.spec,delta,h.base)
  h.ids.forEach((id,i)=>put(id,out[i]))
 }
}
function edit(k,n){
 if(S.tab==='aim')return editHand(k,n)
 for(const g of gendersIn()){
  if(S.tab==='float'){
   for(const prefix of S.both?['','aux_']:[S.extra?'aux_':'']){
    if(!has(g+prefix+k))throw Error('Mẫu còn lại không có mục phụ.')
    if(!prefix&&positions.includes(k)&&read(g+'headMode')===3)throw Error('Dùng mục Đầu để chỉnh vị trí đang gắn vào thân.')
    put(g+prefix+k,n)
   }
  }else if(k==='pitch'){
   S.mesh[g]=false
   put(g+'pitch',n)
  }else if(axes.includes(k))setHead(g,{...head(g),[k]:n})
  else if((k==='neck'||k==='neckW')&&headState(g)===1&&!S.mesh[g]){
   const before=head(g)
   put(g+k,n)
   if(positions.some(key=>g+key in S.edits))setHead(g,before)
  }
  else for(const side of lr()){
   if(S.tab==='gun'&&sites(g).includes(side))shown(g,side,true)
   if(k==='gunAll')for(const [key] of groups.gun)put(g+side+key,n)
   else put(g+side+k,n)
  }
 }
}
function reset(all){
 if(all){S.mesh={...origin?.mesh};S.edits={};S.saved={};S.shown=initialShown();return}
 for(const g of gendersIn())for(const f of Object.values(map)){
  if(f.sex!==g)continue
  const scope=S.tab==='aim'?(f.handPos&&f.side===S.side)||['pole','shoulderPole'].includes(f.key):S.tab==='float'?(f.aux||rawKeys.includes(f.key)):f.tab===S.tab&&(!f.side||lr().includes(f.side))
  if(scope){delete S.edits[f.id];delete S.saved[f.id]}
 }
 if(S.tab==='head')for(const g of gendersIn())S.mesh[g]=!!origin?.mesh[g]
 if(S.tab==='gun')for(const g of gendersIn())shown(g,S.side,initialShown()[g].includes(S.side))
}
function initialShown(){
 const out={M:[],F:[]}
 for(const g of genders)out[g]=sites(g).filter(s=>groups.gun.some(([k])=>Math.abs(map[g+s+k].base-1)>.00001))
 return out
}
function sync(src,n){
 if(src==='off'){S.linked=false;return}
 if(genders.includes(src)){
  const dst=other(src)
  for(const f of Object.values(map)){
   if(f.sex!==src||f.handPos||neckKeys.includes(f.key)||positions.includes(f.key)||!has(dst+f.id.slice(1)))continue
   const id=dst+f.id.slice(1)
   if(f.key==='headMode')mode(dst,read(f.id));else put(id,read(f.id))
   if(S.saved[f.id]!=null)S.saved[id]=S.saved[f.id];else delete S.saved[id]
  }
  S.mesh[dst]=!!S.mesh[src]&&allowMesh(raw,map,dst)
  setHead(dst,head(src))
  const fit=currentMap()
  for(const side of sides){
   const a=hand(src,side,fit),b=hand(dst,side,fit)
   if(!a||!b||a.spec.rawOnly||b.spec.rawOnly)continue
   const v=shiftLocal(b.spec,shiftWorld(a.spec,a.pos,a.spec.ref),b.spec.ref)
   b.ids.forEach((id,i)=>put(id,v[i]))
  }
  S.shown[dst]=S.shown[src].filter(s=>sites(dst).includes(s))
 }
 if(n>0)for(const f of Object.values(map))if(f.tab==='gun'&&!f.handPos){put(f.id,n);shown(f.sex,f.side,true)}
 S.linked=true
}
function load(a){
 const item=decodeHeads(decode(a.data)),buf=item.buffer,next=item.fields
 const old=S
 const state=fresh();state.g=old.g;state.mesh={...item.mesh}
 if(a.keep){
  for(const [id,n] of Object.entries(old.edits))if(next[id]&&Math.fround(n)!==Math.fround(next[id].base))state.edits[id]=n
  for(const [id,n] of Object.entries(old.saved))if(next[id])state.saved[id]=n
 }
 verifyExport(patched(buf,next,state.edits),next,state.edits)
 for(const g of genders){
  if((state.edits[g+'headMode']??next[g+'headMode'].base)!==1||(state.edits[g+'headPole']??next[g+'headPole'].base)!==1)state.mesh[g]=false
 }
 origin=item;raw=buf;map=next;S=state;filename=a.name;past=[];future=[];S.shown=initialShown()
 for(const g of genders)for(const s of sites(g))if(groups.gun.some(([key])=>S.edits[g+s+key]!=null))shown(g,s,true)
}
function applyGLB(c){
 if(!c||![1,2,3].includes(c.version)||!genders.includes(c.sex)||!c.values)throw Error('Cần GLB xuất từ Forma.')
 const g=c.sex
 if(typeof c.spread==='boolean')S.spread={...S.spread,[g]:c.spread}
 let count=0
 for(const [id,n] of Object.entries(c.values)){
  const f=map[id]
  if(!f||f.sex!==g||f.aux||f.handPos)continue
  if(!valid(n,f.key)||f.key==='headMode'&&![1,2,3].includes(n))throw Error('GLB có thông số không hợp lệ.')
  if(f.key==='headMode')mode(g,n);else put(id,n)
  count++
 }
 if(!count)throw Error('GLB thiếu thông số Forma.')
 S.g=g;S.linked=true;S.shown[g]=(Array.isArray(c.shown)?c.shown:[]).filter(k=>sites(g).includes(k))
 for(const [id,x] of Object.entries(c.saved||{}))if(map[id]?.sex===g&&valid(x,map[id].key))S.saved[id]=x
}
const floatKey=(g,aux,k)=>g+(aux?'aux_':'')+k
const headState=g=>read(g+'headMode')
const decimal=n=>Object.is(n,-0)?'-0':n.toPrecision(9)
function verifyHeads(before,after,map,values){
 const src=new DataView(before),out=new DataView(after)
 if(src.byteLength!==out.byteLength)throw Error('Kích thước tệp không khớp.')
 for(const g of ['M','F']){
  const mode=map[g+'headMode'].base,next=values[g+'headMode']??mode
  for(const extra of [false,true])for(const k of rawKeys){
   const id=floatKey(g,extra,k),f=map[id]
   if(!f)continue
   if(!extra&&positions.includes(k)&&(next===3||mode===3))continue
   const at=f.targets[0].at
   if(id in values?out.getFloat32(at,true)!==Math.fround(values[id]):src.getUint32(at,true)!==out.getUint32(at,true))throw Error('Đối chiếu Float32 thất bại ở '+id+'.')
  }
 }
}
function checkedCopy(){
 const copy=patched(raw,map,S.edits)
 verifyExport(copy,map,S.edits)
 verifyHeads(raw,copy,map,S.edits)
 // For non-structural S.edits every byte outside selected targets must match.
 const allowed=new Set()
 const allow=(at,n=4)=>{for(let i=0;i<n;i++)allowed.add(at+i)}
 for(const [id] of Object.entries(S.edits)){
  const f=map[id],profile=map[f.sex+'headMode'].profile
  const {head,neck,chest,mode}=profile
  if(f.key==='headMode'){
   if((mode===2)!==(headState(f.sex)===2)){
    allow(neck.offset+24,16);allow(neck.offset+44,neck.len);allow(chest.offset+44,chest.len)
   }
   if((mode===3)!==(headState(f.sex)===3)){allow(head.end+4);allow(head.offset,28)}
  }else if(f.key==='pitch')allow(head.offset+12,16)
  else if(positions.includes(f.key)&&headState(f.sex)===3)allow(head.offset,12)
  else for(const t of f.targets)allow(t.at)
 }
 const bytes=new Uint8Array(copy),previous=new Uint8Array(raw)
 for(let i=0;i<bytes.length;i++)if(bytes[i]!==previous[i]&&!allowed.has(i))throw Error('Có dữ liệu thay đổi ngoài phần đã chọn. Không lưu tệp.')
 return followHeads(raw,copy,0,S.edits)
}
const pole=(g,s,k,on)=>{
 const id=g+s+k
 if(!on&&read(id)>1)S.saved[id]=read(id)
 put(id,on?(S.saved[id]>1?S.saved[id]:k==='pole'?(g==='M'?500:256):32):1)
}
const frame=()=>pose(S.g,(k,s='')=>read(S.g+s+k),S.tab==='aim'?'gun':S.tab==='float'?'head':S.tab,S.side,S.shown[S.g],S.spread?.[S.g]??profile(S.g)?.swapped??false)
const hidden=(g,s)=>maskKeys[S.tab]&&invisible(S.tab,(k,t='')=>read(g+t+k),s)
function state(){
 const {g,tab,side,linked,extra,both}=S,rows=[]
 const prefix=g+(extra?'aux_':'')
 const add=(id,label,v,lo=.1,hi=10,step=.01,unit='×',mixed=false,locked=false)=>{
  if(!Number.isFinite(v))throw Error('Không thể hiển thị giá trị này.')
  rows.push({id,label,v,lo,hi,step,unit,mixed,locked})
 }
 const canAux=!!profile(g)?.aux
 let rawOnly=false
 if(tab==='aim'){
  const h=hand(g)
  if(h){
   rawOnly=h.spec.rawOnly===true
   if(!rawOnly)moves.forEach((k,i)=>add(k,['Ngang · phải +','Độ cao · lên +','Chiều sâu · ra trước +'][i],h.delta[i],-.1,.1,.0001,''))
   shiftKeys.forEach((k,i)=>add(k,'Vị trí cục bộ · '+xyz[i],h.pos[i],-.25,.25,.0001,''))
  }
 }else if(tab==='float'){
  rawKeys.forEach((k,i)=>add(k,(i<3?'Vị trí':'Tỷ lệ')+' · '+xyz[i%3],read(prefix+k),i<3?-1:.001,i<3?1:4,i<3?.00001:.01,'',false,i<3&&(!extra||both)&&headState(g)===3))
 }else{
  if(tab==='head'){
   const v=head(g)
   add('pitch','Cúi (+) / ngả đầu (−)',read(g+'pitch'),-85,85,.5,'°')
   axes.forEach((k,i)=>add(k,['Hạ đầu','Đưa ra trước','Lệch trái (+) / phải (−)'][i],v[k],[-80,-45,-55][i],[80,45,55][i],.1,'%'))
  }
  if(tab==='gun'&&side){
   const vals=groups.gun.map(([k])=>read(g+side+k))
   add('gunAll','Kích cỡ chung',vals[0],.1,10,.01,'×',new Set(vals).size>1)
  }
  for(const [k,label] of groups[tab]){
   if(k==='headMode'||positions.includes(k))continue
   const vals=lr().filter(s=>has(g+s+k)).map(s=>read(g+s+k))
   if(!vals.length)continue
   const p=k===poleKeys[tab]
   add(k,label,vals[0],p?1:.1,p?5000:10,p?1:.01,p?'':'×',new Set(vals).size>1)
  }
 }
 const toggles=[]
 if(poleKeys[tab])for(const s of dual()?sides:['']){
  toggles.push({id:s,on:read(g+s+poleKeys[tab])>1})
 }
 const available=tab==='aim'?hands(g):tab==='gun'?sites(g):dual()?['B','L','R']:[]
 const pillars=['pole','shoulderPole'].map(id=>({id,left:read(g+'L'+id),right:read(g+'R'+id)}))
 const changedMesh=genders.filter(x=>!!S.mesh[x]!==!!origin?.mesh[x])
 const headConflict=genders.some(x=>S.mesh[x]||adjusted(map,S.edits,x))
 const headSpecial=genders.some(x=>S.mesh[x]||read(x+'headMode')!==1||invisible('head',k=>read(x+k),''))
 const meshEnabled=!!S.mesh[g],canMesh=gendersIn().every(x=>allowMesh(raw,map,x)&&S.edits[x+'pitch']==null&&read(x+'headMode')===1&&read(x+'headPole')===1)
 return {g,tab,side,linked,filename,pillars,fileChecks:inspectSource(),avatarGroupPosition:[...axes.map(k=>head('M')[k]),read('Mpitch')],avatarColumns:columnState(),avatarHeadPosition:positions.map(k=>read('M'+k)),avatarDimensions:Object.fromEntries(dimensionKeys.map(k=>[k,read(g+k)])),canMesh,meshEnabled,headConflict,headSpecial,dirty:Object.keys(S.edits).length+changedMesh.length,undo:past.length>0,redo:future.length>0,extra,both,canAux,available,rows,toggles,headMode:headState(g),hidden:!!lr().every(s=>hidden(g,s)),visible:S.shown[g].includes(side),rawOnly,hasHands:hands(g).length>0}
}
function report(scope){
 if(!raw)throw Error('Nạp assetindexer trước khi xem Float32.')
 const copy=encodeHeads(checkedCopy(),origin,S.mesh),before=new DataView(origin.source),after=new DataView(copy)
 const out=[]
 for(const g of genders){
  if(scope!=='changed'&&g!==S.g)continue
  if(!S.mesh[g]&&!origin.mesh[g])continue
  const at=profile(g).head.bind-60
  for(let i=0;i<12;i++){
   const start=at+i*4,a=before.getFloat32(start,true),b=after.getFloat32(start,true)
   if(a!==b)out.push((g==='M'?'Nam':'Nữ')+' · Lưới đầu '+(i+1),decimal(a)+' → '+decimal(b))
  }
 }
 for(const f of Object.values(map)){
  if(scope==='changed'?!(f.id in S.edits):f.sex!==S.g||!(S.tab==='float'?rawKeys.includes(f.key)||f.aux:S.tab==='aim'?(f.handPos||['pole','shoulderPole'].includes(f.key)):f.tab===S.tab)||f.side&&S.side!=='B'&&S.side!==f.side)continue
  out.push([f.sex==='M'?'Nam':'Nữ',f.label,slots[f.side]||''].join('  '))
  if(f.key==='pitch'){
   const head=profile(f.sex).head
   for(let i=0;i<4;i++){
    const at=head.offset+12+i*4
    out.push('bone_Head · Xoay '+'XYZW'[i]+'  '+decimal(before.getFloat32(at,true))+' → '+decimal(after.getFloat32(at,true)))
   }
  }
  if(f.key==='headMode')out.push('Liên kết '+f.base+' → '+read(f.id))
  for(const t of f.targets){
   const a=before.getFloat32(t.at,true),b=after.getFloat32(t.at,true)
   out.push(t.name+' · '+t.axis+'  '+decimal(a))
   if(a!==b)out.push('→ '+decimal(b))
  }
  out.push('')
 }
 return out.join('\n')||'Chưa có thay đổi.'
}
const columnKeys=['pole','legPole','shoulderPole']
const dimensionKeys=['head','wide','depth','size','stature','breadth','bodyDepth','height','chest','thick','neck','neckW']
function columnState(){
 const values={}
 for(const side of sides)for(const key of columnKeys){
  const flags=genders.map(g=>read(g+side+key)>1)
  values[side+key]=flags[0]===flags[1]?Number(flags[0]):-1
 }
 return values
}
// Read-only. Inspect the loaded bytes, never inferred gameplay or the draft.
function inspectSource(){
 if(!origin)return []
 const src=new DataView(origin.source),rows=[]
 for(const g of genders){
  const p=profile(g),rig=p.bones,detected=[]
  const named=rig.filter(b=>b.name==='bone_Head'&&b.hash!==p.head.hash)
  if(named.length)detected.push('Trùng tên bone_Head ở '+named.map(b=>b.hash===3097930275?'điểm gắn vũ khí':b.hash===3941857333?'điểm gắn ba lô':b.hash===p.neck.hash?'cổ':'điểm gắn khác').join(', ')+'.')
  if(p.swapped)detected.push('Tên cổ và hông bị đổi.')
  if(p.mode===2)detected.push('Cổ mang tên đầu, xương ngực bị đổi tên.')
  if(p.mode===3)detected.push('Đầu gắn trực tiếp vào thân.')
  if(origin.mesh[g])detected.push('Tệp dùng ma trận lưới đầu.')
  const bad=rig.filter(b=>b.bind&&(!Number.isFinite(src.getFloat32(b.bind,true))||Math.abs(src.getFloat32(b.bind,true)-1)>.001))
  if(bad.length)detected.push('Ma trận khác chuẩn · '+bad.map(b=>b.name+' = '+src.getFloat32(b.bind,true).toPrecision(5)).join(', ')+'.')
  const tiny=rig.filter(b=>[28,32,36].every(k=>Math.abs(src.getFloat32(b.offset+k,true))<=.002))
  if(tiny.length)detected.push('Tỉ lệ gần 0 · '+tiny.map(b=>b.name).join(', ')+'.')
  const eye=rig.filter(b=>/eye|pupil|iris/i.test(b.name))
  detected.push(eye.length?'Có '+eye.length+' mục liên quan đến mắt.':'Không có xương mắt riêng theo tên.')
  rows.push((g==='M'?'Nam':'Nữ')+' · '+rig.length+' xương\n'+detected.join(' '))
 }
 return rows
}
function prepareAvatar(request){
 if(!raw)throw Error('Hãy nạp tệp Avatar.')
 const previous=S
 let accepted=false
 S=clone(S)
 try{
  for(const g of genders){
   const params=head(g)
   for(const [key,value] of Object.entries(request.dimensions||{})){
    if(!dimensionKeys.includes(key)||!Number.isFinite(value)||value<0.1||value>10)throw Error('Tỉ lệ cơ thể ngoài giới hạn.')
    if(['head','wide','depth'].includes(key))S.mesh[g]=false
    put(g+key,value)
   }
   if(request.magic||Object.keys(request.groupMove||{}).length){
    for(const [key,v] of Object.entries(request.groupMove||{})){
     if(!axes.includes(key)||!Number.isFinite(v)||Math.abs(v)>({drop:.801,front:.451,shift:.551})[key])
      throw Error('Vị trí đầu và cổ vượt giới hạn.')
     params[key]=v*100
    }
    setHead(g,params,true,request.neckShare??.5,!!request.magic)
   }
   if(request.pitch!=null){
    if(!Number.isFinite(request.pitch)||Math.abs(request.pitch)>85)throw Error('Góc cúi phải nằm trong khoảng −85° đến 85°.')
    if(headState(g)===2)mode(g,1)
    S.mesh[g]=false
    put(g+'pitch',request.pitch)
   }
   if(!request.keep){
    mode(g,1)
    S.mesh[g]=false
    put(g+'headPole',1)
    if(request.op==='previewAvatar'){
     for(const key of rawKeys){
      const number=request.head?.[key]
      if(!Number.isFinite(number)||(!positions.includes(key)&&(number<=0||number>10)))throw Error('Thông số đầu nằm ngoài giới hạn.')
      put(g+key,number)
     }
    }
   }
   for(const [id,on] of Object.entries(request.columns||{})){
    if(!sides.includes(id[0])||!columnKeys.includes(id.slice(1))||typeof on!=='boolean'||!has(g+id))throw Error('Không nhận diện được cột đã chọn.')
    if((read(g+id)>1)!==on)pole(g,id[0],id.slice(1),on)
   }
  }
  const data=encodeHeads(checkedCopy(),origin,S.mesh)
  const reread=parseFile(data)
  if(request.magic||Object.keys(request.groupMove||{}).length)for(const g of genders){
   const p=reread[g+'headMode'].profile,actual=offsets(g,k=>reread[g+k].base)
   if(p.head.parent!==(request.magic?p.chest.hash:p.neck.hash)||p.neck.parent!==p.chest.hash||
     Object.entries(request.groupMove||{}).some(([k,v])=>!(Math.abs(actual[k]-v*100)<.002)))
      throw Error('Vị trí của đầu và cổ sau khi ghi không khớp. Chưa xuất tệp.')
  }
  for(const g of genders){
   for(const [key,value] of Object.entries(request.dimensions||{})){
    if(Math.abs(reread[g+key].base-value)>.000011)throw Error('Sai tỉ lệ sau khi ghi '+g+' · '+key+'.')
   }
   if(request.pitch!=null&&Math.abs(reread[g+'pitch'].base-request.pitch)>.001)throw Error('Góc đầu sau khi ghi không khớp.')
  }
  for(const [id,on] of Object.entries(request.columns||{}))for(const g of genders){
   if((reread[g+id].base>1)!==on)throw Error('Không xác minh được cột sau khi ghi.')
  }
  if(request.op==='previewAvatar'){
   S.tab=request.keep?'torso':'head'
   S.side='B'
   normalize()
   const answer={state:state(),frame:frame()}
   past.push(previous)
   if(past.length>80)past.shift()
   future=[]
   group=''
   accepted=true
   return answer
  }
  return {data:encode(data),text:details(data)}
 }finally{if(!accepted)S=previous}
}
function details(data){
 const f=parseFile(data),lines=[]
 for(const g of genders){
  const get=k=>f[g+k].base
  const fmt=k=>Number(get(k).toPrecision(5))
  const poles=columnKeys.map((k,i)=>['Tay','Chân','Vai'][i]+' '+(['Tắt','Trái','Phải','Hai bên'][Number(get('L'+k)>1)+2*Number(get('R'+k)>1)]))
  lines.push((g==='M'?'Nam':'Nữ')+' · Cổ '+fmt('neck')+' × '+fmt('neckW')+' · Toàn thân '+fmt('size')+'×',
    'Cao / rộng / sâu   '+['stature','breadth','bodyDepth'].map(fmt).join(' · '),
   'Thân trên   '+['height','chest','thick'].map(fmt).join(' · '),poles.join('  /  '))
 }
 return lines.join('\n')
}

function invoke(a){
 const {op,k,n,side}=a
 if(op==='prepareAvatar'||op==='previewAvatar')return prepareAvatar(a)
 if(op==='alignExtra'){
  if(!raw||![3097930275,3941857333].includes(a.hash))throw Error('Thiếu điểm gắn đầu phụ.')
  return {data:encode(followHeads(raw,decode(a.data),a.hash))}
 }
 if(op==='snapshot'){
  const file=decodeHeads(decode(a.data)),f=file.fields,g=a.sex==='F'?'F':'M'
  const current=(k,s='')=>f[g+s+k]?.base??1
  const shown=Object.keys(slots).filter(s=>groups.gun.some(([k])=>Math.abs(current(k,s)-1)>.00001))
  return {frame:pose(g,current,'','B',shown,!!f[g+'headMode'].profile.swapped)}
 }
 if(op==='surface'){
  if(!origin)throw Error('Hãy nạp tệp gốc.')
  const input=decode(a.data),result=surface(origin.source,input)
  return {data:encode(result.output),text:result.report}
 }
 if(op==='audit'){
  const b=decode(a.data)
  return {text:summary(b,a.keep?encodeHeads(checkedCopy(),origin,S.mesh):null)+'\n'+details(b)}
 }
 if(op==='export'){
  if(!raw)throw Error('Cần nạp assetindexer.')
  const bytes=encodeHeads(checkedCopy(),origin,S.mesh);return {data:encode(bytes),text:summary(bytes)}
 }
 if(op==='floatReport')return {text:report(k)}
 if(op==='glb'){
  const {g}=S,values={}
  for(const f of Object.values(map))if(f.sex===g&&!f.aux&&!f.handPos)values[f.id]=read(f.id)
  const saved=Object.fromEntries(Object.entries(S.saved).filter(([id])=>id[0]===g))
  return {doc:JSON.stringify(gltf(g,frame(),{version:3,sex:g,values,spread:S.spread?.[g]??profile(g)?.swapped??false,shown:S.shown[g],saved}))}
 }
 const prior=origin,old=clone(S),stack=past.slice(),next=future.slice(),before=map,bytes=raw,name=filename
 try{
  let changed=false,drag=''
  if(op==='load')load(a)
  else if(op==='undo'&&past.length){future.push(old);S=past.pop()}
  else if(op==='redo'&&future.length){past.push(old);S=future.pop()}
  else if(op==='sex'&&genders.includes(k))S.g=k
  else if(op==='tab'&&k!=='aim'&&modes.includes(k)){
   S.tab=k;S.side=side||'B'
   if(k==='aim'&&!hands(S.g).length)throw Error('Không tìm thấy điểm gắn tay. Hãy nạp tệp tương thích.')
  }else if(op==='side')S.side=k
  else if(op==='aux'){S.extra=k==='extra';S.both=k==='both'}
  else if(op==='visible'){ for(const g of gendersIn())if(sites(g).includes(S.side))shown(g,S.side,n===1) }
  else if(['edit','drag','reset','sync','mode','place','hide','pole','import','restore','aimPole','mesh'].includes(op)){
   changed=true
   if(op==='edit'||op==='drag'){
    const r=state().rows.find(r=>r.id===k)
    if(!r||r.locked||!Number.isFinite(n))throw Error('Không thể chỉnh thông số này.')
    if(!['aim','float'].includes(S.tab)&&(n<r.lo||n>r.hi))throw Error('Khoảng nhập từ '+r.lo+' đến '+r.hi+'.')
    edit(k,n)
    if(op==='drag')drag=k
   }
   if(op==='mesh'){
    for(const g of gendersIn()){
     if(n&&(!allowMesh(raw,map,g)||S.edits[g+'pitch']!=null||read(g+'headMode')!==1||read(g+'headPole')!==1))throw Error('Chế độ Lưới cần đầu trên cổ, góc chuẩn và Đầu cột đang tắt.')
     if(S.mesh[g]!==!!n){
      const saved=head(g)
      S.mesh[g]=!!n
      setHead(g,saved)
     }
    }
   }
   if(op==='restore')editHand(k,0)
   if(op==='reset')reset(k==='all')
   if(op==='sync')sync(k,n)
   if(op==='import')applyGLB(a.config)
   if(op==='mode'||op==='place')for(const g of gendersIn()){
    if(op==='place'&&hidden(g,'')){
     mode(g,1)
     if(hidden(g,''))hide(g,'',false)
    }
    if(op==='mode'){
     mode(g,n)
     if(n!==2&&hidden(g,''))hide(g,'',false)
    }
    if(places[k]){
     if(op==='place'&&headState(g)===1)S.mesh[g]=false
     const [drop,front,shift]=places[k];setHead(g,{drop,front,shift},op==='place'&&headState(g)===2)
    }
   }
   if(op==='aimPole'){
    if(!['pole','shoulderPole'].includes(k)||!sides.includes(side)||![0,1].includes(n))throw Error('Chọn đúng bên trái hoặc phải.')
    for(const g of gendersIn()){
     if(!has(g+side+k))throw Error('Thiếu thông số cột trong tệp.')
     pole(g,side,k,n===1)
    }
   }
   if(op==='pole')for(const g of gendersIn())for(const s of side==='B'?sides:[side||''])pole(g,s,poleKeys[S.tab],n===1)
   if(op==='hide')for(const g of gendersIn())for(const s of lr()){
    if(!!hidden(g,s)===(n===1))continue
    if(S.tab==='head'){
     mode(g,n===1?2:S.saved[g+'headMode']===3?3:1)
     if(!n&&hidden(g,s))hide(g,s,false)
    }else hide(g,s,n===1)
   }
   if(!drag||drag!==group){past.push(old);if(past.length>80)past.shift()}
   future=[]
  }
  group=drag
  normalize()
  if(S.tab==='gun'&&S.side&&['tab','side','sex'].includes(op))shown(S.g,S.side,true)
  for(const g of genders)if(S.mesh[g]&&(read(g+'headMode')!==1||read(g+'headPole')!==1))S.mesh[g]=false
  if(changed&&raw&&['import','sync','mode','hide','aimPole','mesh','place'].includes(op))encodeHeads(checkedCopy(),origin,S.mesh)
  if(changed&&raw&&!drag&&S.mesh[S.g])encodeHeads(checkedCopy(),origin,S.mesh)
  return {state:state(),frame:frame()}
 }catch(e){origin=prior;S=old;past=stack;future=next;map=before;raw=bytes;filename=name;group='';throw e}
}
export function run(input){
 try{return JSON.stringify(invoke(JSON.parse(input)))}
 catch(e){return JSON.stringify({failure:String(e.message||e)})}
}
