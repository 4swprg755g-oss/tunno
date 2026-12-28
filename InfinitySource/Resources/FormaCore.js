var FormaNative=(()=>{var ls=Object.defineProperty;var io=Object.getOwnPropertyDescriptor;var so=Object.getOwnPropertyNames;var ro=Object.prototype.hasOwnProperty;var ao=(r,e)=>{for(var t in e)ls(r,t,{get:e[t],enumerable:!0})},oo=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of so(e))!ro.call(r,i)&&i!==t&&ls(r,i,{get:()=>e[i],enumerable:!(n=io(e,i))||n.enumerable});return r};var co=r=>oo(ls({},"__esModule",{value:!0}),r);var Tu={};ao(Tu,{archive:()=>Ya,bake:()=>Ta,run:()=>Eu});var wi=0,jr=1;var Rs=1;var Is=100;var Ps=204,Ls=205;var Xs=0,qs=1,Ys=2,Nn=3,Zs=4,Js=5,$s=6,Ks=7,ea=0;var Qs=300;var Ds=1e3,Dn=1001,Us=1002;var ta=1006;var na=1008;var ia=1009;var sa=1015;var ra=1023;var On=2300,Ei=2301,Si=2302,Fs=2400,Ns=2401,Os=2402;var aa=0;var js="",He="srgb",Bs="srgb-linear",zs="linear",bi="srgb";var qt=7680;var ks=519;var Vs=35044;var Un=2e3,Hs=2001;var Yt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Br=1234567,oa=Math.PI/180,er=180/Math.PI;function Mn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[r&255]+Ae[r>>8&255]+Ae[r>>16&255]+Ae[r>>24&255]+"-"+Ae[e&255]+Ae[e>>8&255]+"-"+Ae[e>>16&15|64]+Ae[e>>24&255]+"-"+Ae[t&63|128]+Ae[t>>8&255]+"-"+Ae[t>>16&255]+Ae[t>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function j(r,e,t){return Math.max(e,Math.min(t,r))}function tr(r,e){return(r%e+e)%e}function lo(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function ho(r,e,t){return r!==e?(t-r)/(e-r):0}function Fn(r,e,t){return(1-t)*r+t*e}function uo(r,e,t,n){return Fn(r,e,1-Math.exp(-t*n))}function fo(r,e=1){return e-Math.abs(tr(r,e*2)-e)}function po(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function mo(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function go(r,e){return r+Math.floor(Math.random()*(e-r+1))}function _o(r,e){return r+Math.random()*(e-r)}function vo(r){return r*(.5-Math.random())}function xo(r){r!==void 0&&(Br=r);let e=Br+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yo(r){return r*oa}function Mo(r){return r*er}function So(r){return(r&r-1)===0&&r!==0}function bo(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function wo(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Eo(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),h=s((e+n)/2),l=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*l,c*u,c*d,o*h);break;case"YZY":r.set(c*d,o*l,c*u,o*h);break;case"ZXZ":r.set(c*u,c*d,o*l,o*h);break;case"XZX":r.set(o*l,c*f,c*p,o*h);break;case"YXY":r.set(c*p,o*l,c*f,o*h);break;case"ZYZ":r.set(c*f,c*p,o*l,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Pe(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var nr={DEG2RAD:oa,RAD2DEG:er,generateUUID:Mn,clamp:j,euclideanModulo:tr,mapLinear:lo,inverseLerp:ho,lerp:Fn,damp:uo,pingpong:fo,smoothstep:po,smootherstep:mo,randInt:go,randFloat:_o,randFloatSpread:vo,seededRandom:xo,degToRad:yo,radToDeg:Mo,isPowerOfTwo:So,ceilPowerOfTwo:bo,floorPowerOfTwo:wo,setQuaternionFromProperEuler:Eo,normalize:Pe,denormalize:gn},xe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(j(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},q=class r{constructor(e,t,n,i,s,a,o,c,h){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,h)}set(e,t,n,i,s,a,o,c,h){let l=this.elements;return l[0]=e,l[1]=i,l[2]=o,l[3]=t,l[4]=s,l[5]=c,l[6]=n,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],l=n[4],u=n[7],d=n[2],p=n[5],f=n[8],m=i[0],g=i[3],v=i[6],w=i[1],_=i[4],x=i[7],y=i[2],E=i[5],b=i[8];return s[0]=a*m+o*w+c*y,s[3]=a*g+o*_+c*E,s[6]=a*v+o*x+c*b,s[1]=h*m+l*w+u*y,s[4]=h*g+l*_+u*E,s[7]=h*v+l*x+u*b,s[2]=d*m+p*w+f*y,s[5]=d*g+p*_+f*E,s[8]=d*v+p*x+f*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8];return t*a*l-t*o*h-n*s*l+n*o*c+i*s*h-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],u=l*a-o*h,d=o*c-l*s,p=h*s-a*c,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return e[0]=u*m,e[1]=(i*h-l*n)*m,e[2]=(o*n-i*a)*m,e[3]=d*m,e[4]=(l*t-i*c)*m,e[5]=(i*s-o*t)*m,e[6]=p*m,e[7]=(n*c-h*t)*m,e[8]=(a*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),h=Math.sin(s);return this.set(n*c,n*h,-n*(c*a+h*o)+a+e,-i*h,i*c,-i*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hs.makeScale(e,t)),this}rotate(e){return this.premultiply(hs.makeRotation(-e)),this}translate(e,t){return this.premultiply(hs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hs=new q;function ca(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Gs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var zr=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kr=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function To(){let r={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===bi&&(i.r=ut(i.r),i.g=ut(i.g),i.b=ut(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bi&&(i.r=_n(i.r),i.g=_n(i.g),i.b=_n(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===js?zs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Bs]:{primaries:e,whitePoint:n,transfer:zs,toXYZ:zr,fromXYZ:kr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:e,whitePoint:n,transfer:bi,toXYZ:zr,fromXYZ:kr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),r}var Ve=To();function ut(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function _n(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var an,Ti=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{an===void 0&&(an=Gs("canvas")),an.width=e.width,an.height=e.height;let n=an.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=an}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ut(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ut(t[n]/255)*255):t[n]=ut(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ao=0,Ai=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ao++}),this.uuid=Mn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(us(i[a].image)):s.push(us(i[a]))}else s=us(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function us(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ti.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Co=0,vn=class r extends Yt{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Dn,i=Dn,s=ta,a=na,o=ra,c=ia,h=r.DEFAULT_ANISOTROPY,l=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=Mn(),this.name="",this.source=new Ai(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qs)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Us:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Us:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Qs;vn.DEFAULT_ANISOTROPY=1;var xn=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,h=c[0],l=c[4],u=c[8],d=c[1],p=c[5],f=c[9],m=c[2],g=c[6],v=c[10];if(Math.abs(l-d)<.01&&Math.abs(u-m)<.01&&Math.abs(f-g)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+m)<.1&&Math.abs(f+g)<.1&&Math.abs(h+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(h+1)/2,x=(p+1)/2,y=(v+1)/2,E=(l+d)/4,b=(u+m)/4,T=(f+g)/4;return _>x&&_>y?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=E/n,s=b/n):x>y?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=E/i,s=T/i):y<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(y),n=b/s,i=T/s),this.set(n,i,s,t),this}let w=Math.sqrt((g-f)*(g-f)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(w)<.001&&(w=1),this.x=(g-f)/w,this.y=(u-m)/w,this.z=(d-l)/w,this.w=Math.acos((h+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this.z=j(this.z,e.z,t.z),this.w=j(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this.z=j(this.z,e,t),this.w=j(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var fe=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],h=n[i+1],l=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],f=s[a+2],m=s[a+3];if(o===0){e[t+0]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=f,e[t+3]=m;return}if(u!==m||c!==d||h!==p||l!==f){let g=1-o,v=c*d+h*p+l*f+u*m,w=v>=0?1:-1,_=1-v*v;if(_>Number.EPSILON){let y=Math.sqrt(_),E=Math.atan2(y,v*w);g=Math.sin(g*E)/y,o=Math.sin(o*E)/y}let x=o*w;if(c=c*g+d*x,h=h*g+p*x,l=l*g+f*x,u=u*g+m*x,g===1-o){let y=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=y,h*=y,l*=y,u*=y}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],h=n[i+2],l=n[i+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+l*u+c*p-h*d,e[t+1]=c*f+l*d+h*u-o*p,e[t+2]=h*f+l*p+o*d-c*u,e[t+3]=l*f-o*u-c*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(n/2),l=o(i/2),u=o(s/2),d=c(n/2),p=c(i/2),f=c(s/2);switch(a){case"XYZ":this._x=d*l*u+h*p*f,this._y=h*p*u-d*l*f,this._z=h*l*f+d*p*u,this._w=h*l*u-d*p*f;break;case"YXZ":this._x=d*l*u+h*p*f,this._y=h*p*u-d*l*f,this._z=h*l*f-d*p*u,this._w=h*l*u+d*p*f;break;case"ZXY":this._x=d*l*u-h*p*f,this._y=h*p*u+d*l*f,this._z=h*l*f+d*p*u,this._w=h*l*u-d*p*f;break;case"ZYX":this._x=d*l*u-h*p*f,this._y=h*p*u+d*l*f,this._z=h*l*f-d*p*u,this._w=h*l*u+d*p*f;break;case"YZX":this._x=d*l*u+h*p*f,this._y=h*p*u+d*l*f,this._z=h*l*f-d*p*u,this._w=h*l*u-d*p*f;break;case"XZY":this._x=d*l*u-h*p*f,this._y=h*p*u-d*l*f,this._z=h*l*f+d*p*u,this._w=h*l*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],h=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(l-c)*p,this._y=(s-h)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(l-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+h)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-h)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+l)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+h)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(j(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,h=t._z,l=t._w;return this._x=n*l+a*o+i*h-s*c,this._y=i*l+a*c+s*o-n*h,this._z=s*l+a*h+n*c-i*o,this._w=a*l-n*o-i*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,o),u=Math.sin((1-t)*l)/h,d=Math.sin(t*l)/h;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*i-o*n),l=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*h+a*u-o*l,this.y=n+c*l+o*h-s*u,this.z=i+c*u+s*l-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this.z=j(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this.z=j(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fs.copy(this).projectOnVector(e),this.sub(fs)}reflect(e){return this.sub(fs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(j(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fs=new S,Vr=new fe,Ke=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ze.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ze.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ze.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ze):Ze.fromBufferAttribute(s,a),Ze.applyMatrix4(e.matrixWorld),this.expandByPoint(Ze);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ri.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ri.copy(n.boundingBox)),ri.applyMatrix4(e.matrixWorld),this.union(ri)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ze),Ze.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rn),ai.subVectors(this.max,Rn),on.subVectors(e.a,Rn),cn.subVectors(e.b,Rn),ln.subVectors(e.c,Rn),Et.subVectors(cn,on),Tt.subVectors(ln,cn),Gt.subVectors(on,ln);let t=[0,-Et.z,Et.y,0,-Tt.z,Tt.y,0,-Gt.z,Gt.y,Et.z,0,-Et.x,Tt.z,0,-Tt.x,Gt.z,0,-Gt.x,-Et.y,Et.x,0,-Tt.y,Tt.x,0,-Gt.y,Gt.x,0];return!ds(t,on,cn,ln,ai)||(t=[1,0,0,0,1,0,0,0,1],!ds(t,on,cn,ln,ai))?!1:(oi.crossVectors(Et,Tt),t=[oi.x,oi.y,oi.z],ds(t,on,cn,ln,ai))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ze).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ze).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(at[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),at[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),at[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),at[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),at[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),at[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),at[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),at[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(at),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},at=[new S,new S,new S,new S,new S,new S,new S,new S],Ze=new S,ri=new Ke,on=new S,cn=new S,ln=new S,Et=new S,Tt=new S,Gt=new S,Rn=new S,ai=new S,oi=new S,Wt=new S;function ds(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Wt.fromArray(r,s);let o=i.x*Math.abs(Wt.x)+i.y*Math.abs(Wt.y)+i.z*Math.abs(Wt.z),c=e.dot(Wt),h=t.dot(Wt),l=n.dot(Wt);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var Ro=new Ke,In=new S,ps=new S,Bn=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ro.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;In.subVectors(e,this.center);let t=In.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(In,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ps.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(In.copy(e.center).add(ps)),this.expandByPoint(In.copy(e.center).sub(ps))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ot=new S,ms=new S,ci=new S,At=new S,gs=new S,li=new S,_s=new S,Ci=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ot)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ot.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ot.copy(this.origin).addScaledVector(this.direction,t),ot.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ms.copy(e).add(t).multiplyScalar(.5),ci.copy(t).sub(e).normalize(),At.copy(this.origin).sub(ms);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ci),o=At.dot(this.direction),c=-At.dot(ci),h=At.lengthSq(),l=Math.abs(1-a*a),u,d,p,f;if(l>0)if(u=a*c-o,d=a*o-c,f=s*l,u>=0)if(d>=-f)if(d<=f){let m=1/l;u*=m,d*=m,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+h}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+h;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+h;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+h):d<=f?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+h):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+h);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ms).addScaledVector(ci,d),p}intersectSphere(e,t){ot.subVectors(e.center,this.origin);let n=ot.dot(this.direction),i=ot.dot(ot)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,i=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,i=(e.min.x-d.x)*h),l>=0?(s=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(s=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ot)!==null}intersectTriangle(e,t,n,i,s){gs.subVectors(t,e),li.subVectors(n,e),_s.crossVectors(gs,li);let a=this.direction.dot(_s),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;At.subVectors(this.origin,e);let c=o*this.direction.dot(li.crossVectors(At,li));if(c<0)return null;let h=o*this.direction.dot(gs.cross(At));if(h<0||c+h>a)return null;let l=-o*At.dot(_s);return l<0?null:this.at(l/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class r{constructor(e,t,n,i,s,a,o,c,h,l,u,d,p,f,m,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,h,l,u,d,p,f,m,g)}set(e,t,n,i,s,a,o,c,h,l,u,d,p,f,m,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=c,v[2]=h,v[6]=l,v[10]=u,v[14]=d,v[3]=p,v[7]=f,v[11]=m,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/hn.setFromMatrixColumn(e,0).length(),s=1/hn.setFromMatrixColumn(e,1).length(),a=1/hn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),h=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*l,p=a*u,f=o*l,m=o*u;t[0]=c*l,t[4]=-c*u,t[8]=h,t[1]=p+f*h,t[5]=d-m*h,t[9]=-o*c,t[2]=m-d*h,t[6]=f+p*h,t[10]=a*c}else if(e.order==="YXZ"){let d=c*l,p=c*u,f=h*l,m=h*u;t[0]=d+m*o,t[4]=f*o-p,t[8]=a*h,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=p*o-f,t[6]=m+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*l,p=c*u,f=h*l,m=h*u;t[0]=d-m*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*l,t[9]=m-d*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*l,p=a*u,f=o*l,m=o*u;t[0]=c*l,t[4]=f*h-p,t[8]=d*h+m,t[1]=c*u,t[5]=m*h+d,t[9]=p*h-f,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*h,f=o*c,m=o*h;t[0]=c*l,t[4]=m-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-h*l,t[6]=p*u+f,t[10]=d-m*u}else if(e.order==="XZY"){let d=a*c,p=a*h,f=o*c,m=o*h;t[0]=c*l,t[4]=-u,t[8]=h*l,t[1]=d*u+m,t[5]=a*l,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*l,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Io,e,Po)}lookAt(e,t,n){let i=this.elements;return Ue.subVectors(e,t),Ue.lengthSq()===0&&(Ue.z=1),Ue.normalize(),Ct.crossVectors(n,Ue),Ct.lengthSq()===0&&(Math.abs(n.z)===1?Ue.x+=1e-4:Ue.z+=1e-4,Ue.normalize(),Ct.crossVectors(n,Ue)),Ct.normalize(),hi.crossVectors(Ue,Ct),i[0]=Ct.x,i[4]=hi.x,i[8]=Ue.x,i[1]=Ct.y,i[5]=hi.y,i[9]=Ue.y,i[2]=Ct.z,i[6]=hi.z,i[10]=Ue.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],l=n[1],u=n[5],d=n[9],p=n[13],f=n[2],m=n[6],g=n[10],v=n[14],w=n[3],_=n[7],x=n[11],y=n[15],E=i[0],b=i[4],T=i[8],A=i[12],I=i[1],P=i[5],F=i[9],z=i[13],G=i[2],V=i[6],W=i[10],X=i[14],ne=i[3],Z=i[7],ae=i[11],ie=i[15];return s[0]=a*E+o*I+c*G+h*ne,s[4]=a*b+o*P+c*V+h*Z,s[8]=a*T+o*F+c*W+h*ae,s[12]=a*A+o*z+c*X+h*ie,s[1]=l*E+u*I+d*G+p*ne,s[5]=l*b+u*P+d*V+p*Z,s[9]=l*T+u*F+d*W+p*ae,s[13]=l*A+u*z+d*X+p*ie,s[2]=f*E+m*I+g*G+v*ne,s[6]=f*b+m*P+g*V+v*Z,s[10]=f*T+m*F+g*W+v*ae,s[14]=f*A+m*z+g*X+v*ie,s[3]=w*E+_*I+x*G+y*ne,s[7]=w*b+_*P+x*V+y*Z,s[11]=w*T+_*F+x*W+y*ae,s[15]=w*A+_*z+x*X+y*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],h=e[13],l=e[2],u=e[6],d=e[10],p=e[14],f=e[3],m=e[7],g=e[11],v=e[15];return f*(+s*c*u-i*h*u-s*o*d+n*h*d+i*o*p-n*c*p)+m*(+t*c*p-t*h*d+s*a*d-i*a*p+i*h*l-s*c*l)+g*(+t*h*u-t*o*p-s*a*u+n*a*p+s*o*l-n*h*l)+v*(-i*o*l-t*c*u+t*o*d+i*a*u-n*a*d+n*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],u=e[9],d=e[10],p=e[11],f=e[12],m=e[13],g=e[14],v=e[15],w=u*g*h-m*d*h+m*c*p-o*g*p-u*c*v+o*d*v,_=f*d*h-l*g*h-f*c*p+a*g*p+l*c*v-a*d*v,x=l*m*h-f*u*h+f*o*p-a*m*p-l*o*v+a*u*v,y=f*u*c-l*m*c-f*o*d+a*m*d+l*o*g-a*u*g,E=t*w+n*_+i*x+s*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return e[0]=w*b,e[1]=(m*d*s-u*g*s-m*i*p+n*g*p+u*i*v-n*d*v)*b,e[2]=(o*g*s-m*c*s+m*i*h-n*g*h-o*i*v+n*c*v)*b,e[3]=(u*c*s-o*d*s-u*i*h+n*d*h+o*i*p-n*c*p)*b,e[4]=_*b,e[5]=(l*g*s-f*d*s+f*i*p-t*g*p-l*i*v+t*d*v)*b,e[6]=(f*c*s-a*g*s-f*i*h+t*g*h+a*i*v-t*c*v)*b,e[7]=(a*d*s-l*c*s+l*i*h-t*d*h-a*i*p+t*c*p)*b,e[8]=x*b,e[9]=(f*u*s-l*m*s-f*n*p+t*m*p+l*n*v-t*u*v)*b,e[10]=(a*m*s-f*o*s+f*n*h-t*m*h-a*n*v+t*o*v)*b,e[11]=(l*o*s-a*u*s-l*n*h+t*u*h+a*n*p-t*o*p)*b,e[12]=y*b,e[13]=(l*m*i-f*u*i+f*n*d-t*m*d-l*n*g+t*u*g)*b,e[14]=(f*o*i-a*m*i-f*n*c+t*m*c+a*n*g-t*o*g)*b,e[15]=(a*u*i-l*o*i+l*n*c-t*u*c-a*n*d+t*o*d)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,h=s*a,l=s*o;return this.set(h*a+n,h*o-i*c,h*c+i*o,0,h*o+i*c,l*o+n,l*c-i*a,0,h*c-i*o,l*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,h=s+s,l=a+a,u=o+o,d=s*h,p=s*l,f=s*u,m=a*l,g=a*u,v=o*u,w=c*h,_=c*l,x=c*u,y=n.x,E=n.y,b=n.z;return i[0]=(1-(m+v))*y,i[1]=(p+x)*y,i[2]=(f-_)*y,i[3]=0,i[4]=(p-x)*E,i[5]=(1-(d+v))*E,i[6]=(g+w)*E,i[7]=0,i[8]=(f+_)*b,i[9]=(g-w)*b,i[10]=(1-(d+m))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=hn.set(i[0],i[1],i[2]).length(),a=hn.set(i[4],i[5],i[6]).length(),o=hn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Je.copy(this);let h=1/s,l=1/a,u=1/o;return Je.elements[0]*=h,Je.elements[1]*=h,Je.elements[2]*=h,Je.elements[4]*=l,Je.elements[5]*=l,Je.elements[6]*=l,Je.elements[8]*=u,Je.elements[9]*=u,Je.elements[10]*=u,t.setFromRotationMatrix(Je),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Un){let c=this.elements,h=2*s/(t-e),l=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,f;if(o===Un)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else if(o===Hs)p=-a/(a-s),f=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Un){let c=this.elements,h=1/(t-e),l=1/(n-i),u=1/(a-s),d=(t+e)*h,p=(n+i)*l,f,m;if(o===Un)f=(a+s)*u,m=-2*u;else if(o===Hs)f=s*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=m,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hn=new S,Je=new _e,Io=new S(0,0,0),Po=new S(1,1,1),Ct=new S,hi=new S,Ue=new S,Hr=new _e,Gr=new fe,Zt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],h=i[5],l=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(j(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-j(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(j(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-j(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(j(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-j(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gr.setFromEuler(this),this.setFromQuaternion(Gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zt.DEFAULT_ORDER="XYZ";var Ri=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lo=0,Wr=new S,un=new fe,ct=new _e,ui=new S,Pn=new S,Do=new S,Uo=new fe,Xr=new S(1,0,0),qr=new S(0,1,0),Yr=new S(0,0,1),Zr={type:"added"},Fo={type:"removed"},fn={type:"childadded",child:null},vs={type:"childremoved",child:null},dt=class r extends Yt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lo++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new S,t=new Zt,n=new fe,i=new S(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new q}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ri,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return un.setFromAxisAngle(e,t),this.quaternion.multiply(un),this}rotateOnWorldAxis(e,t){return un.setFromAxisAngle(e,t),this.quaternion.premultiply(un),this}rotateX(e){return this.rotateOnAxis(Xr,e)}rotateY(e){return this.rotateOnAxis(qr,e)}rotateZ(e){return this.rotateOnAxis(Yr,e)}translateOnAxis(e,t){return Wr.copy(e).applyQuaternion(this.quaternion),this.position.add(Wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xr,e)}translateY(e){return this.translateOnAxis(qr,e)}translateZ(e){return this.translateOnAxis(Yr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ct.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ui.copy(e):ui.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Pn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ct.lookAt(Pn,ui,this.up):ct.lookAt(ui,Pn,this.up),this.quaternion.setFromRotationMatrix(ct),i&&(ct.extractRotation(i.matrixWorld),un.setFromRotationMatrix(ct),this.quaternion.premultiply(un.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zr),fn.child=e,this.dispatchEvent(fn),fn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fo),vs.child=e,this.dispatchEvent(vs),vs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ct.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ct.multiply(e.parent.matrixWorld)),e.applyMatrix4(ct),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zr),fn.child=e,this.dispatchEvent(fn),fn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pn,e,Do),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pn,Uo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),l=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let c=[];for(let h in o){let l=o[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};dt.DEFAULT_UP=new S(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=new S,lt=new S,xs=new S,ht=new S,dn=new S,pn=new S,Jr=new S,ys=new S,Ms=new S,Ss=new S,bs=new xn,ws=new xn,Es=new xn,It=class r{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$e.subVectors(e,t),i.cross($e);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){$e.subVectors(i,t),lt.subVectors(n,t),xs.subVectors(e,t);let a=$e.dot($e),o=$e.dot(lt),c=$e.dot(xs),h=lt.dot(lt),l=lt.dot(xs),u=a*h-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(h*c-o*l)*d,f=(a*l-o*c)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ht)===null?!1:ht.x>=0&&ht.y>=0&&ht.x+ht.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,ht)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ht.x),c.addScaledVector(a,ht.y),c.addScaledVector(o,ht.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return bs.setScalar(0),ws.setScalar(0),Es.setScalar(0),bs.fromBufferAttribute(e,t),ws.fromBufferAttribute(e,n),Es.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(bs,s.x),a.addScaledVector(ws,s.y),a.addScaledVector(Es,s.z),a}static isFrontFacing(e,t,n,i){return $e.subVectors(n,t),lt.subVectors(e,t),$e.cross(lt).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $e.subVectors(this.c,this.b),lt.subVectors(this.a,this.b),$e.cross(lt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;dn.subVectors(i,n),pn.subVectors(s,n),ys.subVectors(e,n);let c=dn.dot(ys),h=pn.dot(ys);if(c<=0&&h<=0)return t.copy(n);Ms.subVectors(e,i);let l=dn.dot(Ms),u=pn.dot(Ms);if(l>=0&&u<=l)return t.copy(i);let d=c*u-l*h;if(d<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(n).addScaledVector(dn,a);Ss.subVectors(e,s);let p=dn.dot(Ss),f=pn.dot(Ss);if(f>=0&&p<=f)return t.copy(s);let m=p*h-c*f;if(m<=0&&h>=0&&f<=0)return o=h/(h-f),t.copy(n).addScaledVector(pn,o);let g=l*f-p*u;if(g<=0&&u-l>=0&&p-f>=0)return Jr.subVectors(s,i),o=(u-l)/(u-l+(p-f)),t.copy(i).addScaledVector(Jr,o);let v=1/(g+m+d);return a=m*v,o=d*v,t.copy(n).addScaledVector(dn,a).addScaledVector(pn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rt={h:0,s:0,l:0},fi={h:0,s:0,l:0};function Ts(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=He){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ve.workingColorSpace){if(e=tr(e,1),t=j(t,0,1),n=j(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ts(a,s,e+1/3),this.g=Ts(a,s,e),this.b=Ts(a,s,e-1/3)}return Ve.toWorkingColorSpace(this,i),this}setStyle(e,t=He){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=He){let n=la[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ut(e.r),this.g=ut(e.g),this.b=ut(e.b),this}copyLinearToSRGB(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=He){return Ve.fromWorkingColorSpace(Ce.copy(this),e),Math.round(j(Ce.r*255,0,255))*65536+Math.round(j(Ce.g*255,0,255))*256+Math.round(j(Ce.b*255,0,255))}getHexString(e=He){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Ce.copy(this),t);let n=Ce.r,i=Ce.g,s=Ce.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,h,l=(o+a)/2;if(o===a)c=0,h=0;else{let u=a-o;switch(h=l<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Ce.copy(this),t),e.r=Ce.r,e.g=Ce.g,e.b=Ce.b,e}getStyle(e=He){Ve.fromWorkingColorSpace(Ce.copy(this),e);let t=Ce.r,n=Ce.g,i=Ce.b;return e!==He?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Rt),this.setHSL(Rt.h+e,Rt.s+t,Rt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rt),e.getHSL(fi);let n=Fn(Rt.h,fi.h,t),i=Fn(Rt.s,fi.s,t),s=Fn(Rt.l,fi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new pe;pe.NAMES=la;var No=0,zn=class extends Yt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:No++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=Rs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ps,this.blendDst=Ls,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Nn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ks,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qt,this.stencilZFail=qt,this.stencilZPass=qt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ps&&(n.blendSrc=this.blendSrc),this.blendDst!==Ls&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ks&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qt&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qt&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qt&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ii=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ve=new S,di=new xe,Oo=0,ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Oo++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vs,this.updateRanges=[],this.gpuType=sa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix3(e),this.setXY(t,di.x,di.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ve.fromBufferAttribute(this,t),ve.applyMatrix3(e),this.setXYZ(t,ve.x,ve.y,ve.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ve.fromBufferAttribute(this,t),ve.applyMatrix4(e),this.setXYZ(t,ve.x,ve.y,ve.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ve.fromBufferAttribute(this,t),ve.applyNormalMatrix(e),this.setXYZ(t,ve.x,ve.y,ve.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ve.fromBufferAttribute(this,t),ve.transformDirection(e),this.setXYZ(t,ve.x,ve.y,ve.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array),i=Pe(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Pe(t,this.array),n=Pe(n,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vs&&(e.usage=this.usage),e}};var Pi=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Li=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bo=0,ke=new _e,As=new dt,mn=new S,Fe=new Ke,Ln=new Ke,we=new S,tt=class r extends Yt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bo++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ca(e)?Li:Pi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new q().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ke.makeRotationFromQuaternion(e),this.applyMatrix4(ke),this}rotateX(e){return ke.makeRotationX(e),this.applyMatrix4(ke),this}rotateY(e){return ke.makeRotationY(e),this.applyMatrix4(ke),this}rotateZ(e){return ke.makeRotationZ(e),this.applyMatrix4(ke),this}translate(e,t,n){return ke.makeTranslation(e,t,n),this.applyMatrix4(ke),this}scale(e,t,n){return ke.makeScale(e,t,n),this.applyMatrix4(ke),this}lookAt(e){return As.lookAt(e),As.updateMatrix(),this.applyMatrix4(As.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mn).negate(),this.translate(mn.x,mn.y,mn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ke);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Fe.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Fe.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(e){let n=this.boundingSphere.center;if(Fe.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ln.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(Fe.min,Ln.min),Fe.expandByPoint(we),we.addVectors(Fe.max,Ln.max),Fe.expandByPoint(we)):(Fe.expandByPoint(Ln.min),Fe.expandByPoint(Ln.max))}Fe.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)we.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(we));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)we.fromBufferAttribute(o,h),c&&(mn.fromBufferAttribute(e,h),we.add(mn)),i=Math.max(i,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new S,c[T]=new S;let h=new S,l=new S,u=new S,d=new xe,p=new xe,f=new xe,m=new S,g=new S;function v(T,A,I){h.fromBufferAttribute(n,T),l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,A),f.fromBufferAttribute(s,I),l.sub(h),u.sub(h),p.sub(d),f.sub(d);let P=1/(p.x*f.y-f.x*p.y);isFinite(P)&&(m.copy(l).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(P),g.copy(u).multiplyScalar(p.x).addScaledVector(l,-f.x).multiplyScalar(P),o[T].add(m),o[A].add(m),o[I].add(m),c[T].add(g),c[A].add(g),c[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,A=w.length;T<A;++T){let I=w[T],P=I.start,F=I.count;for(let z=P,G=P+F;z<G;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new S,x=new S,y=new S,E=new S;function b(T){y.fromBufferAttribute(i,T),E.copy(y);let A=o[T];_.copy(A),_.sub(y.multiplyScalar(y.dot(A))).normalize(),x.crossVectors(E,A);let P=x.dot(c[T])<0?-1:1;a.setXYZW(T,_.x,_.y,_.z,P)}for(let T=0,A=w.length;T<A;++T){let I=w[T],P=I.start,F=I.count;for(let z=P,G=P+F;z<G;z+=3)b(e.getX(z+0)),b(e.getX(z+1)),b(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new S,s=new S,a=new S,o=new S,c=new S,h=new S,l=new S,u=new S;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),m=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),l.subVectors(a,s),u.subVectors(i,s),l.cross(u),o.fromBufferAttribute(n,f),c.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),o.add(l),c.add(l),h.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),l.subVectors(a,s),u.subVectors(i,s),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)we.fromBufferAttribute(e,t),we.normalize(),e.setXYZ(t,we.x,we.y,we.z)}toNonIndexed(){function e(o,c){let h=o.array,l=o.itemSize,u=o.normalized,d=new h.constructor(c.length*l),p=0,f=0;for(let m=0,g=c.length;m<g;m++){o.isInterleavedBufferAttribute?p=c[m]*o.data.stride+o.offset:p=c[m]*l;for(let v=0;v<l;v++)d[f++]=h[p++]}return new ft(d,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],h=e(c,n);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let c=[],h=s[o];for(let l=0,u=h.length;l<u;l++){let d=h[l],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];l.push(p.toJSON(e.data))}l.length>0&&(i[c]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let h in i){let l=i[h];this.setAttribute(h,l.clone(t))}let s=e.morphAttributes;for(let h in s){let l=[],u=s[h];for(let d=0,p=u.length;d<p;d++)l.push(u[d].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,l=a.length;h<l;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$r=new _e,Xt=new Ci,pi=new Bn,Kr=new S,mi=new S,gi=new S,_i=new S,Cs=new S,vi=new S,Qr=new S,xi=new S,kn=class extends dt{constructor(e=new tt,t=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){vi.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let l=o[c],u=s[c];l!==0&&(Cs.fromBufferAttribute(u,e),a?vi.addScaledVector(Cs,l):vi.addScaledVector(Cs.sub(t),l))}t.add(vi)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pi.copy(n.boundingSphere),pi.applyMatrix4(s),Xt.copy(e.ray).recast(e.near),!(pi.containsPoint(Xt.origin)===!1&&(Xt.intersectSphere(pi,Kr)===null||Xt.origin.distanceToSquared(Kr)>(e.far-e.near)**2))&&($r.copy(s).invert(),Xt.copy(e.ray).applyMatrix4($r),!(n.boundingBox!==null&&Xt.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xt)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,h=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,m=d.length;f<m;f++){let g=d[f],v=a[g.materialIndex],w=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let x=w,y=_;x<y;x+=3){let E=o.getX(x),b=o.getX(x+1),T=o.getX(x+2);i=yi(this,v,e,n,h,l,u,E,b,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let f=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let g=f,v=m;g<v;g+=3){let w=o.getX(g),_=o.getX(g+1),x=o.getX(g+2);i=yi(this,a,e,n,h,l,u,w,_,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let f=0,m=d.length;f<m;f++){let g=d[f],v=a[g.materialIndex],w=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=w,y=_;x<y;x+=3){let E=x,b=x+1,T=x+2;i=yi(this,v,e,n,h,l,u,E,b,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let f=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let g=f,v=m;g<v;g+=3){let w=g,_=g+1,x=g+2;i=yi(this,a,e,n,h,l,u,w,_,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function zo(r,e,t,n,i,s,a,o){let c;if(e.side===jr?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===wi,o),c===null)return null;xi.copy(o),xi.applyMatrix4(r.matrixWorld);let h=t.ray.origin.distanceTo(xi);return h<t.near||h>t.far?null:{distance:h,point:xi.clone(),object:r}}function yi(r,e,t,n,i,s,a,o,c,h){r.getVertexPosition(o,mi),r.getVertexPosition(c,gi),r.getVertexPosition(h,_i);let l=zo(r,e,t,n,mi,gi,_i,Qr);if(l){let u=new S;It.getBarycoord(Qr,mi,gi,_i,u),i&&(l.uv=It.getInterpolatedAttribute(i,o,c,h,u,new xe)),s&&(l.uv1=It.getInterpolatedAttribute(s,o,c,h,u,new xe)),a&&(l.normal=It.getInterpolatedAttribute(a,o,c,h,u,new S),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a:o,b:c,c:h,normal:new S,materialIndex:0};It.getNormal(mi,gi,_i,d.normal),l.face=d,l.barycoord=u}return l}var Vn=class r extends tt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],h=[],l=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(u,2));function f(m,g,v,w,_,x,y,E,b,T,A){let I=x/b,P=y/T,F=x/2,z=y/2,G=E/2,V=b+1,W=T+1,X=0,ne=0,Z=new S;for(let ae=0;ae<W;ae++){let ie=ae*P-z;for(let C=0;C<V;C++){let D=C*I-F;Z[m]=D*w,Z[g]=ie*_,Z[v]=G,h.push(Z.x,Z.y,Z.z),Z[m]=0,Z[g]=0,Z[v]=E>0?1:-1,l.push(Z.x,Z.y,Z.z),u.push(C/b),u.push(1-ae/T),X+=1}}for(let ae=0;ae<T;ae++)for(let ie=0;ie<b;ie++){let C=d+ie+V*ae,D=d+ie+V*(ae+1),U=d+(ie+1)+V*(ae+1),N=d+(ie+1)+V*ae;c.push(C,D,N),c.push(D,U,N),ne+=6}o.addGroup(p,ne,A),p+=ne,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ha(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Le(r){let e={};for(let t=0;t<r.length;t++){let n=ha(r[t]);for(let i in n)e[i]=n[i]}return e}var yn=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Pt=class r extends tt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let h=this;i=Math.floor(i),s=Math.floor(s);let l=[],u=[],d=[],p=[],f=0,m=[],g=n/2,v=0;w(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2));function w(){let x=new S,y=new S,E=0,b=(t-e)/n;for(let T=0;T<=s;T++){let A=[],I=T/s,P=I*(t-e)+e;for(let F=0;F<=i;F++){let z=F/i,G=z*c+o,V=Math.sin(G),W=Math.cos(G);y.x=P*V,y.y=-I*n+g,y.z=P*W,u.push(y.x,y.y,y.z),x.set(V,b,W).normalize(),d.push(x.x,x.y,x.z),p.push(z,1-I),A.push(f++)}m.push(A)}for(let T=0;T<i;T++)for(let A=0;A<s;A++){let I=m[A][T],P=m[A+1][T],F=m[A+1][T+1],z=m[A][T+1];(e>0||A!==0)&&(l.push(I,P,z),E+=3),(t>0||A!==s-1)&&(l.push(P,F,z),E+=3)}h.addGroup(v,E,0),v+=E}function _(x){let y=f,E=new xe,b=new S,T=0,A=x===!0?e:t,I=x===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*I,0),d.push(0,I,0),p.push(.5,.5),f++;let P=f;for(let F=0;F<=i;F++){let G=F/i*c+o,V=Math.cos(G),W=Math.sin(G);b.x=A*W,b.y=g*I,b.z=A*V,u.push(b.x,b.y,b.z),d.push(0,I,0),E.x=V*.5+.5,E.y=W*.5*I+.5,p.push(E.x,E.y),f++}for(let F=0;F<i;F++){let z=y+F,G=P+F;x===!0?l.push(G,G+1,z):l.push(G+1,G,z),T+=3}h.addGroup(v,T,x===!0?1:2),v+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hn=class r extends tt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,l=[],u=new S,d=new S,p=[],f=[],m=[],g=[];for(let v=0;v<=n;v++){let w=[],_=v/n,x=0;v===0&&a===0?x=.5/t:v===n&&c===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let E=y/t;u.x=-e*Math.cos(i+E*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(i+E*s)*Math.sin(a+_*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),g.push(E+x,1-_),w.push(h++)}l.push(w)}for(let v=0;v<n;v++)for(let w=0;w<t;w++){let _=l[v][w+1],x=l[v][w],y=l[v+1][w],E=l[v+1][w+1];(v!==0||a>0)&&p.push(_,x,E),(v!==n-1||c<Math.PI)&&p.push(x,y,E)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(m,3)),this.setAttribute("uv",new Re(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gn=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Mi(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ko(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Jt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Di=class extends Jt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fs,endingEnd:Fs}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ns:s=e,o=2*t-n;break;case Os:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ns:a=e,c=2*n-t;break;case Os:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let h=(n-t)*.5,l=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-n),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),m=f*f,g=m*f,v=-d*g+2*d*m-d*f,w=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*f+1,_=(-1-p)*g+(1.5+p)*m+.5*f,x=p*g-p*m;for(let y=0;y!==o;++y)s[y]=v*a[l+y]+w*a[h+y]+_*a[c+y]+x*a[u+y];return s}},Ui=class extends Jt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=(n-t)/(i-t),u=1-l;for(let d=0;d!==o;++d)s[d]=a[h+d]*u+a[c+d]*l;return s}},Fi=class extends Jt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ge=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mi(t,this.TimeBufferType),this.values=Mi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mi(e.times,Array),values:Mi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ui(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Di(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case On:t=this.InterpolantFactoryMethodDiscrete;break;case Ei:t=this.InterpolantFactoryMethodLinear;break;case Si:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return On;case this.InterpolantFactoryMethodLinear:return Ei;case this.InterpolantFactoryMethodSmooth:return Si}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&ko(i))for(let o=0,c=i.length;o!==c;++o){let h=i[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Si,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,h=e[o],l=e[o+1];if(h!==l&&(o!==1||h!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let m=t[u+f];if(m!==t[d+f]||m!==t[p+f]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ge.prototype.TimeBufferType=Float32Array;Ge.prototype.ValueBufferType=Float32Array;Ge.prototype.DefaultInterpolation=Ei;var Lt=class extends Ge{constructor(e,t,n){super(e,t,n)}};Lt.prototype.ValueTypeName="bool";Lt.prototype.ValueBufferType=Array;Lt.prototype.DefaultInterpolation=On;Lt.prototype.InterpolantFactoryMethodLinear=void 0;Lt.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Ge{};Ni.prototype.ValueTypeName="color";var Oi=class extends Ge{};Oi.prototype.ValueTypeName="number";var Bi=class extends Jt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),h=e*o;for(let l=h+o;h!==l;h+=4)fe.slerpFlat(s,0,a,h-o,a,h,c);return s}},Wn=class extends Ge{InterpolantFactoryMethodLinear(e){return new Bi(this.times,this.values,this.getValueSize(),e)}};Wn.prototype.ValueTypeName="quaternion";Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Dt=class extends Ge{constructor(e,t,n){super(e,t,n)}};Dt.prototype.ValueTypeName="string";Dt.prototype.ValueBufferType=Array;Dt.prototype.DefaultInterpolation=On;Dt.prototype.InterpolantFactoryMethodLinear=void 0;Dt.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Ge{};zi.prototype.ValueTypeName="vector";var ki=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(l){o++,s===!1&&i.onStart!==void 0&&i.onStart(l,a,o),s=!0},this.itemEnd=function(l){a++,i.onProgress!==void 0&&i.onProgress(l,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],f=h[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return f}return null}}},ua=new ki,Vi=class{constructor(e){this.manager=e!==void 0?e:ua,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir="\\[\\]\\.:\\/",Vo=new RegExp("["+ir+"]","g"),sr="[^"+ir+"]",Ho="[^"+ir.replace("\\.","")+"]",Go=/((?:WC+[\/:])*)/.source.replace("WC",sr),Wo=/(WCOD+)?/.source.replace("WCOD",Ho),Xo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sr),qo=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sr),Yo=new RegExp("^"+Go+Wo+Xo+qo+"$"),Zo=["material","materials","bones","map"],Ws=class{constructor(e,t,n){let i=n||ue.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ue=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vo,"")}static parseTrackName(e){let t=Yo.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Zo.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[i];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Ws;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cu=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");var Jo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$o=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ko=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ec=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tc=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,nc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ic=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ac=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oc=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cc=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,lc=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hc=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,uc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_c=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,vc=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xc=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,yc=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Mc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ec="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ac=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Cc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rc=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ic=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nc=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Oc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zc=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kc=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Hc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gc=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xc=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qc=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yc=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zc=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$c=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qc=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,el=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,il=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sl=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,al=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ol=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ll=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hl=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ul=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dl=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ml=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_l=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ml=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bl=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,El=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Al=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Il=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Pl=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ll=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dl=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ul=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fl=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Nl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ol=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Bl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vl=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hl=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gl=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Wl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ql=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jl=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$l=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kl=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ql=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eh=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,th=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nh=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ih=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ah=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,oh=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ch=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,lh=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hh=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uh=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fh=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dh=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ph=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,mh=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gh=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_h=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vh=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xh=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yh=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mh=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sh=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wh=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eh=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Th=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ah=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ee={alphahash_fragment:Jo,alphahash_pars_fragment:$o,alphamap_fragment:Ko,alphamap_pars_fragment:Qo,alphatest_fragment:jo,alphatest_pars_fragment:ec,aomap_fragment:tc,aomap_pars_fragment:nc,batching_pars_vertex:ic,batching_vertex:sc,begin_vertex:rc,beginnormal_vertex:ac,bsdfs:oc,iridescence_fragment:cc,bumpmap_pars_fragment:lc,clipping_planes_fragment:hc,clipping_planes_pars_fragment:uc,clipping_planes_pars_vertex:fc,clipping_planes_vertex:dc,color_fragment:pc,color_pars_fragment:mc,color_pars_vertex:gc,color_vertex:_c,common:vc,cube_uv_reflection_fragment:xc,defaultnormal_vertex:yc,displacementmap_pars_vertex:Mc,displacementmap_vertex:Sc,emissivemap_fragment:bc,emissivemap_pars_fragment:wc,colorspace_fragment:Ec,colorspace_pars_fragment:Tc,envmap_fragment:Ac,envmap_common_pars_fragment:Cc,envmap_pars_fragment:Rc,envmap_pars_vertex:Ic,envmap_physical_pars_fragment:Vc,envmap_vertex:Pc,fog_vertex:Lc,fog_pars_vertex:Dc,fog_fragment:Uc,fog_pars_fragment:Fc,gradientmap_pars_fragment:Nc,lightmap_pars_fragment:Oc,lights_lambert_fragment:Bc,lights_lambert_pars_fragment:zc,lights_pars_begin:kc,lights_toon_fragment:Hc,lights_toon_pars_fragment:Gc,lights_phong_fragment:Wc,lights_phong_pars_fragment:Xc,lights_physical_fragment:qc,lights_physical_pars_fragment:Yc,lights_fragment_begin:Zc,lights_fragment_maps:Jc,lights_fragment_end:$c,logdepthbuf_fragment:Kc,logdepthbuf_pars_fragment:Qc,logdepthbuf_pars_vertex:jc,logdepthbuf_vertex:el,map_fragment:tl,map_pars_fragment:nl,map_particle_fragment:il,map_particle_pars_fragment:sl,metalnessmap_fragment:rl,metalnessmap_pars_fragment:al,morphinstance_vertex:ol,morphcolor_vertex:cl,morphnormal_vertex:ll,morphtarget_pars_vertex:hl,morphtarget_vertex:ul,normal_fragment_begin:fl,normal_fragment_maps:dl,normal_pars_fragment:pl,normal_pars_vertex:ml,normal_vertex:gl,normalmap_pars_fragment:_l,clearcoat_normal_fragment_begin:vl,clearcoat_normal_fragment_maps:xl,clearcoat_pars_fragment:yl,iridescence_pars_fragment:Ml,opaque_fragment:Sl,packing:bl,premultiplied_alpha_fragment:wl,project_vertex:El,dithering_fragment:Tl,dithering_pars_fragment:Al,roughnessmap_fragment:Cl,roughnessmap_pars_fragment:Rl,shadowmap_pars_fragment:Il,shadowmap_pars_vertex:Pl,shadowmap_vertex:Ll,shadowmask_pars_fragment:Dl,skinbase_vertex:Ul,skinning_pars_vertex:Fl,skinning_vertex:Nl,skinnormal_vertex:Ol,specularmap_fragment:Bl,specularmap_pars_fragment:zl,tonemapping_fragment:kl,tonemapping_pars_fragment:Vl,transmission_fragment:Hl,transmission_pars_fragment:Gl,uv_pars_fragment:Wl,uv_pars_vertex:Xl,uv_vertex:ql,worldpos_vertex:Yl,background_vert:Zl,background_frag:Jl,backgroundCube_vert:$l,backgroundCube_frag:Kl,cube_vert:Ql,cube_frag:jl,depth_vert:eh,depth_frag:th,distanceRGBA_vert:nh,distanceRGBA_frag:ih,equirect_vert:sh,equirect_frag:rh,linedashed_vert:ah,linedashed_frag:oh,meshbasic_vert:ch,meshbasic_frag:lh,meshlambert_vert:hh,meshlambert_frag:uh,meshmatcap_vert:fh,meshmatcap_frag:dh,meshnormal_vert:ph,meshnormal_frag:mh,meshphong_vert:gh,meshphong_frag:_h,meshphysical_vert:vh,meshphysical_frag:xh,meshtoon_vert:yh,meshtoon_frag:Mh,points_vert:Sh,points_frag:bh,shadow_vert:wh,shadow_frag:Eh,sprite_vert:Th,sprite_frag:Ah},L={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},fa={basic:{uniforms:Le([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Le([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new pe(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Le([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Le([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Le([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new pe(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Le([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Le([L.points,L.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Le([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Le([L.common,L.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Le([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Le([L.sprite,L.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Le([L.common,L.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Le([L.lights,L.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};fa.physical={uniforms:Le([fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var $t=(1+Math.sqrt(5))/2,Sn=1/$t,O0=[new S(-$t,Sn,0),new S($t,Sn,0),new S(-Sn,0,$t),new S(Sn,0,$t),new S(0,$t,-Sn),new S(0,$t,Sn),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];var B0=new Float32Array(16),z0=new Float32Array(9),k0=new Float32Array(4);var V0={[Xs]:qs,[Ys]:$s,[Zs]:Ks,[Nn]:Js,[qs]:Xs,[$s]:Ys,[Ks]:Zs,[Js]:Nn};var pt={M:{local:[-.04462028294801712,-.003953742794692516,-5966066751739163e-24,-327132824952045e-27,-3146348319660319e-22,.11343982070684433,.99354487657547,.9999998807907104,.9999998807907104,1],matrix:[15437974454357573e-24,.011258482933044434,-.9999367594718933,.8534073233604431,14027805264049675e-22,-.9999366402626038,-.011258481070399284,.020573949441313744,-1,-14025176824361552e-22,-31230364072598604e-24,7150254077714635e-23,0,0,0,1]},F:{local:[-.03881515562534332,-.003953742794692516,-59661395823695784e-25,-1635959976428042e-28,-21827025875609252e-23,.07869631797075272,.9968986511230469,1,1,1],matrix:[22398818089186534e-23,.15031321346759796,-.9886385202407837,.8561133146286011,13004143966099946e-22,-.9886385798454285,-.15031319856643677,.1369534581899643,-1,-12519710708147613e-22,-4169124565578386e-22,39349049529846525e-23,0,0,0,1]}};var nt={Head:[2183231598,96688289],Right_Finger41:[2375166188,2927901727],Left_Finger42:[2485661007,220298485],Spine1:[2753558450,3243880305],RightArm:[2903182861,92030410],RightHand:[2927901727,1507255706],LeftLeg:[2989321275,4009306173],LeftToe:[3036223317,3950274865],Left_Weapon:[3097930275,1892485702],LeftForeArm:[3165100090,1604555488],Spine:[3243880305,1529948125],Left_Finger22:[3262286537,1534843763],Right_Finger31:[3268656683,2927901727],LeftClav:[3677713299,2753558450],Left_Finger32:[3681139592,1113647666],Right_Finger21:[3687354218,2927901727],Left_Finger12:[3915372810,1884719280],Right_Finger01:[3925798376,2927901727],Left_Spine_Backpack:[3941857333,2753558450],LeftAnkle:[3950274865,2989321275],LeftLegUpper:[4009306173,1529948125],Left_Finger02:[4031047755,1766701553],Right_Finger11:[4041596073,2927901727],Hips_Dummy:[4046623703,1529948125],RightAnkle:[4179478871,1082519766],RightClav:[92030410,2753558450],Neck:[96688289,2753558450],Left_Finger41:[220298485,1892485702],Right_Finger42:[345733462,2375166188],Right_Spine_Weapon:[640639971,2753558450],RightLegUpper:[952826536,1529948125],RightLeg:[1082519766,952826536],Left_Finger31:[1113647666,1892485702],Right_Finger22:[1120001744,3687354218],Left_Spine_Weapon:[1121682369,2753558450],RightToe:[1179749304,4179478871],RightForeArm:[1507255706,2903182861],Hips:[1529948125,2018908708],Left_Finger21:[1534843763,1892485702],Right_Finger32:[1541074833,3268656683],Right_Weapon:[1574426499,2927901727],LeftArm:[1604555488,3677713299],Left_Finger01:[1766701553,1892485702],Right_Finger12:[1777110291,4041596073],Left_Finger11:[1884719280,1892485702],LeftHand:[1892485702,3165100090],Right_Finger02:[1895283794,3925798376],Bip01:[2018908708,858159017]};var Ut={arm:[["arm","Chi\u1EC1u d\xE0i tay","*Arm","x"],["fore","D\xE0i c\u1EB3ng tay","*ForeArm","x"],["width","\u0110\u1ED9 d\xE0y tay","*Arm","yz"],["palm","C\u1EE1 b\xE0n tay","*Hand","xyz"],["pole","Tay c\u1ED9t","*_Finger#","w"]],shoulder:[["shoulder","\u0110\u1ED9 d\xE0i vai","*Clav","x"],["shoulderW","\u0110\u1ED9 d\xE0y vai","*Clav","yz"],["shoulderPole","Vai c\u1ED9t","*Clav","w"]],head:[["headMode","G\u1EAFn \u0111\u1EA7u","Head","!"],["head","Chi\u1EC1u d\xE0i \u0111\u1EA7u","Head","x"],["wide","Chi\u1EC1u r\u1ED9ng \u0111\u1EA7u","Head","z"],["depth","Chi\u1EC1u s\xE2u \u0111\u1EA7u","Head","y"],["neck","Chi\u1EC1u d\xE0i c\u1ED5","Neck","x"],["neckW","\u0110\u1ED9 d\xE0y c\u1ED5","Neck","yz"],["hpX","V\u1ECB tr\xED \u0111\u1EA7u X","Head","X"],["hpY","V\u1ECB tr\xED \u0111\u1EA7u Y","Head","Y"],["hpZ","V\u1ECB tr\xED \u0111\u1EA7u Z","Head","Z"],["headPole","\u0110\u1EA7u c\u1ED9t","Head","w"]],torso:[["stature","Chi\u1EC1u cao to\xE0n th\xE2n","Hips","x"],["size","K\xEDch c\u1EE1 to\xE0n th\xE2n","Bip01","xyz"],["breadth","Chi\u1EC1u r\u1ED9ng to\xE0n th\xE2n","Hips","z"],["bodyDepth","\u0110\u1ED9 d\xE0y to\xE0n th\xE2n","Hips","y"],["height","Chi\u1EC1u d\xE0i th\xE2n tr\xEAn","Spine","x"],["chest","Chi\u1EC1u r\u1ED9ng th\xE2n","Spine","z"],["thick","Chi\u1EC1u s\xE2u th\xE2n","Spine","y"]],gun:[["gunX","Chi\u1EC1u d\xE0i \xB7 X","Weapon","x"],["gunY","Chi\u1EC1u cao \xB7 Y","Weapon","y"],["gunZ","B\u1EC1 d\xE0y \xB7 Z","Weapon","z"]],leg:[["leg","Chi\u1EC1u d\xE0i ch\xE2n","*LegUpper","x"],["calf","D\xE0i c\u1EB3ng ch\xE2n","*Leg","x"],["legW","\u0110\u1ED9 d\xE0y ch\xE2n","*LegUpper","yz"],["foot","C\u1EE1 b\xE0n ch\xE2n","*Ankle","xyz"],["legPole","Ch\xE2n c\u1ED9t","*Toe","w"]]};var da={R:"Right_Weapon",L:"Left_Weapon",BR:"Right_Spine_Weapon",BL:"Left_Spine_Weapon"},Hi={R:"Tay ph\u1EA3i",L:"Tay tr\xE1i",BR:"L\u01B0ng ph\u1EA3i",BL:"L\u01B0ng tr\xE1i"};function pa(r){for(let e of["M","F"])for(let[t,n]of Object.entries(Ut))for(let[i,s,a,o]of n)for(let c of t==="gun"?Object.keys(da):["arm","leg","shoulder"].includes(t)?["L","R"]:[""]){let h=t==="gun"?[da[c]]:[a].flat().map(l=>l.replace("*",c==="L"?"Left":"Right").replace("#",e==="M"?"21":"11"));r({id:e+c+i,sex:e,tab:t,side:c,key:i,names:h,axes:o,label:s})}}var Xn={M:[-.04462028294801712,-.003953742794692516,-5966066751739163e-24,.236369506],F:[-.03881515562534332,-.003953742794692516,-59661395823695784e-25,.303573161]},he=["hpX","hpY","hpZ"],Qe=["npX","npY","npZ"],bn={M:[-.14370475709438324,-.010202114470303059,-6007416430975354e-23,6180791284598336e-29,3991768551259156e-22,-.14392010867595673,.9895893335342407],F:[-.12443061918020248,-.02135535143315792,-667748309979288e-22,1330124161855184e-28,4947232241647725e-22,-.17836859822273254,.9839637875556946]},rr=r=>new fe(...bn[r].slice(3)).normalize();function Gi(r,e,t,n=1,i=[1,1,1]){let s=rr(r);if(t&&!Number.isFinite(t.q.w))throw Error("G\xF3c xoay c\u1ED5 trong t\u1EC7p kh\xE1c khung chu\u1EA9n. H\xE3y d\xF9ng b\u1EA3n c\xF3 li\xEAn k\u1EBFt \u0111\u1EA7u v\xE0 c\u1ED5 chu\u1EA9n.");let a=Xn[r].slice(0,3),o=new S(...Wi(r,e)).sub(new S(...a));te(Number.isFinite(n)&&n>=0&&n<=1,"T\u1EC9 l\u1EC7 di chuy\u1EC3n c\u1ED5 kh\xF4ng h\u1EE3p l\u1EC7.");let c=o.clone().multiplyScalar(n).applyQuaternion(s).add(new S(...bn[r].slice(0,3)));return{pivot:a.map((l,u)=>n===1?l:(te(Number.isFinite(i[u])&&Math.abs(i[u])>=1e-4,"H\xE3y t\u0103ng k\xEDch th\u01B0\u1EDBc c\u1ED5 tr\u01B0\u1EDBc khi di chuy\u1EC3n \u0111\u1EA7u."),Math.fround(l+o.getComponent(u)*(1-n)/i[u]))),neck:c.toArray().map(Math.fround)}}function ma(r,e){let t=Qe.map(n=>e(n));return t.every(Number.isFinite)?new S(...t).sub(new S(...bn[r].slice(0,3))).applyQuaternion(rr(r).invert()).toArray():[0,0,0]}function ga(r,e){let[t,n,i,s]=Xn[r],a=Math.sqrt(1-s*s),[o,c,h]=ma(r,e);return{drop:(o*a+c*s)/.009,front:(-o*s+c*a)/.009,shift:h/.009}}function Kt(r,e){let[t,n,i,s]=Xn[r],a=Math.sqrt(1-s*s),o=e("headMode")===3,c=o?[0,0,0]:ma(r,e),h=o?1:e("neck")??1,l=o?1:e("neckW")??1,u=((e("hpX")-t)*h+c[0])/.009,d=((e("hpY")-n)*l+c[1])/.009,p=f=>Math.round(f*1e3)/1e3||0;return{drop:p(u*a+d*s),front:p(-u*s+d*a),shift:p(((e("hpZ")-i)*l+c[2])/.009)}}function Wi(r,{drop:e,front:t,shift:n}){let[i,s,a,o]=Xn[r],c=Math.sqrt(1-o*o);return[i+.009*(c*e-o*t),s+.009*(o*e+c*t),a+.009*n].map(Math.fround)}var Z0=Math.fround(.001),qn={head:["head","wide","depth"],arm:["arm","width"],leg:["leg","legW"]},Qt={arm:"pole",leg:"legPole",shoulder:"shoulderPole",head:"headPole"};function Ft(r,e,t=""){return r==="head"&&e("headMode")===2||qn[r].every(n=>Math.abs(e(n,t))<=.002)}function Xi(){let r={};for(let e of["M","F"])r[e+"pitch"]={id:e+"pitch",sex:e,tab:"head",key:"pitch",side:"",base:0,targets:[]};for(let e of["M","F"])Qe.forEach((t,n)=>{let i=e+t;r[i]={id:i,sex:e,tab:"head",key:t,side:"",base:bn[e][n],targets:[]}});return pa(e=>r[e.id]={...e,base:he.includes(e.key)?Xn[e.sex][he.indexOf(e.key)]:1,targets:[]}),r}var Ph="Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c c\u1EA5u tr\xFAc x\u01B0\u01A1ng. H\xE3y ch\u1ECDn assetindexer UnityFS c\xF3 d\u1EEF li\u1EC7u UMA ch\u01B0a n\xE9n nh\u01B0 t\u1EC7p m\u1EABu.",te=(r,e=Ph)=>{if(!r)throw Error(e)},jt=["handPosX","handPosY","handPosZ"],Lh={ML:[-.05334024131298065,-.0035147094167768955,-.0007634329376742244],FL:[-.05334022268652916,-.0035147476010024548,-.0007634067442268133],MR:[-.053340282291173935,-.0035147094167768955,.0007632470224052668],FR:[-.05334030091762543,-.0035146712325513363,.0007632446358911693]};function Dh(r,e,t,n){let i={};for(let s of["L","R"]){let a=s==="L",o=a?"Left":"Right",c=r+s,[h,l]=nt[o+"_Weapon"],u=e.filter(y=>y.parent!==l||!t.has(l)||y.hash!==h&&(t.has(h)||y.name!=="bone_"+o+"_Weapon")?!1:n(y,0,3).every(E=>Number.isFinite(E)&&Math.abs(E)<100));if(u.length!==1)continue;let d=u[0],p=new Set,f=new _e,m=t.get(d.parent),g=!0;for(;m;){if(p.has(m.hash)){g=!1;break}p.add(m.hash);let y=new fe(...n(m,3,4)),E=new S(...n(m,7,3));if(E.x===0||E.y===0||E.z===0||Math.abs(y.length()-1)>.005){g=!1;break}if(f.premultiply(new _e().compose(new S,y.normalize(),E)),m.hash===nt.Bip01[0])break;m=t.get(m.parent)}g=g&&m?.hash===nt.Bip01[0];let v=new q().set(1,0,0,0,0,1,0,-1,0).multiply(new q().setFromMatrix4(f)),w=Math.max(...v.elements.map(Math.abs)),_=v.determinant(),x=!g||!Number.isFinite(_)||Math.abs(_)<=Math.max(1e-24,1e-12*w**3);x&&v.identity(),i[s]={b:d,frame:v,rawOnly:x,inverse:v.clone().invert(),ref:Lh[c],renamed:d.name!=="bone_"+o+"_Weapon"}}return i}function qi(r,e,t){return new S().fromArray(e).sub(new S().fromArray(t)).applyMatrix3(r.frame).toArray()}function ar(r,e,t){return new S().fromArray(e).applyMatrix3(r.inverse).add(new S().fromArray(t)).toArray().map(Math.fround)}function Ie(r){let e=new DataView(r),t=new Uint8Array(r),n=f=>e.getUint32(f,!0),i=f=>e.getFloat32(f,!0),s=(f,m)=>String.fromCharCode(...t.subarray(f,f+m));te(t.length>=256&&s(0,8)==="UnityFS\0","T\u1EC7p n\xE0y kh\xF4ng ph\u1EA3i assetindexer d\u1EA1ng UnityFS.");let a=12;for(let f=0;f<2;f++){for(;a<128&&t[a]!==0;)a++;te(a<128),a++}let o=e.getUint32(a+4);te(e.getUint32(a)===0&&o<=t.length&&o>a+20,"K\xEDch th\u01B0\u1EDBc t\u1EC7p UnityFS kh\xF4ng kh\u1EDBp. H\xE3y th\u1EED b\u1EA3n t\u1EA3i \u0111\u1EA7y \u0111\u1EE7.");let c=f=>{let m=-1,g=-1;for(;(m=t.indexOf(f.charCodeAt(0),m+1))!==-1&&m+f.length<=o;)s(m,f.length)!==f||m<4||n(m-4)!==f.length||(te(g===-1,"T\u1EC7p c\xF3 nhi\u1EC1u b\u1ED9 x\u01B0\u01A1ng c\xF9ng t\xEAn. Kh\xF4ng th\u1EC3 x\xE1c \u0111\u1ECBnh \u0111\xFAng m\u1EE5c \u0111\u1EC3 s\u1EEDa."),g=m);return g},h={};function l(f){let m=f==="M"?"BaseBoneMale":"BaseBoneFemale",g=c(m+"_Mesh"),v=R=>g+4*Math.ceil((R-g)/4);te(g>=4&&n(g-4)===m.length+5,"Thi\u1EBFu "+m+"_Mesh. Ch\u1ECDn t\u1EC7p assetindexer UMA c\xF3 d\u1EEF li\u1EC7u x\u01B0\u01A1ng ch\u01B0a n\xE9n.");let w=v(g+m.length+5);te(n(w)===m.length&&s(w+4,m.length)===m),w=v(w+4+m.length),te(n(w)===0&&n(w+4)===0);let _=n(w+8),x=w+12;te(_>10&&_<400&&x+_*64<t.length);let y=x+_*64;for(;y<x+_*64+256&&n(y)===0;)y+=4;let E=n(y);te(E>=_&&E<=400);let b=new Map,T=[];w=y+4;for(let R=0;R<E;R++){let B=n(w+40);te(B>=1&&B<=128);let $=s(w+44,B).replace(/\0+$/,"");/^[\w .-]+$/.test($)||($="(\u0111\xE3 \u0111\u1ED5i t\xEAn)");let J=v(w+44+B),H={name:$,offset:w,len:B,end:J,hash:n(J),parent:n(J+4)};te(!b.has(H.hash));for(let le=0;le<10;le++)te(Number.isFinite(i(w+4*le)));T.push(H),b.set(H.hash,H),w=J+8}te(w+12+4*_<=o&&n(w)===E&&n(w+8)===_);for(let R=0;R<_;R++){let B=b.get(n(w+12+4*R));te(B&&!B.bind),B.bind=x+64*R+60,te([4,8,12].every($=>Number.isFinite(i(B.bind-$))))}let A=b.get(2183231598),I=b.get(96688289),P=b.get(2753558450);te(A&&I&&P&&I.parent===P.hash&&P.parent===nt.Spine[0]&&b.has(P.parent));let F=I.name==="bone_Head"&&P.name==="bone_"&&A.parent===I.hash,z=A.parent===P.hash;te(z||A.parent===I.hash,"Li\xEAn k\u1EBFt \u0111\u1EA7u \u0111\xE3 thay \u0111\u1ED5i. T\u1EC7p c\u1EA7n c\xF3 \u0111\u1EA7u n\u1ED1i v\u1EDBi c\u1ED5 ho\u1EB7c th\xE2n tr\xEAn.");let G=I.len===9&&P.len===11&&(F||I.name==="bone_Neck"&&P.name==="bone_Spine1"),V=F?-1:1,W=(R,B,$)=>Array.from({length:$},(J,H)=>i(R.offset+(H+B)*4)),X=new fe(...W(I,3,4));X.w*=V;let ne=new fe(...W(A,3,4)),Z=Math.abs(X.length()-1)<.01&&Math.abs(ne.length()-1)<.01;X.normalize();let ae=new S(...bn[f].slice(0,3)),ie=new S(...W(A,0,3));z&&ie.sub(ae).applyQuaternion(X.clone().invert());let C=b.get(3941857333),D=C?.name==="bone_Head"&&C.parent===P.hash?C:null,U=T.filter(R=>R.name==="bone_Head").length,N=I.name==="bone_Hips"||b.get(nt.Hips[0])?.name==="bone_Neck",k=h[f]={swapped:N,bones:T,canCut:G,canAttach:Z,hands:Dh(f,T,b,W),aux:D,named:U,head:A,neck:I,chest:P,q:X,origin:ae,attitude:ne,pos:ie.toArray().map(Math.fround),mode:F?2:z?3:1};return R=>{if(R==="Head")return A;if(R==="Neck")return I;let B=R==="Bip01"?R:"bone_"+R,[$,J]=nt[R]||[],H=T.filter(de=>de.name===B),Q=b.get($)||(H.length===1?H[0]:null);if(R.endsWith("_Weapon")){if(!Q||Q.parent!==J||!b.has(J))return null}else te(Q&&(Q.name===B||Q.parent===J),"Kh\xF4ng x\xE1c \u0111\u1ECBnh \u0111\u01B0\u1EE3c x\u01B0\u01A1ng "+R+".");return Q}}let u={M:l("M"),F:l("F")},d={},p=new Set;pa(f=>{let m=[],g=h[f.sex];if(f.key==="headMode"){d[f.id]={...f,profile:g,targets:m,base:g.mode};return}for(let _ of f.names){let x=u[f.sex](_);if(!x&&f.tab==="gun")return;for(let y of f.axes){let E=he.includes(f.key),b=y==="w"?x.bind:x.offset+(E?0:28)+4*"xyz".indexOf(y.toLowerCase());te(b>0&&b+4<=t.length&&!p.has(b)),p.add(b);let T=i(b);te(Number.isFinite(T)&&(!E||Math.abs(T)<100),"V\u1ECB tr\xED \u0111\u1EA7u n\u1EB1m ngo\xE0i ph\u1EA1m vi h\u1ED7 tr\u1EE3."),m.push({at:b,orig:T,name:x.name,axis:y==="w"?"m33":(E?"V\u1ECB tr\xED ":"T\u1EC9 l\u1EC7 ")+y.toUpperCase()})}}let v=he.includes(f.key)?g.pos[he.indexOf(f.key)]:g.mode===2&&or(f.key)?Math.abs(m[0].orig):m[0].orig,w=!he.includes(f.key)&&Math.abs(v-1)<1e-5?1:v;d[f.id]={...f,targets:m,base:w}});for(let f of["M","F"]){Qe.forEach((w,_)=>{let x=f+w,y=h[f].neck,E=y.offset+_*4,b="XYZ"[_],T=i(E);te(!p.has(E)&&Number.isFinite(T)&&Math.abs(T)<100),p.add(E),d[x]={id:x,key:w,sex:f,tab:"head",side:"",label:"V\u1ECB tr\xED c\u1ED5 "+b,rawPos:!0,base:T,targets:[{at:E,orig:T,name:y.name,axis:"V\u1ECB tr\xED "+b}]}});for(let[w,_]of Object.entries(h[f].hands))jt.forEach((x,y)=>{let E=f+w+x,b=_.b.offset+y*4,T="XYZ"[y],A=i(b);te(!p.has(b)&&Number.isFinite(A)),p.add(b),d[E]={id:E,sex:f,tab:"gun",side:w,key:x,handPos:!0,rawPos:!0,base:A,label:"AIM \xB7 V\u1ECB tr\xED "+T,targets:[{at:b,orig:A,name:_.b.name,axis:"V\u1ECB tr\xED "+T}]}});let m=h[f],g=m.attitude.clone();m.mode===3&&g.premultiply(m.q.clone().invert()),d[f+"pitch"]={id:f+"pitch",key:"pitch",sex:f,tab:"head",side:"",label:"C\xFAi / ng\u1EA3 \u0111\u1EA7u",base:Fh(f,g),targets:[]};let v=h[f].aux;if(v)for(let[w,_]of mt.entries()){let x="aux_"+_,y=f+x,E="XYZ"[w%3],b=w<3,T=v.offset+(b?0:28)+4*(w%3),A=i(T);te(!p.has(T)&&Number.isFinite(A)),p.add(T),d[y]={id:y,sex:f,tab:"head",side:"",key:x,aux:!0,rawPos:b,base:A,label:"M\u1EE5c ph\u1EE5 \xB7 "+(b?"V\u1ECB tr\xED ":"T\u1EF7 l\u1EC7 ")+E,targets:[{at:T,orig:A,name:v.name,axis:(b?"V\u1ECB tr\xED ":"T\u1EC9 l\u1EC7 ")+E}]}}}return d}var mt=["hpX","hpY","hpZ","head","depth","wide"];var or=r=>r==="neck"||r==="neckW";function Yi(r,e,t){let n=r.slice(0),i=new DataView(n),s=c=>t[c]??e[c].base,a=(c,h)=>{te(h.length<=c.len);for(let l=0;l<c.len;l++)i.setUint8(c.offset+44+l,h.charCodeAt(l)||0)},o=(c,h)=>h.forEach((l,u)=>{te(Number.isFinite(l)),i.setFloat32(c+4*u,l,!0)});for(let[c,h]of Object.entries(t)){let l=e[c];if(te(l&&Number.isFinite(h)&&(l.rawPos||he.includes(l.key)?Math.abs(h)<100:Math.abs(h)<=1e5)),!(l.key==="headMode"||or(l.key)||he.includes(l.key)))for(let u of l.targets)te(i.getFloat32(u.at,!0)===u.orig),i.setFloat32(u.at,h,!0)}for(let c of["M","F"]){let{head:h,neck:l,chest:u,q:d,origin:p,attitude:f,mode:m,canCut:g,canAttach:v}=e[c+"headMode"].profile,w=s(c+"headMode"),_=w===2,x=w===3;te([1,2,3].includes(w)),m===2!==_&&(te(g,"Gi\u1EEF nguy\xEAn li\xEAn k\u1EBFt c\u1ED5 \u0111\xE3 t\xF9y ch\u1EC9nh trong t\u1EC7p n\xE0y."),a(l,_?"bone_Head":"bone_Neck"),a(u,_?"bone_":"bone_Spine1"),i.setFloat32(l.offset+24,-i.getFloat32(l.offset+24,!0),!0));for(let E of["neck","neckW"]){let b=c+E;if(!(m===2===_&&!(b in t)))for(let T of e[b].targets)i.setFloat32(T.at,(_?-1:1)*(t[b]??Math.abs(T.orig)),!0)}let y=m===3!==x;if(y){te(v,"G\xF3c xoay \u0111\xE3 s\u1EEDa kh\xF4ng h\u1ED7 tr\u1EE3 \u0111\u1ED5i \u0111i\u1EC3m g\u1EAFn \u0111\u1EA7u."),i.setUint32(h.end+4,x?u.hash:l.hash,!0);let E=(x?d.clone():d.clone().invert()).multiply(f).normalize();o(h.offset+12,E.toArray())}if(c+"pitch"in t){let E=t[c+"pitch"];te(Math.abs(E)<=180&&f.length()>1e-7,"G\xF3c \u0111\u1EA7u kh\xF4ng h\u1EE3p l\u1EC7.");let b=f.clone().normalize();m===3&&b.premultiply(d.clone().invert()),b.multiply(new fe().setFromAxisAngle(Uh,(e[c+"pitch"].base-E)*Math.PI/180)).normalize(),x&&b.premultiply(d),o(h.offset+12,b.toArray())}if(y||x&&he.some(E=>c+E in t)){let E=new S(...he.map(b=>s(c+b)));x&&E.applyQuaternion(d).add(p),o(h.offset,E.toArray())}else he.forEach((E,b)=>{c+E in t&&i.setFloat32(h.offset+b*4,t[c+E],!0)})}return n}function cr(r,e,t){let n=Ie(r),i=s=>te(s,"Gi\xE1 tr\u1ECB \u0111\u1EA7u ho\u1EB7c t\u1EF7 l\u1EC7 sau khi ghi kh\xF4ng kh\u1EDBp.");for(let s of["M","F"]){let a=o=>t[s+o]??e[s+o].base;i(a("headMode")===n[s+"headMode"].base);for(let o of he)a("headMode")===3?i(Math.abs(a(o)-n[s+o].base)<2e-6+Math.abs(a(o))*2e-7):i(Math.fround(a(o))===n[s+o].targets[0].orig);for(let o of mt){let c=s+"aux_"+o;e[c]&&i(n[c]?.base===Math.fround(t[c]??e[c].base))}}for(let[s,a]of Object.entries(e))a.handPos&&i(n[s]?.handPos&&n[s].base===Math.fround(t[s]??a.base));for(let[s,a]of Object.entries(t)){let o=n[s];if(i(o),o.key==="pitch"){i(Math.abs(o.base-a)<1e-4);continue}o.key==="headMode"||he.includes(o.key)||i(o.targets.every(c=>(or(o.key)&&n[o.sex+"headMode"].base===2?-c.orig:c.orig)===Math.fround(a)))}}var Uh=new S(0,0,1);function Fh(r,e){let t=new fe(...pt[r].local.slice(3,7)).normalize().invert().multiply(e.clone().normalize()),n=-360*Math.atan2(t.z,t.w)/Math.PI;return Math.fround((n+540)%360-180)}function lr(r,e,t=0,n={}){let i=Ie(r),s=Ie(e),a=new DataView(r),o=new DataView(e),c=(p,f,m,g)=>Array.from({length:g},(v,w)=>p.getFloat32(f.offset+4*(m+w),!0)),h=(p,f)=>new S(...c(p,f,0,3)),l=(p,f)=>new fe(...c(p,f,3,4)).normalize(),u=(p,f)=>new S(...c(p,f,7,3));function d(p,f){let m=h(p,f.head),g=l(p,f.head),v=u(p,f.head);if(f.head.parent===f.neck.hash){let w=l(p,f.neck),_=u(p,f.neck);m.multiply(_).applyQuaternion(w).add(h(p,f.neck)),g.premultiply(w),v.multiply(_)}return{point:m,q:g,sz:v}}for(let p of["M","F"]){let g=function(){let y=pt[p].local,E=rr(p),b=p==="M"?new S(1,1,1):new S(1.0000001192092896,1.0000001192092896,1);return{point:new S(...y.slice(0,3)).multiply(b).applyQuaternion(E).add(new S(...bn[p].slice(0,3))),q:E.multiply(new fe(...y.slice(3,7)).normalize()),sz:b.multiply(new S(...y.slice(7)))}},f=i[p+"headMode"].profile,m=s[p+"headMode"].profile;if(m.mode===2)continue;let v=t||f.mode===2?g():d(a,f),w=d(o,m);if(v.point.equals(w.point)&&v.q.equals(w.q)&&v.sz.equals(w.sz))continue;let _=w.q.clone().multiply(v.q.clone().invert()).normalize(),x=w.sz.toArray().map((y,E)=>Math.abs(v.sz.getComponent(E))<1e-7?1:y/v.sz.getComponent(E));for(let y of m.bones){if(y.name!=="bone_Head"||y.hash===m.head.hash||y.parent!==m.chest.hash||![3097930275,3941857333].includes(y.hash)||t&&y.hash!==t||!t&&y.hash===m.aux?.hash&&mt.some(T=>p+"aux_"+T in n))continue;let E=h(o,y).sub(v.point).applyQuaternion(v.q.clone().invert()).multiply(new S(...x)).applyQuaternion(w.q).add(w.point),b=(T,A)=>A.forEach((I,P)=>{te(Number.isFinite(I)&&Math.abs(I)<1e5,"Ph\u1EA7n \u0111\u1EA7u ph\u1EE5 v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n."),o.setFloat32(y.offset+4*(T+P),I,!0)});b(0,E.toArray()),!(t===3941857333&&f.aux)&&!v.q.equals(w.q)&&b(3,_.clone().multiply(new fe(...c(o,y,3,4))).toArray()),v.sz.equals(w.sz)||b(7,u(o,y).multiply(new S(...x)).toArray())}}return Ie(e),e}var _a=new Set(["Bip01","Hips","Spine","Head","Neck"].map(r=>nt[r][0])),We=r=>{throw new Error(r||"Kh\xF4ng \u0111\u1ED1i chi\u1EBFu \u0111\u01B0\u1EE3c l\u01B0\u1EDBi. H\xE3y d\xF9ng b\u1EA3n X\u01B0\u01A1ng ho\u1EB7c n\u1EA1p l\u1EA1i b\u1EA3n g\u1ED1c.")};function hr(r,e,t){return Array.from({length:t},(n,i)=>r.getFloat32(e+4*i,!0))}function Nh(r){let e=new fe(...r.slice(3,7));return(e.length()<1e-8||r.slice(7).some(t=>Math.abs(t)<1e-6||Math.abs(t)>100))&&We(),new _e().compose(new S(...r.slice(0,3)),e.normalize(),new S(...r.slice(7)))}function va(r,e){let t=hr(r,e,16);return(t.some(n=>!Number.isFinite(n))||t.slice(12,15).some(n=>Math.abs(n)>1e-6))&&We(),t[15]=1,new _e().fromArray(t).transpose()}function Oh(r,e){r.elements.every((t,n)=>Number.isFinite(t)&&Math.abs(t-e.elements[n])<=4e-5*(1+Math.abs(e.elements[n])))||We()}function xa(r,e){(!r||r.byteLength!==e.byteLength)&&We();let t=Ie(r),n=Ie(e),i=e.slice(0),s=new DataView(r),a=new DataView(e),o=new DataView(i),c=[];for(let h of["M","F"]){let l=t[h+"headMode"].profile,d=n[h+"headMode"].profile.bones,p=new Map(d.map(_=>[_.hash,_])),f=new Map(l.bones.map(_=>[_.hash,_]));(d.length!==l.bones.length||f.size!==d.length||p.size!==d.length)&&We();let m=new Map,g=new Map,v=new Set;for(let _=0;_<d.length;_++){let x=d[_],y=f.get(x.hash);(!y||!!x.bind!=!!y.bind)&&We(),x.parent!==y.parent&&![nt.Head[0],3097930275,3941857333].includes(x.hash)&&We();let E=hr(a,x.offset,10),b=_a.has(x.hash)?hr(s,y.offset,10):E;if((x.parent!==y.parent||x.name!==y.name)&&_a.has(x.hash)&&(x.parent!==y.parent&&b.splice(0,7,...E.slice(0,7)),x.name!==y.name&&b.splice(3,7,...E.slice(3))),E.some((A,I)=>A!==b[I])){v.add(x.hash);for(let A=0;A<10;A++)b[A]!==E[A]&&o.setFloat32(x.offset+4*A,b[A],!0)}m.set(x.hash,b),g.set(x.hash,E)}let w=0;for(let _ of d){if(!_.bind||!v.size)continue;let x=_,y=[],E=new Set;for(;x;)E.has(x.hash)&&We(),E.add(x.hash),y.unshift(x.hash),x=p.get(x.parent);if(!y.some(V=>v.has(V)))continue;let b=y.slice(y.findIndex(V=>v.has(V))),T=V=>b.reduce((W,X)=>W.multiply(Nh(V.get(X))),new _e),A=T(m),I=T(g),P=_.bind-60,F=va(a,P),z=I.clone().multiply(F);Math.abs(A.determinant())<1e-12&&We();let G=A.clone().invert().multiply(z).transpose().toArray();for(let V=0;V<12;V++){let W=Math.fround(G[V]);(!Number.isFinite(W)||Math.abs(W)>1e5)&&We(),o.setFloat32(P+V*4,W,!0)}o.getUint32(_.bind,!0)!==a.getUint32(_.bind,!0)&&We(),Oh(A.multiply(va(o,P)),z),w++}v.size&&!w&&We(),c.push((h==="M"?"Nam":"N\u1EEF")+" \xB7 "+w+" ma tr\u1EADn")}return Ie(i),{output:i,report:c.join(`
`)}}var Ji=["M","F"],Bh=(r,e)=>r[e+"headMode"].profile.head,ya=r=>new DataView(r),Jn=(r,e,t)=>Array.from({length:t},(n,i)=>ya(r).getFloat32(e+i*4,!0)),Zn=(r,e,t)=>t.forEach((n,i)=>ya(r).setFloat32(e+i*4,n,!0)),it=(r,e,t=0)=>r.length===e.length&&r.every((n,i)=>Number.isFinite(n)&&Math.abs(n-e[i])<=t),Yn=r=>r.map(e=>String(+e.toPrecision(7))).join("  \xB7  "),ur=r=>new _e().fromArray(r).transpose(),$i=r=>new _e().compose(new S(...r.slice(0,3)),new fe(...r.slice(3,7)).normalize(),new S(...r.slice(7))),zh=()=>{throw Error("Kh\xF4ng x\xE1c minh \u0111\u01B0\u1EE3c ma tr\u1EADn \u0111\u1EA7u. H\xE3y ch\u1ECDn X\u01B0\u01A1ng ho\u1EB7c d\xF9ng l\u1EA1i t\u1EC7p g\u1ED1c.")},Zi=r=>{r||zh()};function en(r,e,t){let n=Bh(e,t),i=Number.isInteger(n.bind)?n.bind-60:-1;return{h:n,at:i,t:Jn(r,n.offset,10),b:i>=0?Jn(r,i,16):[],normal:e[t+"headMode"].base===1}}function Ma(r,e){let t=pt[e];return r.normal&&it(r.t.slice(3,7),t.local.slice(3,7),1e-6)&&it(r.b,t.matrix)}function Sa(r,e){let t=pt[e];if(!r.normal||!it(r.t,t.local)||it(r.b,t.matrix)||!it(r.b.slice(12),[0,0,0,1]))return;let n=$i(t.local).multiply(ur(r.b)).multiply(ur(t.matrix).invert()),i=new S,s=new fe,a=new S;n.decompose(i,s,a);let o=[...i.toArray(),...t.local.slice(3,7),...a.toArray()].map(Math.fround);if(!(!o.slice(0,3).every(c=>Math.abs(c)<2)||!o.slice(7).every(c=>c>=99e-5&&c<10.001))&&it($i(o).elements,n.elements,3e-6))return o.map((c,h)=>Math.abs(c-t.local[h])<3e-7?t.local[h]:c)}function $n(r){let e=r,t=Ie(r),n={M:!1,F:!1};for(let i of Ji){let s=en(r,t,i),a=Sa(s,i);a&&(e===r&&(e=r.slice(0)),Zn(e,s.h.offset,a),Zn(e,s.at,pt[i].matrix),n[i]=!0)}return e!==r&&(t=Ie(e)),{source:r,buffer:e,fields:t,mesh:n}}function Ki(r,e,t){if(!r)return!1;let n=en(r,e,t);return Ma(n,t)}function ba(r,e,t){let n=pt[t].local,i=s=>e[t+s]??r[t+s]?.base;return e[t+"pitch"]!=null||Qe.some(s=>e[t+s]!=null)||i("headMode")!==1||["hpX","hpY","hpZ","head","depth","wide","neck","neckW","headPole"].some((s,a)=>Math.abs(i(s)-(a<3?n[a]:1))>1e-6||e[t+s]!=null)}function tn(r,e,t){let n=Ie(r),i=r;for(let s of Ji){if(!t[s])continue;let a=pt[s],o=en(r,n,s);if(Zi(Ma(o,s)&&o.t.slice(0,3).every(h=>Math.abs(h)<2)&&o.t.slice(7).every(h=>h>=.001&&h<=10)),it(a.local,o.t))continue;if(i===r&&(i=r.slice(0)),e.mesh[s]&&it(Jn(e.buffer,o.h.offset,10),o.t))Zn(i,o.at,Jn(e.source,o.at,16));else{let l=$i(a.local).invert().multiply($i(o.t)).multiply(ur(a.matrix)).transpose().toArray().map(Math.fround);Zi(l.every(Number.isFinite)),Zn(i,o.at,l.slice(0,12))}Zn(i,o.h.offset,a.local);let c=Sa(en(i,n,s),s);Zi(c&&it(c,o.t,4e-6))}if(i!==r){let s=$n(i);for(let a of Ji){let o=en(s.buffer,s.fields,a),c=en(r,n,a);Zi(it(o.t,c.t,4e-6))}}return i}function fr(r,e){let t=$n(r),n=[];for(let i of Ji){let s=t.fields,a=en(t.buffer,s,i),o=s[i+"headMode"].base,c=t.mesh[i]?"L\u01B0\u1EDBi":o===2?"\u0110\xE3 c\u1EAFt":o===3?"G\u1EAFn th\xE2n":"Tr\xEAn c\u1ED5";if(e){let l=new Uint8Array(r),u=new Uint8Array(e);for(let[d,p]of[[a.h.offset,40],[s[i+"headMode"].profile.neck.offset,12],[a.at,64],[a.h.end+4,4]])if(!(d<0)){for(let f=d;f<d+p;f++)if(l[f]!==u[f])throw Error("Avatar \u0111\xE3 thay \u0111\u1ED5i ph\u1EA7n \u0111\u1EA7u \u0111ang gi\u1EEF. Kh\xF4ng xu\u1EA5t t\u1EC7p.")}}let h=Kt(i,l=>s[i+l].base);n.push((i==="M"?"Nam":"N\u1EEF")+" \xB7 "+c,"H\u1EA1 / tr\u01B0\u1EDBc / tr\xE1i (%)   "+Yn([h.drop,h.front,h.shift]),"C\u1ED5 XYZ   "+Yn(Jn(t.buffer,s[i+"headMode"].profile.neck.offset,3)),"\u0110\u1EA7u XYZ   "+Yn(a.t.slice(0,3)),"C\xFAi (+) / ng\u1EA3 (\u2212)   "+Number(s[i+"pitch"].base.toFixed(3))+"\xB0","Xoay XYZW   "+Yn(a.t.slice(3,7)),"T\u1EC9 l\u1EC7 XYZ   "+Yn(a.t.slice(7)))}return n.join(`
`)}var Kn=new S;function Xe(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),c=Math.PI/4;Kn.copy(e),Kn[n]=0,Kn.normalize();let h=.5*a/(a+o),l=1-Kn.angleTo(r)/c;return Math.sign(Kn[t])===1?l*h:o/(a+o)+h+h*(1-l)}var Qi=class extends Vn{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new S,c=new S,h=new S(e,t,n).divideScalar(2).subScalar(s),l=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=l.length/6,f=new S,m=.5/i;for(let g=0,v=0;g<l.length;g+=3,v+=2)switch(o.fromArray(l,g),c.copy(o),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),l[g+0]=h.x*Math.sign(o.x)+c.x*s,l[g+1]=h.y*Math.sign(o.y)+c.y*s,l[g+2]=h.z*Math.sign(o.z)+c.z*s,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:f.set(1,0,0),d[v+0]=Xe(f,c,"z","y",s,n),d[v+1]=1-Xe(f,c,"y","z",s,t);break;case 1:f.set(-1,0,0),d[v+0]=1-Xe(f,c,"z","y",s,n),d[v+1]=1-Xe(f,c,"y","z",s,t);break;case 2:f.set(0,1,0),d[v+0]=1-Xe(f,c,"x","z",s,e),d[v+1]=Xe(f,c,"z","x",s,n);break;case 3:f.set(0,-1,0),d[v+0]=1-Xe(f,c,"x","z",s,e),d[v+1]=1-Xe(f,c,"z","x",s,n);break;case 4:f.set(0,0,1),d[v+0]=1-Xe(f,c,"x","y",s,e),d[v+1]=1-Xe(f,c,"y","x",s,t);break;case 5:f.set(0,0,-1),d[v+0]=Xe(f,c,"x","y",s,e),d[v+1]=1-Xe(f,c,"y","x",s,t);break}}};var me=(r,e,t=0,n=0,i=0)=>{let s=new yn;return s.name=e,r.add(s),s.position.set(t,n,i),s};function Nt(r,e,t,n=0,i=0,s=0){let a=new kn(e,t);return a.position.set(n,i,s),r.add(a),a}var kh=new Hn(1,28,18);function Vh(r,e,t,n,i,s,a,o){let c=Nt(r,kh,e,t,n,i);return c.scale.set(s,a,o),c}function Hh(r,e,t,n,i,s,a,o,c=.015){return Nt(r,new Qi(s,a,o,2,c),e,t,n,i)}function Gh(r,e,t,n,i,s,a,o=!1){let c=Nt(r,new Pt(s,s,a,32),e,t,n,i);return o?c.rotation.z=Math.PI/2:c.rotation.x=Math.PI/2,c}function wa(r=!1){let e=new yn;e.name=r?"Infinity F":"Infinity M";let t=(C,D)=>Object.assign(new Gn({color:D,metalness:.06,roughness:.6}),{name:C}),n=t("Frost",14807807),i=t("Focus",8711647),s=t("Signal",5801375),a=t("Signal",1215377),o=t("Signal",5633225),c=t("Ink",2836060),h=c,l=c,u=c,d={},p={},f={},m={},g={},v={},w=[],_=me(e,"Figure"),x=me(_,"Hips"),y=me(x,"Spine"),E=me(y,"Neck",0,2.41),b=me(E,"Head",0,.378),T=me(b,"Cranium"),A=r?.87:1,I=r?1.08:1;function P(C,D,U=""){return C.userData={part:D,side:U},C}P(x,"torso"),P(y,"torso"),P(b,"head"),P(E,"head");function F(C,D,U=24,N=2,k=null,R=!0){let B=[],$=[],J=[],H=(K,De)=>D[Math.max(0,Math.min(D.length-1,K))][De]??0,le=(K,De,ze)=>{let rt=H(K-1,ze),et=H(K,ze),bt=H(K+1,ze),Vt=H(K+2,ze);return et+.5*De*(bt-rt+De*(2*rt-5*et+4*bt-Vt+De*(3*(et-bt)+Vt-rt)))},Q=(D.length-1)*N,de=Math.max(1,Math.round(U/24));for(let K=0;K<=Q;K++){let De=Math.floor(K/N),ze=K/N-De,[rt,et,bt,Vt,Ht]=[0,1,2,3,4].map(wt=>le(De,ze,wt));for(let wt=0;wt<U;wt++){let Fr=wt*2*Math.PI/U,Nr=Math.sin(Fr),Or=Math.cos(Fr),cs=[Ht+Math.max(.002,et)*Nr,rt,Vt+Math.max(.002,bt)*Or];k&&(cs=k(...cs,Nr,Or)),B.push(...cs);let rn=K*U+wt,si=K*U+(wt+1)%U;K>0&&$.push(rn-U,si-U,rn,rn,si-U,si),K%N===0&&J.push(rn,si),K>0&&wt%de===0&&J.push(rn-U,rn)}}for(let K=1;K<U-1;K++)$.push(0,K+1,K,Q*U,Q*U+K,Q*U+K+1);let be=new tt;be.setAttribute("position",new Re(B,3)),be.setIndex($),be.computeVertexNormals();let O=Nt(C,be,n),oe=C;for(;oe&&!oe.userData.part;)oe=oe.parent;let Ye={...oe.userData};if(O.userData=Ye,w.push(O),R){let K=new tt,De=be.attributes.normal.array;K.setAttribute("position",new Re(B.map((rt,et)=>rt+De[et]*.0038),3)),K.setAttribute("normal",be.attributes.normal),K.setIndex(J),K.userData.lines=!0;let ze=Nt(C,K,s);ze.name="Topology",ze.userData=Ye,w.push(ze)}return O}let z=(C,D)=>Math.exp(-C*C/(D*D)),G=(C,D,U,N,k,R,B,$=16,J=8,H=!0)=>{let le=Array.from({length:J+1},(de,be)=>{let O=(be/J-.5)*Math.PI;return[R*Math.sin(O),k*Math.cos(O),B*Math.cos(O)]}),Q=me(C,"Joint",D,U,N);return F(Q,le,$,1,null,H),Q};T.scale.setScalar(r?.96:1),F(T,[[-.026,.045,.075,.233],[.01,.147,.17,.184],[.07,.225,.246,.106],[.127,.273,.303,.059],[.19,.299,.337,.031],[.25,.313,.362,.012],[.32,.335,.389,-.002],[.39,.35,.402,-.018],[.46,.356,.408,-.033],[.526,.359,.42,-.04],[.6,.36,.422,-.047],[.678,.354,.413,-.055],[.75,.331,.387,-.063],[.827,.286,.348,-.065],[.89,.22,.274,-.06],[.94,.133,.17,-.049],[.968,.018,.028,-.04]],48,3,(C,D,U,N,k)=>{let R=(le,Q,de,be)=>z(C-le,de)*z(D-Q,be),B=R(.145,.445,.085,.058)+R(-.145,.445,.085,.058),$=.08*R(0,.39,.05,.128)+.075*R(0,.306,.067,.046),J=.024*R(0,.195,.126,.02)+.026*R(0,.158,.128,.023)-.014*R(0,.177,.128,.01),H=$+J-.042*B+.029*z(D-.53,.038)+.016*z(D-.346,.046);return[C,D,U+H*Math.max(k,0)**3]});for(let C of[-1,1])G(T,C*.353,.349,-.053,.048,.108,.065,10,6);F(E,[[-.24,.285,.256,-.045],[-.1,.243,.234,-.036],[.02,.215,.216,-.012],[.145,.19,.205],[.29,.181,.193],[.4,.19,.195],[.53,.207,.207]],20);let V=r?.518:.635;F(y,[[.04,.755*I,.479,-.043],[.18,.744*I,.452,-.024],[.325,.694*I,.416],[.49,.653*I,.407,.017],[.65,V+.048,.394,.018],[.81,V,.371,.014],[.98,V+.01,.376,.002],[1.14,.695*A,.4,-.017],[1.32,.78*A,.424,-.031],[1.5,.856*A,.453,-.036],[1.68,.897*A,.485,-.028],[1.84,.918*A,.485,-.027],[2,.928*A,.449,-.041],[2.13,.965*A,.386,-.047],[2.229,.883*A,.343,-.056],[2.305,.668*A,.301,-.067],[2.364,.46*A,.272,-.06],[2.447,.275,.242,-.023],[2.51,.213,.208]],40,2,(C,D,U,N,k)=>{let R=(r?.033:.041)*z(D-1.826,.21)*z(Math.abs(C)-.39,.31),B=.026*z(C,.072)*z(D-1.4,.95);return[C,D,U+Math.max(0,k)*(R-B)+Math.min(0,k)*-B]}),F(x,[[-.452,.24,.182],[-.386,.495,.292],[-.24,.672*I,.406,-.033],[-.11,.736*I,.462,-.048],[.04,.755*I,.479,-.043],[.085,.684*I,.423,-.047]],32);for(let C of["L","R"]){let D=C==="L"?1:-1,U=P(me(y,C+" upper arm",D*.974,2.016,-.011),"arm",C),N=me(U,C+" forearm",0,-1.3,0),k=me(N,C+" hand",0,-1.145,0);p[C]={arm:U,fore:N,hand:k};let R=g[C]=P(me(y,C+" clavicle",D*.455*A,2.06,-.016),"shoulder",C);G(R,D*.346,.022,0,.426,.217,.31,18);let B=P(me(y,C+" deltoid"),"shoulder",C);v[C]=G(B,0,-.047,-.005,.293,.333,.324,20,10),F(U,[[-1.425,.09,.113],[-1.355,.176,.178],[-1.266,.194,.198],[-1.13,.184,.212],[-.977,.204,.244,.013],[-.816,.23,.267,.018],[-.652,.252,.27],[-.49,.249,.258,-.016],[-.351,.248,.261,-.018],[-.202,.274,.297,-.014],[-.05,.282,.3],[.125,.224,.236],[.204,.122,.138]],18),F(N,[[-1.212,.113,.128],[-1.115,.12,.15],[-.991,.12,.151],[-.861,.133,.155],[-.708,.15,.17],[-.56,.172,.203,.012],[-.412,.206,.23,.016],[-.274,.222,.226,.012],[-.13,.21,.209],[.018,.183,.184],[.115,.103,.111]],16),F(k,[[-.43,.067,.148,.011],[-.367,.084,.192,.008],[-.261,.097,.196],[-.162,.107,.18],[-.051,.111,.151],[.061,.102,.132]],14);for(let de=0;de<4;de++){let be=[.276,.342,.37,.337][de],O=me(k,C+" finger "+de,0,-.373,(de-1.5)*.094+.012);O.rotation.z=-D*(.123-.017*de),O.rotation.x=(1.5-de)*.046,F(O,[[-be,.01,.01,0,-D*.051],[-be*.93,.036,.035,0,-D*.039],[-be*.69,.04,.039,0,-D*.017],[-be*.43,.042,.041,0,-D*.004],[-be*.18,.045,.041],[.033,.047,.047]],8,1,null,!1)}let $=me(k,C+" thumb",-D*.038,-.088,.123);$.rotation.x=-.44,$.rotation.z=-D*.27,F($,[[-.338,.016,.017],[-.302,.047,.043],[-.212,.05,.052],[-.105,.061,.06],[0,.063,.058]],10,2,null,!1),f[C]=me(k,"Marker",0,-.703,0);let J=P(me(x,C+" thigh",D*.376*I,-.075,0),"leg",C),H=me(J,C+" shin",0,-1.84),le=me(H,C+" foot",0,-1.82);J.rotation.z=D*.054,H.rotation.z=-D*.032,le.rotation.z=-D*.022,le.rotation.y=D*.12,d[C]={thigh:J,shin:H,foot:le},F(J,[[-1.955,.134,.164],[-1.884,.215,.23,.025],[-1.775,.239,.264,.035],[-1.62,.244,.264,.026],[-1.46,.263,.286,.02],[-1.28,.294,.335,.005],[-1.1,.318,.377],[-.91,.355,.41],[-.72,.384,.438],[-.53,.401,.462,-.022],[-.34,.405,.478,-.03],[-.175,.399,.46,-.035],[0,.363,.41,-.032],[.136,.274,.31]],22),F(H,[[-1.922,.126,.164],[-1.79,.152,.176],[-1.61,.134,.167,-.015],[-1.43,.152,.184,-.021],[-1.246,.179,.206,-.042],[-1.063,.205,.235,-.056],[-.886,.237,.267,-.067],[-.7,.263,.29,-.071],[-.508,.268,.287,-.064],[-.361,.249,.269,-.037],[-.221,.224,.24,-.011],[-.097,.223,.242,.023],[.006,.221,.242,.034],[.126,.163,.196,.028]],18),F(le,[[-.383,.184,.421,.19],[-.359,.218,.481,.21],[-.298,.232,.52,.237],[-.236,.223,.508,.223],[-.183,.209,.393,.139],[-.124,.174,.288,.047],[-.042,.151,.223,-.01],[.051,.141,.176],[.13,.123,.148]],18,2);let Q=P(me(e,C+" signal"),"arm",C);Nt(Q,new Pt(.012,.024,1,10),o,0,.5),m[C]=Q}function W(C){let D=P(me(e,"Prop "+C),"gun",C),U=me(D,"Housing",0,.34,.01),N=(R,B,$,J,H,le,Q,de=.024)=>Hh(U,R,B,$,J,H,le,Q,de),k=(R,B,$,J,H)=>Gh(U,R,B,$,0,J,H,!0);N(c,-.025,0,0,1.29,.371,.283,.062),N(l,.134,.209,0,1.44,.08,.187,.012),N(h,.459,.151,0,.997,.111,.21),N(n,-.757,.012,0,.61,.224,.204,.065),N(c,-1.002,-.101,0,.259,.439,.256,.049).rotation.z=.15,N(h,-1.127,-.09,0,.069,.494,.264).rotation.z=.15,N(h,-.02,-.337,0,.189,.451,.164,.045).rotation.z=-.221,N(i,-.078,-.548,0,.215,.058,.182),N(l,.405,-.302,0,.238,.333,.198,.044).rotation.z=.176,N(c,.434,-.445,0,.259,.133,.224),N(i,.437,-.493,0,.261,.029,.228),k(h,1.057,.014,.128,1.121),N(n,.943,.015,0,.882,.272,.26,.051),k(l,1.475,.014,.097,.443),k(i,1.548,.014,.141,.099),k(c,1.728,.014,.164,.309),k(l,1.885,.014,.153,.046),k(h,1.913,.014,.112,.023),k(o,1.932,.014,.072,.018),N(c,-.13,.281,0,.412,.149,.149),k(c,-.124,.405,.124,.569);for(let R of[-1,1]){k(l,-.126+R*.243,.405,.143,.128),k(u,-.126+R*.312,.405,.109,.021),N(i,-.014,.011,R*.144,1.041,.251,.042,.031),N(h,-.111,.008,R*.172,.649,.141,.029),N(o,-.122,.009,R*.195,.443,.041,.026,.009),N(c,-.742,.016,R*.105,.281,.059,.019);for(let B=0;B<5;B++)N(c,.706+B*.116,.022,R*.132,.051,.165,.015,.006).rotation.z=-.235}return D}let X={},ne={};function Z(C,D,U,N,k,R){let B=C+D;if(!(U>1)){ne[B]&&(ne[B].visible=!1);return}if(!ne[B]){let J=ne[B]=P(me(e,"Column "+B),C,D),H=C==="head"?.052:.035;Nt(J,new Pt(H*.55,H,1,12),i,0,.5),Nt(J,new Pt(H*.22,H*.32,1,10),o,0,.5,H*.86),Vh(J,o,0,1,0,H*.75,.005,H*.75)}let $=ne[B];$.visible=!0,$.position.copy(N.localToWorld(new S(...k))),$.scale.set(_.scale.x,_.scale.y*2.8*Math.log10(U),_.scale.z),$.rotation.z=R}function ae(C,D){for(let U of["R","L","BR","BL"]){if(!(D.includes(U)&&(U.length>1||p[U].arm.visible))){X[U]&&(X[U].visible=!1);continue}let k=X[U]??=W(U);k.visible=!0;let R=U.endsWith("L")?1:-1,B=C("gunX",U),$=C("gunY",U),J=C("gunZ",U);k.scale.set(B,$,J).multiplyScalar(_.scale.y),U.length===1?(p[U].hand.localToWorld(k.position.set(0,-.309,.118)),k.rotation.set(.06,R===1?-.205:Math.PI+.205,-.87,"YXZ")):(y.localToWorld(k.position.set(R*.545,1.415,-.755)),k.rotation.set(0,R===1?0:Math.PI,1.175,"YXZ"))}}function ie(C,D,U,N=[],k=!1){let R=(O,oe="")=>nr.clamp(C(O,oe),.1,10);_.scale.setScalar(R("size")),x.scale.set(R("breadth"),R("stature"),R("bodyDepth")),y.scale.set(R("chest"),R("height"),R("thick")),E.scale.set(R("neckW"),R("neck"),R("neckW")),b.scale.set(R("wide"),R("head"),R("depth"));let{drop:B,front:$,shift:J}=Kt(r?"F":"M",C),H=C("headMode")===3,le=H?y:E;b.parent!==le&&le.add(b);let Q=ga(r?"F":"M",C);E.position.set(Q.shift*.08,2.41-Q.drop*.08,Q.front*.08),H?b.position.set(J*.08,2.788-B*.08,$*.08):b.position.set((J-Q.shift)*.08/E.scale.x,.378-(B-Q.drop)*.08/E.scale.y,($-Q.front)*.08/E.scale.z),b.rotation.x=(C("pitch")||0)*Math.PI/180,b.visible=!Ft("head",C);for(let O of E.children)O!==b&&(O.visible=b.visible&&(!H||Math.abs(B-Q.drop)<5));for(let O of["L","R"]){let{arm:oe,fore:Ye,hand:K}=p[O],{thigh:De,shin:ze,foot:rt}=d[O],et=O==="L"?1:-1;oe.visible=!Ft("arm",C,O),De.visible=!Ft("leg",C,O),g[O].visible=oe.visible||C("shoulderPole",O)>1,oe.rotation.z=et*(k?Math.PI/2:.124),oe.rotation.x=k?0:.04,Ye.rotation.x=k?0:-.164,K.rotation.x=k?0:.088,oe.position.x=et*A*(.582+.406*R("shoulder",O)),g[O].scale.set(A*R("shoulder",O),R("shoulderW",O),R("shoulderW",O)),v[O].scale.set(1,R("shoulderW",O),R("shoulderW",O));let bt=R("width",O)*(r?.88:1),Vt=R("legW",O)*(r?1.015:1);oe.scale.set(bt,R("arm",O)*(r?.96:1),bt);let Ht=v[O].parent;Ht.visible=g[O].visible,Ht.position.copy(oe.position),Ht.quaternion.copy(oe.quaternion),oe.visible?Ht.scale.copy(oe.scale):Ht.scale.setScalar(r?.87:1),Ye.scale.y=R("fore",O),K.scale.setScalar(R("palm",O)),De.scale.set(Vt,R("leg",O)*(r?1.055:1),Vt),ze.scale.y=R("calf",O),rt.scale.setScalar(R("foot",O))}for(let O of w){let{part:oe,side:Ye}=O.userData,K=(oe===D||oe==="shoulder"&&D==="arm")&&(!Ye||U==="B"||Ye===U);O.material=O.geometry.userData.lines?K?a:s:K?i:n}x.position.y=0,x.updateWorldMatrix(!0,!0);let de=["L","R"].filter(O=>d[O].thigh.visible),be=de.length?Math.min(...de.map(O=>d[O].foot.localToWorld(new S(0,-.388,.17)).y)):-4.08*_.scale.y*x.scale.y;x.position.y=-be/_.scale.y,e.updateMatrixWorld(!0);for(let O of["L","R"]){let oe=m[O],Ye=C("pole",O),K=O==="L"?1:-1;Z("leg",O,d[O].thigh.visible?C("legPole",O):1,d[O].foot,[0,-.16,.56],-K*.53),Z("shoulder",O,C("shoulderPole",O),v[O],[0,.28,0],-K*.15),oe.visible=p[O].arm.visible&&Ye>1.00001,oe.visible&&(f[O].getWorldPosition(oe.position),oe.scale.y=_.scale.y*2.8*Math.log10(Ye),oe.rotation.z=O==="L"?-.288:.288)}Z("head","",b.visible?C("headPole"):1,T,[0,1.04,0],0),ae(C,N),e.updateMatrixWorld(!0)}return{root:e,pose:ie,teal:i,base:_,legs:d,head:b,helmet:T,trunk:y}}var dr={};function pr(r){if(dr[r])return dr[r];let e=wa(r==="F"),t=Xi();e.pose(l=>l.toLowerCase().includes("pole")?20:t[r+l]?.base??1,"head","B",["L","R","BL","BR"]);let n=[],i=new Map,s=[],a=[],o=0;function c(l){let u=o;return o+=l.byteLength,s.push(new Uint8Array(l.buffer,l.byteOffset,l.byteLength)),u}e.root.traverse(l=>{if(!l.isMesh)return;let u=l.geometry;if(!i.has(u)){let p=u.getAttribute("position"),f=u.getAttribute("normal"),m=u.index?Uint32Array.from(u.index.array):Uint32Array.from({length:p.count},(v,w)=>w);u.computeBoundingBox();let g={p:c(p.array),n:c(f.array),i:c(m),vertices:p.count,count:m.length,lines:!!u.userData.lines,min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()};i.set(u,a.length),a.push(g)}let d=l;for(;d&&!d.userData.part;)d=d.parent;n.push({obj:l,id:n.length,geo:i.get(u),part:d?.userData.part||"torso",side:d?.userData.side||"B"})});let h=a.map(({p:l,n:u,i:d,vertices:p,count:f,lines:m})=>({p:l,n:u,i:d,vertices:p,count:f,lines:m}));return dr[r]={model:e,items:n,blocks:s,desc:a,shapes:h,byte:o}}function Ta(r){let e=pr(r),t=new Uint8Array(e.byte),n=0;for(let i of e.blocks)t.set(i,n),n+=i.length;return t}var Ea=r=>r.map(e=>Math.round(e*1e6)/1e6);function mr(r,e,t,n,i,s=!1){let{model:a,items:o,shapes:c}=pr(r);a.pose(e,t,n,i,s);let h=[],l=new Ke,u=new Ke;for(let p of o){let{obj:f,id:m,geo:g,part:v,side:w}=p,_=f;for(;_&&_.visible;)_=_.parent;if(_)continue;let x=f.material;h.push({id:m,geo:g,part:v,side:w,color:x.color.getHex(),lit:x.name==="Signal",m:Ea(f.matrixWorld.elements)}),!p.obj.parent.name.includes(" signal")&&!p.obj.parent.name.startsWith("Column ")&&(u.copy(f.geometry.boundingBox).applyMatrix4(f.matrixWorld),l.union(u))}let d=l.getSize(new S);return{pieces:h,desc:c,spread:s,center:Ea(l.getCenter(new S).toArray()),width:Math.max(d.x,d.z,.2),height:Math.max(d.y,.2)}}function Aa(r,e,t){let{byte:n,desc:i,model:s,items:a}=pr(r),o={asset:{version:"2.0",generator:"Infinity 10"},scene:0,scenes:[{nodes:[0]}],nodes:[{name:"Forma_"+r,scale:[.224,.224,.224],children:[],extras:{forma:t}}],meshes:[],materials:[],accessors:[],bufferViews:[],buffers:[{byteLength:n}]},c=new Map,h=new Map,l=new Map;function u(f,m,g=!1,v){if(l.has(f))return l.get(f);let w=o.bufferViews.push({buffer:0,byteOffset:f,byteLength:m*(g?4:12),target:g?34963:34962})-1,_=o.accessors.push({bufferView:w,componentType:g?5125:5126,count:m,type:g?"SCALAR":"VEC3",...v})-1;return l.set(f,_),_}let d=new Map([[s.root,0]]);function p(f){if(d.has(f))return d.get(f);let m=p(f.parent),g=o.nodes.length,v={name:f.name||"Forma "+g,translation:f.position.toArray(),rotation:f.quaternion.toArray(),scale:f.scale.toArray()};return o.nodes.push(v),d.set(f,g),o.nodes[m].children||(o.nodes[m].children=[]),o.nodes[m].children.push(g),g}for(let f of e.pieces){let m=i[f.geo],g=f.color,v=f.geo+"-"+g;if(!c.has(g)){let _=[g>>16,g>>8&255,g&255].map(x=>(x/255)**2.2);c.set(g,o.materials.push({pbrMetallicRoughness:{baseColorFactor:[..._,1],metallicFactor:.22,roughnessFactor:.39},doubleSided:!0,...f.lit?{emissiveFactor:_}:{}})-1)}if(!h.has(v)){let _={POSITION:u(m.p,m.vertices,!1,{min:m.min,max:m.max}),NORMAL:u(m.n,m.vertices)};h.set(v,o.meshes.push({primitives:[{mode:m.lines?1:4,attributes:_,indices:u(m.i,m.count,!0),material:c.get(g)}]})-1)}let w=p(a[f.id].obj);Object.assign(o.nodes[w],{mesh:h.get(v),extras:{part:f.part,side:f.side}})}return o}var Qn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function gt(r){let e=r.length*3/4-(r.endsWith("==")?2:r.endsWith("=")?1:0),t=new Uint8Array(e),n=new Uint8Array(128);for(let i=0;i<64;i++)n[Qn.charCodeAt(i)]=i;for(let i=0,s=0;i<r.length;i+=4){let a=n[r.charCodeAt(i)]<<18|n[r.charCodeAt(i+1)]<<12|n[r.charCodeAt(i+2)]<<6|n[r.charCodeAt(i+3)];t[s++]=a>>16,t[s++]=a>>8,t[s++]=a}return t.buffer}function Ot(r){let e=new Uint8Array(r),t=[],n="";for(let i=0;i<e.length;i+=3){let s=e[i]<<16|e[i+1]<<8|(e[i+2]||0);n+=Qn[s>>18]+Qn[s>>12&63]+(i+1<e.length?Qn[s>>6&63]:"=")+(i+2<e.length?Qn[s&63]:"="),n.length>8191&&(t.push(n),n="")}return t.push(n),t.join("")}var ge=Uint8Array,Oe=Uint16Array,Er=Int32Array,ji=new ge([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),es=new ge([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xr=new ge([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ua=function(r,e){for(var t=new Oe(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new Er(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},Fa=Ua(ji,2),Na=Fa.b,yr=Fa.r;Na[28]=258,yr[258]=28;var Oa=Ua(es,0),Wh=Oa.b,Ca=Oa.r,Mr=new Oe(32768);for(se=0;se<32768;++se)_t=(se&43690)>>1|(se&21845)<<1,_t=(_t&52428)>>2|(_t&13107)<<2,_t=(_t&61680)>>4|(_t&3855)<<4,Mr[se]=((_t&65280)>>8|(_t&255)<<8)>>1;var _t,se,st=(function(r,e,t){for(var n=r.length,i=0,s=new Oe(e);i<n;++i)r[i]&&++s[r[i]-1];var a=new Oe(e);for(i=1;i<e;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(t){o=new Oe(1<<e);var c=15-e;for(i=0;i<n;++i)if(r[i])for(var h=i<<4|r[i],l=e-r[i],u=a[r[i]-1]++<<l,d=u|(1<<l)-1;u<=d;++u)o[Mr[u]>>c]=h}else for(o=new Oe(n),i=0;i<n;++i)r[i]&&(o[i]=Mr[a[r[i]-1]++]>>15-r[i]);return o}),Bt=new ge(288);for(se=0;se<144;++se)Bt[se]=8;var se;for(se=144;se<256;++se)Bt[se]=9;var se;for(se=256;se<280;++se)Bt[se]=7;var se;for(se=280;se<288;++se)Bt[se]=8;var se,ti=new ge(32);for(se=0;se<32;++se)ti[se]=5;var se,Xh=st(Bt,9,0),qh=st(Bt,9,1),Yh=st(ti,5,0),Zh=st(ti,5,1),gr=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},je=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},_r=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},Tr=function(r){return(r+7)/8|0},ts=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new ge(r.subarray(e,t))};var Jh=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ne=function(r,e,t){var n=new Error(e||Jh[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Ne),!t)throw n;return n},$h=function(r,e,t,n){var i=r.length,s=n?n.length:0;if(!i||e.f&&!e.l)return t||new ge(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new ge(i*3));var h=function(H){var le=t.length;if(H>le){var Q=new ge(Math.max(le*2,H));Q.set(t),t=Q}},l=e.f||0,u=e.p||0,d=e.b||0,p=e.l,f=e.d,m=e.m,g=e.n,v=i*8;do{if(!p){l=je(r,u,1);var w=je(r,u+1,3);if(u+=3,w)if(w==1)p=qh,f=Zh,m=9,g=5;else if(w==2){var E=je(r,u,31)+257,b=je(r,u+10,15)+4,T=E+je(r,u+5,31)+1;u+=14;for(var A=new ge(T),I=new ge(19),P=0;P<b;++P)I[xr[P]]=je(r,u+P*3,7);u+=b*3;for(var F=gr(I),z=(1<<F)-1,G=st(I,F,1),P=0;P<T;){var V=G[je(r,u,z)];u+=V&15;var _=V>>4;if(_<16)A[P++]=_;else{var W=0,X=0;for(_==16?(X=3+je(r,u,3),u+=2,W=A[P-1]):_==17?(X=3+je(r,u,7),u+=3):_==18&&(X=11+je(r,u,127),u+=7);X--;)A[P++]=W}}var ne=A.subarray(0,E),Z=A.subarray(E);m=gr(ne),g=gr(Z),p=st(ne,m,1),f=st(Z,g,1)}else Ne(1);else{var _=Tr(u)+4,x=r[_-4]|r[_-3]<<8,y=_+x;if(y>i){c&&Ne(0);break}o&&h(d+x),t.set(r.subarray(_,y),d),e.b=d+=x,e.p=u=y*8,e.f=l;continue}if(u>v){c&&Ne(0);break}}o&&h(d+131072);for(var ae=(1<<m)-1,ie=(1<<g)-1,C=u;;C=u){var W=p[_r(r,u)&ae],D=W>>4;if(u+=W&15,u>v){c&&Ne(0);break}if(W||Ne(2),D<256)t[d++]=D;else if(D==256){C=u,p=null;break}else{var U=D-254;if(D>264){var P=D-257,N=ji[P];U=je(r,u,(1<<N)-1)+Na[P],u+=N}var k=f[_r(r,u)&ie],R=k>>4;k||Ne(3),u+=k&15;var Z=Wh[R];if(R>3){var N=es[R];Z+=_r(r,u)&(1<<N)-1,u+=N}if(u>v){c&&Ne(0);break}o&&h(d+131072);var B=d+U;if(d<Z){var $=s-Z,J=Math.min(Z,B);for($+d<0&&Ne(3);d<J;++d)t[d]=n[$+d]}for(;d<B;++d)t[d]=t[d-Z]}}e.l=p,e.p=C,e.b=d,e.f=l,p&&(l=1,e.m=m,e.d=f,e.n=g)}while(!l);return d!=t.length&&a?ts(t,0,d):t.subarray(0,d)},vt=function(r,e,t){t<<=e&7;var n=e/8|0;r[n]|=t,r[n+1]|=t>>8},jn=function(r,e,t){t<<=e&7;var n=e/8|0;r[n]|=t,r[n+1]|=t>>8,r[n+2]|=t>>16},vr=function(r,e){for(var t=[],n=0;n<r.length;++n)r[n]&&t.push({s:n,f:r[n]});var i=t.length,s=t.slice();if(!i)return{t:za,l:0};if(i==1){var a=new ge(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(y,E){return y.f-E.f}),t.push({s:-1,f:25001});var o=t[0],c=t[1],h=0,l=1,u=2;for(t[0]={s:-1,f:o.f+c.f,l:o,r:c};l!=i-1;)o=t[t[h].f<t[u].f?h++:u++],c=t[h!=l&&t[h].f<t[u].f?h++:u++],t[l++]={s:-1,f:o.f+c.f,l:o,r:c};for(var d=s[0].s,n=1;n<i;++n)s[n].s>d&&(d=s[n].s);var p=new Oe(d+1),f=Sr(t[l-1],p,0);if(f>e){var n=0,m=0,g=f-e,v=1<<g;for(s.sort(function(E,b){return p[b.s]-p[E.s]||E.f-b.f});n<i;++n){var w=s[n].s;if(p[w]>e)m+=v-(1<<f-p[w]),p[w]=e;else break}for(m>>=g;m>0;){var _=s[n].s;p[_]<e?m-=1<<e-p[_]++-1:++n}for(;n>=0&&m;--n){var x=s[n].s;p[x]==e&&(--p[x],++m)}f=e}return{t:new ge(p),l:f}},Sr=function(r,e,t){return r.s==-1?Math.max(Sr(r.l,e,t+1),Sr(r.r,e,t+1)):e[r.s]=t},Ra=function(r){for(var e=r.length;e&&!r[--e];);for(var t=new Oe(++e),n=0,i=r[0],s=1,a=function(c){t[n++]=c},o=1;o<=e;++o)if(r[o]==i&&o!=e)++s;else{if(!i&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(i),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(i);s=1,i=r[o]}return{c:t.subarray(0,n),n:e}},ei=function(r,e){for(var t=0,n=0;n<e.length;++n)t+=r[n]*e[n];return t},Ba=function(r,e,t){var n=t.length,i=Tr(e+2);r[i]=n&255,r[i+1]=n>>8,r[i+2]=r[i]^255,r[i+3]=r[i+1]^255;for(var s=0;s<n;++s)r[i+s+4]=t[s];return(i+4+n)*8},Ia=function(r,e,t,n,i,s,a,o,c,h,l){vt(e,l++,t),++i[256];for(var u=vr(i,15),d=u.t,p=u.l,f=vr(s,15),m=f.t,g=f.l,v=Ra(d),w=v.c,_=v.n,x=Ra(m),y=x.c,E=x.n,b=new Oe(19),T=0;T<w.length;++T)++b[w[T]&31];for(var T=0;T<y.length;++T)++b[y[T]&31];for(var A=vr(b,7),I=A.t,P=A.l,F=19;F>4&&!I[xr[F-1]];--F);var z=h+5<<3,G=ei(i,Bt)+ei(s,ti)+a,V=ei(i,d)+ei(s,m)+a+14+3*F+ei(b,I)+2*b[16]+3*b[17]+7*b[18];if(c>=0&&z<=G&&z<=V)return Ba(e,l,r.subarray(c,c+h));var W,X,ne,Z;if(vt(e,l,1+(V<G)),l+=2,V<G){W=st(d,p,0),X=d,ne=st(m,g,0),Z=m;var ae=st(I,P,0);vt(e,l,_-257),vt(e,l+5,E-1),vt(e,l+10,F-4),l+=14;for(var T=0;T<F;++T)vt(e,l+3*T,I[xr[T]]);l+=3*F;for(var ie=[w,y],C=0;C<2;++C)for(var D=ie[C],T=0;T<D.length;++T){var U=D[T]&31;vt(e,l,ae[U]),l+=I[U],U>15&&(vt(e,l,D[T]>>5&127),l+=D[T]>>12)}}else W=Xh,X=Bt,ne=Yh,Z=ti;for(var T=0;T<o;++T){var N=n[T];if(N>255){var U=N>>18&31;jn(e,l,W[U+257]),l+=X[U+257],U>7&&(vt(e,l,N>>23&31),l+=ji[U]);var k=N&31;jn(e,l,ne[k]),l+=Z[k],k>3&&(jn(e,l,N>>5&8191),l+=es[k])}else jn(e,l,W[N]),l+=X[N]}return jn(e,l,W[256]),l+X[256]},Kh=new Er([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),za=new ge(0),Qh=function(r,e,t,n,i,s){var a=s.z||r.length,o=new ge(n+a+5*(1+Math.ceil(a/7e3))+i),c=o.subarray(n,o.length-i),h=s.l,l=(s.r||0)&7;if(e){l&&(c[0]=s.r>>3);for(var u=Kh[e-1],d=u>>13,p=u&8191,f=(1<<t)-1,m=s.p||new Oe(32768),g=s.h||new Oe(f+1),v=Math.ceil(t/3),w=2*v,_=function(de){return(r[de]^r[de+1]<<v^r[de+2]<<w)&f},x=new Er(25e3),y=new Oe(288),E=new Oe(32),b=0,T=0,A=s.i||0,I=0,P=s.w||0,F=0;A+2<a;++A){var z=_(A),G=A&32767,V=g[z];if(m[G]=V,g[z]=G,P<=A){var W=a-A;if((b>7e3||I>24576)&&(W>423||!h)){l=Ia(r,c,0,x,y,E,T,I,F,A-F,l),I=b=T=0,F=A;for(var X=0;X<286;++X)y[X]=0;for(var X=0;X<30;++X)E[X]=0}var ne=2,Z=0,ae=p,ie=G-V&32767;if(W>2&&z==_(A-ie))for(var C=Math.min(d,W)-1,D=Math.min(32767,A),U=Math.min(258,W);ie<=D&&--ae&&G!=V;){if(r[A+ne]==r[A+ne-ie]){for(var N=0;N<U&&r[A+N]==r[A+N-ie];++N);if(N>ne){if(ne=N,Z=ie,N>C)break;for(var k=Math.min(ie,N-2),R=0,X=0;X<k;++X){var B=A-ie+X&32767,$=m[B],J=B-$&32767;J>R&&(R=J,V=B)}}}G=V,V=m[G],ie+=G-V&32767}if(Z){x[I++]=268435456|yr[ne]<<18|Ca[Z];var H=yr[ne]&31,le=Ca[Z]&31;T+=ji[H]+es[le],++y[257+H],++E[le],P=A+ne,++b}else x[I++]=r[A],++y[r[A]]}}for(A=Math.max(A,P);A<a;++A)x[I++]=r[A],++y[r[A]];l=Ia(r,c,h,x,y,E,T,I,F,A-F,l),h||(s.r=l&7|c[l/8|0]<<3,l-=7,s.h=g,s.p=m,s.i=A,s.w=P)}else{for(var A=s.w||0;A<a+h;A+=65535){var Q=A+65535;Q>=a&&(c[l/8|0]=h,Q=a),l=Ba(c,l+1,r.subarray(A,Q))}s.i=a}return ts(o,0,n+Tr(l)+i)},jh=(function(){for(var r=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;r[e]=t}return r})(),eu=function(){var r=-1;return{p:function(e){for(var t=r,n=0;n<e.length;++n)t=jh[t&255^e[n]]^t>>>8;r=t},d:function(){return~r}}};var tu=function(r,e,t,n,i){if(!i&&(i={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),a=new ge(s.length+r.length);a.set(s),a.set(r,s.length),r=a,i.w=s.length}return Qh(r,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(r.length)))*1.5):20:12+e.mem,t,n,i)},ka=function(r,e){var t={};for(var n in r)t[n]=r[n];for(var n in e)t[n]=e[n];return t};var Ee=function(r,e,t){for(;t;++e)r[e]=t,t>>>=8};function nu(r,e){return tu(r,e||{},0,0)}function Va(r,e){return $h(r,{i:2},e&&e.out,e&&e.dictionary)}var Ha=function(r,e,t,n){for(var i in r){var s=r[i],a=e+i,o=n;Array.isArray(s)&&(o=ka(n,s[1]),s=s[0]),s instanceof ge?t[a]=[s,o]:(t[a+="/"]=[new ge(0),o],Ha(s,a,t,n))}},Pa=typeof TextEncoder<"u"&&new TextEncoder,br=typeof TextDecoder<"u"&&new TextDecoder,iu=0;try{br.decode(za,{stream:!0}),iu=1}catch{}var su=function(r){for(var e="",t=0;;){var n=r[t++],i=(n>127)+(n>223)+(n>239);if(t+i>r.length)return{s:e,r:ts(r,t-1)};i?i==3?(n=((n&15)<<18|(r[t++]&63)<<12|(r[t++]&63)<<6|r[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?e+=String.fromCharCode((n&31)<<6|r[t++]&63):e+=String.fromCharCode((n&15)<<12|(r[t++]&63)<<6|r[t++]&63):e+=String.fromCharCode(n)}};function La(r,e){if(e){for(var t=new ge(r.length),n=0;n<r.length;++n)t[n]=r.charCodeAt(n);return t}if(Pa)return Pa.encode(r);for(var i=r.length,s=new ge(r.length+(r.length>>1)),a=0,o=function(l){s[a++]=l},n=0;n<i;++n){if(a+5>s.length){var c=new ge(a+8+(i-n<<1));c.set(s),s=c}var h=r.charCodeAt(n);h<128||e?o(h):h<2048?(o(192|h>>6),o(128|h&63)):h>55295&&h<57344?(h=65536+(h&1047552)|r.charCodeAt(++n)&1023,o(240|h>>18),o(128|h>>12&63),o(128|h>>6&63),o(128|h&63)):(o(224|h>>12),o(128|h>>6&63),o(128|h&63))}return ts(s,0,a)}function Ga(r,e){if(e){for(var t="",n=0;n<r.length;n+=16384)t+=String.fromCharCode.apply(null,r.subarray(n,n+16384));return t}else{if(br)return br.decode(r);var i=su(r),s=i.s,t=i.r;return t.length&&Ne(8),s}}var wr=function(r){var e=0;if(r)for(var t in r){var n=r[t].length;n>65535&&Ne(9),e+=n+4}return e},Da=function(r,e,t,n,i,s,a,o){var c=n.length,h=t.extra,l=o&&o.length,u=wr(h);Ee(r,e,a!=null?33639248:67324752),e+=4,a!=null&&(r[e++]=20,r[e++]=t.os),r[e]=20,e+=2,r[e++]=t.flag<<1|(s<0&&8),r[e++]=i&&8,r[e++]=t.compression&255,r[e++]=t.compression>>8;var d=new Date(t.mtime==null?Date.now():t.mtime),p=d.getFullYear()-1980;if((p<0||p>119)&&Ne(10),Ee(r,e,p<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),e+=4,s!=-1&&(Ee(r,e,t.crc),Ee(r,e+4,s<0?-s-2:s),Ee(r,e+8,t.size)),Ee(r,e+12,c),Ee(r,e+14,u),e+=16,a!=null&&(Ee(r,e,l),Ee(r,e+6,t.attrs),Ee(r,e+10,a),e+=14),r.set(n,e),e+=c,u)for(var f in h){var m=h[f],g=m.length;Ee(r,e,+f),Ee(r,e+2,g),r.set(m,e+4),e+=4+g}return l&&(r.set(o,e),e+=l),e},ru=function(r,e,t,n,i){Ee(r,e,101010256),Ee(r,e+8,t),Ee(r,e+10,t),Ee(r,e+12,n),Ee(r,e+16,i)};function Wa(r,e){e||(e={});var t={},n=[];Ha(r,"",t,e);var i=0,s=0;for(var a in t){var o=t[a],c=o[0],h=o[1],l=h.level==0?0:8,u=La(a),d=u.length,p=h.comment,f=p&&La(p),m=f&&f.length,g=wr(h.extra);d>65535&&Ne(11);var v=l?nu(c,h):c,w=v.length,_=eu();_.p(c),n.push(ka(h,{size:c.length,crc:_.d(),c:v,f:u,m:f,u:d!=a.length||f&&p.length!=m,o:i,compression:l})),i+=30+d+g+w,s+=76+2*(d+g)+(m||0)+w}for(var x=new ge(s+22),y=i,E=s-i,b=0;b<n.length;++b){var u=n[b];Da(x,u.o,u,u.f,u.u,u.c.length);var T=30+u.f.length+wr(u.extra);x.set(u.c,u.o+T),Da(x,i,u,u.f,u.u,u.c.length,u.o,u.m),i+=16+T+(u.m?u.m.length:0)}return ru(x,i,n.length,E,y),x}var Xa=12*1024*1024,Ar=16*1024*1024,Te=(r,e="ZIP kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c kh\xF4ng \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3.")=>{if(!r)throw Error(e)};function qa(r,e){let t=r.replace(/\/$/,"").split("/");Te(t.length<=32&&r.length<=1024&&!/[\x00-\x1f\\:]/.test(r)&&t.every(i=>i&&i!=="."&&i!==".."&&i!=="__proto__"&&i!=="constructor"&&i!=="prototype"),"T\xEAn ho\u1EB7c \u0111\u01B0\u1EDDng d\u1EABn kh\xF4ng h\u1EE3p l\u1EC7 trong ZIP.");let n=t.join("/").normalize("NFC").toLowerCase();Te(!e.has(n),"ZIP c\xF3 t\xEAn tr\xF9ng nhau."),e.add(n)}var au=Array.from({length:256},(r,e)=>{for(let t=0;t<8;t++)e=e>>>1^(e&1?3988292384:0);return e>>>0});function ou(r){let e=-1;for(let t of r)e=au[(e^t)&255]^e>>>8;return~e>>>0}function cu(r){let e=new Uint8Array(r),t=new DataView(r),n=p=>t.getUint32(p,!0),i=p=>t.getUint16(p,!0);Te(e.length<=Ar&&e.length>=22);let s=e.length-22;for(;s>=Math.max(0,e.length-65557)&&(n(s)!==101010256||i(s+20)+s+22!==e.length);)s--;Te(s>=Math.max(0,e.length-65557)&&!n(s+4));let a=i(s+10),o=n(s+16);Te(a&&a<=512&&i(s+8)===a&&o+n(s+12)===s);let c=o,h=0,l=0,u=[],d=new Set;for(let p=0;p<a;p++){Te(c+46<=s&&n(c)===33639248);let f=i(c+10),m=i(c+8),g=n(c+20),v=n(c+24),w=i(c+28),_=n(c+42),x=n(c+38)>>>28;Te((x===0||x===8||x===4)&&!(m&-2063)&&[0,8].includes(f)&&!i(c+34)),h+=v,l+=g,Te(h<=Xa&&l<=Ar,"ZIP v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n 12 MiB sau gi\u1EA3i n\xE9n."),Te(_+30<=o&&n(_)===67324752&&i(_+6)===m&&i(_+8)===f&&i(_+26)===w);let y=_+30+w+i(_+28);Te(y+g<=o&&w>0&&w<=4096&&c+46+w<=s);let E=e.subarray(c+46,c+46+w);Te(E.every((I,P)=>I===e[_+30+P]));let b=Ga(E);qa(b,d),Te(!b.endsWith("/")||v===0);let T=e.subarray(y,y+g),A=f===0?T:Va(T,{out:new Uint8Array(v+1)});Te(A.length===v&&ou(A)===n(c+16),"D\u1EEF li\u1EC7u gi\u1EA3i n\xE9n kh\xF4ng kh\u1EDBp CRC-32."),u.push({path:b,content:Ot(A)}),c+=46+w+i(c+30)+i(c+32)}return Te(c===s),{entries:u}}function lu(r){let e=Object.create(null),t=new Set,n=0;Te(r.length>0&&r.length<=512);for(let s of r){qa(s.path,t);let a=new Uint8Array(gt(s.content));n+=a.length,Te(n<=Xa),e[s.path]=a}let i=Wa(e,{level:5});return Te(i.length<=Ar),{archive:Ot(i)}}function Ya(r){try{let e=JSON.parse(r);return JSON.stringify(e.entries?lu(e.entries):cu(gt(e.archive)))}catch(e){return JSON.stringify({failure:e.message||"Kh\xF4ng x\u1EED l\xFD \u0111\u01B0\u1EE3c t\u1EC7p ZIP."})}}var Se=["M","F"],zt=["L","R"],hu=["arm","shoulder","leg"],uu=["head","shoulder","arm","torso","leg","gun","float","aim"],Za=["X","Y","Z"],ss=["drop","front","shift"],$a=["horizontal","vertical","distance"],Ja={base:[0,0,0],chest:[19,12,0],belly:[30,10,0],hip:[40,10,0]},fu=r=>r==="M"?"F":"M",Ka=()=>({g:"M",tab:"head",side:"B",linked:!0,mesh:{M:!1,F:!1},edits:{},saved:{},shown:{M:[],F:[]},both:!1,extra:!1}),ye=null,M=Ka(),re=Xi(),Me=null,rs="",Be=[],xt=[],is="";var Qa=r=>JSON.parse(JSON.stringify(r)),Y=r=>M.edits[r]??re[r]?.base??1,sn=r=>!!re[r],qe=()=>M.linked?Se:[M.g],kt=r=>Object.keys(Hi).filter(e=>sn(r+e+"gunX")),as=r=>zt.filter(e=>sn(r+e+jt[0])),os=()=>hu.includes(M.tab),ni=()=>os()?M.side==="B"?zt:[M.side]:M.tab==="gun"||M.tab==="aim"?[M.side]:[""],nn=r=>Kt(r,e=>Y(r+e)),St=r=>re[r+"headMode"]?.profile,Cr=(r,e)=>Number.isFinite(r)&&(he.includes(e.replace(/^aux_/,""))||Qe.includes(e)||jt.includes(e)?Math.abs(r)<100:Math.abs(r)<=1e5);function ce(r,e){let t=re[r];if(!t)return;let n=Math.fround(e);if(!Cr(n,t.key))throw Error("Gi\xE1 tr\u1ECB v\u01B0\u1EE3t ph\u1EA1m vi h\u1ED7 tr\u1EE3.");n===Math.fround(t.base)||t.key==="pitch"&&Math.abs(n-t.base)<2e-5?delete M.edits[r]:M.edits[r]=n}function An(r,e,t){let n=new Set(M.shown[r]);t?n.add(e):n.delete(e),M.shown[r]=[...n]}function ja(){let{g:r,tab:e}=M;if(St(r)?.aux||(M.extra=M.both=!1),e==="aim"||e==="gun"){let t=e==="aim"?as(r):kt(r);t.includes(M.side)||(M.side=t[0]||"")}else(!os()||!["B","R","L"].includes(M.side))&&(M.side="B")}function Cn(r,e,t=!1,n=.5,i=!1){let s=St(r);if(t){if(yt(r,1),Ft("head",a=>Y(r+a)))for(let a of qn.head)ce(r+a,1);M.mesh[r]=!1}if(i)yt(r,3),Gi(r,e,s,n).neck.forEach((o,c)=>ce(r+Qe[c],o)),Wi(r,e).forEach((o,c)=>ce(r+he[c],o));else if(Y(r+"headMode")===1&&!M.mesh[r]){let a=Gi(r,e,s,n,[Y(r+"neck"),Y(r+"neckW"),Y(r+"neckW")]);a.neck.forEach((o,c)=>ce(r+Qe[c],o)),a.pivot.forEach((o,c)=>ce(r+he[c],o))}else Gi(r,{drop:0,front:0,shift:0}).neck.forEach((o,c)=>ce(r+Qe[c],o)),Wi(r,e).forEach((o,c)=>ce(r+he[c],o))}function yt(r,e){let t=St(r);if(t&&!t.canCut&&e===2!=(t.mode===2))throw Error("C\u1ED5 \u0111\xE3 \u0111\u1ED5i t\xEAn. H\xE3y gi\u1EEF nguy\xEAn li\xEAn k\u1EBFt.");if(t&&!t.canAttach&&e===3!=(t.mode===3))throw Error("G\xF3c \u0111\u1EA7u \u0111\xE3 s\u1EEDa. Kh\xF4ng th\u1EC3 \u0111\u1ED5i v\u1ECB tr\xED g\u1EAFn.");e===2&&Y(r+"headMode")!==2&&(M.saved[r+"headMode"]=Y(r+"headMode"),M.saved[r+"headPole"]=Y(r+"headPole"),ce(r+"headPole",1)),e!==2&&Y(r+"headMode")===2&&ce(r+"headPole",M.saved[r+"headPole"]??1),e!==1&&(M.mesh[r]=!1),ce(r+"headMode",e)}function ns(r,e,t){for(let n of[...qn[M.tab],Qt[M.tab]]){let i=r+e+n;t?(M.saved[i]=Y(i),ce(i,n===Qt[M.tab]?1:.001)):(ce(i,M.saved[i]??1),delete M.saved[i])}}function Dr(){return Me&&Object.keys(M.edits).length?Ie(Yi(Me,re,M.edits)):re}function ii(r,e=M.side,t=Dr()){let n=t[r+"headMode"]?.profile?.hands?.[e];if(!n)return null;let i=jt.map(o=>r+e+o),s=i.map(o=>re[o].base),a=i.map(Y);return{ids:i,base:s,pos:a,spec:n,delta:qi(n,a,s)}}function eo(r,e){let t=Dr(),n=ii(M.g,M.side,t);if(!n)throw Error("Kh\xF4ng c\xF3 \u0111i\u1EC3m g\u1EAFn h\u1EE3p l\u1EC7.");let i=jt.indexOf(r),s=$a.indexOf(r),a=n.delta.slice(),o=n.pos.slice();i>=0?(o[i]=e,a.splice(0,3,...qi(n.spec,o,n.base))):s>=0&&!n.spec.rawOnly&&(a[s]=e);for(let c of qe()){let h=ii(c,M.side,t);if(!h||c!==M.g&&(n.spec.rawOnly||h.spec.rawOnly))continue;let l=r==="ref"?h.spec.ref:r==="origin"?h.base:c===M.g&&i>=0?o:ar(h.spec,a,h.base);h.ids.forEach((u,d)=>ce(u,l[d]))}}function du(r,e){if(M.tab==="aim")return eo(r,e);for(let t of qe())if(M.tab==="float")for(let n of M.both?["","aux_"]:[M.extra?"aux_":""]){if(!sn(t+n+r))throw Error("M\u1EABu c\xF2n l\u1EA1i kh\xF4ng c\xF3 m\u1EE5c ph\u1EE5.");if(!n&&he.includes(r)&&Y(t+"headMode")===3)throw Error("D\xF9ng m\u1EE5c \u0110\u1EA7u \u0111\u1EC3 ch\u1EC9nh v\u1ECB tr\xED \u0111ang g\u1EAFn v\xE0o th\xE2n.");ce(t+n+r,e)}else if(r==="pitch")M.mesh[t]=!1,ce(t+"pitch",e);else if(ss.includes(r))Cn(t,{...nn(t),[r]:e});else if((r==="neck"||r==="neckW")&&Mt(t)===1&&!M.mesh[t]){let n=nn(t);ce(t+r,e),he.some(i=>t+i in M.edits)&&Cn(t,n)}else for(let n of ni())if(M.tab==="gun"&&kt(t).includes(n)&&An(t,n,!0),r==="gunAll")for(let[i]of Ut.gun)ce(t+n+i,e);else ce(t+n+r,e)}function pu(r){if(r){M.mesh={...ye?.mesh},M.edits={},M.saved={},M.shown=Rr();return}for(let e of qe())for(let t of Object.values(re)){if(t.sex!==e)continue;(M.tab==="aim"?t.handPos&&t.side===M.side||["pole","shoulderPole"].includes(t.key):M.tab==="float"?t.aux||mt.includes(t.key):t.tab===M.tab&&(!t.side||ni().includes(t.side)))&&(delete M.edits[t.id],delete M.saved[t.id])}if(M.tab==="head")for(let e of qe())M.mesh[e]=!!ye?.mesh[e];if(M.tab==="gun")for(let e of qe())An(e,M.side,Rr()[e].includes(M.side))}function Rr(){let r={M:[],F:[]};for(let e of Se)r[e]=kt(e).filter(t=>Ut.gun.some(([n])=>Math.abs(re[e+t+n].base-1)>1e-5));return r}function mu(r,e){if(r==="off"){M.linked=!1;return}if(Se.includes(r)){let t=fu(r);for(let i of Object.values(re)){if(i.sex!==r||i.handPos||Qe.includes(i.key)||he.includes(i.key)||!sn(t+i.id.slice(1)))continue;let s=t+i.id.slice(1);i.key==="headMode"?yt(t,Y(i.id)):ce(s,Y(i.id)),M.saved[i.id]!=null?M.saved[s]=M.saved[i.id]:delete M.saved[s]}M.mesh[t]=!!M.mesh[r]&&Ki(Me,re,t),Cn(t,nn(r));let n=Dr();for(let i of zt){let s=ii(r,i,n),a=ii(t,i,n);if(!s||!a||s.spec.rawOnly||a.spec.rawOnly)continue;let o=ar(a.spec,qi(s.spec,s.pos,s.spec.ref),a.spec.ref);a.ids.forEach((c,h)=>ce(c,o[h]))}M.shown[t]=M.shown[r].filter(i=>kt(t).includes(i))}if(e>0)for(let t of Object.values(re))t.tab==="gun"&&!t.handPos&&(ce(t.id,e),An(t.sex,t.side,!0));M.linked=!0}function gu(r){let e=$n(gt(r.data)),t=e.buffer,n=e.fields,i=M,s=Ka();if(s.g=i.g,s.mesh={...e.mesh},r.keep){for(let[a,o]of Object.entries(i.edits))n[a]&&Math.fround(o)!==Math.fround(n[a].base)&&(s.edits[a]=o);for(let[a,o]of Object.entries(i.saved))n[a]&&(s.saved[a]=o)}cr(Yi(t,n,s.edits),n,s.edits);for(let a of Se)((s.edits[a+"headMode"]??n[a+"headMode"].base)!==1||(s.edits[a+"headPole"]??n[a+"headPole"].base)!==1)&&(s.mesh[a]=!1);ye=e,Me=t,re=n,M=s,rs=r.name,Be=[],xt=[],M.shown=Rr();for(let a of Se)for(let o of kt(a))Ut.gun.some(([c])=>M.edits[a+o+c]!=null)&&An(a,o,!0)}function _u(r){if(!r||![1,2,3].includes(r.version)||!Se.includes(r.sex)||!r.values)throw Error("C\u1EA7n GLB xu\u1EA5t t\u1EEB Forma.");let e=r.sex;typeof r.spread=="boolean"&&(M.spread={...M.spread,[e]:r.spread});let t=0;for(let[n,i]of Object.entries(r.values)){let s=re[n];if(!(!s||s.sex!==e||s.aux||s.handPos)){if(!Cr(i,s.key)||s.key==="headMode"&&![1,2,3].includes(i))throw Error("GLB c\xF3 th\xF4ng s\u1ED1 kh\xF4ng h\u1EE3p l\u1EC7.");s.key==="headMode"?yt(e,i):ce(n,i),t++}}if(!t)throw Error("GLB thi\u1EBFu th\xF4ng s\u1ED1 Forma.");M.g=e,M.linked=!0,M.shown[e]=(Array.isArray(r.shown)?r.shown:[]).filter(n=>kt(e).includes(n));for(let[n,i]of Object.entries(r.saved||{}))re[n]?.sex===e&&Cr(i,re[n].key)&&(M.saved[n]=i)}var vu=(r,e,t)=>r+(e?"aux_":"")+t,Mt=r=>Y(r+"headMode"),wn=r=>Object.is(r,-0)?"-0":r.toPrecision(9);function xu(r,e,t,n){let i=new DataView(r),s=new DataView(e);if(i.byteLength!==s.byteLength)throw Error("K\xEDch th\u01B0\u1EDBc t\u1EC7p kh\xF4ng kh\u1EDBp.");for(let a of["M","F"]){let o=t[a+"headMode"].base,c=n[a+"headMode"]??o;for(let h of[!1,!0])for(let l of mt){let u=vu(a,h,l),d=t[u];if(!d||!h&&he.includes(l)&&(c===3||o===3))continue;let p=d.targets[0].at;if(u in n?s.getFloat32(p,!0)!==Math.fround(n[u]):i.getUint32(p,!0)!==s.getUint32(p,!0))throw Error("\u0110\u1ED1i chi\u1EBFu Float32 th\u1EA5t b\u1EA1i \u1EDF "+u+".")}}}function Tn(){let r=Yi(Me,re,M.edits);cr(r,re,M.edits),xu(Me,r,re,M.edits);let e=new Set,t=(s,a=4)=>{for(let o=0;o<a;o++)e.add(s+o)};for(let[s]of Object.entries(M.edits)){let a=re[s],o=re[a.sex+"headMode"].profile,{head:c,neck:h,chest:l,mode:u}=o;if(a.key==="headMode")u===2!=(Mt(a.sex)===2)&&(t(h.offset+24,16),t(h.offset+44,h.len),t(l.offset+44,l.len)),u===3!=(Mt(a.sex)===3)&&(t(c.end+4),t(c.offset,28));else if(a.key==="pitch")t(c.offset+12,16);else if(he.includes(a.key)&&Mt(a.sex)===3)t(c.offset,12);else for(let d of a.targets)t(d.at)}let n=new Uint8Array(r),i=new Uint8Array(Me);for(let s=0;s<n.length;s++)if(n[s]!==i[s]&&!e.has(s))throw Error("C\xF3 d\u1EEF li\u1EC7u thay \u0111\u1ED5i ngo\xE0i ph\u1EA7n \u0111\xE3 ch\u1ECDn. Kh\xF4ng l\u01B0u t\u1EC7p.");return lr(Me,r,0,M.edits)}var Ir=(r,e,t,n)=>{let i=r+e+t;!n&&Y(i)>1&&(M.saved[i]=Y(i)),ce(i,n?M.saved[i]>1?M.saved[i]:t==="pole"?r==="M"?500:256:32:1)},Pr=()=>mr(M.g,(r,e="")=>Y(M.g+e+r),M.tab==="aim"?"gun":M.tab==="float"?"head":M.tab,M.side,M.shown[M.g],M.spread?.[M.g]??St(M.g)?.swapped??!1),En=(r,e)=>qn[M.tab]&&Ft(M.tab,(t,n="")=>Y(r+n+t),e);function Lr(){let{g:r,tab:e,side:t,linked:n,extra:i,both:s}=M,a=[],o=r+(i?"aux_":""),c=(_,x,y,E=.1,b=10,T=.01,A="\xD7",I=!1,P=!1)=>{if(!Number.isFinite(y))throw Error("Kh\xF4ng th\u1EC3 hi\u1EC3n th\u1ECB gi\xE1 tr\u1ECB n\xE0y.");a.push({id:_,label:x,v:y,lo:E,hi:b,step:T,unit:A,mixed:I,locked:P})},h=!!St(r)?.aux,l=!1;if(e==="aim"){let _=ii(r);_&&(l=_.spec.rawOnly===!0,l||$a.forEach((x,y)=>c(x,["Ngang \xB7 ph\u1EA3i +","\u0110\u1ED9 cao \xB7 l\xEAn +","Chi\u1EC1u s\xE2u \xB7 ra tr\u01B0\u1EDBc +"][y],_.delta[y],-.1,.1,1e-4,"")),jt.forEach((x,y)=>c(x,"V\u1ECB tr\xED c\u1EE5c b\u1ED9 \xB7 "+Za[y],_.pos[y],-.25,.25,1e-4,"")))}else if(e==="float")mt.forEach((_,x)=>c(_,(x<3?"V\u1ECB tr\xED":"T\u1EF7 l\u1EC7")+" \xB7 "+Za[x%3],Y(o+_),x<3?-1:.001,x<3?1:4,x<3?1e-5:.01,"",!1,x<3&&(!i||s)&&Mt(r)===3));else{if(e==="head"){let _=nn(r);c("pitch","C\xFAi (+) / ng\u1EA3 \u0111\u1EA7u (\u2212)",Y(r+"pitch"),-85,85,.5,"\xB0"),ss.forEach((x,y)=>c(x,["H\u1EA1 \u0111\u1EA7u","\u0110\u01B0a ra tr\u01B0\u1EDBc","L\u1EC7ch tr\xE1i (+) / ph\u1EA3i (\u2212)"][y],_[x],[-80,-45,-55][y],[80,45,55][y],.1,"%"))}if(e==="gun"&&t){let _=Ut.gun.map(([x])=>Y(r+t+x));c("gunAll","K\xEDch c\u1EE1 chung",_[0],.1,10,.01,"\xD7",new Set(_).size>1)}for(let[_,x]of Ut[e]){if(_==="headMode"||he.includes(_))continue;let y=ni().filter(b=>sn(r+b+_)).map(b=>Y(r+b+_));if(!y.length)continue;let E=_===Qt[e];c(_,x,y[0],E?1:.1,E?5e3:10,E?1:.01,E?"":"\xD7",new Set(y).size>1)}}let u=[];if(Qt[e])for(let _ of os()?zt:[""])u.push({id:_,on:Y(r+_+Qt[e])>1});let d=e==="aim"?as(r):e==="gun"?kt(r):os()?["B","L","R"]:[],p=["pole","shoulderPole"].map(_=>({id:_,left:Y(r+"L"+_),right:Y(r+"R"+_)})),f=Se.filter(_=>!!M.mesh[_]!=!!ye?.mesh[_]),m=Se.some(_=>M.mesh[_]||ba(re,M.edits,_)),g=Se.some(_=>M.mesh[_]||Y(_+"headMode")!==1||Ft("head",x=>Y(_+x),"")),v=!!M.mesh[r],w=qe().every(_=>Ki(Me,re,_)&&M.edits[_+"pitch"]==null&&Y(_+"headMode")===1&&Y(_+"headPole")===1);return{g:r,tab:e,side:t,linked:n,filename:rs,pillars:p,fileChecks:Su(),avatarGroupPosition:[...ss.map(_=>nn("M")[_]),Y("Mpitch")],avatarColumns:Mu(),avatarHeadPosition:he.map(_=>Y("M"+_)),avatarDimensions:Object.fromEntries(to.map(_=>[_,Y(r+_)])),canMesh:w,meshEnabled:v,headConflict:m,headSpecial:g,dirty:Object.keys(M.edits).length+f.length,undo:Be.length>0,redo:xt.length>0,extra:i,both:s,canAux:h,available:d,rows:a,toggles:u,headMode:Mt(r),hidden:!!ni().every(_=>En(r,_)),visible:M.shown[r].includes(t),rawOnly:l,hasHands:as(r).length>0}}function yu(r){if(!Me)throw Error("N\u1EA1p assetindexer tr\u01B0\u1EDBc khi xem Float32.");let e=tn(Tn(),ye,M.mesh),t=new DataView(ye.source),n=new DataView(e),i=[];for(let s of Se){if(r!=="changed"&&s!==M.g||!M.mesh[s]&&!ye.mesh[s])continue;let a=St(s).head.bind-60;for(let o=0;o<12;o++){let c=a+o*4,h=t.getFloat32(c,!0),l=n.getFloat32(c,!0);h!==l&&i.push((s==="M"?"Nam":"N\u1EEF")+" \xB7 L\u01B0\u1EDBi \u0111\u1EA7u "+(o+1),wn(h)+" \u2192 "+wn(l))}}for(let s of Object.values(re))if(!(r==="changed"?!(s.id in M.edits):s.sex!==M.g||!(M.tab==="float"?mt.includes(s.key)||s.aux:M.tab==="aim"?s.handPos||["pole","shoulderPole"].includes(s.key):s.tab===M.tab)||s.side&&M.side!=="B"&&M.side!==s.side)){if(i.push([s.sex==="M"?"Nam":"N\u1EEF",s.label,Hi[s.side]||""].join("  ")),s.key==="pitch"){let a=St(s.sex).head;for(let o=0;o<4;o++){let c=a.offset+12+o*4;i.push("bone_Head \xB7 Xoay "+"XYZW"[o]+"  "+wn(t.getFloat32(c,!0))+" \u2192 "+wn(n.getFloat32(c,!0)))}}s.key==="headMode"&&i.push("Li\xEAn k\u1EBFt "+s.base+" \u2192 "+Y(s.id));for(let a of s.targets){let o=t.getFloat32(a.at,!0),c=n.getFloat32(a.at,!0);i.push(a.name+" \xB7 "+a.axis+"  "+wn(o)),o!==c&&i.push("\u2192 "+wn(c))}i.push("")}return i.join(`
`)||"Ch\u01B0a c\xF3 thay \u0111\u1ED5i."}var Ur=["pole","legPole","shoulderPole"],to=["head","wide","depth","size","stature","breadth","bodyDepth","height","chest","thick","neck","neckW"];function Mu(){let r={};for(let e of zt)for(let t of Ur){let n=Se.map(i=>Y(i+e+t)>1);r[e+t]=n[0]===n[1]?Number(n[0]):-1}return r}function Su(){if(!ye)return[];let r=new DataView(ye.source),e=[];for(let t of Se){let n=St(t),i=n.bones,s=[],a=i.filter(l=>l.name==="bone_Head"&&l.hash!==n.head.hash);a.length&&s.push("Tr\xF9ng t\xEAn bone_Head \u1EDF "+a.map(l=>l.hash===3097930275?"\u0111i\u1EC3m g\u1EAFn v\u0169 kh\xED":l.hash===3941857333?"\u0111i\u1EC3m g\u1EAFn ba l\xF4":l.hash===n.neck.hash?"c\u1ED5":"\u0111i\u1EC3m g\u1EAFn kh\xE1c").join(", ")+"."),n.swapped&&s.push("T\xEAn c\u1ED5 v\xE0 h\xF4ng b\u1ECB \u0111\u1ED5i."),n.mode===2&&s.push("C\u1ED5 mang t\xEAn \u0111\u1EA7u, x\u01B0\u01A1ng ng\u1EF1c b\u1ECB \u0111\u1ED5i t\xEAn."),n.mode===3&&s.push("\u0110\u1EA7u g\u1EAFn tr\u1EF1c ti\u1EBFp v\xE0o th\xE2n."),ye.mesh[t]&&s.push("T\u1EC7p d\xF9ng ma tr\u1EADn l\u01B0\u1EDBi \u0111\u1EA7u.");let o=i.filter(l=>l.bind&&(!Number.isFinite(r.getFloat32(l.bind,!0))||Math.abs(r.getFloat32(l.bind,!0)-1)>.001));o.length&&s.push("Ma tr\u1EADn kh\xE1c chu\u1EA9n \xB7 "+o.map(l=>l.name+" = "+r.getFloat32(l.bind,!0).toPrecision(5)).join(", ")+".");let c=i.filter(l=>[28,32,36].every(u=>Math.abs(r.getFloat32(l.offset+u,!0))<=.002));c.length&&s.push("T\u1EC9 l\u1EC7 g\u1EA7n 0 \xB7 "+c.map(l=>l.name).join(", ")+".");let h=i.filter(l=>/eye|pupil|iris/i.test(l.name));s.push(h.length?"C\xF3 "+h.length+" m\u1EE5c li\xEAn quan \u0111\u1EBFn m\u1EAFt.":"Kh\xF4ng c\xF3 x\u01B0\u01A1ng m\u1EAFt ri\xEAng theo t\xEAn."),e.push((t==="M"?"Nam":"N\u1EEF")+" \xB7 "+i.length+` x\u01B0\u01A1ng
`+s.join(" "))}return e}function bu(r){if(!Me)throw Error("H\xE3y n\u1EA1p t\u1EC7p Avatar.");let e=M,t=!1;M=Qa(M);try{for(let s of Se){let a=nn(s);for(let[o,c]of Object.entries(r.dimensions||{})){if(!to.includes(o)||!Number.isFinite(c)||c<.1||c>10)throw Error("T\u1EC9 l\u1EC7 c\u01A1 th\u1EC3 ngo\xE0i gi\u1EDBi h\u1EA1n.");["head","wide","depth"].includes(o)&&(M.mesh[s]=!1),ce(s+o,c)}if(r.magic||Object.keys(r.groupMove||{}).length){for(let[o,c]of Object.entries(r.groupMove||{})){if(!ss.includes(o)||!Number.isFinite(c)||Math.abs(c)>{drop:.801,front:.451,shift:.551}[o])throw Error("V\u1ECB tr\xED \u0111\u1EA7u v\xE0 c\u1ED5 v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n.");a[o]=c*100}Cn(s,a,!0,r.neckShare??.5,!!r.magic)}if(r.pitch!=null){if(!Number.isFinite(r.pitch)||Math.abs(r.pitch)>85)throw Error("G\xF3c c\xFAi ph\u1EA3i n\u1EB1m trong kho\u1EA3ng \u221285\xB0 \u0111\u1EBFn 85\xB0.");Mt(s)===2&&yt(s,1),M.mesh[s]=!1,ce(s+"pitch",r.pitch)}if(!r.keep&&(yt(s,1),M.mesh[s]=!1,ce(s+"headPole",1),r.op==="previewAvatar"))for(let o of mt){let c=r.head?.[o];if(!Number.isFinite(c)||!he.includes(o)&&(c<=0||c>10))throw Error("Th\xF4ng s\u1ED1 \u0111\u1EA7u n\u1EB1m ngo\xE0i gi\u1EDBi h\u1EA1n.");ce(s+o,c)}for(let[o,c]of Object.entries(r.columns||{})){if(!zt.includes(o[0])||!Ur.includes(o.slice(1))||typeof c!="boolean"||!sn(s+o))throw Error("Kh\xF4ng nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\u1ED9t \u0111\xE3 ch\u1ECDn.");Y(s+o)>1!==c&&Ir(s,o[0],o.slice(1),c)}}let n=tn(Tn(),ye,M.mesh),i=Ie(n);if(r.magic||Object.keys(r.groupMove||{}).length)for(let s of Se){let a=i[s+"headMode"].profile,o=Kt(s,c=>i[s+c].base);if(a.head.parent!==(r.magic?a.chest.hash:a.neck.hash)||a.neck.parent!==a.chest.hash||Object.entries(r.groupMove||{}).some(([c,h])=>!(Math.abs(o[c]-h*100)<.002)))throw Error("V\u1ECB tr\xED c\u1EE7a \u0111\u1EA7u v\xE0 c\u1ED5 sau khi ghi kh\xF4ng kh\u1EDBp. Ch\u01B0a xu\u1EA5t t\u1EC7p.")}for(let s of Se){for(let[a,o]of Object.entries(r.dimensions||{}))if(Math.abs(i[s+a].base-o)>11e-6)throw Error("Sai t\u1EC9 l\u1EC7 sau khi ghi "+s+" \xB7 "+a+".");if(r.pitch!=null&&Math.abs(i[s+"pitch"].base-r.pitch)>.001)throw Error("G\xF3c \u0111\u1EA7u sau khi ghi kh\xF4ng kh\u1EDBp.")}for(let[s,a]of Object.entries(r.columns||{}))for(let o of Se)if(i[o+s].base>1!==a)throw Error("Kh\xF4ng x\xE1c minh \u0111\u01B0\u1EE3c c\u1ED9t sau khi ghi.");if(r.op==="previewAvatar"){M.tab=r.keep?"torso":"head",M.side="B",ja();let s={state:Lr(),frame:Pr()};return Be.push(e),Be.length>80&&Be.shift(),xt=[],is="",t=!0,s}return{data:Ot(n),text:no(n)}}finally{t||(M=e)}}function no(r){let e=Ie(r),t=[];for(let n of Se){let i=o=>e[n+o].base,s=o=>Number(i(o).toPrecision(5)),a=Ur.map((o,c)=>["Tay","Ch\xE2n","Vai"][c]+" "+["T\u1EAFt","Tr\xE1i","Ph\u1EA3i","Hai b\xEAn"][+(i("L"+o)>1)+2*+(i("R"+o)>1)]);t.push((n==="M"?"Nam":"N\u1EEF")+" \xB7 C\u1ED5 "+s("neck")+" \xD7 "+s("neckW")+" \xB7 To\xE0n th\xE2n "+s("size")+"\xD7","Cao / r\u1ED9ng / s\xE2u   "+["stature","breadth","bodyDepth"].map(s).join(" \xB7 "),"Th\xE2n tr\xEAn   "+["height","chest","thick"].map(s).join(" \xB7 "),a.join("  /  "))}return t.join(`
`)}function wu(r){let{op:e,k:t,n,side:i}=r;if(e==="prepareAvatar"||e==="previewAvatar")return bu(r);if(e==="alignExtra"){if(!Me||![3097930275,3941857333].includes(r.hash))throw Error("Thi\u1EBFu \u0111i\u1EC3m g\u1EAFn \u0111\u1EA7u ph\u1EE5.");return{data:Ot(lr(Me,gt(r.data),r.hash))}}if(e==="snapshot"){let d=$n(gt(r.data)),p=d.fields,f=r.sex==="F"?"F":"M",m=(v,w="")=>p[f+w+v]?.base??1,g=Object.keys(Hi).filter(v=>Ut.gun.some(([w])=>Math.abs(m(w,v)-1)>1e-5));return{frame:mr(f,m,"","B",g,!!p[f+"headMode"].profile.swapped)}}if(e==="surface"){if(!ye)throw Error("H\xE3y n\u1EA1p t\u1EC7p g\u1ED1c.");let d=gt(r.data),p=xa(ye.source,d);return{data:Ot(p.output),text:p.report}}if(e==="audit"){let d=gt(r.data);return{text:fr(d,r.keep?tn(Tn(),ye,M.mesh):null)+`
`+no(d)}}if(e==="export"){if(!Me)throw Error("C\u1EA7n n\u1EA1p assetindexer.");let d=tn(Tn(),ye,M.mesh);return{data:Ot(d),text:fr(d)}}if(e==="floatReport")return{text:yu(t)};if(e==="glb"){let{g:d}=M,p={};for(let m of Object.values(re))m.sex===d&&!m.aux&&!m.handPos&&(p[m.id]=Y(m.id));let f=Object.fromEntries(Object.entries(M.saved).filter(([m])=>m[0]===d));return{doc:JSON.stringify(Aa(d,Pr(),{version:3,sex:d,values:p,spread:M.spread?.[d]??St(d)?.swapped??!1,shown:M.shown[d],saved:f}))}}let s=ye,a=Qa(M),o=Be.slice(),c=xt.slice(),h=re,l=Me,u=rs;try{let d=!1,p="";if(e==="load")gu(r);else if(e==="undo"&&Be.length)xt.push(a),M=Be.pop();else if(e==="redo"&&xt.length)Be.push(a),M=xt.pop();else if(e==="sex"&&Se.includes(t))M.g=t;else if(e==="tab"&&t!=="aim"&&uu.includes(t)){if(M.tab=t,M.side=i||"B",t==="aim"&&!as(M.g).length)throw Error("Kh\xF4ng t\xECm th\u1EA5y \u0111i\u1EC3m g\u1EAFn tay. H\xE3y n\u1EA1p t\u1EC7p t\u01B0\u01A1ng th\xEDch.")}else if(e==="side")M.side=t;else if(e==="aux")M.extra=t==="extra",M.both=t==="both";else if(e==="visible")for(let f of qe())kt(f).includes(M.side)&&An(f,M.side,n===1);else if(["edit","drag","reset","sync","mode","place","hide","pole","import","restore","aimPole","mesh"].includes(e)){if(d=!0,e==="edit"||e==="drag"){let f=Lr().rows.find(m=>m.id===t);if(!f||f.locked||!Number.isFinite(n))throw Error("Kh\xF4ng th\u1EC3 ch\u1EC9nh th\xF4ng s\u1ED1 n\xE0y.");if(!["aim","float"].includes(M.tab)&&(n<f.lo||n>f.hi))throw Error("Kho\u1EA3ng nh\u1EADp t\u1EEB "+f.lo+" \u0111\u1EBFn "+f.hi+".");du(t,n),e==="drag"&&(p=t)}if(e==="mesh")for(let f of qe()){if(n&&(!Ki(Me,re,f)||M.edits[f+"pitch"]!=null||Y(f+"headMode")!==1||Y(f+"headPole")!==1))throw Error("Ch\u1EBF \u0111\u1ED9 L\u01B0\u1EDBi c\u1EA7n \u0111\u1EA7u tr\xEAn c\u1ED5, g\xF3c chu\u1EA9n v\xE0 \u0110\u1EA7u c\u1ED9t \u0111ang t\u1EAFt.");if(M.mesh[f]!==!!n){let m=nn(f);M.mesh[f]=!!n,Cn(f,m)}}if(e==="restore"&&eo(t,0),e==="reset"&&pu(t==="all"),e==="sync"&&mu(t,n),e==="import"&&_u(r.config),e==="mode"||e==="place"){for(let f of qe())if(e==="place"&&En(f,"")&&(yt(f,1),En(f,"")&&ns(f,"",!1)),e==="mode"&&(yt(f,n),n!==2&&En(f,"")&&ns(f,"",!1)),Ja[t]){e==="place"&&Mt(f)===1&&(M.mesh[f]=!1);let[m,g,v]=Ja[t];Cn(f,{drop:m,front:g,shift:v},e==="place"&&Mt(f)===2)}}if(e==="aimPole"){if(!["pole","shoulderPole"].includes(t)||!zt.includes(i)||![0,1].includes(n))throw Error("Ch\u1ECDn \u0111\xFAng b\xEAn tr\xE1i ho\u1EB7c ph\u1EA3i.");for(let f of qe()){if(!sn(f+i+t))throw Error("Thi\u1EBFu th\xF4ng s\u1ED1 c\u1ED9t trong t\u1EC7p.");Ir(f,i,t,n===1)}}if(e==="pole")for(let f of qe())for(let m of i==="B"?zt:[i||""])Ir(f,m,Qt[M.tab],n===1);if(e==="hide")for(let f of qe())for(let m of ni())!!En(f,m)!=(n===1)&&(M.tab==="head"?(yt(f,n===1?2:M.saved[f+"headMode"]===3?3:1),!n&&En(f,m)&&ns(f,m,!1)):ns(f,m,n===1));(!p||p!==is)&&(Be.push(a),Be.length>80&&Be.shift()),xt=[]}is=p,ja(),M.tab==="gun"&&M.side&&["tab","side","sex"].includes(e)&&An(M.g,M.side,!0);for(let f of Se)M.mesh[f]&&(Y(f+"headMode")!==1||Y(f+"headPole")!==1)&&(M.mesh[f]=!1);return d&&Me&&["import","sync","mode","hide","aimPole","mesh","place"].includes(e)&&tn(Tn(),ye,M.mesh),d&&Me&&!p&&M.mesh[M.g]&&tn(Tn(),ye,M.mesh),{state:Lr(),frame:Pr()}}catch(d){throw ye=s,M=a,Be=o,xt=c,re=h,Me=l,rs=u,is="",d}}function Eu(r){try{return JSON.stringify(wu(JSON.parse(r)))}catch(e){return JSON.stringify({failure:String(e.message||e)})}}return co(Tu);})();

/*
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

fflate 0.8.2 · https://github.com/101arrowz/fflate
MIT License

Copyright (c) 2020 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
of the Software, and to permit persons to whom the Software is furnished to do
so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
