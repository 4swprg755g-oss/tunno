// Restricted archive formats for files explicitly selected in Infinty.
import {zipSync,inflateSync,strFromU8} from 'three/examples/jsm/libs/fflate.module.js'
import {decode,encode} from './base64.js'
const cap=12*1024*1024, zipCap=16*1024*1024
const ok=(test,msg='ZIP không hợp lệ hoặc không được hỗ trợ.')=>{if(!test)throw Error(msg)}
function clean(name,used){
 const p=name.replace(/\/$/,'').split('/')
 ok(p.length<=32&&name.length<=1024&&!/[\x00-\x1f\\:]/.test(name)&&p.every(x=>x&&x!=='.'&&x!=='..'&&x!=='__proto__'&&x!=='constructor'&&x!=='prototype'),'Tên hoặc đường dẫn không hợp lệ trong ZIP.')
 const key=p.join('/').normalize('NFC').toLowerCase()
 ok(!used.has(key),'ZIP có tên trùng nhau.')
 used.add(key)
}
const crcTable=Array.from({length:256},(_,v)=>{
 for(let i=0;i<8;i++)v=(v>>>1)^((v&1)?0xedb88320:0)
 return v>>>0
})
function crc(data){let n=-1;for(const b of data)n=crcTable[(n^b)&255]^(n>>>8);return (~n)>>>0}
function extract(buf){
 const b=new Uint8Array(buf),d=new DataView(buf),u=p=>d.getUint32(p,true),s=p=>d.getUint16(p,true)
 ok(b.length<=zipCap&&b.length>=22)
 let end=b.length-22
 while(end>=Math.max(0,b.length-65557)&&(u(end)!==0x06054b50||s(end+20)+end+22!==b.length))end--
 ok(end>=Math.max(0,b.length-65557)&&!u(end+4))
 const count=s(end+10),center=u(end+16)
 ok(count&&count<=512&&s(end+8)===count&&center+u(end+12)===end)
 let at=center, total=0, packed=0
 const output=[],used=new Set()
 for(let i=0;i<count;i++){
  ok(at+46<=end&&u(at)===0x02014b50)
  const mode=s(at+10),flags=s(at+8),size=u(at+20),orig=u(at+24),n=s(at+28),offset=u(at+42)
  const type=(u(at+38)>>>28)
  ok((type===0||type===8||type===4)&&!(flags&~0x80e)&&[0,8].includes(mode)&&!s(at+34))
  total+=orig;packed+=size
  ok(total<=cap&&packed<=zipCap,'ZIP vượt giới hạn 12 MiB sau giải nén.')
  ok(offset+30<=center&&u(offset)===0x04034b50&&s(offset+6)===flags&&s(offset+8)===mode&&s(offset+26)===n)
  const start=offset+30+n+s(offset+28)
  ok(start+size<=center&&n>0&&n<=4096&&at+46+n<=end)
  const raw=b.subarray(at+46,at+46+n)
  ok(raw.every((v,j)=>v===b[offset+30+j]))
  const name=strFromU8(raw)
  clean(name,used)
  ok(!name.endsWith('/')||orig===0)
  const src=b.subarray(start,start+size)
  const data=mode===0?src:inflateSync(src,{out:new Uint8Array(orig+1)})
  ok(data.length===orig&&crc(data)===u(at+16),'Dữ liệu giải nén không khớp CRC-32.')
  output.push({path:name,content:encode(data)})
  at+=46+n+s(at+30)+s(at+32)
 }
 ok(at===end)
 return {entries:output}
}
function pack(list){
 const items=Object.create(null),used=new Set()
 let total=0
 ok(list.length>0&&list.length<=512)
 for(const row of list){
  clean(row.path,used)
  const bytes=new Uint8Array(decode(row.content))
  total+=bytes.length
  ok(total<=cap)
  items[row.path]=bytes
 }
 const data=zipSync(items,{level:5})
 ok(data.length<=zipCap)
 return {archive:encode(data)}
}
export function archive(request){
 try {
  const body=JSON.parse(request)
  return JSON.stringify(body.entries?pack(body.entries):extract(decode(body.archive)))
 }catch(e){return JSON.stringify({failure:e.message||'Không xử lý được tệp ZIP.'})}
}
