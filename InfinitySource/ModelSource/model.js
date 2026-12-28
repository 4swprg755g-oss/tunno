import * as T from 'three'
import {invisible,offsets,neckOffsets} from './asset.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const group=(p,n,x=0,y=0,z=0)=>{const g=new T.Group();g.name=n;p.add(g);g.position.set(x,y,z);return g}
function surface(rows,N=32,power=.82){
 // Rounded polygon cross sections, from the bottom to the top.
 const points=[],idx=[]
 for(let j=0;j<rows.length;j++){
  const [y,w,d,z=0,x=0,bend=0]=rows[j]
  for(let k=0;k<N;k++){
   const a=k/N*Math.PI*2,s=Math.sin(a),c=Math.cos(a),sp=v=>Math.sign(v)*Math.pow(Math.abs(v),power)
   points.push(x+w*sp(s),y+bend*Math.abs(s),z+d*sp(c))
   const i=j*N+k,r=j*N+(k+1)%N
   if(j)idx.push(i-N,r-N,i,i,r-N,r)
  }
 }
 const top=(rows.length-1)*N
 for(let k=1;k<N-1;k++)idx.push(0,k+1,k,top,top+k,top+k+1)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(idx);g.computeVertexNormals()
 return g
}
function add(p,geo,m,x=0,y=0,z=0){
 const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o)
 return o
}
const shell=(p,m,r,n,k)=>add(p,surface(r,n,k),m)
const sphere=new T.SphereGeometry(1,28,18)
function oval(p,m,x,y,z,w,h,d){
 const o=add(p,sphere,m,x,y,z);o.scale.set(w,h,d);return o
}
function block(p,m,x,y,z,w,h,d,r=.015){
 return add(p,new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z)
}
function disc(p,m,x,y,z,r,d,side=false){
 const o=add(p,new T.CylinderGeometry(r,r,d,32),m,x,y,z)
 if(side)o.rotation.z=Math.PI/2
 else o.rotation.x=Math.PI/2
 return o
}
export function makeModel(female=false){
 const root=new T.Group()
 root.name=female?'Infinity F':'Infinity M'
 const material=(name,color)=>Object.assign(new T.MeshStandardMaterial({color,metalness:.06,roughness:.6}),{name})
 const ivory=material('Frost',0xe1f2ff),teal=material('Focus',0x84eddf),wire=material('Signal',0x58859f),
   accentLine=material('Signal',0x128b91),lamp=material('Signal',0x55f4c9),slate=material('Ink',0x2b465c),dark=slate,alloy=slate,glass=slate
 const legs={},arms={},signals={},traces={},bridges={},caps={},accents=[]
 const base=group(root,'Figure'),pelvis=group(base,'Hips'),trunk=group(pelvis,'Spine'),neck=group(trunk,'Neck',0,2.41),head=group(neck,'Head',0,.378)
 const helmet=group(head,'Cranium')
 const chestW=female?.87:1,hipW=female?1.08:1
 function tag(o,part,side=''){o.userData={part,side};return o}
 tag(pelvis,'torso');tag(trunk,'torso');tag(head,'head');tag(neck,'head')
 // Cubic sections in local joint coordinates. Independent horizontal and longitudinal edges.
 function loft(parent,rows,N=24,sub=2,sculpt=null,lines=true){
  const pos=[],faces=[],edges=[]
  const at=(j,k)=>rows[Math.max(0,Math.min(rows.length-1,j))][k]??0
  const sample=(j,t,k)=>{
   const a=at(j-1,k),b=at(j,k),c=at(j+1,k),d=at(j+2,k)
   return b+.5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*(b-c)+d-a)))
  }
  const last=(rows.length-1)*sub
  const stride=Math.max(1,Math.round(N/24))
  for(let i=0;i<=last;i++){
   const j=Math.floor(i/sub),t=i/sub-j,[y,w,d,z,x]=[0,1,2,3,4].map(k=>sample(j,t,k))
   for(let u=0;u<N;u++){
    const phi=u*2*Math.PI/N,a=Math.sin(phi),b=Math.cos(phi)
    let p=[x+Math.max(.002,w)*a,y,z+Math.max(.002,d)*b]
    if(sculpt)p=sculpt(...p,a,b)
    pos.push(...p)
    const ix=i*N+u,nx=i*N+(u+1)%N
    if(i>0)faces.push(ix-N,nx-N,ix,ix,nx-N,nx)
    if(i%sub===0)edges.push(ix,nx)
    if(i>0&&u%stride===0)edges.push(ix-N,ix)
   }
  }
  for(let k=1;k<N-1;k++)faces.push(0,k+1,k,last*N,last*N+k,last*N+k+1)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(faces);geo.computeVertexNormals()
  const m=add(parent,geo,ivory)
  let owner=parent
  while(owner&&!owner.userData.part)owner=owner.parent
  const mark={...owner.userData}
  m.userData=mark;accents.push(m)
  if(lines){
   const overlay=new T.BufferGeometry()
   const normals=geo.attributes.normal.array
   overlay.setAttribute('position',new T.Float32BufferAttribute(pos.map((v,i)=>v+normals[i]*.0038),3))
   overlay.setAttribute('normal',geo.attributes.normal)
   overlay.setIndex(edges)
   overlay.userData.lines=true
   const edge=add(parent,overlay,wire)
   edge.name='Topology';edge.userData=mark;accents.push(edge)
  }
  return m
 }
 const bell=(x,w)=>Math.exp(-x*x/(w*w))
 const ball=(o,x,y,z,w,h,d,N=16,layers=8,lines=true)=>{
  const rows=Array.from({length:layers+1},(_,i)=>{
   const a=(i/layers-.5)*Math.PI
   return [h*Math.sin(a),w*Math.cos(a),d*Math.cos(a)]
  })
  const g=group(o,'Joint',x,y,z);loft(g,rows,N,1,null,lines);return g
 }
 // Chin, mandible, cheekbones, sockets, brow, forehead and vault.
 helmet.scale.setScalar(female?.96:1)
 loft(helmet,[
  [-.026,.045,.075,.233],[.01,.147,.17,.184],[.07,.225,.246,.106],[.127,.273,.303,.059],
  [.19,.299,.337,.031],[.25,.313,.362,.012],[.32,.335,.389,-.002],[.39,.35,.402,-.018],
  [.46,.356,.408,-.033],[.526,.359,.42,-.04],[.60,.36,.422,-.047],[.678,.354,.413,-.055],
  [.75,.331,.387,-.063],[.827,.286,.348,-.065],[.89,.22,.274,-.06],[.94,.133,.17,-.049],[.968,.018,.028,-.04]
 ],48,3,(x,y,z,a,b)=>{
  const peak=(xx,yy,ww,hh)=>bell(x-xx,ww)*bell(y-yy,hh)
  const sockets=peak(.145,.445,.085,.058)+peak(-.145,.445,.085,.058)
  const nose=.08*peak(0,.39,.05,.128)+.075*peak(0,.306,.067,.046)
  const mouth=.024*peak(0,.195,.126,.02)+.026*peak(0,.158,.128,.023)-.014*peak(0,.177,.128,.01)
  const face=nose+mouth-.042*sockets+.029*bell(y-.53,.038)+.016*bell(y-.346,.046)
  return [x,y,z+face*Math.max(b,0)**3]
 })
 for(const s of [-1,1])ball(helmet,s*.353,.349,-.053,.048,.108,.065,10,6)
 loft(neck,[[-.24,.285,.256,-.045],[-.1,.243,.234,-.036],[.02,.215,.216,-.012],[.145,.19,.205],[.29,.181,.193],[.4,.19,.195],[.53,.207,.207]],20)
 // Seamless clavicle and rib cage silhouette, narrower waist and shaped back.
 const waist=female?.518:.635
 loft(trunk,[
 [.04,.755*hipW,.479,-.043],[.18,.744*hipW,.452,-.024],[.325,.694*hipW,.416],
 [.49,.653*hipW,.407,.017],[.65,(waist+.048),.394,.018],[.81,waist,.371,.014],[.98,waist+.01,.376,.002],
 [1.14,.695*chestW,.40,-.017],[1.32,.78*chestW,.424,-.031],[1.5,.856*chestW,.453,-.036],
 [1.68,.897*chestW,.485,-.028],[1.84,.918*chestW,.485,-.027],[2,.928*chestW,.449,-.041],
 [2.13,.965*chestW,.386,-.047],[2.229,.883*chestW,.343,-.056],[2.305,.668*chestW,.301,-.067],
 [2.364,.46*chestW,.272,-.06],[2.447,.275,.242,-.023],[2.51,.213,.208]
 ],40,2,(x,y,z,a,b)=>{
  const rib=(female?.033:.041)*bell(y-1.826,.21)*bell(Math.abs(x)-.39,.31)
  const groove=.026*bell(x,.072)*bell(y-1.4,.95)
  return [x,y,z+Math.max(0,b)*(rib-groove)+Math.min(0,b)*(-groove)]
 })
 loft(pelvis,[[-.452,.24,.182],[-.386,.495,.292],[-.24,.672*hipW,.406,-.033],[-.11,.736*hipW,.462,-.048],[.04,.755*hipW,.479,-.043],[.085,.684*hipW,.423,-.047]],32)
 for(const side of ['L','R']){
  const s=side==='L'?1:-1
  const arm=tag(group(trunk,side+' upper arm',s*.974,2.016,-.011),'arm',side)
  const fore=group(arm,side+' forearm',0,-1.30,0),hand=group(fore,side+' hand',0,-1.145,0)
  arms[side]={arm,fore,hand}
  const bridge=bridges[side]=tag(group(trunk,side+' clavicle',s*.455*chestW,2.06,-.016),'shoulder',side)
  ball(bridge,s*.346,.022,0,.426,.217,.31,18)
  const pivot=tag(group(trunk,side+' deltoid'),'shoulder',side)
  caps[side]=ball(pivot,0,-.047,-.005,.293,.333,.324,20,10)
  loft(arm,[[-1.425,.09,.113],[-1.355,.176,.178],[-1.266,.194,.198],[-1.13,.184,.212],
   [-.977,.204,.244,.013],[-.816,.23,.267,.018],[-.652,.252,.27],[-.49,.249,.258,-.016],
   [-.351,.248,.261,-.018],[-.202,.274,.297,-.014],[-.05,.282,.3],[.125,.224,.236],[.204,.122,.138]],18)
  loft(fore,[[-1.212,.113,.128],[-1.115,.12,.15],[-.991,.12,.151],[-.861,.133,.155],[-.708,.15,.17],
   [-.56,.172,.203,.012],[-.412,.206,.23,.016],[-.274,.222,.226,.012],[-.13,.21,.209],[.018,.183,.184],[.115,.103,.111]],16)
  // Palm faces thigh. Separate taper and slight inward curl on every digit.
  loft(hand,[[-.43,.067,.148,.011],[-.367,.084,.192,.008],[-.261,.097,.196],[-.162,.107,.18],[-.051,.111,.151],[.061,.102,.132]],14)
  for(let f=0;f<4;f++){
   const len=[.276,.342,.37,.337][f],digit=group(hand,side+' finger '+f,0,-.373,(f-1.5)*.094+.012)
   digit.rotation.z=-s*(.123-.017*f);digit.rotation.x=(1.5-f)*.046
   loft(digit,[[-len,.01,.01,0,-s*.051],[-len*.93,.036,.035,0,-s*.039],[-len*.69,.04,.039,0,-s*.017],[-len*.43,.042,.041,0,-s*.004],[-len*.18,.045,.041],[.033,.047,.047]],8,1,null,false)
  }
  const thumb=group(hand,side+' thumb',-s*.038,-.088,.123)
  thumb.rotation.x=-.44;thumb.rotation.z=-s*.27
  loft(thumb,[[-.338,.016,.017],[-.302,.047,.043],[-.212,.05,.052],[-.105,.061,.06],[0,.063,.058]],10,2,null,false)
  signals[side]=group(hand,'Marker',0,-.703,0)
  const thigh=tag(group(pelvis,side+' thigh',s*.376*hipW,-.075,0),'leg',side)
  const shin=group(thigh,side+' shin',0,-1.84),foot=group(shin,side+' foot',0,-1.82)
  thigh.rotation.z=s*.054;shin.rotation.z=-s*.032;foot.rotation.z=-s*.022;foot.rotation.y=s*.12
  legs[side]={thigh,shin,foot}
  loft(thigh,[[-1.955,.134,.164],[-1.884,.215,.23,.025],[-1.775,.239,.264,.035],
   [-1.62,.244,.264,.026],[-1.46,.263,.286,.02],[-1.28,.294,.335,.005],
   [-1.1,.318,.377],[-.91,.355,.41],[-.72,.384,.438],[-.53,.401,.462,-.022],
   [-.34,.405,.478,-.03],[-.175,.399,.46,-.035],[0,.363,.41,-.032],[.136,.274,.31]],22)
  loft(shin,[[-1.922,.126,.164],[-1.79,.152,.176],[-1.61,.134,.167,-.015],[-1.43,.152,.184,-.021],
   [-1.246,.179,.206,-.042],[-1.063,.205,.235,-.056],[-.886,.237,.267,-.067],[-.7,.263,.29,-.071],
   [-.508,.268,.287,-.064],[-.361,.249,.269,-.037],[-.221,.224,.24,-.011],[-.097,.223,.242,.023],
   [.006,.221,.242,.034],[.126,.163,.196,.028]],18)
  loft(foot,[[-.383,.184,.421,.19],[-.359,.218,.481,.21],[-.298,.232,.52,.237],[-.236,.223,.508,.223],[-.183,.209,.393,.139],[-.124,.174,.288,.047],[-.042,.151,.223,-.01],[.051,.141,.176],[.13,.123,.148]],18,2)
  const line=tag(group(root,side+' signal'),'arm',side)
  add(line,new T.CylinderGeometry(.012,.024,1,10),lamp,0,.5)
  traces[side]=line
 }
 // Display prop. Data written to a Unity file is limited to its existing mount scales.
 function makeProp(label){
  const obj=tag(group(root,'Prop '+label),'gun',label)
  const body=group(obj,'Housing',0,.34,.01)
  const slab=(m,x,y,z,w,h,d,r=.024)=>block(body,m,x,y,z,w,h,d,r)
  const tube=(m,x,y,r,len)=>disc(body,m,x,y,0,r,len,true)
  slab(slate,-.025,0,0,1.29,.371,.283,.062)
  slab(alloy,.134,.209,0,1.44,.08,.187,.012)
  slab(dark,.459,.151,0,.997,.111,.21)
  slab(ivory,-.757,.012,0,.61,.224,.204,.065)
  slab(slate,-1.002,-.101,0,.259,.439,.256,.049).rotation.z=.15
  slab(dark,-1.127,-.09,0,.069,.494,.264).rotation.z=.15
  slab(dark,-.02,-.337,0,.189,.451,.164,.045).rotation.z=-.221
  slab(teal,-.078,-.548,0,.215,.058,.182)
  slab(alloy,.405,-.302,0,.238,.333,.198,.044).rotation.z=.176
  slab(slate,.434,-.445,0,.259,.133,.224)
  slab(teal,.437,-.493,0,.261,.029,.228)
  tube(dark,1.057,.014,.128,1.121)
  slab(ivory,.943,.015,0,.882,.272,.26,.051)
  tube(alloy,1.475,.014,.097,.443)
  tube(teal,1.548,.014,.141,.099)
  tube(slate,1.728,.014,.164,.309)
  tube(alloy,1.885,.014,.153,.046)
  tube(dark,1.913,.014,.112,.023)
  tube(lamp,1.932,.014,.072,.018)
  slab(slate,-.13,.281,0,.412,.149,.149)
  tube(slate,-.124,.405,.124,.569)
  for(const s of [-1,1]){
   tube(alloy,-.126+s*.243,.405,.143,.128)
   tube(glass,-.126+s*.312,.405,.109,.021)
   slab(teal,-.014,.011,s*.144,1.041,.251,.042,.031)
   slab(dark,-.111,.008,s*.172,.649,.141,.029)
   slab(lamp,-.122,.009,s*.195,.443,.041,.026,.009)
   slab(slate,-.742,.016,s*.105,.281,.059,.019)
   for(let i=0;i<5;i++)slab(slate,.706+i*.116,.022,s*.132,.051,.165,.015,.006).rotation.z=-.235
  }
  return obj
 }
 const props={}
 const columns={}
 function beam(part,side,power,anchor,point,angle){
  const key=part+side
  if(!(power>1)){if(columns[key])columns[key].visible=false;return}
  if(!columns[key]){
   const beam=columns[key]=tag(group(root,'Column '+key),part,side)
   const radius=part==='head'?.052:.035
   add(beam,new T.CylinderGeometry(radius*.55,radius,1,12),teal,0,.5)
   add(beam,new T.CylinderGeometry(radius*.22,radius*.32,1,10),lamp,0,.5,radius*.86)
   oval(beam,lamp,0,1,0,radius*.75,.005,radius*.75)
  }
  const beam=columns[key];beam.visible=true
  beam.position.copy(anchor.localToWorld(new T.Vector3(...point)))
  beam.scale.set(base.scale.x,base.scale.y*2.8*Math.log10(power),base.scale.z)
  beam.rotation.z=angle
 }
 function mount(get,shown){
  for(const site of ['R','L','BR','BL']){
   const visible=shown.includes(site)&&(site.length>1||arms[site].arm.visible)
   if(!visible){if(props[site])props[site].visible=false;continue}
   const obj=props[site]??=makeProp(site)
   obj.visible=true
   const sign=site.endsWith('L')?1:-1
   const x=get('gunX',site),y=get('gunY',site),z=get('gunZ',site)
   obj.scale.set(x,y,z).multiplyScalar(base.scale.y)
   if(site.length===1){
    arms[site].hand.localToWorld(obj.position.set(0,-.309,.118))
    obj.rotation.set(.06,sign===1?-.205:Math.PI+.205,-.87,'YXZ')
   }else{
    trunk.localToWorld(obj.position.set(sign*.545,1.415,-.755))
    obj.rotation.set(0,sign===1?0:Math.PI,1.175,'YXZ')
   }
  }
 }
 function pose(get,part,sel,shown=[],spread=false){
  const val=(k,s='')=>T.MathUtils.clamp(get(k,s),.1,10)
  base.scale.setScalar(val('size'))
  pelvis.scale.set(val('breadth'),val('stature'),val('bodyDepth'))
  trunk.scale.set(val('chest'),val('height'),val('thick'))
  neck.scale.set(val('neckW'),val('neck'),val('neckW'))
  head.scale.set(val('wide'),val('head'),val('depth'))
  const {drop,front,shift}=offsets(female?'F':'M',get)
  const attached=get('headMode')===3,parent=attached?trunk:neck
  if(head.parent!==parent)parent.add(head)
  const rootDelta=neckOffsets(female?'F':'M',get)
  neck.position.set(rootDelta.shift*.08,2.41-rootDelta.drop*.08,rootDelta.front*.08)
  if(attached)head.position.set(shift*.08,2.788-drop*.08,front*.08)
  else head.position.set((shift-rootDelta.shift)*.08/neck.scale.x,.378-(drop-rootDelta.drop)*.08/neck.scale.y,(front-rootDelta.front)*.08/neck.scale.z)
  head.rotation.x=(get('pitch')||0)*Math.PI/180
  head.visible=!invisible('head',get)
  for(const child of neck.children)if(child!==head)child.visible=head.visible&&(!attached||Math.abs(drop-rootDelta.drop)<5)
  for(const s of ['L','R']){
   const {arm,fore,hand}=arms[s],{thigh,shin,foot}=legs[s],dir=s==='L'?1:-1
   arm.visible=!invisible('arm',get,s);thigh.visible=!invisible('leg',get,s)
   bridges[s].visible=arm.visible||get('shoulderPole',s)>1
   arm.rotation.z=dir*(spread?Math.PI/2:.124)
   arm.rotation.x=spread?0:.04
   fore.rotation.x=spread?0:-.164
   hand.rotation.x=spread?0:.088
   arm.position.x=dir*chestW*(.582+.406*val('shoulder',s))
   bridges[s].scale.set(chestW*val('shoulder',s),val('shoulderW',s),val('shoulderW',s))
   caps[s].scale.set(1,val('shoulderW',s),val('shoulderW',s))
   const w=val('width',s)*(female?.88:1),l=val('legW',s)*(female?1.015:1)
   arm.scale.set(w,val('arm',s)*(female?.96:1),w)
   const pivot=caps[s].parent
   pivot.visible=bridges[s].visible
   pivot.position.copy(arm.position)
   pivot.quaternion.copy(arm.quaternion)
   if(arm.visible)pivot.scale.copy(arm.scale)
   else pivot.scale.setScalar(female?.87:1)
   fore.scale.y=val('fore',s)
   hand.scale.setScalar(val('palm',s))
   thigh.scale.set(l,val('leg',s)*(female?1.055:1),l)
   shin.scale.y=val('calf',s);foot.scale.setScalar(val('foot',s))
  }
  for(const item of accents){
   const {part:p,side:s}=item.userData
   const focus=(p===part||p==='shoulder'&&part==='arm')&&(!s||sel==='B'||s===sel)
   item.material=item.geometry.userData.lines?(focus?accentLine:wire):(focus?teal:ivory)
  }
  pelvis.position.y=0;pelvis.updateWorldMatrix(true,true)
  const feet=['L','R'].filter(s=>legs[s].thigh.visible)
  const bottom=feet.length?Math.min(...feet.map(s=>legs[s].foot.localToWorld(new T.Vector3(0,-.388,.17)).y)):-4.08*base.scale.y*pelvis.scale.y
  pelvis.position.y=-bottom/base.scale.y
  root.updateMatrixWorld(true)
  for(const s of ['L','R']){
   const t=traces[s],v=get('pole',s)
   const dir=s==='L'?1:-1
   beam('leg',s,legs[s].thigh.visible?get('legPole',s):1,legs[s].foot,[0,-.16,.56],-dir*.53)
   beam('shoulder',s,get('shoulderPole',s),caps[s],[0,.28,0],-dir*.15)
   t.visible=arms[s].arm.visible&&v>1.00001
   if(!t.visible)continue
   signals[s].getWorldPosition(t.position)
   t.scale.y=base.scale.y*2.8*Math.log10(v)
   t.rotation.z=s==='L'?-.288:.288
  }
  beam('head','',head.visible?get('headPole'):1,helmet,[0,1.04,0],0)
  mount(get,shown)
  root.updateMatrixWorld(true)
 }
 return {root,pose,teal,base,legs,head,helmet,trunk}
}
