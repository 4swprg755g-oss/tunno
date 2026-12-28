const ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
function decode(str){
 const n=str.length*3/4-(str.endsWith('==')?2:str.endsWith('=')?1:0)
 const out=new Uint8Array(n),lookup=new Uint8Array(128)
 for(let i=0;i<64;i++)lookup[ABC.charCodeAt(i)]=i
 for(let i=0,k=0;i<str.length;i+=4){
  const x=lookup[str.charCodeAt(i)]<<18|lookup[str.charCodeAt(i+1)]<<12|lookup[str.charCodeAt(i+2)]<<6|lookup[str.charCodeAt(i+3)]
  out[k++]=x>>16;out[k++]=x>>8;out[k++]=x
 }
 return out.buffer
}
function encode(buf){
 const b=new Uint8Array(buf),parts=[]
 let s=''
 for(let i=0;i<b.length;i+=3){
  const n=(b[i]<<16)|(b[i+1]<<8)|(b[i+2]||0)
  s+=ABC[n>>18]+ABC[n>>12&63]+(i+1<b.length?ABC[n>>6&63]:'=')+(i+2<b.length?ABC[n&63]:'=')
  if(s.length>8191){parts.push(s);s=''}
 }
 parts.push(s);return parts.join('')
}

export {decode,encode}
