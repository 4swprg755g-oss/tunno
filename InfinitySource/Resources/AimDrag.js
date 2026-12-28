// AIM Drag USP adapted from the supplied preset 2. No HTML or shader presets.
var InfinityDrag = (() => {
"use strict";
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

const a4 = n => (n + 3) & ~3;
function enc(s) {
  const bytes = unescape(encodeURIComponent(s));
  return Uint8Array.from(bytes, c => c.charCodeAt(0));
}
function utf8(bytes) {
  let text='';
  for (let i=0;i<bytes.length;i+=4096) text+=String.fromCharCode(...bytes.subarray(i,i+4096));
  return decodeURIComponent(escape(text));
}
function check(ok) {
  if (!ok) throw new Error('Cấu trúc điểm gắn Avatar không tương thích. Đã giữ nguyên tệp.');
}

/* ═══════════ LZ4 ═══════════ */
function lz4dec(src, outSize){
  const dst = new Uint8Array(outSize);
  const n = src.length;
  let i = 0, o = 0;
  while (i < n){
    const tok = src[i++];

    let lit = tok >> 4;
    if (lit === 15){
      let b;
      do { if (i >= n) throw new Error('LZ4: hết dữ liệu ở độ dài literal'); b = src[i++]; lit += b; }
      while (b === 255);
    }
    if (lit){
      if (i + lit > n) throw new Error('LZ4: literal vượt biên');
      if (o + lit > outSize) throw new Error('LZ4: literal vượt kích thước đầu ra');
      dst.set(src.subarray(i, i + lit), o);
      i += lit; o += lit;
    }

    /* token cuối chỉ có literal, không kèm match */
    if (i >= n) break;

    const off = src[i] | (src[i+1] << 8); i += 2;
    if (off === 0 || off > o) throw new Error(`LZ4: offset không hợp lệ (${off})`);
    let ml = tok & 15;
    if (ml === 15){
      let b;
      do { if (i >= n) throw new Error('LZ4: hết dữ liệu ở độ dài match'); b = src[i++]; ml += b; }
      while (b === 255);
    }
    ml += 4;
    if (o + ml > outSize) throw new Error('LZ4: match vượt kích thước đầu ra');
    /* copy từng byte — vùng match có thể chồng lấn khi off < ml */
    let sp = o - off;
    for (let k = 0; k < ml; k++) dst[o++] = dst[sp++];
  }
  if (o !== outSize) throw new Error(`LZ4: giải ra ${o} byte, cần ${outSize}`);
  return dst;
}

function lz4Trace(src, outSize){
  const litOf  = new Int32Array(outSize).fill(-1);
  const copyOf = new Int32Array(outSize).fill(-1);
  let i = 0, o = 0;
  while (i < src.length && o < outSize){
    const tok = src[i++];
    let lit = tok >> 4;
    if (lit === 15){ let b; do { b = src[i++]; lit += b; } while (b === 255); }
    for (let k = 0; k < lit; k++){ litOf[o++] = i++; }
    if (i >= src.length) break;
    const off = src[i] | (src[i+1] << 8); i += 2;
    let ml = tok & 15;
    if (ml === 15){ let b; do { b = src[i++]; ml += b; } while (b === 255); }
    ml += 4;
    let sp = o - off;
    for (let k = 0; k < ml; k++){ copyOf[o] = sp; o++; sp++; }
  }
  /* Lần về gốc: byte match nào cuối cùng cũng bắt nguồn từ một literal. */
  const root = new Int32Array(outSize).fill(-1);
  for (let k = 0; k < outSize; k++){
    let cur = k, guard = 0;
    while (litOf[cur] < 0 && copyOf[cur] >= 0 && guard++ < outSize) cur = copyOf[cur];
    root[k] = litOf[cur] >= 0 ? litOf[cur] : -1;
  }
  return root;
}

/* ═══════════ UnityFS ═══════════ */
function parseBundle(u8){
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  let p = 0;
  const cstr = () => { let s = ''; while (u8[p]) s += String.fromCharCode(u8[p++]); p++; return s; };

  const sig = cstr();
  if (sig !== 'UnityFS') throw new Error(`Không phải UnityFS bundle (signature "${sig}")`);
  const fmt = dv.getUint32(p, false); p += 4;
  const uv = cstr(), rev = cstr();
  const declared = Number(dv.getBigInt64(p, false)); p += 8;
  const ciSize = dv.getUint32(p, false); p += 4;
  const uiSize = dv.getUint32(p, false); p += 4;
  const flags  = dv.getUint32(p, false); p += 4;
  const headerEnd = p;
  check(declared <= u8.length && declared > headerEnd && uiSize > 0 && uiSize <= 65536 && ciSize <= 65536 && !(flags & 128));
  const ic = flags & 0x3F;

  let infoOff, info, dataStart;
  if (flags & 0x80){
    /* blocksInfoAtTheEnd: blocksInfo nằm cuối phần dữ liệu thực dùng.
       Trường size có thể sai (file còn đuôi thừa) nên dò ngược để tìm.
       Vùng dữ liệu vẫn căn lề 16 sau header, kể cả khi cờ 0x200 không bật. */
    dataStart = (headerEnd + 15) & ~15;
    infoOff = null;
    const from = Math.min(declared, u8.length) - ciSize;
    for (let off = from; off >= Math.max(0, from - 80000); off--){
      try {
        const cand = (ic === 2 || ic === 3)
          ? lz4dec(u8.subarray(off, off + ciSize), uiSize)
          : u8.subarray(off, off + ciSize).slice();
        info = cand; infoOff = off; break;
      } catch (e) { /* thử vị trí trước đó */ }
    }
    if (infoOff === null) throw new Error('Không tìm được blocksInfo ở cuối file.');
  } else {
    if (fmt >= 7 || (flags & 0x200)) p = (p + 15) & ~15;
    infoOff = p;
    const infoRaw = u8.subarray(p, p + ciSize);
    if (ic === 2 || ic === 3) info = lz4dec(infoRaw, uiSize);
    else if (ic === 0) info = infoRaw.slice();
    else throw new Error(`blocksInfo nén kiểu ${ic} (chưa hỗ trợ)`);
    /* sau blocksInfo còn căn lề 16 trước khi vào vùng dữ liệu */
    dataStart = infoOff + ciSize;
    if (flags & 0x200) dataStart = (dataStart + 15) & ~15;
  }

  const idv = new DataView(info.buffer, info.byteOffset, info.byteLength);
  let q = 16;
  const nB = idv.getUint32(q, false); q += 4;
  check(nB===1);
  const blocks = [];
  for (let i = 0; i < nB; i++){
    blocks.push({ u: idv.getUint32(q,false), c: idv.getUint32(q+4,false), f: idv.getUint16(q+8,false) });
    q += 10;
  }
  const nN = idv.getUint32(q, false); q += 4;
  check(nN===1);
  const nodes = [];
  for (let i = 0; i < nN; i++){
    const off = Number(idv.getBigInt64(q,false)), sz = Number(idv.getBigInt64(q+8,false));
    const nf = idv.getUint32(q+16,false); q += 20;
    let nm = ''; while (info[q]) nm += String.fromCharCode(info[q++]); q++;
    nodes.push({ off, size: sz, flags: nf, name: nm });
  }
  return { fmt, uv, rev, declared, ciSize, uiSize, flags, blocks, nodes,
           dataStart, infoOff, info, headerEnd };
}

/* ═══════════ SerializedFile ═══════════ */
function parseSF(cab){
  const dv = new DataView(cab.buffer, cab.byteOffset, cab.byteLength);
  const version = dv.getUint32(8, false);
  if (version !== 22 && version !== 17) throw new Error(`SerializedFile v${version} (tool hỗ trợ v17 và v22)`);
  const metaSize = dv.getUint32(version===17?0:20, false);
  const fileSize = version===17?dv.getUint32(4,false):Number(dv.getBigInt64(24, false));
  const dataOffset = version===17?dv.getUint32(12,false):Number(dv.getBigInt64(32, false));

  check(fileSize===cab.length && dataOffset>48 && dataOffset<=fileSize);
  let p = version===17?20:48;
  const cstr = () => { let s=''; while (cab[p]) s += String.fromCharCode(cab[p++]); p++; return s; };
  const unityVer = cstr();
  const target = dv.getInt32(p, true); p += 4;
  const hasTT = cab[p]; p += 1;

  const i32 = () => { const v = dv.getInt32(p, true); p += 4; return v; };
  const u32 = () => { const v = dv.getUint32(p, true); p += 4; return v; };

  const tcount = i32();
  check(tcount>0 && tcount<=128 && hasTT);
  const types = [];
  for (let i = 0; i < tcount; i++){
    const cid = i32();
    p += 1;                              // stripped
    p += 2;                              // scriptTypeIndex
    if (cid === 114) p += 16;            // scriptHash
    const th = cab.slice(p, p+16); p += 16;
    let nodes = null, sb = null;
    if (hasTT){
      const nn = i32(), sbs = i32();
      check(nn>0 && nn<=2048 && sbs>=0 && p+nn*32+sbs<=dataOffset);
      nodes = [];
      for (let k = 0; k < nn; k++){
        const ver = dv.getUint16(p, true);
        const level = cab[p+2], tflags = cab[p+3];
        const to = dv.getUint32(p+4, true), no = dv.getUint32(p+8, true);
        const bsize = dv.getInt32(p+12, true), idx = dv.getInt32(p+16, true), meta = dv.getInt32(p+20, true);
        p += version===17?24:32;
        nodes.push({ ver, level, tflags, to, no, bsize, idx, meta });
      }
      sb = cab.slice(p, p + sbs); p += sbs;
      const nd = version===17?0:i32(); check(nd>=0 && nd<=1024); p += nd * 4;     // typeDependencies
    }
    types.push({ cid, th, nodes, sb });
  }

  const ocount = i32();
  check(ocount>0 && ocount<=1024);
  const objs = [];
  for (let i = 0; i < ocount; i++){
    p = a4(p);
    const ent = p;
    const pid = dv.getBigInt64(p, true);
    const off = version===17 ? dv.getUint32(p+8,true) : Number(dv.getBigInt64(p+8, true));
    const delta = version===17?12:16;
    const size = dv.getUint32(p+delta, true);
    const tid = dv.getInt32(p+delta+4, true);
    p += delta+8;
    check(off>=0 && off+size<=fileSize-dataOffset && types[tid] && p<=dataOffset);
    objs.push({ pid, off, size, tid, cid: types[tid].cid, ent });
  }
  let last=0;
  for(const o of [...objs].sort((a,b)=>a.off-b.off)){ check(o.off>=last); last=o.off+o.size; }
  check(new Set(objs.map(o=>o.pid)).size===objs.length);
  return { version, metaSize, fileSize, dataOffset, unityVer, target, hasTT, types, objs, cab };
}

/* ═══════════ typetree reader ═══════════ */
const COMMON = "AABB\0AnimationClip\0AnimationCurve\0AnimationState\0Array\0Base\0BitField\0bitset\0bool\0char\0ColorRGBA\0Component\0data\0deque\0double\0dynamic_array\0FastPropertyName\0first\0float\0Font\0GameObject\0Generic Mono\0GradientNEW\0GUID\0GUIStyle\0int\0list\0long long\0map\0Matrix4x4f\0MdFour\0MonoBehaviour\0MonoScript\0m_ByteSize\0m_Curve\0m_EditorClassIdentifier\0m_EditorHideFlags\0m_Enabled\0m_ExtensionPtr\0m_GameObject\0m_Index\0m_IsArray\0m_IsStatic\0m_MetaFlag\0m_Name\0m_ObjectHideFlags\0m_PrefabInternal\0m_PrefabParentObject\0m_Script\0m_StaticEditorFlags\0m_Type\0m_Version\0Object\0pair\0PPtr<Component>\0PPtr<GameObject>\0PPtr<Material>\0PPtr<MonoBehaviour>\0PPtr<MonoScript>\0PPtr<Object>\0PPtr<Prefab>\0PPtr<Sprite>\0PPtr<TextAsset>\0PPtr<Texture>\0PPtr<Texture2D>\0PPtr<Transform>\0Prefab\0Quaternionf\0Rectf\0RectInt\0RectOffset\0second\0set\0short\0size\0SInt16\0SInt32\0SInt64\0SInt8\0staticvector\0string\0TextAsset\0TextMesh\0Texture\0Texture2D\0Transform\0TypelessData\0UInt16\0UInt32\0UInt64\0UInt8\0unsigned int\0unsigned long long\0unsigned short\0vector\0Vector2f\0Vector3f\0Vector4f\0m_ScriptingClassIdentifier\0Gradient\0Type*\0int2_storage\0int3_storage\0BoundsInt\0m_CorrespondingSourceObject\0m_PrefabInstance\0m_PrefabAsset\0FileSize\0Hash128\0";
const COMMON_B = enc(COMMON);

function sname(sb, off){
  const buf = (off & 0x80000000) ? COMMON_B : sb;
  let o = off & 0x7fffffff, s = '';
  while (buf[o]) s += String.fromCharCode(buf[o++]);
  return s;
}
function buildNodes(t){
  return t.nodes.map(n => ({
    type: sname(t.sb, n.to), name: sname(t.sb, n.no),
    level: n.level, meta: n.meta
  }));
}

/* Đọc giá trị theo typetree; ghi lại offset của mọi chuỗi vào trace */
function makeReader(data){
  const dv = new DataView(data.buffer, data.byteOffset, data.byteLength);
  return { data, dv, p: 0, align(){ this.p = a4(this.p); } };
}
function readVal(nodes, i, r, trace){
  check(++r.steps<=120000 && r.p<=r.data.length);
  const n = nodes[i];
  const t = n.type;
  const doAlign = (n.meta & 0x4000) !== 0;
  const kids = [];
  let j = i + 1;
  while (j < nodes.length && nodes[j].level > n.level){
    if (nodes[j].level === n.level + 1) kids.push(j);
    j++;
  }
  let v;
  switch (t){
    case 'SInt8':  v = r.dv.getInt8(r.p);  r.p += 1; break;
    case 'UInt8': case 'char': v = r.data[r.p]; r.p += 1; break;
    case 'SInt16': case 'short': v = r.dv.getInt16(r.p,true); r.p += 2; break;
    case 'UInt16': case 'unsigned short': v = r.dv.getUint16(r.p,true); r.p += 2; break;
    case 'SInt32': case 'int': case 'Type*': v = r.dv.getInt32(r.p,true); r.p += 4; break;
    case 'UInt32': case 'unsigned int': v = r.dv.getUint32(r.p,true); r.p += 4; break;
    case 'SInt64': case 'long long': v = r.dv.getBigInt64(r.p,true); r.p += 8; break;
    case 'UInt64': case 'unsigned long long': case 'FileSize':
      v = r.dv.getBigUint64(r.p,true); r.p += 8; break;
    case 'float':  v = r.dv.getFloat32(r.p,true); r.p += 4; break;
    case 'double': v = r.dv.getFloat64(r.p,true); r.p += 8; break;
    case 'bool':   v = r.data[r.p] !== 0; r.p += 1; break;
    case 'string': {
      const st = r.p;
      const ln = r.dv.getInt32(r.p,true); r.p += 4; check(ln>=0 && r.p+ln<=r.data.length);
      v = utf8(r.data.subarray(r.p, r.p+ln)); r.p += ln;
      r.align();
      if (trace) trace.push({ node: n.name, start: st, len: ln, val: v });
      break;
    }
    case 'TypelessData': {
      const ln = r.dv.getInt32(r.p,true); r.p += 4; check(ln>=0 && r.p+ln<=r.data.length);
      v = r.data.slice(r.p, r.p+ln); r.p += ln;
      break;
    }
    default: {
      if (kids.length && nodes[kids[0]].type === 'Array'){
        const ai = kids[0];
        const ak = [];
        let k = ai + 1;
        while (k < nodes.length && nodes[k].level > nodes[ai].level){
          if (nodes[k].level === nodes[ai].level + 1) ak.push(k);
          k++;
        }
        const size = r.dv.getInt32(r.p,true); r.p += 4;
        check(size>=0 && size<=32768 && ak.length>=2);
        v = [];
        for (let m = 0; m < size; m++) v.push(readVal(nodes, ak[1], r, trace));
        if (nodes[ai].meta & 0x4000) r.align();
      } else {
        v = Object.create(null);
        for (const c of kids) v[nodes[c].name] = readVal(nodes, c, r, trace);
      }
    }
  }
  if (doAlign) r.align();
  return v;
}

function objBody(sf, o){ return sf.cab.subarray(sf.dataOffset + o.off, sf.dataOffset + o.off + o.size); }
function readObj(sf, o, trace){
  const nodes = buildNodes(sf.types[o.tid]);
  const r = makeReader(objBody(sf, o)); r.steps=0;
  const v = readVal(nodes, 0, r, trace);
  return v;
}
/* ═══════════ PRESET 2: bone_Head giả + indexer 12 mục ═══════════ */
const MALE_PID = -9165109095992080675n, FEMALE_PID = 2680591970127643204n;
const BACKPACK = 'bone_Left_Spine_Backpack';

/* Sửa một mesh: đổi tên xương Backpack → bone_Head, đặt position + scale */
function patchMesh(sf, o, px, py, pz, s){
  const trace = [];
  const val = readObj(sf, o, trace);
  const bones = val.meshData.umaBones;
  const names = trace.filter(t => t.node === 'name');
  if (names.length !== bones.length) throw new Error('Không khớp số xương với chuỗi tên.');

  // On a second edit, only reuse the slot whose stable mesh key matches the backpack.
  const matches=bones.filter(b=>b.hash===-353109963 && [BACKPACK,'bone_Head'].includes(b.name.replace(/\0+$/,'')));
  check(matches.length===1);
  const idx = bones.indexOf(matches[0]);
  if (idx < 0) return null;                       // mesh này không có
  const tr = names[idx];

  const body = objBody(sf, o);
  const posOff = tr.start - 40;                   // position(12) rotation(16) scale(12) name
  const scOff  = tr.start - 12;

  check(posOff>=0 && tr.len<=96 && tr.start+4+tr.len<=body.length);
  const oldFieldLen = 4 + tr.len + ((-(4 + tr.len)) & 3);
  const nb = enc('bone_Head');
  const newField = new Uint8Array(4 + nb.length + ((-(4 + nb.length)) & 3));
  new DataView(newField.buffer).setInt32(0, nb.length, true);
  newField.set(nb, 4);

  const out = new Uint8Array(body.length - oldFieldLen + newField.length);
  out.set(body.subarray(0, tr.start), 0);
  out.set(newField, tr.start);
  out.set(body.subarray(tr.start + oldFieldLen), tr.start + newField.length);

  const odv = new DataView(out.buffer);
  const before = { x: bones[idx].position.x, y: bones[idx].position.y, z: bones[idx].position.z,
                   sx: bones[idx].scale.x, sy: bones[idx].scale.y, sz: bones[idx].scale.z };
  odv.setFloat32(posOff, px, true);
  odv.setFloat32(posOff + 4, py, true);
  odv.setFloat32(posOff + 8, pz, true);
  odv.setFloat32(scOff,     -s, true);
  odv.setFloat32(scOff + 4,  s, true);
  odv.setFloat32(scOff + 8,  1.0, true);

  return { body: out, idx, before,
           after: { x: px, y: py, z: pz, sx: -s, sy: s, sz: 1.0 } };
}

/* Ghi một chuỗi Unity: [int32 độ dài][bytes][đệm căn 4] */
function wstr(s){
  const sb = enc(s);
  const f = new Uint8Array(a4(4 + sb.length));
  new DataView(f.buffer).setInt32(0, sb.length, true);
  f.set(sb, 4);
  return f;
}

/*
  Dựng lại UMAAssetIndexer:
   - Thêm mọi recipe/race có trong bundle mà indexer chưa liệt kê (4 mục _max).
   - Rút gọn _Path để tổng kích thước object khớp đúng `targetSize`,
     nhờ đó dung lượng file cuối bằng đúng bản gốc.
  _Name / _TypeIndex / m_Item (PPtr) giữ nguyên tuyệt đối — runtime chỉ dùng chúng.
*/
function rebuildIndexer(sf, o, known, targetSize){
  const trace = [];
  const val = readObj(sf, o, trace);
  const items = val.Items;
  const paths = trace.filter(t => t.node === '_Path');
  if (paths.length !== items.length) throw new Error('Không khớp số _Path với số mục indexer.');

  /* mục hiện có + mục còn thiếu (đối chiếu theo pathID của object trong bundle) */
  const have = new Set(items.map(it => it.m_Item.m_PathID));
  const added = [];
  for (const k of known){
    if (have.has(k.pid)) continue;
    const sib = items.find(it => it._TypeIndex === k.typeIndex);
    added.push({
      _QualifiedName: '', _TypeIndex: k.typeIndex, _Name: k.name,
      m_Item: { m_FileID: 0, m_PathID: k.pid },
      _Path: sib ? sib._Path.replace(/[^/]+\.asset$/, k.name + '.asset') : k.name + '.asset'
    });
  }
  const all = [...items, ...added].sort((a,b) => a._Name < b._Name ? -1 : a._Name > b._Name ? 1 : 0);

  /* head = mọi thứ trước mảng Items (int32 số mục nằm ngay trước _QualifiedName đầu tiên) */
  const firstQN = trace.find(t => t.node === '_QualifiedName');
  if (!firstQN) throw new Error('Indexer không có mục nào để tham chiếu bố cục.');
  const body0 = objBody(sf, o);
  const head = body0.subarray(0, firstQN.start - 4);
  const fixed = all.reduce((acc, it) =>
    acc + a4(4 + enc(it._QualifiedName).length) + 4 + a4(4 + enc(it._Name).length) + 12, 0);
  const budget = targetSize - head.length - 4 - fixed - 24;    // 4 = size mảng, 24 = 2 PPtr cuối
  if (budget < all.length * 4)
    throw new Error(`Không đủ chỗ cho ${all.length} mục (_Path cần tối thiểu ${all.length*4} B, còn ${budget} B).`);

  /* rút gọn _Path: bắt đầu từ tên file, nối dần thư mục cha cho đến sát ngân sách */
  const cur = all.map(it => it._Path.split('/').pop());
  const total = () => cur.reduce((a,p) => a + a4(4 + enc(p).length), 0);
  if (total() > budget) throw new Error('Không đủ chỗ cho _Path ngay cả khi chỉ giữ tên file.');
  for (let k = 0; k < all.length; k++){
    const parts = all[k]._Path.split('/');
    for (let d = 2; d <= parts.length; d++){
      const old = cur[k];
      cur[k] = parts.slice(-d).join('/');
      if (total() > budget){ cur[k] = old; break; }
    }
  }
  /* phần dư còn lại: nới thêm thư mục cha cho mục nào vừa khít, không chèn ký tự rác */
  let guard = 0;
  while (total() < budget && guard++ < 2000){
    let done = true;
    for (let k = 0; k < all.length; k++){
      const parts = all[k]._Path.split('/');
      const depth = cur[k].split('/').length;
      if (depth >= parts.length) continue;
      const old = cur[k];
      cur[k] = parts.slice(-(depth + 1)).join('/');
      if (total() > budget){ cur[k] = old; } else { done = false; break; }
    }
    if (done) break;
  }
  /* nếu vẫn thiếu vài byte, đệm bằng './' ở đầu một đường dẫn (vẫn là path hợp lệ) */
  guard = 0;
  while (total() < budget && guard++ < 500){
    let j = 0;
    for (let k = 1; k < cur.length; k++) if (cur[k].length < cur[j].length) j = k;
    cur[j] = './' + cur[j];
  }
  if (total() !== budget)
    throw new Error(`Không khớp ngân sách _Path (${total()} ≠ ${budget}).`);

  /* ghi lại object */
  const parts = [head];
  const cnt = new Uint8Array(4);
  new DataView(cnt.buffer).setInt32(0, all.length, true);
  parts.push(cnt);
  for (let k = 0; k < all.length; k++){
    const it = all[k];
    parts.push(wstr(it._QualifiedName));
    const ti = new Uint8Array(4);
    new DataView(ti.buffer).setInt32(0, it._TypeIndex, true);
    parts.push(ti);
    parts.push(wstr(it._Name));
    const pp = new Uint8Array(12);
    const pv = new DataView(pp.buffer);
    pv.setInt32(0, it.m_Item.m_FileID, true);
    pv.setBigInt64(4, it.m_Item.m_PathID, true);
    parts.push(pp);
    parts.push(wstr(cur[k]));
  }
  const tail = new Uint8Array(24);
  const tv = new DataView(tail.buffer);
  tv.setInt32(0, val.BaseMaleBone.m_FileID, true);
  tv.setBigInt64(4, val.BaseMaleBone.m_PathID, true);
  tv.setInt32(12, val.BaseFemaleBone.m_FileID, true);
  tv.setBigInt64(16, val.BaseFemaleBone.m_PathID, true);
  parts.push(tail);

  const len = parts.reduce((a,x) => a + x.length, 0);
  if (len !== targetSize) throw new Error(`Indexer dựng ra ${len} B, cần ${targetSize} B.`);
  const out = new Uint8Array(len);
  let w = 0;
  for (const x of parts){ out.set(x, w); w += x.length; }
  return { body: out, names: all.map(i => i._Name), paths: cur, addedCount: added.length };
}

/* Dựng lại CAB với các object đã thay */
function rebuildCab(sf, repl){
  const old = sf.cab.subarray(sf.dataOffset);
  const order = [...sf.objs].sort((a,b) => a.off - b.off);
  const chunks = [];
  const newOff = new Map();
  let prevEnd = 0, cursor = 0;
  for (const o of order){
    const gap = old.subarray(prevEnd, o.off);
    chunks.push(gap); cursor += gap.length;
    const body = repl.get(o.pid) ?? old.subarray(o.off, o.off + o.size);
    newOff.set(o.pid, cursor);
    chunks.push(body); cursor += body.length;
    prevEnd = o.off + o.size;
  }
  const tail = old.subarray(prevEnd);
  chunks.push(tail); cursor += tail.length;

  const data = new Uint8Array(cursor);
  let w = 0;
  for (const c of chunks){ data.set(c, w); w += c.length; }

  const meta = sf.cab.slice(0, sf.dataOffset);
  const mdv = new DataView(meta.buffer);
  for (const o of sf.objs){
    if (mdv.getBigInt64(o.ent, true) !== o.pid) throw new Error('Lệch bảng object.');
    const sz = repl.has(o.pid) ? repl.get(o.pid).length : o.size;
    if(sf.version===17) {
      mdv.setUint32(o.ent+8,newOff.get(o.pid),true);
      mdv.setUint32(o.ent+12,sz,true);
    } else {
      mdv.setBigInt64(o.ent + 8, BigInt(newOff.get(o.pid)), true);
      mdv.setUint32(o.ent + 16, sz, true);
    }
  }
  const cabLen = sf.dataOffset + data.length;
  if(sf.version===17) mdv.setUint32(4,cabLen,false);
  else mdv.setBigInt64(24, BigInt(cabLen), false);      // m_FileSize (big-endian)

  const cab = new Uint8Array(cabLen);
  cab.set(meta, 0); cab.set(data, meta.length);
  return cab;
}

/* Dựng lại bundle, tái dùng luồng LZ4 blocksInfo của file gốc */
function rebuildBundle(orig, b, cab){
  /* Bản gốc đệm block thêm một số byte 0 sau node (ở đây là 4). Giữ đúng
     lượng đệm đó thì block — và do đó cả file — dài đúng như cũ. */
  const pad = b.blocks.reduce((a,x) => a + x.u, 0) - b.nodes[0].size;
  const block = new Uint8Array(cab.length + Math.max(0, pad));
  block.set(cab, 0);

  const info = b.info.slice();
  const idv = new DataView(info.buffer);
  idv.setUint32(20, block.length, false);           // block.u
  idv.setUint32(24, block.length, false);           // block.c
  idv.setBigInt64(42, BigInt(cab.length), false);   // node.size

  const ic = b.flags & 0x3F;
  let infoOut;
  if (ic === 0){
    infoOut = info;
  } else {
    /* blocksInfo mới chỉ khác bản gốc ở vài byte kích thước, và những byte đó
       nằm trong vùng literal của luồng LZ4 — vá thẳng vào luồng đã nén để giữ
       nguyên độ dài như bản gốc (tự nén lại sẽ dài hơn, làm lệch dung lượng). */
    const compOrig = orig.slice(b.infoOff, b.infoOff + b.ciSize);
    const root = lz4Trace(compOrig, b.uiSize);
    const patched = compOrig.slice();
    /* Một byte trong luồng nén có thể sinh ra nhiều byte đầu ra (qua match),
       nên gom yêu cầu lại và chỉ chấp nhận khi mọi byte liên quan cùng giá trị. */
    const want = new Map();
    for (let i = 0; i < info.length; i++){
      const src = root[i];
      if (src < 0){
        if (info[i] !== b.info[i])
          throw new Error(`blocksInfo: byte ${i} không truy được về literal.`);
        continue;
      }
      if (want.has(src) && want.get(src) !== info[i])
        throw new Error(`blocksInfo: byte ${i} xung đột với byte khác dùng chung nguồn.`);
      want.set(src, info[i]);
    }
    for (const [src, val] of want) patched[src] = val;
    const check = lz4dec(patched, b.uiSize);
    for (let i = 0; i < info.length; i++)
      if (check[i] !== info[i]) throw new Error('blocksInfo vá xong không khớp.');
    infoOut = patched;
  }

  const head = [];
  head.push(enc('UnityFS'), new Uint8Array([0]));
  const fb = new Uint8Array(4); new DataView(fb.buffer).setUint32(0, b.fmt, false);
  head.push(fb);
  head.push(enc(b.uv), new Uint8Array([0]), enc(b.rev), new Uint8Array([0]));
  const tailH = new Uint8Array(20);
  const tdv = new DataView(tailH.buffer);
  tdv.setUint32(8, infoOut.length, false);
  tdv.setUint32(12, b.uiSize, false);
  tdv.setUint32(16, b.flags, false);
  head.push(tailH);
  let hl = head.reduce((a,x) => a + x.length, 0);
  const padded = (b.fmt >= 7 || (b.flags & 0x200)) ? ((hl + 15) & ~15) : hl;
  const hdr = new Uint8Array(padded);
  let w = 0;
  for (const x of head){ hdr.set(x, w); w += x.length; }
  const sizePos = hdr.length - padded + (hl - 20);
  const total = padded + infoOut.length + block.length;
  new DataView(hdr.buffer).setBigInt64(sizePos, BigInt(total), false);

  const out = new Uint8Array(total);
  out.set(hdr, 0); out.set(infoOut, padded); out.set(block, padded + infoOut.length);
  return out;
}

function applyPreset2(orig, b, opt){
  if (b.blocks.some(x => (x.f & 0x3F) !== 0))
    throw new Error('Bundle có block bị nén — chưa hỗ trợ.');
  const node = b.nodes[0];
  check(node.off===0 && node.size>0 && b.blocks.length===1 && b.blocks[0].c===b.blocks[0].u && b.dataStart+b.blocks[0].u===b.declared && node.size<=b.blocks[0].u);
  const cab = orig.subarray(b.dataStart + node.off, b.dataStart + node.off + node.size);
  const sf = parseSF(cab);

  const male = sf.objs.find(o => o.pid === MALE_PID);
  const female = sf.objs.find(o => o.pid === FEMALE_PID);
  if (!male || !female) throw new Error('Không tìm thấy 2 UMAMeshAsset quen thuộc trong file này.');

  const rows = [];
  const repl = new Map();

  const pm = patchMesh(sf, male, opt.x, opt.y, opt.z, opt.s);
  const pf = patchMesh(sf, female, opt.x, opt.y, opt.z, opt.s);
  check(pm && pf);
  repl.set(MALE_PID, pm.body);
  repl.set(FEMALE_PID, pf.body);

  /* Tìm UMAAssetIndexer */
  const idxObj = sf.objs.find(o => {
    const t = sf.types[o.tid];
    if (t.cid !== 114 || !t.nodes) return false;
    return buildNodes(t).some(n => n.level === 1 && n.name === 'Items');
  });
  if (!idxObj) throw new Error('Không tìm thấy UMAAssetIndexer.');

  /* Mọi RaceData / UMATextRecipe trong bundle — để bổ sung mục còn thiếu */
  const known = [];
  for (const o of sf.objs){
    const t = sf.types[o.tid];
    if (t.cid !== 114 || !t.nodes || o.pid === idxObj.pid) continue;
    const nn = buildNodes(t).filter(n => n.level === 1).map(n => n.name);
    const isRace   = nn.includes('raceName');
    const isRecipe = nn.includes('recipeData');
    if (!isRace && !isRecipe) continue;
    const v = readObj(sf, o, null);
    known.push({ pid: o.pid, name: v.m_Name, typeIndex: isRace ? 2 : 3 });
  }

  /* Kích thước đích của indexer: bù lại đúng phần mà 2 mesh đã co lại,
     để tổng CAB — và do đó dung lượng file — không đổi. */
  let delta = 0;
  for (const [pid, body] of repl) delta += body.length - sf.objs.find(o => o.pid === pid).size;
  const targetSize = idxObj.size - delta;

  const si = rebuildIndexer(sf, idxObj, known, targetSize);
  repl.set(idxObj.pid, si.body);
  rows.push(['indexer', `${si.names.length} mục`,
             `${si.names.length - si.addedCount} mục ban đầu`,
             `thêm ${si.addedCount} mục · _Path rút gọn`]);

  const newCab = rebuildCab(sf, repl);
  const rebuilt = rebuildBundle(orig, b, newCab);
  check(rebuilt.length===b.declared && si.names.length===12 && newCab.length===node.size);
  const out = orig.slice();
  out.set(rebuilt); // keep the original trailer, if present
  const test = parseBundle(out);
  const next=parseSF(out.subarray(test.dataStart,test.dataStart+test.nodes[0].size));
  const idxCheck=readObj(next,next.objs.find(o=>o.pid===idxObj.pid),null).Items;
  for (const original of sf.objs) {
    const saved=next.objs.find(o=>o.pid===original.pid);
    check(saved && saved.tid===original.tid);
    const expected=repl.get(original.pid) ?? objBody(sf,original), actual=objBody(next,saved);
    check(expected.length===actual.length && expected.every((v,i)=>v===actual[i]));
  }
  check(idxCheck.length===12 && idxCheck.every((v,i)=>v._Name===si.names[i]));
  for (const [pid,slot] of [[MALE_PID,pm],[FEMALE_PID,pf]]) {
    const bone=readObj(next,next.objs.find(o=>o.pid===pid),null).meshData.umaBones[slot.idx];
    check(bone.name==='bone_Head' && bone.hash===-353109963 &&
          bone.position.x===opt.x && bone.position.y===opt.y && bone.position.z===opt.z &&
          bone.scale.x===-opt.s && bone.scale.y===opt.s && bone.scale.z===1);
  }
  return {
    out,
    note: `Đã dựng lại bundle — ${repl.size} object thay đổi, dung lượng giữ nguyên ${out.length} byte.`,
    cols: ['Vùng','Trường','Trước','Sau'], rows,
    extra: si
  };
}

// Shrink only the selected string and its containing object. Leave an unused
// gap after the object, so other objects, the index and CAB offsets never move.
function rebind(raw,kind,v){
  const key=kind==='r8'?-1197037021:-353109963
  const output=raw.slice(),b=parseBundle(raw),node=b.nodes[0]
  check(b.blocks.length===1&&(b.blocks[0].f&63)===0&&node.off===0&&b.dataStart+node.size<=b.declared)
  const sf=parseSF(raw.subarray(b.dataStart,b.dataStart+node.size))
  const names=new Set(['BaseBoneMale_Mesh','BaseBoneFemale_Mesh'])
  const targets=[]
  for(const obj of sf.objs){
    const objStart=b.dataStart+sf.dataOffset+obj.off
    const body=objBody(sf,obj)
    if(body.length<32||sf.types[obj.tid].cid!==114)continue
    const types=buildNodes(sf.types[obj.tid])
    if(!types.some(n=>n.level===1&&n.name==='meshData'))continue
    const trace=[],m=readObj(sf,obj,trace)
    if(!names.has(m.m_Name))continue
    names.delete(m.m_Name)
    const bones=m.meshData.umaBones,fields=trace.filter(f=>f.node==='name')
    check(bones.length===fields.length&&bones.filter(t=>t.hash===key).length===1)
    const index=bones.findIndex(x=>x.hash===key),f=fields[index],n=bones[index]
    const parent=-1541408846
    check(n.hash===key&&bones.some(x=>x.hash===parent))
    check(n.parent===parent||kind==='r8'&&n.parent===1892485702)
    const newName=wstr('bone_Head'),oldSize=a4(4+f.len)
    const trim=oldSize-newName.length,tail=f.start+oldSize
    check(trim>=0&&tail+8<=body.length&&f.start>=40&&body.length===obj.size)
    const next=output.subarray(objStart,objStart+obj.size),view=new DataView(next.buffer,next.byteOffset,next.byteLength)
    next.set(newName,f.start)
    next.set(body.subarray(tail),f.start+newName.length)
    if(trim){
      next.fill(0,body.length-trim)
      new DataView(output.buffer).setUint32(b.dataStart+obj.ent+(sf.version===17?12:16),body.length-trim,true)
    }
    const idAt=f.start+newName.length
    check(view.getInt32(idAt,true)===key)
    view.setInt32(idAt+4,parent,true)
    if(kind==='drag'){
      const [x,y,z,s]=v
      for(const [slot,value] of [[0,x],[1,y],[2,z],[7,-s],[8,s],[9,1]])view.setFloat32(f.start-40+4*slot,value,true)
    }
    targets.push(obj.pid)
  }
  check(!names.size&&targets.length===2)
  const back=parseSF(output.subarray(b.dataStart,b.dataStart+node.size))
  for(const pid of targets){
    const o=back.objs.find(x=>x.pid===pid)
    const item=readObj(back,o,[]).meshData.umaBones.find(x=>x.hash===key)
    check(item.name==='bone_Head'&&item.parent===-1541408846)
  }
  return output
}

function apply(json) {
  try {
    const {data,x,y,z,s,action}=JSON.parse(json);
    if(action==='linkR8'){
      const raw=new Uint8Array(decode(data))
      return JSON.stringify({data:encode(rebind(raw,'r8').buffer),text:'AIM R8 · Đã kiểm tra tên và xương cha'})
    }
    const values=[x,y,z,s].map(Math.fround);
    check([x,y,z,s].every(Number.isFinite) && values.every(v=>Number.isFinite(v)&&Math.abs(v)<=10) && values[3]>0 && data.length<45000000);
    const d=new Uint8Array(decode(data)), b=parseBundle(d);
    if(action==='dragLocal'){
      const out=rebind(d,'drag',values)
      return JSON.stringify({data:encode(out.buffer),text:'AIM Drag · Nam và Nữ · Giữ nguyên danh mục tệp'})
    }
    const result=applyPreset2(d,b,{x:values[0],y:values[1],z:values[2],s:values[3]});
    const summary=['AIM Drag · Nam và Nữ · '+result.extra.names.length+' mục'];
    for(let i=0;i<3;i++) summary.push('Vị trí '+'XYZ'[i]+'  '+values[i].toPrecision(9));
    summary.push('Tỉ lệ X/Y/Z  −'+values[3].toPrecision(9)+' / '+values[3].toPrecision(9)+' / 1');
    return JSON.stringify({data:encode(result.out.buffer),text:summary.join('\n')});
  } catch(e) { return JSON.stringify({failure:String(e.message||e)}) }
}
return {apply};
})();
