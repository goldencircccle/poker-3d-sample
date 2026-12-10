import{W as Zf,j as mr,k as Jf,l as Gu,B as fc,h as Qf,e as td,P as ed,c as nd,m as id,n as sd,b as rd,i as od,t as ad,g as ld,D as cd,s as hd,d as ud}from"./splash-BdmdQiAa.js";const kl="162",fd=0,dc=1,dd=2,Vu=1,pd=2,fi=3,ni=0,tn=1,Wn=2,Oi=0,Ks=1,ul=2,pc=3,mc=4,md=5,os=100,gd=101,_d=102,gc=103,_c=104,vd=200,xd=201,yd=202,Md=203,fl=204,dl=205,bd=206,Sd=207,Ed=208,Td=209,Ad=210,wd=211,Rd=212,Cd=213,Pd=214,Ld=0,Id=1,Dd=2,Lo=3,Nd=4,Ud=5,Fd=6,Od=7,Wu=0,Bd=1,kd=2,Bi=0,zd=1,Hd=2,Gd=3,Vd=4,Wd=5,Xd=6,$d=7,vc="attached",qd="detached",Xu=300,tr=301,er=302,pl=303,ml=304,Xo=306,ps=1e3,Dn=1001,Io=1002,Ne=1003,gl=1004,Gs=1005,Ze=1006,Ro=1007,ei=1008,ki=1009,Yd=1010,jd=1011,zl=1012,$u=1013,Ui=1014,Xn=1015,Nr=1016,qu=1017,Yu=1018,us=1020,Kd=1021,bn=1023,Zd=1024,Jd=1025,fs=1026,nr=1027,ju=1028,Ku=1029,Qd=1030,Zu=1031,Ju=1033,ia=33776,sa=33777,ra=33778,oa=33779,xc=35840,yc=35841,Mc=35842,bc=35843,Qu=36196,Sc=37492,Ec=37496,Tc=37808,Ac=37809,wc=37810,Rc=37811,Cc=37812,Pc=37813,Lc=37814,Ic=37815,Dc=37816,Nc=37817,Uc=37818,Fc=37819,Oc=37820,Bc=37821,aa=36492,kc=36494,zc=36495,tp=36283,Hc=36284,Gc=36285,Vc=36286,ep=2200,np=2201,ip=2202,Ur=2300,ir=2301,la=2302,Vs=2400,Ws=2401,Do=2402,Hl=2500,sp=2501,rp=0,tf=1,_l=2,op=3200,ap=3201,Gl=0,lp=1,Ni="",_n="srgb",en="srgb-linear",Vl="display-p3",$o="display-p3-linear",No="linear",be="srgb",Uo="rec709",Fo="p3",Es=7680,Wc=519,cp=512,hp=513,up=514,ef=515,fp=516,dp=517,pp=518,mp=519,vl=35044,Xc="300 es",xl=1035,pi=2e3,Oo=2001;class xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $c=1234567;const Ar=Math.PI/180,sr=180/Math.PI;function Fn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[s&255]+ln[s>>8&255]+ln[s>>16&255]+ln[s>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Qe(s,t,e){return Math.max(t,Math.min(e,s))}function Wl(s,t){return(s%t+t)%t}function gp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function _p(s,t,e){return s!==t?(e-s)/(t-s):0}function wr(s,t,e){return(1-e)*s+e*t}function vp(s,t,e,n){return wr(s,t,1-Math.exp(-e*n))}function xp(s,t=1){return t-Math.abs(Wl(s,t*2)-t)}function yp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Mp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function bp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Sp(s,t){return s+Math.random()*(t-s)}function Ep(s){return s*(.5-Math.random())}function Tp(s){s!==void 0&&($c=s);let t=$c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ap(s){return s*Ar}function wp(s){return s*sr}function yl(s){return(s&s-1)===0&&s!==0}function Rp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Bo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Cp(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $n(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function me(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ko={DEG2RAD:Ar,RAD2DEG:sr,generateUUID:Fn,clamp:Qe,euclideanModulo:Wl,mapLinear:gp,inverseLerp:_p,lerp:wr,damp:vp,pingpong:xp,smoothstep:yp,smootherstep:Mp,randInt:bp,randFloat:Sp,randFloatSpread:Ep,seededRandom:Tp,degToRad:Ap,radToDeg:wp,isPowerOfTwo:yl,ceilPowerOfTwo:Rp,floorPowerOfTwo:Bo,setQuaternionFromProperEuler:Cp,normalize:me,denormalize:$n};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,i,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],p=i[3],m=i[6],y=i[1],_=i[4],x=i[7],R=i[2],A=i[5],w=i[8];return r[0]=o*v+a*y+l*R,r[3]=o*p+a*_+l*A,r[6]=o*m+a*x+l*w,r[1]=c*v+h*y+u*R,r[4]=c*p+h*_+u*A,r[7]=c*m+h*x+u*w,r[2]=f*v+d*y+g*R,r[5]=f*p+d*_+g*A,r[8]=f*m+d*x+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ca.makeScale(t,e)),this}rotate(t){return this.premultiply(ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ca=new ee;function nf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pp(){const s=Fr("canvas");return s.style.display="block",s}const qc={};function sf(s){s in qc||(qc[s]=!0,console.warn(s))}const Yc=new ee().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jc=new ee().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qr={[en]:{transfer:No,primaries:Uo,toReference:s=>s,fromReference:s=>s},[_n]:{transfer:be,primaries:Uo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[$o]:{transfer:No,primaries:Fo,toReference:s=>s.applyMatrix3(jc),fromReference:s=>s.applyMatrix3(Yc)},[Vl]:{transfer:be,primaries:Fo,toReference:s=>s.convertSRGBToLinear().applyMatrix3(jc),fromReference:s=>s.applyMatrix3(Yc).convertLinearToSRGB()}},Lp=new Set([en,$o]),ue={enabled:!0,_workingColorSpace:en,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Lp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=qr[t].toReference,i=qr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return qr[s].primaries},getTransfer:function(s){return s===Ni?No:qr[s].transfer}};function Zs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ha(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ts;class rf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=Fr("canvas")),Ts.width=t.width,Ts.height=t.height;const n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Zs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zs(e[n]/255)*255):e[n]=Zs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ip=0;class of{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ua(i[o].image)):r.push(ua(i[o]))}else r=ua(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ua(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?rf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dp=0;class Ve extends xs{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Dn,i=Dn,r=Ze,o=ei,a=bn,l=ki,c=Ve.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Fn(),this.name="",this.source=new of(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ps:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ps:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Xu;Ve.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,i=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(d+1)/2,R=(m+1)/2,A=(h+f)/4,w=(u+v)/4,N=(g+p)/4;return _>x&&_>R?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=A/n,r=w/n):x>R?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=N/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=w/r,i=N/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Np extends xs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);const r=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new of(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends Np{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class af extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Up extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ae{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let p=1-a;const m=l*f+c*d+h*g+u*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const R=Math.sqrt(_),A=Math.atan2(R,m*y);p=Math.sin(p*A)/R,a=Math.sin(a*A)/R}const x=a*y;if(l=l*p+f*x,c=c*p+d*x,h=h*p+g*x,u=u*p+v*x,p===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(t=0,e=0,n=0){S.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fa=new S,Kc=new Ae;class gi{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),jr.subVectors(this.max,gr),As.subVectors(t.a,gr),ws.subVectors(t.b,gr),Rs.subVectors(t.c,gr),Ei.subVectors(ws,As),Ti.subVectors(Rs,ws),qi.subVectors(As,Rs);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-qi.z,qi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,qi.z,0,-qi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-qi.y,qi.x,0];return!da(e,As,ws,Rs,jr)||(e=[1,0,0,0,1,0,0,0,1],!da(e,As,ws,Rs,jr))?!1:(Kr.crossVectors(Ei,Ti),e=[Kr.x,Kr.y,Kr.z],da(e,As,ws,Rs,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const oi=[new S,new S,new S,new S,new S,new S,new S,new S],zn=new S,Yr=new gi,As=new S,ws=new S,Rs=new S,Ei=new S,Ti=new S,qi=new S,gr=new S,jr=new S,Kr=new S,Yi=new S;function da(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Yi.fromArray(s,r);const a=i.x*Math.abs(Yi.x)+i.y*Math.abs(Yi.y)+i.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Fp=new gi,_r=new S,pa=new S;class ii{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);const e=_r.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(_r,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(pa)),this.expandByPoint(_r.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new S,ma=new S,Zr=new S,Ai=new S,ga=new S,Jr=new S,_a=new S;class Wr{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ma.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(ma);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Zr),a=Ai.dot(this.direction),l=-Ai.dot(Zr),c=Ai.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ma).addScaledVector(Zr,f),d}intersectSphere(t,e){ai.subVectors(t.center,this.origin);const n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,i,r){ga.subVectors(e,t),Jr.subVectors(n,t),_a.crossVectors(ga,Jr);let o=this.direction.dot(_a),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);const l=a*this.direction.dot(Jr.crossVectors(Ai,Jr));if(l<0)return null;const c=a*this.direction.dot(ga.cross(Ai));if(c<0||l+c>o)return null;const h=-a*Ai.dot(_a);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,g,v,p){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,v,p)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Bp)}lookAt(t,e,n){const i=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),wi.crossVectors(n,Tn),wi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),wi.crossVectors(n,Tn)),wi.normalize(),Qr.crossVectors(Tn,wi),i[0]=wi.x,i[4]=Qr.x,i[8]=Tn.x,i[1]=wi.y,i[5]=Qr.y,i[9]=Tn.y,i[2]=wi.z,i[6]=Qr.z,i[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],_=n[7],x=n[11],R=n[15],A=i[0],w=i[4],N=i[8],O=i[12],M=i[1],E=i[5],X=i[9],F=i[13],C=i[2],k=i[6],D=i[10],G=i[14],W=i[3],$=i[7],it=i[11],st=i[15];return r[0]=o*A+a*M+l*C+c*W,r[4]=o*w+a*E+l*k+c*$,r[8]=o*N+a*X+l*D+c*it,r[12]=o*O+a*F+l*G+c*st,r[1]=h*A+u*M+f*C+d*W,r[5]=h*w+u*E+f*k+d*$,r[9]=h*N+u*X+f*D+d*it,r[13]=h*O+u*F+f*G+d*st,r[2]=g*A+v*M+p*C+m*W,r[6]=g*w+v*E+p*k+m*$,r[10]=g*N+v*X+p*D+m*it,r[14]=g*O+v*F+p*G+m*st,r[3]=y*A+_*M+x*C+R*W,r[7]=y*w+_*E+x*k+R*$,r[11]=y*N+_*X+x*D+R*it,r[15]=y*O+_*F+x*G+R*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+v*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+p*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],y=u*p*c-v*f*c+v*l*d-a*p*d-u*l*m+a*f*m,_=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,x=h*v*c-g*u*c+g*a*d-o*v*d-h*a*m+o*u*m,R=g*u*l-h*v*l-g*a*f+o*v*f+h*a*p-o*u*p,A=e*y+n*_+i*x+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=y*w,t[1]=(v*f*r-u*p*r-v*i*d+n*p*d+u*i*m-n*f*m)*w,t[2]=(a*p*r-v*l*r+v*i*c-n*p*c-a*i*m+n*l*m)*w,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*w,t[4]=_*w,t[5]=(h*p*r-g*f*r+g*i*d-e*p*d-h*i*m+e*f*m)*w,t[6]=(g*l*r-o*p*r-g*i*c+e*p*c+o*i*m-e*l*m)*w,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*w,t[8]=x*w,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*m-e*u*m)*w,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*w,t[12]=R*w,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*p+e*u*p)*w,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*p-e*a*p)*w,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,v=o*h,p=o*u,m=a*u,y=l*c,_=l*h,x=l*u,R=n.x,A=n.y,w=n.z;return i[0]=(1-(v+m))*R,i[1]=(d+x)*R,i[2]=(g-_)*R,i[3]=0,i[4]=(d-x)*A,i[5]=(1-(f+m))*A,i[6]=(p+y)*A,i[7]=0,i[8]=(g+_)*w,i[9]=(p-y)*w,i[10]=(1-(f+v))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Cs.set(i[0],i[1],i[2]).length();const o=Cs.set(i[4],i[5],i[6]).length(),a=Cs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Hn.copy(this);const c=1/r,h=1/o,u=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=pi){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(a===pi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Oo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=pi){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*c,d=(n+i)*h;let g,v;if(a===pi)g=(o+r)*u,v=-2*u;else if(a===Oo)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Cs=new S,Hn=new Kt,Op=new S(0,0,0),Bp=new S(1,1,1),wi=new S,Qr=new S,Tn=new S,Zc=new Kt,Jc=new Ae;class On{constructor(t=0,e=0,n=0,i=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Xl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kp=0;const Qc=new S,Ps=new Ae,li=new Kt,to=new S,vr=new S,zp=new S,Hp=new Ae,th=new S(1,0,0),eh=new S(0,1,0),nh=new S(0,0,1),Gp={type:"added"},Vp={type:"removed"},va={type:"childadded",child:null},xa={type:"childremoved",child:null};class Se extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new S,e=new On,n=new Ae,i=new S(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ee}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(nh,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?to.copy(t):to.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(vr,to,this.up):li.lookAt(to,vr,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),Ps.setFromRotationMatrix(li),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Gp),va.child=t,this.dispatchEvent(va),va.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),xa.child=t,this.dispatchEvent(xa),xa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Se.DEFAULT_UP=new S(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new S,ci=new S,ya=new S,hi=new S,Ls=new S,Is=new S,ih=new S,Ma=new S,ba=new S,Sa=new S;class ti{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gn.subVectors(t,e),i.cross(Gn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Gn.subVectors(i,e),ci.subVectors(n,e),ya.subVectors(t,e);const o=Gn.dot(Gn),a=Gn.dot(ci),l=Gn.dot(ya),c=ci.dot(ci),h=ci.dot(ya),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static isFrontFacing(t,e,n,i){return Gn.subVectors(n,e),ci.subVectors(t,e),Gn.cross(ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Gn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return ti.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Ls.subVectors(i,n),Is.subVectors(r,n),Ma.subVectors(t,n);const l=Ls.dot(Ma),c=Is.dot(Ma);if(l<=0&&c<=0)return e.copy(n);ba.subVectors(t,i);const h=Ls.dot(ba),u=Is.dot(ba);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ls,o);Sa.subVectors(t,r);const d=Ls.dot(Sa),g=Is.dot(Sa);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Is,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return ih.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(ih,a);const m=1/(p+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Ls,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Ea(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=Wl(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ea(o,r,t+1/3),this.g=Ea(o,r,t),this.b=Ea(o,r,t-1/3)}return ue.toWorkingColorSpace(this,i),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){const n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}copyLinearToSRGB(t){return this.r=ha(t.r),this.g=ha(t.g),this.b=ha(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ue.fromWorkingColorSpace(cn.copy(this),t),Math.round(Qe(cn.r*255,0,255))*65536+Math.round(Qe(cn.g*255,0,255))*256+Math.round(Qe(cn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(cn.copy(this),e);const n=cn.r,i=cn.g,r=cn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=_n){ue.fromWorkingColorSpace(cn.copy(this),t);const e=cn.r,n=cn.g,i=cn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(eo);const n=wr(Ri.h,eo.h,e),i=wr(Ri.s,eo.s,e),r=wr(Ri.l,eo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Vt;Vt.NAMES=lf;let Wp=0;class qn extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=Ks,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=dl,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fl&&(n.blendSrc=this.blendSrc),this.blendDst!==dl&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Je extends qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new S,no=new ht;class Oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return sf("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}}class $l extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class cf extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xp=0;const Pn=new Kt,Ta=new Se,Ds=new S,An=new gi,xr=new gi,qe=new S;class ke extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nf(t)?cf:$l)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Ta.lookAt(t),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new le(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(An.min,xr.min),An.expandByPoint(qe),qe.addVectors(An.max,xr.max),An.expandByPoint(qe)):(An.expandByPoint(xr.min),An.expandByPoint(xr.max))}An.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),qe.add(Ds)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new S,l[N]=new S;const c=new S,h=new S,u=new S,f=new ht,d=new ht,g=new ht,v=new S,p=new S;function m(N,O,M){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,O),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,N),d.fromBufferAttribute(r,O),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[N].add(v),a[O].add(v),a[M].add(v),l[N].add(p),l[O].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let N=0,O=y.length;N<O;++N){const M=y[N],E=M.start,X=M.count;for(let F=E,C=E+X;F<C;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const _=new S,x=new S,R=new S,A=new S;function w(N){R.fromBufferAttribute(i,N),A.copy(R);const O=a[N];_.copy(O),_.sub(R.multiplyScalar(R.dot(O))).normalize(),x.crossVectors(A,O);const E=x.dot(l[N])<0?-1:1;o.setXYZW(N,_.x,_.y,_.z,E)}for(let N=0,O=y.length;N<O;++N){const M=y[N],E=M.start,X=M.count;for(let F=E,C=E+X;F<C;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new S,r=new S,o=new S,a=new S,l=new S,c=new S,h=new S,u=new S;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Oe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sh=new Kt,ji=new Wr,io=new ii,rh=new S,Ns=new S,Us=new S,Fs=new S,Aa=new S,so=new S,ro=new ht,oo=new ht,ao=new ht,oh=new S,ah=new S,lh=new S,lo=new S,co=new S;class Ft extends Se{constructor(t=new ke,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){so.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Aa.fromBufferAttribute(u,t),o?so.addScaledVector(Aa,h):so.addScaledVector(Aa.sub(e),h))}e.add(so)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(io.containsPoint(ji.origin)===!1&&(ji.intersectSphere(io,rh)===null||ji.origin.distanceToSquared(rh)>(t.far-t.near)**2))&&(sh.copy(r).invert(),ji.copy(t.ray).applyMatrix4(sh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,R=_;x<R;x+=3){const A=a.getX(x),w=a.getX(x+1),N=a.getX(x+2);i=ho(this,m,t,n,c,h,u,A,w,N),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const y=a.getX(p),_=a.getX(p+1),x=a.getX(p+2);i=ho(this,o,t,n,c,h,u,y,_,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,R=_;x<R;x+=3){const A=x,w=x+1,N=x+2;i=ho(this,m,t,n,c,h,u,A,w,N),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const y=p,_=p+1,x=p+2;i=ho(this,o,t,n,c,h,u,y,_,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function $p(s,t,e,n,i,r,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ni,a),l===null)return null;co.copy(a),co.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:s}}function ho(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ns),s.getVertexPosition(l,Us),s.getVertexPosition(c,Fs);const h=$p(s,t,e,n,Ns,Us,Fs,lo);if(h){i&&(ro.fromBufferAttribute(i,a),oo.fromBufferAttribute(i,l),ao.fromBufferAttribute(i,c),h.uv=ti.getInterpolation(lo,Ns,Us,Fs,ro,oo,ao,new ht)),r&&(ro.fromBufferAttribute(r,a),oo.fromBufferAttribute(r,l),ao.fromBufferAttribute(r,c),h.uv1=ti.getInterpolation(lo,Ns,Us,Fs,ro,oo,ao,new ht)),o&&(oh.fromBufferAttribute(o,a),ah.fromBufferAttribute(o,l),lh.fromBufferAttribute(o,c),h.normal=ti.getInterpolation(lo,Ns,Us,Fs,oh,ah,lh,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new S,materialIndex:0};ti.getNormal(Ns,Us,Fs,u.normal),h.face=u}return h}class xn extends ke{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(v,p,m,y,_,x,R,A,w,N,O){const M=x/w,E=R/N,X=x/2,F=R/2,C=A/2,k=w+1,D=N+1;let G=0,W=0;const $=new S;for(let it=0;it<D;it++){const st=it*E-F;for(let Z=0;Z<k;Z++){const ut=Z*M-X;$[v]=ut*y,$[p]=st*_,$[m]=C,c.push($.x,$.y,$.z),$[v]=0,$[p]=0,$[m]=A>0?1:-1,h.push($.x,$.y,$.z),u.push(Z/w),u.push(1-it/N),G+=1}}for(let it=0;it<N;it++)for(let st=0;st<w;st++){const Z=f+st+k*it,ut=f+st+k*(it+1),B=f+(st+1)+k*(it+1),et=f+(st+1)+k*it;l.push(Z,ut,et),l.push(ut,B,et),W+=6}a.addGroup(d,W,O),d+=W,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rr(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function gn(s){const t={};for(let e=0;e<s.length;e++){const n=rr(s[e]);for(const i in n)t[i]=n[i]}return t}function qp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function hf(s){return s.getRenderTarget()===null?s.outputColorSpace:ue.workingColorSpace}const Yp={clone:rr,merge:gn};var jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class uf extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new S,ch=new ht,hh=new ht;class vn extends uf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,ch,hh),e.subVectors(hh,ch)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Os=-90,Bs=1;class Zp extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new vn(Os,Bs,t,e);i.layers=this.layers,this.add(i);const r=new vn(Os,Bs,t,e);r.layers=this.layers,this.add(r);const o=new vn(Os,Bs,t,e);o.layers=this.layers,this.add(o);const a=new vn(Os,Bs,t,e);a.layers=this.layers,this.add(a);const l=new vn(Os,Bs,t,e);l.layers=this.layers,this.add(l);const c=new vn(Os,Bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ff extends Ve{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:tr,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jp extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ff(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new xn(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Oi});r.uniforms.tEquirect.value=e;const o=new Ft(i,r),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=Ze),new Zp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const wa=new S,Qp=new S,tm=new ee;class ss{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=wa.subVectors(n,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||tm.getNormalMatrix(t),i=this.coplanarPoint(wa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new ii,uo=new S;class ql{constructor(t=new ss,e=new ss,n=new ss,i=new ss,r=new ss,o=new ss){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],v=i[10],p=i[11],m=i[12],y=i[13],_=i[14],x=i[15];if(n[0].setComponents(l-r,f-c,p-d,x-m).normalize(),n[1].setComponents(l+r,f+c,p+d,x+m).normalize(),n[2].setComponents(l+o,f+h,p+g,x+y).normalize(),n[3].setComponents(l-o,f-h,p-g,x-y).normalize(),n[4].setComponents(l-a,f-u,p-v,x-_).normalize(),e===pi)n[5].setComponents(l+a,f+u,p+v,x+_).normalize();else if(e===Oo)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(uo.x=i.normal.x>0?t.max.x:t.min.x,uo.y=i.normal.y>0?t.max.y:t.min.y,uo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function df(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function em(s,t){const e=t.isWebGL2,n=new WeakMap;function i(c,h){const u=c.array,f=c.usage,d=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,f),c.onUploadCallback();let v;if(u instanceof Float32Array)v=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=s.SHORT;else if(u instanceof Uint32Array)v=s.UNSIGNED_INT;else if(u instanceof Int32Array)v=s.INT;else if(u instanceof Int8Array)v=s.BYTE;else if(u instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){const f=h.array,d=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),d.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let v=0,p=g.length;v<p;v++){const m=g[v];e?s.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):s.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(e?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}class Sn extends ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const y=m*f-o;for(let _=0;_<c;_++){const x=_*u-r;g.push(x,-y,0),v.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const _=y+c*m,x=y+c*(m+1),R=y+1+c*(m+1),A=y+1+c*m;d.push(_,x,A),d.push(x,R,A)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.width,t.height,t.widthSegments,t.heightSegments)}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Tm=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,n0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,l0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,v0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
	#endif
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,Eg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Ug=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:fm,beginnormal_vertex:dm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:xm,clipping_planes_vertex:ym,color_fragment:Mm,color_pars_fragment:bm,color_pars_vertex:Sm,color_vertex:Em,common:Tm,cube_uv_reflection_fragment:Am,defaultnormal_vertex:wm,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Lm,colorspace_fragment:Im,colorspace_pars_fragment:Dm,envmap_fragment:Nm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:jm,envmap_vertex:Bm,fog_vertex:km,fog_pars_vertex:zm,fog_fragment:Hm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Vm,lightmap_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:$m,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:Km,lights_toon_pars_fragment:Zm,lights_phong_fragment:Jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:f0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:_0,morphtarget_pars_vertex:v0,morphtarget_vertex:x0,normal_fragment_begin:y0,normal_fragment_maps:M0,normal_pars_fragment:b0,normal_pars_vertex:S0,normal_vertex:E0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:I0,project_vertex:D0,dithering_fragment:N0,dithering_pars_fragment:U0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:k0,shadowmap_vertex:z0,shadowmask_pars_fragment:H0,skinbase_vertex:G0,skinning_pars_vertex:V0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:$0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:j0,transmission_fragment:K0,transmission_pars_fragment:Z0,uv_pars_fragment:J0,uv_pars_vertex:Q0,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:og,cube_frag:ag,depth_vert:lg,depth_frag:cg,distanceRGBA_vert:hg,distanceRGBA_frag:ug,equirect_vert:fg,equirect_frag:dg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:_g,meshlambert_vert:vg,meshlambert_frag:xg,meshmatcap_vert:yg,meshmatcap_frag:Mg,meshnormal_vert:bg,meshnormal_frag:Sg,meshphong_vert:Eg,meshphong_frag:Tg,meshphysical_vert:Ag,meshphysical_frag:wg,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Pg,points_frag:Lg,shadow_vert:Ig,shadow_frag:Dg,sprite_vert:Ng,sprite_frag:Ug},xt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Qn={basic:{uniforms:gn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:gn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:gn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:gn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:gn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:gn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:gn([xt.points,xt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:gn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:gn([xt.common,xt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:gn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:gn([xt.sprite,xt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:gn([xt.common,xt.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:gn([xt.lights,xt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Qn.physical={uniforms:gn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const fo={r:0,b:0,g:0},Zi=new On,Fg=new Kt;function Og(s,t,e,n,i,r,o){const a=new Vt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(p,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?v(a,l):_&&_.isColor&&(v(_,1),y=!0);const x=s.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Xo)?(h===void 0&&(h=new Ft(new xn(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:rr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Zi.copy(m.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(Zi)),h.material.toneMapped=ue.getTransfer(_.colorSpace)!==be,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ft(new Sn(2,2),new Yn({name:"BackgroundMaterial",uniforms:rr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ue.getTransfer(_.colorSpace)!==be,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function v(p,m){p.getRGB(fo,hf(s)),n.buffers.color.setClear(fo.r,fo.g,fo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,v(a,l)},render:g}}function Bg(s,t,e,n){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null);let c=l,h=!1;function u(C,k,D,G,W){let $=!1;if(o){const it=v(G,D,k);c!==it&&(c=it,d(c.object)),$=m(C,G,D,W),$&&y(C,G,D,W)}else{const it=k.wireframe===!0;(c.geometry!==G.id||c.program!==D.id||c.wireframe!==it)&&(c.geometry=G.id,c.program=D.id,c.wireframe=it,$=!0)}W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,N(C,k,D,G),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(C){return n.isWebGL2?s.bindVertexArray(C):r.bindVertexArrayOES(C)}function g(C){return n.isWebGL2?s.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function v(C,k,D){const G=D.wireframe===!0;let W=a[C.id];W===void 0&&(W={},a[C.id]=W);let $=W[k.id];$===void 0&&($={},W[k.id]=$);let it=$[G];return it===void 0&&(it=p(f()),$[G]=it),it}function p(C){const k=[],D=[],G=[];for(let W=0;W<i;W++)k[W]=0,D[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:G,object:C,attributes:{},index:null}}function m(C,k,D,G){const W=c.attributes,$=k.attributes;let it=0;const st=D.getAttributes();for(const Z in st)if(st[Z].location>=0){const B=W[Z];let et=$[Z];if(et===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(et=C.instanceColor)),B===void 0||B.attribute!==et||et&&B.data!==et.data)return!0;it++}return c.attributesNum!==it||c.index!==G}function y(C,k,D,G){const W={},$=k.attributes;let it=0;const st=D.getAttributes();for(const Z in st)if(st[Z].location>=0){let B=$[Z];B===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(B=C.instanceColor));const et={};et.attribute=B,B&&B.data&&(et.data=B.data),W[Z]=et,it++}c.attributes=W,c.attributesNum=it,c.index=G}function _(){const C=c.newAttributes;for(let k=0,D=C.length;k<D;k++)C[k]=0}function x(C){R(C,0)}function R(C,k){const D=c.newAttributes,G=c.enabledAttributes,W=c.attributeDivisors;D[C]=1,G[C]===0&&(s.enableVertexAttribArray(C),G[C]=1),W[C]!==k&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,k),W[C]=k)}function A(){const C=c.newAttributes,k=c.enabledAttributes;for(let D=0,G=k.length;D<G;D++)k[D]!==C[D]&&(s.disableVertexAttribArray(D),k[D]=0)}function w(C,k,D,G,W,$,it){it===!0?s.vertexAttribIPointer(C,k,D,W,$):s.vertexAttribPointer(C,k,D,G,W,$)}function N(C,k,D,G){if(n.isWebGL2===!1&&(C.isInstancedMesh||G.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();const W=G.attributes,$=D.getAttributes(),it=k.defaultAttributeValues;for(const st in $){const Z=$[st];if(Z.location>=0){let ut=W[st];if(ut===void 0&&(st==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),st==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor)),ut!==void 0){const B=ut.normalized,et=ut.itemSize,Q=e.get(ut);if(Q===void 0)continue;const wt=Q.buffer,At=Q.type,_t=Q.bytesPerElement,Gt=n.isWebGL2===!0&&(At===s.INT||At===s.UNSIGNED_INT||ut.gpuType===$u);if(ut.isInterleavedBufferAttribute){const It=ut.data,I=It.stride,ct=ut.offset;if(It.isInstancedInterleavedBuffer){for(let tt=0;tt<Z.locationSize;tt++)R(Z.location+tt,It.meshPerAttribute);C.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let tt=0;tt<Z.locationSize;tt++)x(Z.location+tt);s.bindBuffer(s.ARRAY_BUFFER,wt);for(let tt=0;tt<Z.locationSize;tt++)w(Z.location+tt,et/Z.locationSize,At,B,I*_t,(ct+et/Z.locationSize*tt)*_t,Gt)}else{if(ut.isInstancedBufferAttribute){for(let It=0;It<Z.locationSize;It++)R(Z.location+It,ut.meshPerAttribute);C.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let It=0;It<Z.locationSize;It++)x(Z.location+It);s.bindBuffer(s.ARRAY_BUFFER,wt);for(let It=0;It<Z.locationSize;It++)w(Z.location+It,et/Z.locationSize,At,B,et*_t,et/Z.locationSize*It*_t,Gt)}}else if(it!==void 0){const B=it[st];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(Z.location,B);break;case 3:s.vertexAttrib3fv(Z.location,B);break;case 4:s.vertexAttrib4fv(Z.location,B);break;default:s.vertexAttrib1fv(Z.location,B)}}}}A()}function O(){X();for(const C in a){const k=a[C];for(const D in k){const G=k[D];for(const W in G)g(G[W].object),delete G[W];delete k[D]}delete a[C]}}function M(C){if(a[C.id]===void 0)return;const k=a[C.id];for(const D in k){const G=k[D];for(const W in G)g(G[W].object),delete G[W];delete k[D]}delete a[C.id]}function E(C){for(const k in a){const D=a[k];if(D[C.id]===void 0)continue;const G=D[C.id];for(const W in G)g(G[W].object),delete G[W];delete D[C.id]}}function X(){F(),h=!0,c!==l&&(c=l,d(c.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:X,resetDefaultState:F,dispose:O,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:x,disableUnusedAttributes:A}}function kg(s,t,e,n){const i=n.isWebGL2;let r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(i)d=s,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function zg(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,x=o||t.has("OES_texture_float"),R=_&&x,A=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:x,floatVertexTextures:R,maxSamples:A}}function Hg(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ss,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{const y=r?0:n,_=y*4;let x=m.clippingState||null;l.value=x,x=h(g,f,_,d);for(let R=0;R!==_;++R)x[R]=e[R];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Gg(s){let t=new WeakMap;function e(o,a){return a===pl?o.mapping=tr:a===ml&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===pl||a===ml)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Jp(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class qo extends uf{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Xs=4,uh=[.125,.215,.35,.446,.526,.582],as=20,Ra=new qo,fh=new Vt;let Ca=null,Pa=0,La=0;const rs=(1+Math.sqrt(5))/2,ks=1/rs,dh=[new S(1,1,1),new S(-1,1,1),new S(1,1,-1),new S(-1,1,-1),new S(0,rs,ks),new S(0,rs,-ks),new S(ks,0,rs),new S(-ks,0,rs),new S(rs,ks,0),new S(-rs,ks,0)];class ph{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ca,Pa,La),t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:Nr,format:bn,colorSpace:en,depthBuffer:!1},i=mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vg(r)),this._blurMaterial=Wg(r,t,e)}return i}_compileMaterial(t){const e=new Ft(this._lodPlanes[0],t);this._renderer.compile(e,Ra)}_sceneToCubeUV(t,e,n,i){const a=new vn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(fh),h.toneMapping=Bi,h.autoClear=!1;const d=new Je({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new Ft(new xn,d);let v=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,v=!0):(d.color.copy(fh),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const _=this._cubeSize;po(i,y*_,m>2?_:0,_,_),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===tr||t.mapping===er;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;po(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ra)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=dh[(i-1)%dh.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ft(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*as-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):as;p>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${as}`);const m=[];let y=0;for(let w=0;w<as;++w){const N=w/v,O=Math.exp(-N*N/2);m.push(O),w===0?y+=O:w<p&&(y+=2*O)}for(let w=0;w<m.length;w++)m[w]=m[w]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;const x=this._sizeLods[i],R=3*x*(i>_-Xs?i-_+Xs:0),A=4*(this._cubeSize-x);po(e,R,A,3*x,2*x),l.setRenderTarget(e),l.render(u,Ra)}}function Vg(s){const t=[],e=[],n=[];let i=s;const r=s-Xs+1+uh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Xs?l=uh[o-s+Xs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,y=new Float32Array(v*g*d),_=new Float32Array(p*g*d),x=new Float32Array(m*g*d);for(let A=0;A<d;A++){const w=A%3*2/3-1,N=A>2?0:-1,O=[w,N,0,w+2/3,N,0,w+2/3,N+1,0,w,N,0,w+2/3,N+1,0,w,N+1,0];y.set(O,v*g*A),_.set(f,p*g*A);const M=[A,A,A,A,A,A];x.set(M,m*g*A)}const R=new ke;R.setAttribute("position",new Oe(y,v)),R.setAttribute("uv",new Oe(_,p)),R.setAttribute("faceIndex",new Oe(x,m)),t.push(R),i>Xs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mh(s,t,e){const n=new Hi(s,t,e);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Wg(s,t,e){const n=new Float32Array(as),i=new S(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function gh(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function _h(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Yl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===pl||l===ml,h=l===tr||l===er;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new ph(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{const u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new ph(s));const f=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $g(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function qg(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],s.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){const R=y[_+0],A=y[_+1],w=y[_+2];f.push(R,A,A,w,w,R)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const R=_+0,A=_+1,w=_+2;f.push(R,A,A,w,w,R)}}else return;const p=new(nf(f)?cf:$l)(f,1);p.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Yg(s,t,e,n){const i=n.isWebGL2;let r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,g){s.drawElements(r,g,a,d*l),e.update(g,r,1)}function u(d,g,v){if(v===0)return;let p,m;if(i)p=s,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,d*l,v),e.update(g,r,v)}function f(d,g,v){if(v===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<v;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,d,0,v);let m=0;for(let y=0;y<v;y++)m+=g[y];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function jg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Kg(s,t){return s[0]-t[0]}function Zg(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Jg(s,t,e){const n={},i=new Float32Array(8),r=new WeakMap,o=new ve,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){const f=c.morphTargetInfluences;if(t.isWebGL2===!0){const d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0;let v=r.get(h);if(v===void 0||v.count!==g){let X=function(){M.dispose(),r.delete(h),h.removeEventListener("dispose",X)};v!==void 0&&v.texture.dispose();const p=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],R=h.morphAttributes.color||[];let A=0;p===!0&&(A=1),m===!0&&(A=2),y===!0&&(A=3);let w=h.attributes.position.count*A,N=1;w>t.maxTextureSize&&(N=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const O=new Float32Array(w*N*4*g),M=new af(O,w,N,g);M.type=Xn,M.needsUpdate=!0;const E=A*4;for(let F=0;F<g;F++){const C=_[F],k=x[F],D=R[F],G=w*N*4*F;for(let W=0;W<C.count;W++){const $=W*E;p===!0&&(o.fromBufferAttribute(C,W),O[G+$+0]=o.x,O[G+$+1]=o.y,O[G+$+2]=o.z,O[G+$+3]=0),m===!0&&(o.fromBufferAttribute(k,W),O[G+$+4]=o.x,O[G+$+5]=o.y,O[G+$+6]=o.z,O[G+$+7]=0),y===!0&&(o.fromBufferAttribute(D,W),O[G+$+8]=o.x,O[G+$+9]=o.y,O[G+$+10]=o.z,O[G+$+11]=D.itemSize===4?o.w:1)}}v={count:g,texture:M,size:new ht(w,N)},r.set(h,v),h.addEventListener("dispose",X)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",c.morphTexture,e);else{let p=0;for(let y=0;y<f.length;y++)p+=f[y];const m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",m),u.getUniforms().setValue(s,"morphTargetInfluences",f)}u.getUniforms().setValue(s,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{const d=f===void 0?0:f.length;let g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let _=0;_<d;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<d;_++){const x=g[_];x[0]=_,x[1]=f[_]}g.sort(Zg);for(let _=0;_<8;_++)_<d&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Kg);const v=h.morphAttributes.position,p=h.morphAttributes.normal;let m=0;for(let _=0;_<8;_++){const x=a[_],R=x[0],A=x[1];R!==Number.MAX_SAFE_INTEGER&&A?(v&&h.getAttribute("morphTarget"+_)!==v[R]&&h.setAttribute("morphTarget"+_,v[R]),p&&h.getAttribute("morphNormal"+_)!==p[R]&&h.setAttribute("morphNormal"+_,p[R]),i[_]=A,m+=A):(v&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),i[_]=0)}const y=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Qg(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class pf extends Ve{constructor(t,e,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:fs,h!==fs&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fs&&(n=Ui),n===void 0&&h===nr&&(n=us),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ne,this.minFilter=l!==void 0?l:Ne,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const mf=new Ve,gf=new pf(1,1);gf.compareFunction=ef;const _f=new af,vf=new Up,xf=new ff,vh=[],xh=[],yh=new Float32Array(16),Mh=new Float32Array(9),bh=new Float32Array(4);function cr(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=vh[i];if(r===void 0&&(r=new Float32Array(i),vh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function We(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Yo(s,t){let e=xh[t];e===void 0&&(e=new Int32Array(t),xh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function t_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function e_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2fv(this.addr,t),Xe(e,t)}}function n_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;s.uniform3fv(this.addr,t),Xe(e,t)}}function i_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4fv(this.addr,t),Xe(e,t)}}function s_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;bh.set(n),s.uniformMatrix2fv(this.addr,!1,bh),Xe(e,n)}}function r_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Mh.set(n),s.uniformMatrix3fv(this.addr,!1,Mh),Xe(e,n)}}function o_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;yh.set(n),s.uniformMatrix4fv(this.addr,!1,yh),Xe(e,n)}}function a_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function l_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2iv(this.addr,t),Xe(e,t)}}function c_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3iv(this.addr,t),Xe(e,t)}}function h_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4iv(this.addr,t),Xe(e,t)}}function u_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function f_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2uiv(this.addr,t),Xe(e,t)}}function d_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3uiv(this.addr,t),Xe(e,t)}}function p_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4uiv(this.addr,t),Xe(e,t)}}function m_(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);const r=this.type===s.SAMPLER_2D_SHADOW?gf:mf;e.setTexture2D(t||r,i)}function g_(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vf,i)}function __(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xf,i)}function v_(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_f,i)}function x_(s){switch(s){case 5126:return t_;case 35664:return e_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return v_}}function y_(s,t){s.uniform1fv(this.addr,t)}function M_(s,t){const e=cr(t,this.size,2);s.uniform2fv(this.addr,e)}function b_(s,t){const e=cr(t,this.size,3);s.uniform3fv(this.addr,e)}function S_(s,t){const e=cr(t,this.size,4);s.uniform4fv(this.addr,e)}function E_(s,t){const e=cr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function T_(s,t){const e=cr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function A_(s,t){const e=cr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function w_(s,t){s.uniform1iv(this.addr,t)}function R_(s,t){s.uniform2iv(this.addr,t)}function C_(s,t){s.uniform3iv(this.addr,t)}function P_(s,t){s.uniform4iv(this.addr,t)}function L_(s,t){s.uniform1uiv(this.addr,t)}function I_(s,t){s.uniform2uiv(this.addr,t)}function D_(s,t){s.uniform3uiv(this.addr,t)}function N_(s,t){s.uniform4uiv(this.addr,t)}function U_(s,t,e){const n=this.cache,i=t.length,r=Yo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||mf,r[o])}function F_(s,t,e){const n=this.cache,i=t.length,r=Yo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||vf,r[o])}function O_(s,t,e){const n=this.cache,i=t.length,r=Yo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||xf,r[o])}function B_(s,t,e){const n=this.cache,i=t.length,r=Yo(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||_f,r[o])}function k_(s){switch(s){case 5126:return y_;case 35664:return M_;case 35665:return b_;case 35666:return S_;case 35674:return E_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return w_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return I_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}class z_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}}class H_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k_(e.type)}}class G_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Ia=/(\w+)(\])?(\[|\.)?/g;function Sh(s,t){s.seq.push(t),s.map[t.id]=t}function V_(s,t,e){const n=s.name,i=n.length;for(Ia.lastIndex=0;;){const r=Ia.exec(n),o=Ia.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Sh(e,c===void 0?new z_(a,s,t):new H_(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new G_(a),Sh(e,u)),e=u}}}class Co{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);V_(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Eh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const W_=37297;let X_=0;function $_(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function q_(s){const t=ue.getPrimaries(ue.workingColorSpace),e=ue.getPrimaries(s);let n;switch(t===e?n="":t===Fo&&e===Uo?n="LinearDisplayP3ToLinearSRGB":t===Uo&&e===Fo&&(n="LinearSRGBToLinearDisplayP3"),s){case en:case $o:return[n,"LinearTransferOETF"];case _n:case Vl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Th(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+$_(s.getShaderSource(t),o)}else return i}function Y_(s,t){const e=q_(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function j_(s,t){let e;switch(t){case zd:e="Linear";break;case Hd:e="Reinhard";break;case Gd:e="OptimizedCineon";break;case Vd:e="ACESFilmic";break;case Xd:e="AgX";break;case $d:e="Neutral";break;case Wd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function K_(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter($s).join(`
`)}function Z_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function J_(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Q_(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function $s(s){return s!==""}function Ah(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(s){return s.replace(tv,nv)}const ev=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function nv(s,t){let e=te[t];if(e===void 0){const n=ev.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ml(e)}const iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(s){return s.replace(iv,sv)}function sv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ch(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	`;return s.isWebGL2&&(t+=`precision ${s.precision} sampler3D;
		precision ${s.precision} sampler2DArray;
		precision ${s.precision} sampler2DShadow;
		precision ${s.precision} samplerCubeShadow;
		precision ${s.precision} sampler2DArrayShadow;
		precision ${s.precision} isampler2D;
		precision ${s.precision} isampler3D;
		precision ${s.precision} isamplerCube;
		precision ${s.precision} isampler2DArray;
		precision ${s.precision} usampler2D;
		precision ${s.precision} usampler3D;
		precision ${s.precision} usamplerCube;
		precision ${s.precision} usampler2DArray;
		`),s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function rv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Vu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===pd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function ov(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function av(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===er&&(t="ENVMAP_MODE_REFRACTION"),t}function lv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wu:t="ENVMAP_BLENDING_MULTIPLY";break;case Bd:t="ENVMAP_BLENDING_MIX";break;case kd:t="ENVMAP_BLENDING_ADD";break}return t}function cv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hv(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=rv(e),c=ov(e),h=av(e),u=lv(e),f=cv(e),d=e.isWebGL2?"":K_(e),g=Z_(e),v=J_(r),p=i.createProgram();let m,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($s).join(`
`),m.length>0&&(m+=`
`),y=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($s).join(`
`),y.length>0&&(y+=`
`)):(m=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),y=[d,Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?te.tonemapping_pars_fragment:"",e.toneMapping!==Bi?j_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Y_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),o=Ml(o),o=Ah(o,e),o=wh(o,e),a=Ml(a),a=Ah(a,e),a=wh(a,e),o=Rh(o),a=Rh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const x=_+m+o,R=_+y+a,A=Eh(i,i.VERTEX_SHADER,x),w=Eh(i,i.FRAGMENT_SHADER,R);i.attachShader(p,A),i.attachShader(p,w),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function N(X){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(p).trim(),C=i.getShaderInfoLog(A).trim(),k=i.getShaderInfoLog(w).trim();let D=!0,G=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,A,w);else{const W=Th(i,A,"vertex"),$=Th(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+F+`
`+W+`
`+$)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(C===""||k==="")&&(G=!1);G&&(X.diagnostics={runnable:D,programLog:F,vertexShader:{log:C,prefix:m},fragmentShader:{log:k,prefix:y}})}i.deleteShader(A),i.deleteShader(w),O=new Co(i,p),M=Q_(i,p)}let O;this.getUniforms=function(){return O===void 0&&N(this),O};let M;this.getAttributes=function(){return M===void 0&&N(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(p,W_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=w,this}let uv=0;class fv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dv(t),e.set(t,n)),n}}class dv{constructor(t){this.id=uv++,this.code=t,this.usedTimes=0}}function pv(s,t,e,n,i,r,o){const a=new Xl,l=new fv,c=new Set,h=[],u=i.isWebGL2,f=i.logarithmicDepthBuffer,d=i.vertexTextures;let g=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,E,X,F,C){const k=F.fog,D=C.geometry,G=M.isMeshStandardMaterial?F.environment:null,W=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),$=W&&W.mapping===Xo?W.image.height:null,it=v[M.type];M.precision!==null&&(g=i.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));const st=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=st!==void 0?st.length:0;let ut=0;D.morphAttributes.position!==void 0&&(ut=1),D.morphAttributes.normal!==void 0&&(ut=2),D.morphAttributes.color!==void 0&&(ut=3);let B,et,Q,wt;if(it){const de=Qn[it];B=de.vertexShader,et=de.fragmentShader}else B=M.vertexShader,et=M.fragmentShader,l.update(M),Q=l.getVertexShaderID(M),wt=l.getFragmentShaderID(M);const At=s.getRenderTarget(),_t=C.isInstancedMesh===!0,Gt=C.isBatchedMesh===!0,It=!!M.map,I=!!M.matcap,ct=!!W,tt=!!M.aoMap,ft=!!M.lightMap,rt=!!M.bumpMap,Rt=!!M.normalMap,St=!!M.displacementMap,Dt=!!M.emissiveMap,ne=!!M.metalnessMap,P=!!M.roughnessMap,b=M.anisotropy>0,J=M.clearcoat>0,nt=M.iridescence>0,lt=M.sheen>0,at=M.transmission>0,Pt=b&&!!M.anisotropyMap,Ht=J&&!!M.clearcoatMap,gt=J&&!!M.clearcoatNormalMap,yt=J&&!!M.clearcoatRoughnessMap,Xt=nt&&!!M.iridescenceMap,pt=nt&&!!M.iridescenceThicknessMap,Pe=lt&&!!M.sheenColorMap,ie=lt&&!!M.sheenRoughnessMap,Bt=!!M.specularMap,Ct=!!M.specularColorMap,Ot=!!M.specularIntensityMap,oe=at&&!!M.transmissionMap,qt=at&&!!M.thicknessMap,xe=!!M.gradientMap,U=!!M.alphaMap,Mt=M.alphaTest>0,j=!!M.alphaHash,mt=!!M.extensions;let Et=Bi;M.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(Et=s.toneMapping);const se={isWebGL2:u,shaderID:it,shaderType:M.type,shaderName:M.name,vertexShader:B,fragmentShader:et,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:wt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:Gt,instancing:_t,instancingColor:_t&&C.instanceColor!==null,instancingMorph:_t&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:en,alphaToCoverage:!!M.alphaToCoverage,map:It,matcap:I,envMap:ct,envMapMode:ct&&W.mapping,envMapCubeUVHeight:$,aoMap:tt,lightMap:ft,bumpMap:rt,normalMap:Rt,displacementMap:d&&St,emissiveMap:Dt,normalMapObjectSpace:Rt&&M.normalMapType===lp,normalMapTangentSpace:Rt&&M.normalMapType===Gl,metalnessMap:ne,roughnessMap:P,anisotropy:b,anisotropyMap:Pt,clearcoat:J,clearcoatMap:Ht,clearcoatNormalMap:gt,clearcoatRoughnessMap:yt,iridescence:nt,iridescenceMap:Xt,iridescenceThicknessMap:pt,sheen:lt,sheenColorMap:Pe,sheenRoughnessMap:ie,specularMap:Bt,specularColorMap:Ct,specularIntensityMap:Ot,transmission:at,transmissionMap:oe,thicknessMap:qt,gradientMap:xe,opaque:M.transparent===!1&&M.blending===Ks&&M.alphaToCoverage===!1,alphaMap:U,alphaTest:Mt,alphaHash:j,combine:M.combine,mapUv:It&&p(M.map.channel),aoMapUv:tt&&p(M.aoMap.channel),lightMapUv:ft&&p(M.lightMap.channel),bumpMapUv:rt&&p(M.bumpMap.channel),normalMapUv:Rt&&p(M.normalMap.channel),displacementMapUv:St&&p(M.displacementMap.channel),emissiveMapUv:Dt&&p(M.emissiveMap.channel),metalnessMapUv:ne&&p(M.metalnessMap.channel),roughnessMapUv:P&&p(M.roughnessMap.channel),anisotropyMapUv:Pt&&p(M.anisotropyMap.channel),clearcoatMapUv:Ht&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(M.sheenRoughnessMap.channel),specularMapUv:Bt&&p(M.specularMap.channel),specularColorMapUv:Ct&&p(M.specularColorMap.channel),specularIntensityMapUv:Ot&&p(M.specularIntensityMap.channel),transmissionMapUv:oe&&p(M.transmissionMap.channel),thicknessMapUv:qt&&p(M.thicknessMap.channel),alphaMapUv:U&&p(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Rt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(It||U),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:C.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ut,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&X.length>0,shadowMapType:s.shadowMap.type,toneMapping:Et,useLegacyLights:s._useLegacyLights,decodeVideoTexture:It&&M.map.isVideoTexture===!0&&ue.getTransfer(M.map.colorSpace)===be,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Wn,flipSided:M.side===tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:mt&&M.extensions.derivatives===!0,extensionFragDepth:mt&&M.extensions.fragDepth===!0,extensionDrawBuffers:mt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:mt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:mt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:mt&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function y(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const X in M.defines)E.push(X),E.push(M.defines[X]);return M.isRawShaderMaterial===!1&&(_(E,M),x(E,M),E.push(s.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function _(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.instancingMorph&&a.enable(4),E.matcap&&a.enable(5),E.envMap&&a.enable(6),E.normalMapObjectSpace&&a.enable(7),E.normalMapTangentSpace&&a.enable(8),E.clearcoat&&a.enable(9),E.iridescence&&a.enable(10),E.alphaTest&&a.enable(11),E.vertexColors&&a.enable(12),E.vertexAlphas&&a.enable(13),E.vertexUv1s&&a.enable(14),E.vertexUv2s&&a.enable(15),E.vertexUv3s&&a.enable(16),E.vertexTangents&&a.enable(17),E.anisotropy&&a.enable(18),E.alphaHash&&a.enable(19),E.batching&&a.enable(20),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),M.push(a.mask)}function R(M){const E=v[M.type];let X;if(E){const F=Qn[E];X=Yp.clone(F.uniforms)}else X=M.uniforms;return X}function A(M,E){let X;for(let F=0,C=h.length;F<C;F++){const k=h[F];if(k.cacheKey===E){X=k,++X.usedTimes;break}}return X===void 0&&(X=new hv(s,E,M,r),h.push(X)),X}function w(M){if(--M.usedTimes===0){const E=h.indexOf(M);h[E]=h[h.length-1],h.pop(),M.destroy()}}function N(M){l.remove(M)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:R,acquireProgram:A,releaseProgram:w,releaseShaderCache:N,programs:h,dispose:O}}function mv(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function gv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ph(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Lh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,v,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||gv),n.length>1&&n.sort(f||Ph),i.length>1&&i.sort(f||Ph)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function _v(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Lh,s.set(n,[o])):i>=r.length?(o=new Lh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function vv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new Vt};break;case"SpotLight":e={position:new S,direction:new S,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new S,halfWidth:new S,halfHeight:new S};break}return s[t.id]=e,e}}}function xv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let yv=0;function Mv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function bv(s,t){const e=new vv,n=xv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new S);const r=new S,o=new Kt,a=new Kt;function l(h,u){let f=0,d=0,g=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let v=0,p=0,m=0,y=0,_=0,x=0,R=0,A=0,w=0,N=0,O=0;h.sort(Mv);const M=u===!0?Math.PI:1;for(let X=0,F=h.length;X<F;X++){const C=h[X],k=C.color,D=C.intensity,G=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=k.r*D*M,d+=k.g*D*M,g+=k.b*D*M;else if(C.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(C.sh.coefficients[$],D);O++}else if(C.isDirectionalLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity*M),C.castShadow){const it=C.shadow,st=n.get(C);st.shadowBias=it.bias,st.shadowNormalBias=it.normalBias,st.shadowRadius=it.radius,st.shadowMapSize=it.mapSize,i.directionalShadow[v]=st,i.directionalShadowMap[v]=W,i.directionalShadowMatrix[v]=C.shadow.matrix,x++}i.directional[v]=$,v++}else if(C.isSpotLight){const $=e.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(k).multiplyScalar(D*M),$.distance=G,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,i.spot[m]=$;const it=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,it.updateMatrices(C),C.castShadow&&N++),i.spotLightMatrix[m]=it.matrix,C.castShadow){const st=n.get(C);st.shadowBias=it.bias,st.shadowNormalBias=it.normalBias,st.shadowRadius=it.radius,st.shadowMapSize=it.mapSize,i.spotShadow[m]=st,i.spotShadowMap[m]=W,A++}m++}else if(C.isRectAreaLight){const $=e.get(C);$.color.copy(k).multiplyScalar(D),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=$,y++}else if(C.isPointLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity*M),$.distance=C.distance,$.decay=C.decay,C.castShadow){const it=C.shadow,st=n.get(C);st.shadowBias=it.bias,st.shadowNormalBias=it.normalBias,st.shadowRadius=it.radius,st.shadowMapSize=it.mapSize,st.shadowCameraNear=it.camera.near,st.shadowCameraFar=it.camera.far,i.pointShadow[p]=st,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=C.shadow.matrix,R++}i.point[p]=$,p++}else if(C.isHemisphereLight){const $=e.get(C);$.skyColor.copy(C.color).multiplyScalar(D*M),$.groundColor.copy(C.groundColor).multiplyScalar(D*M),i.hemi[_]=$,_++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=g;const E=i.hash;(E.directionalLength!==v||E.pointLength!==p||E.spotLength!==m||E.rectAreaLength!==y||E.hemiLength!==_||E.numDirectionalShadows!==x||E.numPointShadows!==R||E.numSpotShadows!==A||E.numSpotMaps!==w||E.numLightProbes!==O)&&(i.directional.length=v,i.spot.length=m,i.rectArea.length=y,i.point.length=p,i.hemi.length=_,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=A+w-N,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=O,E.directionalLength=v,E.pointLength=p,E.spotLength=m,E.rectAreaLength=y,E.hemiLength=_,E.numDirectionalShadows=x,E.numPointShadows=R,E.numSpotShadows=A,E.numSpotMaps=w,E.numLightProbes=O,i.version=yv++)}function c(h,u){let f=0,d=0,g=0,v=0,p=0;const m=u.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){const x=h[y];if(x.isDirectionalLight){const R=i.directional[f];R.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),f++}else if(x.isSpotLight){const R=i.spot[g];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),g++}else if(x.isRectAreaLight){const R=i.rectArea[v];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(m),a.identity(),o.copy(x.matrixWorld),o.premultiply(m),a.extractRotation(o),R.halfWidth.set(x.width*.5,0,0),R.halfHeight.set(0,x.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const R=i.point[d];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const R=i.hemi[p];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:i}}function Ih(s,t){const e=new bv(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Sv(s,t){let e=new WeakMap;function n(r,o=0){const a=e.get(r);let l;return a===void 0?(l=new Ih(s,t),e.set(r,[l])):o>=a.length?(l=new Ih(s,t),a.push(l)):l=a[o],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class Ev extends qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Tv extends qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Rv(s,t,e){let n=new ql;const i=new ht,r=new ht,o=new ve,a=new Ev({depthPacking:ap}),l=new Tv,c={},h=e.maxTextureSize,u={[ni]:tn,[tn]:ni,[Wn]:Wn},f=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Av,fragmentShader:wv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ke;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ft(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let m=this.type;this.render=function(A,w,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const O=s.getRenderTarget(),M=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),X=s.state;X.setBlending(Oi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const F=m!==fi&&this.type===fi,C=m===fi&&this.type!==fi;for(let k=0,D=A.length;k<D;k++){const G=A[k],W=G.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const $=W.getFrameExtents();if(i.multiply($),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,W.mapSize.y=r.y)),W.map===null||F===!0||C===!0){const st=this.type!==fi?{minFilter:Ne,magFilter:Ne}:{};W.map!==null&&W.map.dispose(),W.map=new Hi(i.x,i.y,st),W.map.texture.name=G.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const it=W.getViewportCount();for(let st=0;st<it;st++){const Z=W.getViewport(st);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),X.viewport(o),W.updateMatrices(G,st),n=W.getFrustum(),x(w,N,W.camera,G,this.type)}W.isPointLightShadow!==!0&&this.type===fi&&y(W,N),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(O,M,E)};function y(A,w){const N=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Hi(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(w,null,N,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(w,null,N,d,v,null)}function _(A,w,N,O){let M=null;const E=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)M=E;else if(M=N.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const X=M.uuid,F=w.uuid;let C=c[X];C===void 0&&(C={},c[X]=C);let k=C[F];k===void 0&&(k=M.clone(),C[F]=k,w.addEventListener("dispose",R)),M=k}if(M.visible=w.visible,M.wireframe=w.wireframe,O===fi?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const X=s.properties.get(M);X.light=N}return M}function x(A,w,N,O,M){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===fi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);const F=t.update(A),C=A.material;if(Array.isArray(C)){const k=F.groups;for(let D=0,G=k.length;D<G;D++){const W=k[D],$=C[W.materialIndex];if($&&$.visible){const it=_(A,$,O,M);A.onBeforeShadow(s,A,w,N,F,it,W),s.renderBufferDirect(N,null,F,it,A,W),A.onAfterShadow(s,A,w,N,F,it,W)}}}else if(C.visible){const k=_(A,C,O,M);A.onBeforeShadow(s,A,w,N,F,k,null),s.renderBufferDirect(N,null,F,k,A,null),A.onAfterShadow(s,A,w,N,F,k,null)}}const X=A.children;for(let F=0,C=X.length;F<C;F++)x(X[F],w,N,O,M)}function R(A){A.target.removeEventListener("dispose",R);for(const N in c){const O=c[N],M=A.target.uuid;M in O&&(O[M].dispose(),delete O[M])}}}function Cv(s,t,e){const n=e.isWebGL2;function i(){let U=!1;const Mt=new ve;let j=null;const mt=new ve(0,0,0,0);return{setMask:function(Et){j!==Et&&!U&&(s.colorMask(Et,Et,Et,Et),j=Et)},setLocked:function(Et){U=Et},setClear:function(Et,se,de,Le,fn){fn===!0&&(Et*=Le,se*=Le,de*=Le),Mt.set(Et,se,de,Le),mt.equals(Mt)===!1&&(s.clearColor(Et,se,de,Le),mt.copy(Mt))},reset:function(){U=!1,j=null,mt.set(-1,0,0,0)}}}function r(){let U=!1,Mt=null,j=null,mt=null;return{setTest:function(Et){Et?_t(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(Et){Mt!==Et&&!U&&(s.depthMask(Et),Mt=Et)},setFunc:function(Et){if(j!==Et){switch(Et){case Ld:s.depthFunc(s.NEVER);break;case Id:s.depthFunc(s.ALWAYS);break;case Dd:s.depthFunc(s.LESS);break;case Lo:s.depthFunc(s.LEQUAL);break;case Nd:s.depthFunc(s.EQUAL);break;case Ud:s.depthFunc(s.GEQUAL);break;case Fd:s.depthFunc(s.GREATER);break;case Od:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=Et}},setLocked:function(Et){U=Et},setClear:function(Et){mt!==Et&&(s.clearDepth(Et),mt=Et)},reset:function(){U=!1,Mt=null,j=null,mt=null}}}function o(){let U=!1,Mt=null,j=null,mt=null,Et=null,se=null,de=null,Le=null,fn=null;return{setTest:function(he){U||(he?_t(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(he){Mt!==he&&!U&&(s.stencilMask(he),Mt=he)},setFunc:function(he,Zt,Ie){(j!==he||mt!==Zt||Et!==Ie)&&(s.stencilFunc(he,Zt,Ie),j=he,mt=Zt,Et=Ie)},setOp:function(he,Zt,Ie){(se!==he||de!==Zt||Le!==Ie)&&(s.stencilOp(he,Zt,Ie),se=he,de=Zt,Le=Ie)},setLocked:function(he){U=he},setClear:function(he){fn!==he&&(s.clearStencil(he),fn=he)},reset:function(){U=!1,Mt=null,j=null,mt=null,Et=null,se=null,de=null,Le=null,fn=null}}}const a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap;let f={},d={},g=new WeakMap,v=[],p=null,m=!1,y=null,_=null,x=null,R=null,A=null,w=null,N=null,O=new Vt(0,0,0),M=0,E=!1,X=null,F=null,C=null,k=null,D=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,$=0;const it=s.getParameter(s.VERSION);it.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(it)[1]),W=$>=1):it.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),W=$>=2);let st=null,Z={};const ut=s.getParameter(s.SCISSOR_BOX),B=s.getParameter(s.VIEWPORT),et=new ve().fromArray(ut),Q=new ve().fromArray(B);function wt(U,Mt,j,mt){const Et=new Uint8Array(4),se=s.createTexture();s.bindTexture(U,se),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let de=0;de<j;de++)n&&(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)?s.texImage3D(Mt,0,s.RGBA,1,1,mt,0,s.RGBA,s.UNSIGNED_BYTE,Et):s.texImage2D(Mt+de,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Et);return se}const At={};At[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(At[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),_t(s.DEPTH_TEST),l.setFunc(Lo),St(!1),Dt(dc),_t(s.CULL_FACE),rt(Oi);function _t(U){f[U]!==!0&&(s.enable(U),f[U]=!0)}function Gt(U){f[U]!==!1&&(s.disable(U),f[U]=!1)}function It(U,Mt){return d[U]!==Mt?(s.bindFramebuffer(U,Mt),d[U]=Mt,n&&(U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Mt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Mt)),!0):!1}function I(U,Mt){let j=v,mt=!1;if(U){j=g.get(Mt),j===void 0&&(j=[],g.set(Mt,j));const Et=U.textures;if(j.length!==Et.length||j[0]!==s.COLOR_ATTACHMENT0){for(let se=0,de=Et.length;se<de;se++)j[se]=s.COLOR_ATTACHMENT0+se;j.length=Et.length,mt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,mt=!0);if(mt)if(e.isWebGL2)s.drawBuffers(j);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(j);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ct(U){return p!==U?(s.useProgram(U),p=U,!0):!1}const tt={[os]:s.FUNC_ADD,[gd]:s.FUNC_SUBTRACT,[_d]:s.FUNC_REVERSE_SUBTRACT};if(n)tt[gc]=s.MIN,tt[_c]=s.MAX;else{const U=t.get("EXT_blend_minmax");U!==null&&(tt[gc]=U.MIN_EXT,tt[_c]=U.MAX_EXT)}const ft={[vd]:s.ZERO,[xd]:s.ONE,[yd]:s.SRC_COLOR,[fl]:s.SRC_ALPHA,[Ad]:s.SRC_ALPHA_SATURATE,[Ed]:s.DST_COLOR,[bd]:s.DST_ALPHA,[Md]:s.ONE_MINUS_SRC_COLOR,[dl]:s.ONE_MINUS_SRC_ALPHA,[Td]:s.ONE_MINUS_DST_COLOR,[Sd]:s.ONE_MINUS_DST_ALPHA,[wd]:s.CONSTANT_COLOR,[Rd]:s.ONE_MINUS_CONSTANT_COLOR,[Cd]:s.CONSTANT_ALPHA,[Pd]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(U,Mt,j,mt,Et,se,de,Le,fn,he){if(U===Oi){m===!0&&(Gt(s.BLEND),m=!1);return}if(m===!1&&(_t(s.BLEND),m=!0),U!==md){if(U!==y||he!==E){if((_!==os||A!==os)&&(s.blendEquation(s.FUNC_ADD),_=os,A=os),he)switch(U){case Ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ul:s.blendFunc(s.ONE,s.ONE);break;case pc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ul:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case pc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,R=null,w=null,N=null,O.set(0,0,0),M=0,y=U,E=he}return}Et=Et||Mt,se=se||j,de=de||mt,(Mt!==_||Et!==A)&&(s.blendEquationSeparate(tt[Mt],tt[Et]),_=Mt,A=Et),(j!==x||mt!==R||se!==w||de!==N)&&(s.blendFuncSeparate(ft[j],ft[mt],ft[se],ft[de]),x=j,R=mt,w=se,N=de),(Le.equals(O)===!1||fn!==M)&&(s.blendColor(Le.r,Le.g,Le.b,fn),O.copy(Le),M=fn),y=U,E=!1}function Rt(U,Mt){U.side===Wn?Gt(s.CULL_FACE):_t(s.CULL_FACE);let j=U.side===tn;Mt&&(j=!j),St(j),U.blending===Ks&&U.transparent===!1?rt(Oi):rt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);const mt=U.stencilWrite;c.setTest(mt),mt&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),P(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function St(U){X!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),X=U)}function Dt(U){U!==fd?(_t(s.CULL_FACE),U!==F&&(U===dc?s.cullFace(s.BACK):U===dd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),F=U}function ne(U){U!==C&&(W&&s.lineWidth(U),C=U)}function P(U,Mt,j){U?(_t(s.POLYGON_OFFSET_FILL),(k!==Mt||D!==j)&&(s.polygonOffset(Mt,j),k=Mt,D=j)):Gt(s.POLYGON_OFFSET_FILL)}function b(U){U?_t(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function J(U){U===void 0&&(U=s.TEXTURE0+G-1),st!==U&&(s.activeTexture(U),st=U)}function nt(U,Mt,j){j===void 0&&(st===null?j=s.TEXTURE0+G-1:j=st);let mt=Z[j];mt===void 0&&(mt={type:void 0,texture:void 0},Z[j]=mt),(mt.type!==U||mt.texture!==Mt)&&(st!==j&&(s.activeTexture(j),st=j),s.bindTexture(U,Mt||At[U]),mt.type=U,mt.texture=Mt)}function lt(){const U=Z[st];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function at(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Xt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(U){et.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),et.copy(U))}function Ot(U){Q.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Q.copy(U))}function oe(U,Mt){let j=u.get(Mt);j===void 0&&(j=new WeakMap,u.set(Mt,j));let mt=j.get(U);mt===void 0&&(mt=s.getUniformBlockIndex(Mt,U.name),j.set(U,mt))}function qt(U,Mt){const mt=u.get(Mt).get(U);h.get(Mt)!==mt&&(s.uniformBlockBinding(Mt,mt,U.__bindingPointIndex),h.set(Mt,mt))}function xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},st=null,Z={},d={},g=new WeakMap,v=[],p=null,m=!1,y=null,_=null,x=null,R=null,A=null,w=null,N=null,O=new Vt(0,0,0),M=0,E=!1,X=null,F=null,C=null,k=null,D=null,et.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:_t,disable:Gt,bindFramebuffer:It,drawBuffers:I,useProgram:ct,setBlending:rt,setMaterial:Rt,setFlipSided:St,setCullFace:Dt,setLineWidth:ne,setPolygonOffset:P,setScissorTest:b,activeTexture:J,bindTexture:nt,unbindTexture:lt,compressedTexImage2D:at,compressedTexImage3D:Pt,texImage2D:ie,texImage3D:Bt,updateUBOMapping:oe,uniformBlockBinding:qt,texStorage2D:pt,texStorage3D:Pe,texSubImage2D:Ht,texSubImage3D:gt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Xt,scissor:Ct,viewport:Ot,reset:xe}}function Pv(s,t,e,n,i,r,o){const a=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ht,u=new WeakMap;let f;const d=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,b){return g?new OffscreenCanvas(P,b):Fr("canvas")}function p(P,b,J,nt){let lt=1;const at=ne(P);if((at.width>nt||at.height>nt)&&(lt=nt/Math.max(at.width,at.height)),lt<1||b===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Pt=b?Bo:Math.floor,Ht=Pt(lt*at.width),gt=Pt(lt*at.height);f===void 0&&(f=v(Ht,gt));const yt=J?v(Ht,gt):f;return yt.width=Ht,yt.height=gt,yt.getContext("2d").drawImage(P,0,0,Ht,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Ht+"x"+gt+")."),yt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function m(P){const b=ne(P);return yl(b.width)&&yl(b.height)}function y(P){return a?!1:P.wrapS!==Dn||P.wrapT!==Dn||P.minFilter!==Ne&&P.minFilter!==Ze}function _(P,b){return P.generateMipmaps&&b&&P.minFilter!==Ne&&P.minFilter!==Ze}function x(P){s.generateMipmap(P)}function R(P,b,J,nt,lt=!1){if(a===!1)return b;if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=b;if(b===s.RED&&(J===s.FLOAT&&(at=s.R32F),J===s.HALF_FLOAT&&(at=s.R16F),J===s.UNSIGNED_BYTE&&(at=s.R8)),b===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(at=s.R8UI),J===s.UNSIGNED_SHORT&&(at=s.R16UI),J===s.UNSIGNED_INT&&(at=s.R32UI),J===s.BYTE&&(at=s.R8I),J===s.SHORT&&(at=s.R16I),J===s.INT&&(at=s.R32I)),b===s.RG&&(J===s.FLOAT&&(at=s.RG32F),J===s.HALF_FLOAT&&(at=s.RG16F),J===s.UNSIGNED_BYTE&&(at=s.RG8)),b===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(at=s.RG8UI),J===s.UNSIGNED_SHORT&&(at=s.RG16UI),J===s.UNSIGNED_INT&&(at=s.RG32UI),J===s.BYTE&&(at=s.RG8I),J===s.SHORT&&(at=s.RG16I),J===s.INT&&(at=s.RG32I)),b===s.RGBA){const Pt=lt?No:ue.getTransfer(nt);J===s.FLOAT&&(at=s.RGBA32F),J===s.HALF_FLOAT&&(at=s.RGBA16F),J===s.UNSIGNED_BYTE&&(at=Pt===be?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function A(P,b,J){return _(P,J)===!0||P.isFramebufferTexture&&P.minFilter!==Ne&&P.minFilter!==Ze?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function w(P){return P===Ne||P===gl||P===Gs?s.NEAREST:s.LINEAR}function N(P){const b=P.target;b.removeEventListener("dispose",N),M(b),b.isVideoTexture&&u.delete(b)}function O(P){const b=P.target;b.removeEventListener("dispose",O),X(b)}function M(P){const b=n.get(P);if(b.__webglInit===void 0)return;const J=P.source,nt=d.get(J);if(nt){const lt=nt[b.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&E(P),Object.keys(nt).length===0&&d.delete(J)}n.remove(P)}function E(P){const b=n.get(P);s.deleteTexture(b.__webglTexture);const J=P.source,nt=d.get(J);delete nt[b.__cacheKey],o.memory.textures--}function X(P){const b=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let lt=0;lt<b.__webglFramebuffer[nt].length;lt++)s.deleteFramebuffer(b.__webglFramebuffer[nt][lt]);else s.deleteFramebuffer(b.__webglFramebuffer[nt]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)s.deleteFramebuffer(b.__webglFramebuffer[nt]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)b.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[nt]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const J=P.textures;for(let nt=0,lt=J.length;nt<lt;nt++){const at=n.get(J[nt]);at.__webglTexture&&(s.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(J[nt])}n.remove(P)}let F=0;function C(){F=0}function k(){const P=F;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),F+=1,P}function D(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function G(P,b){const J=n.get(P);if(P.isVideoTexture&&St(P),P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){const nt=P.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(J,P,b);return}}e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+b)}function W(P,b){const J=n.get(P);if(P.version>0&&J.__version!==P.version){Q(J,P,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+b)}function $(P,b){const J=n.get(P);if(P.version>0&&J.__version!==P.version){Q(J,P,b);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+b)}function it(P,b){const J=n.get(P);if(P.version>0&&J.__version!==P.version){wt(J,P,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+b)}const st={[ps]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[Io]:s.MIRRORED_REPEAT},Z={[Ne]:s.NEAREST,[gl]:s.NEAREST_MIPMAP_NEAREST,[Gs]:s.NEAREST_MIPMAP_LINEAR,[Ze]:s.LINEAR,[Ro]:s.LINEAR_MIPMAP_NEAREST,[ei]:s.LINEAR_MIPMAP_LINEAR},ut={[cp]:s.NEVER,[mp]:s.ALWAYS,[hp]:s.LESS,[ef]:s.LEQUAL,[up]:s.EQUAL,[pp]:s.GEQUAL,[fp]:s.GREATER,[dp]:s.NOTEQUAL};function B(P,b,J){if(b.type===Xn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ze||b.magFilter===Ro||b.magFilter===Gs||b.magFilter===ei||b.minFilter===Ze||b.minFilter===Ro||b.minFilter===Gs||b.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),J?(s.texParameteri(P,s.TEXTURE_WRAP_S,st[b.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,st[b.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,st[b.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Z[b.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Z[b.minFilter])):(s.texParameteri(P,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(P,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(b.wrapS!==Dn||b.wrapT!==Dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(P,s.TEXTURE_MAG_FILTER,w(b.magFilter)),s.texParameteri(P,s.TEXTURE_MIN_FILTER,w(b.minFilter)),b.minFilter!==Ne&&b.minFilter!==Ze&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ne||b.minFilter!==Gs&&b.minFilter!==ei||b.type===Xn&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===Nr&&t.has("OES_texture_half_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function et(P,b){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",N));const nt=b.source;let lt=d.get(nt);lt===void 0&&(lt={},d.set(nt,lt));const at=D(b);if(at!==P.__cacheKey){lt[at]===void 0&&(lt[at]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),lt[at].usedTimes++;const Pt=lt[P.__cacheKey];Pt!==void 0&&(lt[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&E(b)),P.__cacheKey=at,P.__webglTexture=lt[at].texture}return J}function Q(P,b,J){let nt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=s.TEXTURE_3D);const lt=et(P,b),at=b.source;e.bindTexture(nt,P.__webglTexture,s.TEXTURE0+J);const Pt=n.get(at);if(at.version!==Pt.__version||lt===!0){e.activeTexture(s.TEXTURE0+J);const Ht=ue.getPrimaries(ue.workingColorSpace),gt=b.colorSpace===Ni?null:ue.getPrimaries(b.colorSpace),yt=b.colorSpace===Ni||Ht===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Xt=y(b)&&m(b.image)===!1;let pt=p(b.image,Xt,!1,i.maxTextureSize);pt=Dt(b,pt);const Pe=m(pt)||a,ie=r.convert(b.format,b.colorSpace);let Bt=r.convert(b.type),Ct=R(b.internalFormat,ie,Bt,b.colorSpace,b.isVideoTexture);B(nt,b,Pe);let Ot;const oe=b.mipmaps,qt=a&&b.isVideoTexture!==!0&&Ct!==Qu,xe=Pt.__version===void 0||lt===!0,U=at.dataReady,Mt=A(b,pt,Pe);if(b.isDepthTexture)Ct=s.DEPTH_COMPONENT,a?b.type===Xn?Ct=s.DEPTH_COMPONENT32F:b.type===Ui?Ct=s.DEPTH_COMPONENT24:b.type===us?Ct=s.DEPTH24_STENCIL8:Ct=s.DEPTH_COMPONENT16:b.type===Xn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===fs&&Ct===s.DEPTH_COMPONENT&&b.type!==zl&&b.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Ui,Bt=r.convert(b.type)),b.format===nr&&Ct===s.DEPTH_COMPONENT&&(Ct=s.DEPTH_STENCIL,b.type!==us&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=us,Bt=r.convert(b.type))),xe&&(qt?e.texStorage2D(s.TEXTURE_2D,1,Ct,pt.width,pt.height):e.texImage2D(s.TEXTURE_2D,0,Ct,pt.width,pt.height,0,ie,Bt,null));else if(b.isDataTexture)if(oe.length>0&&Pe){qt&&xe&&e.texStorage2D(s.TEXTURE_2D,Mt,Ct,oe[0].width,oe[0].height);for(let j=0,mt=oe.length;j<mt;j++)Ot=oe[j],qt?U&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Ot.width,Ot.height,ie,Bt,Ot.data):e.texImage2D(s.TEXTURE_2D,j,Ct,Ot.width,Ot.height,0,ie,Bt,Ot.data);b.generateMipmaps=!1}else qt?(xe&&e.texStorage2D(s.TEXTURE_2D,Mt,Ct,pt.width,pt.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt.width,pt.height,ie,Bt,pt.data)):e.texImage2D(s.TEXTURE_2D,0,Ct,pt.width,pt.height,0,ie,Bt,pt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){qt&&xe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Ct,oe[0].width,oe[0].height,pt.depth);for(let j=0,mt=oe.length;j<mt;j++)Ot=oe[j],b.format!==bn?ie!==null?qt?U&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Ot.width,Ot.height,pt.depth,ie,Ot.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Ct,Ot.width,Ot.height,pt.depth,0,Ot.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Ot.width,Ot.height,pt.depth,ie,Bt,Ot.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,Ct,Ot.width,Ot.height,pt.depth,0,ie,Bt,Ot.data)}else{qt&&xe&&e.texStorage2D(s.TEXTURE_2D,Mt,Ct,oe[0].width,oe[0].height);for(let j=0,mt=oe.length;j<mt;j++)Ot=oe[j],b.format!==bn?ie!==null?qt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,Ot.width,Ot.height,ie,Ot.data):e.compressedTexImage2D(s.TEXTURE_2D,j,Ct,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?U&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Ot.width,Ot.height,ie,Bt,Ot.data):e.texImage2D(s.TEXTURE_2D,j,Ct,Ot.width,Ot.height,0,ie,Bt,Ot.data)}else if(b.isDataArrayTexture)qt?(xe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Ct,pt.width,pt.height,pt.depth),U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,ie,Bt,pt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,pt.width,pt.height,pt.depth,0,ie,Bt,pt.data);else if(b.isData3DTexture)qt?(xe&&e.texStorage3D(s.TEXTURE_3D,Mt,Ct,pt.width,pt.height,pt.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,ie,Bt,pt.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,pt.width,pt.height,pt.depth,0,ie,Bt,pt.data);else if(b.isFramebufferTexture){if(xe)if(qt)e.texStorage2D(s.TEXTURE_2D,Mt,Ct,pt.width,pt.height);else{let j=pt.width,mt=pt.height;for(let Et=0;Et<Mt;Et++)e.texImage2D(s.TEXTURE_2D,Et,Ct,j,mt,0,ie,Bt,null),j>>=1,mt>>=1}}else if(oe.length>0&&Pe){if(qt&&xe){const j=ne(oe[0]);e.texStorage2D(s.TEXTURE_2D,Mt,Ct,j.width,j.height)}for(let j=0,mt=oe.length;j<mt;j++)Ot=oe[j],qt?U&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,ie,Bt,Ot):e.texImage2D(s.TEXTURE_2D,j,Ct,ie,Bt,Ot);b.generateMipmaps=!1}else if(qt){if(xe){const j=ne(pt);e.texStorage2D(s.TEXTURE_2D,Mt,Ct,j.width,j.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ie,Bt,pt)}else e.texImage2D(s.TEXTURE_2D,0,Ct,ie,Bt,pt);_(b,Pe)&&x(nt),Pt.__version=at.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function wt(P,b,J){if(b.image.length!==6)return;const nt=et(P,b),lt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+J);const at=n.get(lt);if(lt.version!==at.__version||nt===!0){e.activeTexture(s.TEXTURE0+J);const Pt=ue.getPrimaries(ue.workingColorSpace),Ht=b.colorSpace===Ni?null:ue.getPrimaries(b.colorSpace),gt=b.colorSpace===Ni||Pt===Ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const yt=b.isCompressedTexture||b.image[0].isCompressedTexture,Xt=b.image[0]&&b.image[0].isDataTexture,pt=[];for(let j=0;j<6;j++)!yt&&!Xt?pt[j]=p(b.image[j],!1,!0,i.maxCubemapSize):pt[j]=Xt?b.image[j].image:b.image[j],pt[j]=Dt(b,pt[j]);const Pe=pt[0],ie=m(Pe)||a,Bt=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),Ot=R(b.internalFormat,Bt,Ct,b.colorSpace),oe=a&&b.isVideoTexture!==!0,qt=at.__version===void 0||nt===!0,xe=lt.dataReady;let U=A(b,Pe,ie);B(s.TEXTURE_CUBE_MAP,b,ie);let Mt;if(yt){oe&&qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,U,Ot,Pe.width,Pe.height);for(let j=0;j<6;j++){Mt=pt[j].mipmaps;for(let mt=0;mt<Mt.length;mt++){const Et=Mt[mt];b.format!==bn?Bt!==null?oe?xe&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,0,0,Et.width,Et.height,Bt,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,Ot,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?xe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,0,0,Et.width,Et.height,Bt,Ct,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,Ot,Et.width,Et.height,0,Bt,Ct,Et.data)}}}else{if(Mt=b.mipmaps,oe&&qt){Mt.length>0&&U++;const j=ne(pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,U,Ot,j.width,j.height)}for(let j=0;j<6;j++)if(Xt){oe?xe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pt[j].width,pt[j].height,Bt,Ct,pt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ot,pt[j].width,pt[j].height,0,Bt,Ct,pt[j].data);for(let mt=0;mt<Mt.length;mt++){const se=Mt[mt].image[j].image;oe?xe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,0,0,se.width,se.height,Bt,Ct,se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,Ot,se.width,se.height,0,Bt,Ct,se.data)}}else{oe?xe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Bt,Ct,pt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ot,Bt,Ct,pt[j]);for(let mt=0;mt<Mt.length;mt++){const Et=Mt[mt];oe?xe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,0,0,Bt,Ct,Et.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,Ot,Bt,Ct,Et.image[j])}}}_(b,ie)&&x(s.TEXTURE_CUBE_MAP),at.__version=lt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function At(P,b,J,nt,lt,at){const Pt=r.convert(J.format,J.colorSpace),Ht=r.convert(J.type),gt=R(J.internalFormat,Pt,Ht,J.colorSpace);if(!n.get(b).__hasExternalTextures){const Xt=Math.max(1,b.width>>at),pt=Math.max(1,b.height>>at);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,at,gt,Xt,pt,b.depth,0,Pt,Ht,null):e.texImage2D(lt,at,gt,Xt,pt,0,Pt,Ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Rt(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,lt,n.get(J).__webglTexture,0,rt(b)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,lt,n.get(J).__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(P,b,J){if(s.bindRenderbuffer(s.RENDERBUFFER,P),b.depthBuffer&&!b.stencilBuffer){let nt=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(J||Rt(b)){const lt=b.depthTexture;lt&&lt.isDepthTexture&&(lt.type===Xn?nt=s.DEPTH_COMPONENT32F:lt.type===Ui&&(nt=s.DEPTH_COMPONENT24));const at=rt(b);Rt(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,nt,b.width,b.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,at,nt,b.width,b.height)}else s.renderbufferStorage(s.RENDERBUFFER,nt,b.width,b.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,P)}else if(b.depthBuffer&&b.stencilBuffer){const nt=rt(b);J&&Rt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,s.DEPTH24_STENCIL8,b.width,b.height):Rt(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,s.DEPTH24_STENCIL8,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,P)}else{const nt=b.textures;for(let lt=0;lt<nt.length;lt++){const at=nt[lt],Pt=r.convert(at.format,at.colorSpace),Ht=r.convert(at.type),gt=R(at.internalFormat,Pt,Ht,at.colorSpace),yt=rt(b);J&&Rt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,gt,b.width,b.height):Rt(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,gt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,gt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Gt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);const nt=n.get(b.depthTexture).__webglTexture,lt=rt(b);if(b.depthTexture.format===fs)Rt(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(b.depthTexture.format===nr)Rt(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function It(P){const b=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Gt(b.__webglFramebuffer,P)}else if(J){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]=s.createRenderbuffer(),_t(b.__webglDepthbuffer[nt],P,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=s.createRenderbuffer(),_t(b.__webglDepthbuffer,P,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function I(P,b,J){const nt=n.get(P);b!==void 0&&At(nt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&It(P)}function ct(P){const b=P.texture,J=n.get(P),nt=n.get(b);P.addEventListener("dispose",O);const lt=P.textures,at=P.isWebGLCubeRenderTarget===!0,Pt=lt.length>1,Ht=m(P)||a;if(Pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=b.version,o.memory.textures++),at){J.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(a&&b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer[gt]=[];for(let yt=0;yt<b.mipmaps.length;yt++)J.__webglFramebuffer[gt][yt]=s.createFramebuffer()}else J.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)J.__webglFramebuffer[gt]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Pt)if(i.drawBuffers)for(let gt=0,yt=lt.length;gt<yt;gt++){const Xt=n.get(lt[gt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&P.samples>0&&Rt(P)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let gt=0;gt<lt.length;gt++){const yt=lt[gt];J.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[gt]);const Xt=r.convert(yt.format,yt.colorSpace),pt=r.convert(yt.type),Pe=R(yt.internalFormat,Xt,pt,yt.colorSpace,P.isXRRenderTarget===!0),ie=rt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,Pe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,J.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),_t(J.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),B(s.TEXTURE_CUBE_MAP,b,Ht);for(let gt=0;gt<6;gt++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)At(J.__webglFramebuffer[gt][yt],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt);else At(J.__webglFramebuffer[gt],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);_(b,Ht)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let gt=0,yt=lt.length;gt<yt;gt++){const Xt=lt[gt],pt=n.get(Xt);e.bindTexture(s.TEXTURE_2D,pt.__webglTexture),B(s.TEXTURE_2D,Xt,Ht),At(J.__webglFramebuffer,P,Xt,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),_(Xt,Ht)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(a?gt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(gt,nt.__webglTexture),B(gt,b,Ht),a&&b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)At(J.__webglFramebuffer[yt],P,b,s.COLOR_ATTACHMENT0,gt,yt);else At(J.__webglFramebuffer,P,b,s.COLOR_ATTACHMENT0,gt,0);_(b,Ht)&&x(gt),e.unbindTexture()}P.depthBuffer&&It(P)}function tt(P){const b=m(P)||a,J=P.textures;for(let nt=0,lt=J.length;nt<lt;nt++){const at=J[nt];if(_(at,b)){const Pt=P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Ht=n.get(at).__webglTexture;e.bindTexture(Pt,Ht),x(Pt),e.unbindTexture()}}}function ft(P){if(a&&P.samples>0&&Rt(P)===!1){const b=P.textures,J=P.width,nt=P.height;let lt=s.COLOR_BUFFER_BIT;const at=[],Pt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ht=n.get(P),gt=b.length>1;if(gt)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){at.push(s.COLOR_ATTACHMENT0+yt),P.depthBuffer&&at.push(Pt);const Xt=Ht.__ignoreDepthValues!==void 0?Ht.__ignoreDepthValues:!1;if(Xt===!1&&(P.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),gt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ht.__webglColorRenderbuffer[yt]),Xt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Pt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Pt])),gt){const pt=n.get(b[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,pt,0)}s.blitFramebuffer(0,0,J,nt,0,0,J,nt,lt,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Ht.__webglColorRenderbuffer[yt]);const Xt=n.get(b[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}}function rt(P){return Math.min(i.maxSamples,P.samples)}function Rt(P){const b=n.get(P);return a&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(P){const b=o.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function Dt(P,b){const J=P.colorSpace,nt=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===xl||J!==en&&J!==Ni&&(ue.getTransfer(J)===be?a===!1?t.has("EXT_sRGB")===!0&&nt===bn?(P.format=xl,P.minFilter=Ze,P.generateMipmaps=!1):b=rf.sRGBToLinear(b):(nt!==bn||lt!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),b}function ne(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=C,this.setTexture2D=G,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=it,this.rebindTextures=I,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Rt}function Lv(s,t,e){const n=e.isWebGL2;function i(r,o=Ni){let a;const l=ue.getTransfer(o);if(r===ki)return s.UNSIGNED_BYTE;if(r===qu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Yu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Yd)return s.BYTE;if(r===jd)return s.SHORT;if(r===zl)return s.UNSIGNED_SHORT;if(r===$u)return s.INT;if(r===Ui)return s.UNSIGNED_INT;if(r===Xn)return s.FLOAT;if(r===Nr)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Kd)return s.ALPHA;if(r===bn)return s.RGBA;if(r===Zd)return s.LUMINANCE;if(r===Jd)return s.LUMINANCE_ALPHA;if(r===fs)return s.DEPTH_COMPONENT;if(r===nr)return s.DEPTH_STENCIL;if(r===xl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===ju)return s.RED;if(r===Ku)return s.RED_INTEGER;if(r===Qd)return s.RG;if(r===Zu)return s.RG_INTEGER;if(r===Ju)return s.RGBA_INTEGER;if(r===ia||r===sa||r===ra||r===oa)if(l===be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ia)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ia)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===sa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ra)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===oa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xc||r===yc||r===Mc||r===bc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===xc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===yc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Mc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===bc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Qu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Sc||r===Ec)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Sc)return l===be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ec)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Tc||r===Ac||r===wc||r===Rc||r===Cc||r===Pc||r===Lc||r===Ic||r===Dc||r===Nc||r===Uc||r===Fc||r===Oc||r===Bc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Tc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ac)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===wc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Rc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Cc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Pc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Lc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ic)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Dc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Nc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Uc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Fc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Oc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bc)return l===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===aa||r===kc||r===zc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===aa)return l===be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===kc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===zc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===tp||r===Hc||r===Gc||r===Vc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===aa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Hc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Gc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Vc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===us?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class Iv extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Nn extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dv={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Fv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ve,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){const n=e.cameras[0].viewport,i=new Yn({extensions:{fragDepth:!0},vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ft(new Sn(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}}class Ov extends xs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new Fv,p=e.getContextAttributes();let m=null,y=null;const _=[],x=[],R=new ht;let A=null;const w=new vn;w.layers.enable(1),w.viewport=new ve;const N=new vn;N.layers.enable(2),N.viewport=new ve;const O=[w,N],M=new Iv;M.layers.enable(1),M.layers.enable(2);let E=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let et=_[B];return et===void 0&&(et=new Da,_[B]=et),et.getTargetRaySpace()},this.getControllerGrip=function(B){let et=_[B];return et===void 0&&(et=new Da,_[B]=et),et.getGripSpace()},this.getHand=function(B){let et=_[B];return et===void 0&&(et=new Da,_[B]=et),et.getHandSpace()};function F(B){const et=x.indexOf(B.inputSource);if(et===-1)return;const Q=_[et];Q!==void 0&&(Q.update(B.inputSource,B.frame,c||o),Q.dispatchEvent({type:B.type,data:B.inputSource}))}function C(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",k);for(let B=0;B<_.length;B++){const et=x[B];et!==null&&(x[B]=null,_[B].disconnect(et))}E=null,X=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,i=null,y=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",C),i.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const et={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Hi(d.framebufferWidth,d.framebufferHeight,{format:bn,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let et=null,Q=null,wt=null;p.depth&&(wt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?nr:fs,Q=p.stencil?us:Ui);const At={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(At),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Hi(f.textureWidth,f.textureHeight,{format:bn,type:ki,depthTexture:new pf(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});const _t=t.properties.get(y);_t.__ignoreDepthValues=f.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ut.setContext(i),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function k(B){for(let et=0;et<B.removed.length;et++){const Q=B.removed[et],wt=x.indexOf(Q);wt>=0&&(x[wt]=null,_[wt].disconnect(Q))}for(let et=0;et<B.added.length;et++){const Q=B.added[et];let wt=x.indexOf(Q);if(wt===-1){for(let _t=0;_t<_.length;_t++)if(_t>=x.length){x.push(Q),wt=_t;break}else if(x[_t]===null){x[_t]=Q,wt=_t;break}if(wt===-1)break}const At=_[wt];At&&At.connect(Q)}}const D=new S,G=new S;function W(B,et,Q){D.setFromMatrixPosition(et.matrixWorld),G.setFromMatrixPosition(Q.matrixWorld);const wt=D.distanceTo(G),At=et.projectionMatrix.elements,_t=Q.projectionMatrix.elements,Gt=At[14]/(At[10]-1),It=At[14]/(At[10]+1),I=(At[9]+1)/At[5],ct=(At[9]-1)/At[5],tt=(At[8]-1)/At[0],ft=(_t[8]+1)/_t[0],rt=Gt*tt,Rt=Gt*ft,St=wt/(-tt+ft),Dt=St*-tt;et.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Dt),B.translateZ(St),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();const ne=Gt+St,P=It+St,b=rt-Dt,J=Rt+(wt-Dt),nt=I*It/P*ne,lt=ct*It/P*ne;B.projectionMatrix.makePerspective(b,J,nt,lt,ne,P),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function $(B,et){et===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(et.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;v.texture!==null&&(B.near=v.depthNear,B.far=v.depthFar),M.near=N.near=w.near=B.near,M.far=N.far=w.far=B.far,(E!==M.near||X!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,X=M.far,w.near=E,w.far=X,N.near=E,N.far=X,w.updateProjectionMatrix(),N.updateProjectionMatrix(),B.updateProjectionMatrix());const et=B.parent,Q=M.cameras;$(M,et);for(let wt=0;wt<Q.length;wt++)$(Q[wt],et);Q.length===2?W(M,w,N):M.projectionMatrix.copy(w.projectionMatrix),it(B,M,et)};function it(B,et,Q){Q===null?B.matrix.copy(et.matrixWorld):(B.matrix.copy(Q.matrixWorld),B.matrix.invert(),B.matrix.multiply(et.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(et.projectionMatrix),B.projectionMatrixInverse.copy(et.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=sr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return v.texture!==null};let st=null;function Z(B,et){if(h=et.getViewerPose(c||o),g=et,h!==null){const Q=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let wt=!1;Q.length!==M.cameras.length&&(M.cameras.length=0,wt=!0);for(let _t=0;_t<Q.length;_t++){const Gt=Q[_t];let It=null;if(d!==null)It=d.getViewport(Gt);else{const ct=u.getViewSubImage(f,Gt);It=ct.viewport,_t===0&&(t.setRenderTargetTextures(y,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(y))}let I=O[_t];I===void 0&&(I=new vn,I.layers.enable(_t),I.viewport=new ve,O[_t]=I),I.matrix.fromArray(Gt.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(Gt.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(It.x,It.y,It.width,It.height),_t===0&&(M.matrix.copy(I.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),wt===!0&&M.cameras.push(I)}const At=i.enabledFeatures;if(At&&At.includes("depth-sensing")){const _t=u.getDepthInformation(Q[0]);_t&&_t.isValid&&_t.texture&&v.init(t,_t,i.renderState)}}for(let Q=0;Q<_.length;Q++){const wt=x[Q],At=_[Q];wt!==null&&At!==void 0&&At.update(wt,et,c||o)}v.render(t,M),st&&st(B,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const ut=new df;ut.setAnimationLoop(Z),this.setAnimationLoop=function(B){st=B},this.dispose=function(){}}}const Ji=new On,Bv=new Kt;function kv(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,hf(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),_=y.envMap,x=y.envMapRotation;if(_&&(p.envMap.value=_,Ji.copy(x),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),p.envMapRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(Ji)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;const R=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*R,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zv(s,t,e,n){let i={},r={},o=[];const a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=i[y.id];x===void 0&&(g(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",p));const R=_.program;n.updateUBOMapping(y,R);const A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){const _=u();y.__bindingPointIndex=_;const x=s.createBuffer(),R=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,R,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=i[y.id],x=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,w=x.length;A<w;A++){const N=Array.isArray(x[A])?x[A]:[x[A]];for(let O=0,M=N.length;O<M;O++){const E=N[O];if(d(E,A,O,R)===!0){const X=E.__offset,F=Array.isArray(E.value)?E.value:[E.value];let C=0;for(let k=0;k<F.length;k++){const D=F[k],G=v(D);typeof D=="number"||typeof D=="boolean"?(E.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,X+C,E.__data)):D.isMatrix3?(E.__data[0]=D.elements[0],E.__data[1]=D.elements[1],E.__data[2]=D.elements[2],E.__data[3]=0,E.__data[4]=D.elements[3],E.__data[5]=D.elements[4],E.__data[6]=D.elements[5],E.__data[7]=0,E.__data[8]=D.elements[6],E.__data[9]=D.elements[7],E.__data[10]=D.elements[8],E.__data[11]=0):(D.toArray(E.__data,C),C+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,X,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,_,x,R){const A=y.value,w=_+"_"+x;if(R[w]===void 0)return typeof A=="number"||typeof A=="boolean"?R[w]=A:R[w]=A.clone(),!0;{const N=R[w];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return R[w]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function g(y){const _=y.uniforms;let x=0;const R=16;for(let w=0,N=_.length;w<N;w++){const O=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,E=O.length;M<E;M++){const X=O[M],F=Array.isArray(X.value)?X.value:[X.value];for(let C=0,k=F.length;C<k;C++){const D=F[C],G=v(D),W=x%R;W!==0&&R-W<G.boundary&&(x+=R-W),X.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=x,x+=G.storage}}}const A=x%R;return A>0&&(x+=R-A),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){const _=y.target;_.removeEventListener("dispose",p);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class yf{constructor(t={}){const{canvas:e=Pp(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;const d=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this._useLegacyLights=!1,this.toneMapping=Bi,this.toneMappingExposure=1;const _=this;let x=!1,R=0,A=0,w=null,N=-1,O=null;const M=new ve,E=new ve;let X=null;const F=new Vt(0);let C=0,k=e.width,D=e.height,G=1,W=null,$=null;const it=new ve(0,0,k,D),st=new ve(0,0,k,D);let Z=!1;const ut=new ql;let B=!1,et=!1,Q=null;const wt=new Kt,At=new ht,_t=new S,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function It(){return w===null?G:1}let I=n;function ct(T,H){for(let Y=0;Y<T.length;Y++){const K=T[Y],q=e.getContext(K,H);if(q!==null)return q}return null}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kl}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),I===null){const H=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&H.shift(),I=ct(H,T),I===null)throw ct(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let tt,ft,rt,Rt,St,Dt,ne,P,b,J,nt,lt,at,Pt,Ht,gt,yt,Xt,pt,Pe,ie,Bt,Ct,Ot;function oe(){tt=new $g(I),ft=new zg(I,tt,t),tt.init(ft),Bt=new Lv(I,tt,ft),rt=new Cv(I,tt,ft),Rt=new jg(I),St=new mv,Dt=new Pv(I,tt,rt,St,ft,Bt,Rt),ne=new Gg(_),P=new Xg(_),b=new em(I,ft),Ct=new Bg(I,tt,b,ft),J=new qg(I,b,Rt,Ct),nt=new Qg(I,J,b,Rt),pt=new Jg(I,ft,Dt),gt=new Hg(St),lt=new pv(_,ne,P,tt,ft,Ct,gt),at=new kv(_,St),Pt=new _v,Ht=new Sv(tt,ft),Xt=new Og(_,ne,P,rt,nt,f,l),yt=new Rv(_,nt,ft),Ot=new zv(I,Rt,ft,rt),Pe=new kg(I,tt,Rt,ft),ie=new Yg(I,tt,Rt,ft),Rt.programs=lt.programs,_.capabilities=ft,_.extensions=tt,_.properties=St,_.renderLists=Pt,_.shadowMap=yt,_.state=rt,_.info=Rt}oe();const qt=new Ov(_,I);this.xr=qt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(k,D,!1))},this.getSize=function(T){return T.set(k,D)},this.setSize=function(T,H,Y=!0){if(qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,D=H,e.width=Math.floor(T*G),e.height=Math.floor(H*G),Y===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(k*G,D*G).floor()},this.setDrawingBufferSize=function(T,H,Y){k=T,D=H,G=Y,e.width=Math.floor(T*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,H,Y,K){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,H,Y,K),rt.viewport(M.copy(it).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(st)},this.setScissor=function(T,H,Y,K){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,H,Y,K),rt.scissor(E.copy(st).multiplyScalar(G).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(T){rt.setScissorTest(Z=T)},this.setOpaqueSort=function(T){W=T},this.setTransparentSort=function(T){$=T},this.getClearColor=function(T){return T.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(T=!0,H=!0,Y=!0){let K=0;if(T){let q=!1;if(w!==null){const Tt=w.texture.format;q=Tt===Ju||Tt===Zu||Tt===Ku}if(q){const Tt=w.texture.type,Nt=Tt===ki||Tt===Ui||Tt===zl||Tt===us||Tt===qu||Tt===Yu,zt=Xt.getClearColor(),Wt=Xt.getClearAlpha(),Qt=zt.r,$t=zt.g,Yt=zt.b;Nt?(d[0]=Qt,d[1]=$t,d[2]=Yt,d[3]=Wt,I.clearBufferuiv(I.COLOR,0,d)):(g[0]=Qt,g[1]=$t,g[2]=Yt,g[3]=Wt,I.clearBufferiv(I.COLOR,0,g))}else K|=I.COLOR_BUFFER_BIT}H&&(K|=I.DEPTH_BUFFER_BIT),Y&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Pt.dispose(),Ht.dispose(),St.dispose(),ne.dispose(),P.dispose(),nt.dispose(),Ct.dispose(),Ot.dispose(),lt.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",fn),qt.removeEventListener("sessionend",he),Q&&(Q.dispose(),Q=null),Zt.stop()};function xe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const T=Rt.autoReset,H=yt.enabled,Y=yt.autoUpdate,K=yt.needsUpdate,q=yt.type;oe(),Rt.autoReset=T,yt.enabled=H,yt.autoUpdate=Y,yt.needsUpdate=K,yt.type=q}function Mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){const H=T.target;H.removeEventListener("dispose",j),mt(H)}function mt(T){Et(T),St.remove(T)}function Et(T){const H=St.get(T).programs;H!==void 0&&(H.forEach(function(Y){lt.releaseProgram(Y)}),T.isShaderMaterial&&lt.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Y,K,q,Tt){H===null&&(H=Gt);const Nt=q.isMesh&&q.matrixWorld.determinant()<0,zt=bs(T,H,Y,K,q);rt.setMaterial(K,Nt);let Wt=Y.index,Qt=1;if(K.wireframe===!0){if(Wt=J.getWireframeAttribute(Y),Wt===void 0)return;Qt=2}const $t=Y.drawRange,Yt=Y.attributes.position;let we=$t.start*Qt,dn=($t.start+$t.count)*Qt;Tt!==null&&(we=Math.max(we,Tt.start*Qt),dn=Math.min(dn,(Tt.start+Tt.count)*Qt)),Wt!==null?(we=Math.max(we,0),dn=Math.min(dn,Wt.count)):Yt!=null&&(we=Math.max(we,0),dn=Math.min(dn,Yt.count));const Re=dn-we;if(Re<0||Re===1/0)return;Ct.setup(q,K,zt,Y,Wt);let nn,ye=Pe;if(Wt!==null&&(nn=b.get(Wt),ye=ie,ye.setIndex(nn)),q.isMesh)K.wireframe===!0?(rt.setLineWidth(K.wireframeLinewidth*It()),ye.setMode(I.LINES)):ye.setMode(I.TRIANGLES);else if(q.isLine){let jt=K.linewidth;jt===void 0&&(jt=1),rt.setLineWidth(jt*It()),q.isLineSegments?ye.setMode(I.LINES):q.isLineLoop?ye.setMode(I.LINE_LOOP):ye.setMode(I.LINE_STRIP)}else q.isPoints?ye.setMode(I.POINTS):q.isSprite&&ye.setMode(I.TRIANGLES);if(q.isBatchedMesh)ye.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)ye.renderInstances(we,Re,q.count);else if(Y.isInstancedBufferGeometry){const jt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Mi=Math.min(Y.instanceCount,jt);ye.renderInstances(we,Re,Mi)}else ye.render(we,Re)};function se(T,H,Y){T.transparent===!0&&T.side===Wn&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,Wi(T,H,Y),T.side=ni,T.needsUpdate=!0,Wi(T,H,Y),T.side=Wn):Wi(T,H,Y)}this.compile=function(T,H,Y=null){Y===null&&(Y=T),p=Ht.get(Y),p.init(),y.push(p),Y.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),T!==Y&&T.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights(_._useLegacyLights);const K=new Set;return T.traverse(function(q){const Tt=q.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){const zt=Tt[Nt];se(zt,Y,q),K.add(zt)}else se(Tt,Y,q),K.add(Tt)}),y.pop(),p=null,K},this.compileAsync=function(T,H,Y=null){const K=this.compile(T,H,Y);return new Promise(q=>{function Tt(){if(K.forEach(function(Nt){St.get(Nt).currentProgram.isReady()&&K.delete(Nt)}),K.size===0){q(T);return}setTimeout(Tt,10)}tt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let de=null;function Le(T){de&&de(T)}function fn(){Zt.stop()}function he(){Zt.start()}const Zt=new df;Zt.setAnimationLoop(Le),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(T){de=T,qt.setAnimationLoop(T),T===null?Zt.stop():Zt.start()},qt.addEventListener("sessionstart",fn),qt.addEventListener("sessionend",he),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(H),H=qt.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,H,w),p=Ht.get(T,y.length),p.init(),y.push(p),wt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ut.setFromProjectionMatrix(wt),et=this.localClippingEnabled,B=gt.init(this.clippingPlanes,et),v=Pt.get(T,m.length),v.init(),m.push(v),Ie(T,H,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(W,$),this.info.render.frame++,B===!0&&gt.beginShadows();const Y=p.state.shadowsArray;if(yt.render(Y,T,H),B===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(qt.enabled===!1||qt.isPresenting===!1||qt.hasDepthSensing()===!1)&&Xt.render(v,T),p.setupLights(_._useLegacyLights),H.isArrayCamera){const K=H.cameras;for(let q=0,Tt=K.length;q<Tt;q++){const Nt=K[q];Vi(v,T,Nt,Nt.viewport)}}else Vi(v,T,H);w!==null&&(Dt.updateMultisampleRenderTarget(w),Dt.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(_,T,H),Ct.resetDefaultState(),N=-1,O=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Ie(T,H,Y,K){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ut.intersectsSprite(T)){K&&_t.setFromMatrixPosition(T.matrixWorld).applyMatrix4(wt);const Nt=nt.update(T),zt=T.material;zt.visible&&v.push(T,Nt,zt,Y,_t.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ut.intersectsObject(T))){const Nt=nt.update(T),zt=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_t.copy(T.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),_t.copy(Nt.boundingSphere.center)),_t.applyMatrix4(T.matrixWorld).applyMatrix4(wt)),Array.isArray(zt)){const Wt=Nt.groups;for(let Qt=0,$t=Wt.length;Qt<$t;Qt++){const Yt=Wt[Qt],we=zt[Yt.materialIndex];we&&we.visible&&v.push(T,Nt,we,Y,_t.z,Yt)}}else zt.visible&&v.push(T,Nt,zt,Y,_t.z,null)}}const Tt=T.children;for(let Nt=0,zt=Tt.length;Nt<zt;Nt++)Ie(Tt[Nt],H,Y,K)}function Vi(T,H,Y,K){const q=T.opaque,Tt=T.transmissive,Nt=T.transparent;p.setupLightsView(Y),B===!0&&gt.setGlobalState(_.clippingPlanes,Y),Tt.length>0&&yn(q,Tt,H,Y),K&&rt.viewport(M.copy(K)),q.length>0&&ys(q,H,Y),Tt.length>0&&ys(Tt,H,Y),Nt.length>0&&ys(Nt,H,Y),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function yn(T,H,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;const Tt=ft.isWebGL2;Q===null&&(Q=new Hi(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?Nr:ki,minFilter:ei,samples:Tt?4:0})),_.getDrawingBufferSize(At),Tt?Q.setSize(At.x,At.y):Q.setSize(Bo(At.x),Bo(At.y));const Nt=_.getRenderTarget();_.setRenderTarget(Q),_.getClearColor(F),C=_.getClearAlpha(),C<1&&_.setClearColor(16777215,.5),_.clear();const zt=_.toneMapping;_.toneMapping=Bi,ys(T,Y,K),Dt.updateMultisampleRenderTarget(Q),Dt.updateRenderTargetMipmap(Q);let Wt=!1;for(let Qt=0,$t=H.length;Qt<$t;Qt++){const Yt=H[Qt],we=Yt.object,dn=Yt.geometry,Re=Yt.material,nn=Yt.group;if(Re.side===Wn&&we.layers.test(K.layers)){const ye=Re.side;Re.side=tn,Re.needsUpdate=!0,vi(we,Y,K,dn,Re,nn),Re.side=ye,Re.needsUpdate=!0,Wt=!0}}Wt===!0&&(Dt.updateMultisampleRenderTarget(Q),Dt.updateRenderTargetMipmap(Q)),_.setRenderTarget(Nt),_.setClearColor(F,C),_.toneMapping=zt}function ys(T,H,Y){const K=H.isScene===!0?H.overrideMaterial:null;for(let q=0,Tt=T.length;q<Tt;q++){const Nt=T[q],zt=Nt.object,Wt=Nt.geometry,Qt=K===null?Nt.material:K,$t=Nt.group;zt.layers.test(Y.layers)&&vi(zt,H,Y,Wt,Qt,$t)}}function vi(T,H,Y,K,q,Tt){T.onBeforeRender(_,H,Y,K,q,Tt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(_,H,Y,K,T,Tt),q.transparent===!0&&q.side===Wn&&q.forceSinglePass===!1?(q.side=tn,q.needsUpdate=!0,_.renderBufferDirect(Y,H,K,q,T,Tt),q.side=ni,q.needsUpdate=!0,_.renderBufferDirect(Y,H,K,q,T,Tt),q.side=Wn):_.renderBufferDirect(Y,H,K,q,T,Tt),T.onAfterRender(_,H,Y,K,q,Tt)}function Wi(T,H,Y){H.isScene!==!0&&(H=Gt);const K=St.get(T),q=p.state.lights,Tt=p.state.shadowsArray,Nt=q.state.version,zt=lt.getParameters(T,q.state,Tt,H,Y),Wt=lt.getProgramCacheKey(zt);let Qt=K.programs;K.environment=T.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(T.isMeshStandardMaterial?P:ne).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Qt===void 0&&(T.addEventListener("dispose",j),Qt=new Map,K.programs=Qt);let $t=Qt.get(Wt);if($t!==void 0){if(K.currentProgram===$t&&K.lightsStateVersion===Nt)return Ms(T,zt),$t}else zt.uniforms=lt.getUniforms(T),T.onBuild(Y,zt,_),T.onBeforeCompile(zt,_),$t=lt.acquireProgram(zt,Wt),Qt.set(Wt,$t),K.uniforms=zt.uniforms;const Yt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Yt.clippingPlanes=gt.uniform),Ms(T,zt),K.needsLights=yi(T),K.lightsStateVersion=Nt,K.needsLights&&(Yt.ambientLightColor.value=q.state.ambient,Yt.lightProbe.value=q.state.probe,Yt.directionalLights.value=q.state.directional,Yt.directionalLightShadows.value=q.state.directionalShadow,Yt.spotLights.value=q.state.spot,Yt.spotLightShadows.value=q.state.spotShadow,Yt.rectAreaLights.value=q.state.rectArea,Yt.ltc_1.value=q.state.rectAreaLTC1,Yt.ltc_2.value=q.state.rectAreaLTC2,Yt.pointLights.value=q.state.point,Yt.pointLightShadows.value=q.state.pointShadow,Yt.hemisphereLights.value=q.state.hemi,Yt.directionalShadowMap.value=q.state.directionalShadowMap,Yt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Yt.spotShadowMap.value=q.state.spotShadowMap,Yt.spotLightMatrix.value=q.state.spotLightMatrix,Yt.spotLightMap.value=q.state.spotLightMap,Yt.pointShadowMap.value=q.state.pointShadowMap,Yt.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=$t,K.uniformsList=null,$t}function xi(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=Co.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Ms(T,H){const Y=St.get(T);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function bs(T,H,Y,K,q){H.isScene!==!0&&(H=Gt),Dt.resetTextureUnits();const Tt=H.fog,Nt=K.isMeshStandardMaterial?H.environment:null,zt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:en,Wt=(K.isMeshStandardMaterial?P:ne).get(K.envMap||Nt),Qt=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$t=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Yt=!!Y.morphAttributes.position,we=!!Y.morphAttributes.normal,dn=!!Y.morphAttributes.color;let Re=Bi;K.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Re=_.toneMapping);const nn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ye=nn!==void 0?nn.length:0,jt=St.get(K),Mi=p.state.lights;if(B===!0&&(et===!0||T!==O)){const Mn=T===O&&K.id===N;gt.setState(K,T,Mn)}let _e=!1;K.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Mi.state.version||jt.outputColorSpace!==zt||q.isBatchedMesh&&jt.batching===!1||!q.isBatchedMesh&&jt.batching===!0||q.isInstancedMesh&&jt.instancing===!1||!q.isInstancedMesh&&jt.instancing===!0||q.isSkinnedMesh&&jt.skinning===!1||!q.isSkinnedMesh&&jt.skinning===!0||q.isInstancedMesh&&jt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&jt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&jt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&jt.instancingMorph===!1&&q.morphTexture!==null||jt.envMap!==Wt||K.fog===!0&&jt.fog!==Tt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==gt.numPlanes||jt.numIntersection!==gt.numIntersection)||jt.vertexAlphas!==Qt||jt.vertexTangents!==$t||jt.morphTargets!==Yt||jt.morphNormals!==we||jt.morphColors!==dn||jt.toneMapping!==Re||ft.isWebGL2===!0&&jt.morphTargetsCount!==ye)&&(_e=!0):(_e=!0,jt.__version=K.version);let wn=jt.currentProgram;_e===!0&&(wn=Wi(K,H,q));let bi=!1,kn=!1,Rn=!1;const De=wn.getUniforms(),ri=jt.uniforms;if(rt.useProgram(wn.program)&&(bi=!0,kn=!0,Rn=!0),K.id!==N&&(N=K.id,kn=!0),bi||O!==T){De.setValue(I,"projectionMatrix",T.projectionMatrix),De.setValue(I,"viewMatrix",T.matrixWorldInverse);const Mn=De.map.cameraPosition;Mn!==void 0&&Mn.setValue(I,_t.setFromMatrixPosition(T.matrixWorld)),ft.logarithmicDepthBuffer&&De.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&De.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,kn=!0,Rn=!0)}if(q.isSkinnedMesh){De.setOptional(I,q,"bindMatrix"),De.setOptional(I,q,"bindMatrixInverse");const Mn=q.skeleton;Mn&&(ft.floatVertexTextures?(Mn.boneTexture===null&&Mn.computeBoneTexture(),De.setValue(I,"boneTexture",Mn.boneTexture,Dt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(De.setOptional(I,q,"batchingTexture"),De.setValue(I,"batchingTexture",q._matricesTexture,Dt));const dr=Y.morphAttributes;if((dr.position!==void 0||dr.normal!==void 0||dr.color!==void 0&&ft.isWebGL2===!0)&&pt.update(q,Y,wn),(kn||jt.receiveShadow!==q.receiveShadow)&&(jt.receiveShadow=q.receiveShadow,De.setValue(I,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ri.envMap.value=Wt,ri.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),kn&&(De.setValue(I,"toneMappingExposure",_.toneMappingExposure),jt.needsLights&&Kn(ri,Rn),Tt&&K.fog===!0&&at.refreshFogUniforms(ri,Tt),at.refreshMaterialUniforms(ri,K,G,D,Q),Co.upload(I,xi(jt),ri,Dt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Co.upload(I,xi(jt),ri,Dt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&De.setValue(I,"center",q.center),De.setValue(I,"modelViewMatrix",q.modelViewMatrix),De.setValue(I,"normalMatrix",q.normalMatrix),De.setValue(I,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Mn=K.uniformsGroups;for(let Xi=0,pr=Mn.length;Xi<pr;Xi++)if(ft.isWebGL2){const Ss=Mn[Xi];Ot.update(Ss,wn),Ot.bind(Ss,wn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return wn}function Kn(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function yi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,H,Y){St.get(T.texture).__webglTexture=H,St.get(T.depthTexture).__webglTexture=Y;const K=St.get(T);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Y===void 0,K.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){const Y=St.get(T);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,Y=0){w=T,R=H,A=Y;let K=!0,q=null,Tt=!1,Nt=!1;if(T){const Wt=St.get(T);Wt.__useDefaultFramebuffer!==void 0?(rt.bindFramebuffer(I.FRAMEBUFFER,null),K=!1):Wt.__webglFramebuffer===void 0?Dt.setupRenderTarget(T):Wt.__hasExternalTextures&&Dt.rebindTextures(T,St.get(T.texture).__webglTexture,St.get(T.depthTexture).__webglTexture);const Qt=T.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Nt=!0);const $t=St.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($t[H])?q=$t[H][Y]:q=$t[H],Tt=!0):ft.isWebGL2&&T.samples>0&&Dt.useMultisampledRTT(T)===!1?q=St.get(T).__webglMultisampledFramebuffer:Array.isArray($t)?q=$t[Y]:q=$t,M.copy(T.viewport),E.copy(T.scissor),X=T.scissorTest}else M.copy(it).multiplyScalar(G).floor(),E.copy(st).multiplyScalar(G).floor(),X=Z;if(rt.bindFramebuffer(I.FRAMEBUFFER,q)&&ft.drawBuffers&&K&&rt.drawBuffers(T,q),rt.viewport(M),rt.scissor(E),rt.setScissorTest(X),Tt){const Wt=St.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Wt.__webglTexture,Y)}else if(Nt){const Wt=St.get(T.texture),Qt=H||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,Y||0,Qt)}N=-1},this.readRenderTargetPixels=function(T,H,Y,K,q,Tt,Nt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(zt=zt[Nt]),zt){rt.bindFramebuffer(I.FRAMEBUFFER,zt);try{const Wt=T.texture,Qt=Wt.format,$t=Wt.type;if(Qt!==bn&&Bt.convert(Qt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Yt=$t===Nr&&(tt.has("EXT_color_buffer_half_float")||ft.isWebGL2&&tt.has("EXT_color_buffer_float"));if($t!==ki&&Bt.convert($t)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!($t===Xn&&(ft.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!Yt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-K&&Y>=0&&Y<=T.height-q&&I.readPixels(H,Y,K,q,Bt.convert(Qt),Bt.convert($t),Tt)}finally{const Wt=w!==null?St.get(w).__webglFramebuffer:null;rt.bindFramebuffer(I.FRAMEBUFFER,Wt)}}},this.copyFramebufferToTexture=function(T,H,Y=0){const K=Math.pow(2,-Y),q=Math.floor(H.image.width*K),Tt=Math.floor(H.image.height*K);Dt.setTexture2D(H,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,T.x,T.y,q,Tt),rt.unbindTexture()},this.copyTextureToTexture=function(T,H,Y,K=0){const q=H.image.width,Tt=H.image.height,Nt=Bt.convert(Y.format),zt=Bt.convert(Y.type);Dt.setTexture2D(Y,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Y.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Y.unpackAlignment),H.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,K,T.x,T.y,q,Tt,Nt,zt,H.image.data):H.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,K,T.x,T.y,H.mipmaps[0].width,H.mipmaps[0].height,Nt,H.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,K,T.x,T.y,Nt,zt,H.image),K===0&&Y.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),rt.unbindTexture()},this.copyTextureToTexture3D=function(T,H,Y,K,q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Tt=Math.round(T.max.x-T.min.x),Nt=Math.round(T.max.y-T.min.y),zt=T.max.z-T.min.z+1,Wt=Bt.convert(K.format),Qt=Bt.convert(K.type);let $t;if(K.isData3DTexture)Dt.setTexture3D(K,0),$t=I.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)Dt.setTexture2DArray(K,0),$t=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,K.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,K.unpackAlignment);const Yt=I.getParameter(I.UNPACK_ROW_LENGTH),we=I.getParameter(I.UNPACK_IMAGE_HEIGHT),dn=I.getParameter(I.UNPACK_SKIP_PIXELS),Re=I.getParameter(I.UNPACK_SKIP_ROWS),nn=I.getParameter(I.UNPACK_SKIP_IMAGES),ye=Y.isCompressedTexture?Y.mipmaps[q]:Y.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,ye.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,T.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,T.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,T.min.z),Y.isDataTexture||Y.isData3DTexture?I.texSubImage3D($t,q,H.x,H.y,H.z,Tt,Nt,zt,Wt,Qt,ye.data):K.isCompressedArrayTexture?I.compressedTexSubImage3D($t,q,H.x,H.y,H.z,Tt,Nt,zt,Wt,ye.data):I.texSubImage3D($t,q,H.x,H.y,H.z,Tt,Nt,zt,Wt,Qt,ye),I.pixelStorei(I.UNPACK_ROW_LENGTH,Yt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,we),I.pixelStorei(I.UNPACK_SKIP_PIXELS,dn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Re),I.pixelStorei(I.UNPACK_SKIP_IMAGES,nn),q===0&&K.generateMipmaps&&I.generateMipmap($t),rt.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?Dt.setTextureCube(T,0):T.isData3DTexture?Dt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Dt.setTexture2DArray(T,0):Dt.setTexture2D(T,0),rt.unbindTexture()},this.resetState=function(){R=0,A=0,w=null,rt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Vl?"display-p3":"srgb",e.unpackColorSpace=ue.workingColorSpace===$o?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class Hv extends yf{}Hv.prototype.isWebGL1Renderer=!0;class bl extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Gv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return sf("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new S;class jl{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new jl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Dh=new S,Nh=new ve,Uh=new ve,Vv=new S,Fh=new Kt,mo=new S,Na=new ii,Oh=new Kt,Ua=new Wr;class Mf extends Ft{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vc,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,mo),this.boundingBox.expandByPoint(mo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,mo),this.boundingSphere.expandByPoint(mo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(i),t.ray.intersectsSphere(Na)!==!1&&(Oh.copy(i).invert(),Ua.copy(t.ray).applyMatrix4(Oh),!(this.boundingBox!==null&&Ua.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ua)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Nh.fromBufferAttribute(i.attributes.skinIndex,t),Uh.fromBufferAttribute(i.attributes.skinWeight,t),Dh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=Uh.getComponent(r);if(o!==0){const a=Nh.getComponent(r);Fh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Vv.copy(Dh).applyMatrix4(Fh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class bf extends Se{constructor(){super(),this.isBone=!0,this.type="Bone"}}class jo extends Ve{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ne,h=Ne,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bh=new Kt,Wv=new Kt;class Kl{constructor(t=[],e=[]){this.uuid=Fn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:Wv;Bh.multiplyMatrices(a,e[r]),Bh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Kl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new jo(e,t,t,bn,Xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new bf),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class cs extends Oe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zs=new Kt,kh=new Kt,go=[],zh=new gi,Xv=new Kt,yr=new Ft,Mr=new ii;class Sf extends Ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),zh.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(zh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Mr.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zs),kh.multiplyMatrices(n,zs),yr.matrixWorld=kh,yr.raycast(t,go);for(let o=0,a=go.length;o<a;o++){const l=go[o];l.instanceId=r,l.object=this,e.push(l)}go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(i*this.count),i,this.count,ju,Xn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Ef extends qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Hh=new S,Gh=new S,Vh=new Kt,Fa=new Wr,_o=new ii;class Zl extends Se{constructor(t=new ke,e=new Ef){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Hh.fromBufferAttribute(e,i-1),Gh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Hh.distanceTo(Gh);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;Vh.copy(i).invert(),Fa.copy(t.ray).applyMatrix4(Vh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new S,h=new S,u=new S,f=new S,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){const m=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let _=m,x=y-1;_<x;_+=d){const R=g.getX(_),A=g.getX(_+1);if(c.fromBufferAttribute(p,R),h.fromBufferAttribute(p,A),Fa.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);const N=t.ray.origin.distanceTo(f);N<t.near||N>t.far||e.push({distance:N,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{const m=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let _=m,x=y-1;_<x;_+=d){if(c.fromBufferAttribute(p,_),h.fromBufferAttribute(p,_+1),Fa.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);const A=t.ray.origin.distanceTo(f);A<t.near||A>t.far||e.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const Wh=new S,Xh=new S;class $v extends Zl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Wh.fromBufferAttribute(e,i),Xh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Wh.distanceTo(Xh);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qv extends Zl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Tf extends qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $h=new Kt,Sl=new Wr,vo=new ii,xo=new S;class Yv extends Se{constructor(t=new ke,e=new Tf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(i),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;$h.copy(i).invert(),Sl.copy(t.ray).applyMatrix4($h);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const p=c.getX(g);xo.fromBufferAttribute(u,p),qh(xo,p,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)xo.fromBufferAttribute(u,g),qh(xo,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qh(s,t,e,n,i,r,o){const a=Sl.distanceSqToPoint(s);if(a<e){const l=new S;Sl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}class jv extends Ve{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ht:new S);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new S,i=[],r=[],o=[],a=new S,l=new Kt;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new S)}r[0]=new S,o[0]=new S;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Qe(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Jl extends Bn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Kv extends Jl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ql(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const yo=new S,Oa=new Ql,Ba=new Ql,ka=new Ql;class Zv extends Bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new S){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(yo.subVectors(i[0],i[1]).add(i[0]),c=yo);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(yo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=yo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Oa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),Ba.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),ka.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Oa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ba.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ka.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Oa.calc(l),Ba.calc(l),ka.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new S().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Jv(s,t){const e=1-s;return e*e*t}function Qv(s,t){return 2*(1-s)*s*t}function tx(s,t){return s*s*t}function Rr(s,t,e,n){return Jv(s,t)+Qv(s,e)+tx(s,n)}function ex(s,t){const e=1-s;return e*e*e*t}function nx(s,t){const e=1-s;return 3*e*e*s*t}function ix(s,t){return 3*(1-s)*s*s*t}function sx(s,t){return s*s*s*t}function Cr(s,t,e,n,i){return ex(s,t)+nx(s,e)+ix(s,n)+sx(s,i)}class Af extends Bn{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,i.x,r.x,o.x,a.x),Cr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rx extends Bn{constructor(t=new S,e=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new S){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,i.x,r.x,o.x,a.x),Cr(t,i.y,r.y,o.y,a.y),Cr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wf extends Bn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ox extends Bn{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rf extends Bn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,i.x,r.x,o.x),Rr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cf extends Bn{constructor(t=new S,e=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new S){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,i.x,r.x,o.x),Rr(t,i.y,r.y,o.y),Rr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pf extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Yh(a,l.x,c.x,h.x,u.x),Yh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var zo=Object.freeze({__proto__:null,ArcCurve:Kv,CatmullRomCurve3:Zv,CubicBezierCurve:Af,CubicBezierCurve3:rx,EllipseCurve:Jl,LineCurve:wf,LineCurve3:ox,QuadraticBezierCurve:Rf,QuadraticBezierCurve3:Cf,SplineCurve:Pf});class ax extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new zo[i.type]().fromJSON(i))}return this}}class jh extends ax{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new wf(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Rf(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Af(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Pf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Jl(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Js extends ke{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new S,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rn extends ke{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],p=n/2;let m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function y(){const x=new S,R=new S;let A=0;const w=(e-t)/n;for(let N=0;N<=r;N++){const O=[],M=N/r,E=M*(e-t)+t;for(let X=0;X<=i;X++){const F=X/i,C=F*l+a,k=Math.sin(C),D=Math.cos(C);R.x=E*k,R.y=-M*n+p,R.z=E*D,u.push(R.x,R.y,R.z),x.set(k,w,D).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-M),O.push(g++)}v.push(O)}for(let N=0;N<i;N++)for(let O=0;O<r;O++){const M=v[O][N],E=v[O+1][N],X=v[O+1][N+1],F=v[O][N+1];h.push(M,E,F),h.push(E,X,F),A+=6}c.addGroup(m,A,0),m+=A}function _(x){const R=g,A=new ht,w=new S;let N=0;const O=x===!0?t:e,M=x===!0?1:-1;for(let X=1;X<=i;X++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;const E=g;for(let X=0;X<=i;X++){const C=X/i*l+a,k=Math.cos(C),D=Math.sin(C);w.x=O*D,w.y=p*M,w.z=O*k,u.push(w.x,w.y,w.z),f.push(0,M,0),A.x=k*.5+.5,A.y=D*.5*M+.5,d.push(A.x,A.y),g++}for(let X=0;X<i;X++){const F=R+X,C=E+X;x===!0?h.push(C,C+1,F):h.push(C+1,C,F),N+=3}c.addGroup(m,N,x===!0?1:2),m+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tc extends ke{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new S,x=new S,R=new S;for(let A=0;A<e.length;A+=3)d(e[A+0],_),d(e[A+1],x),d(e[A+2],R),l(_,x,R,y)}function l(y,_,x,R){const A=R+1,w=[];for(let N=0;N<=A;N++){w[N]=[];const O=y.clone().lerp(x,N/A),M=_.clone().lerp(x,N/A),E=A-N;for(let X=0;X<=E;X++)X===0&&N===A?w[N][X]=O:w[N][X]=O.clone().lerp(M,X/E)}for(let N=0;N<A;N++)for(let O=0;O<2*(A-N)-1;O++){const M=Math.floor(O/2);O%2===0?(f(w[N][M+1]),f(w[N+1][M]),f(w[N][M])):(f(w[N][M+1]),f(w[N+1][M+1]),f(w[N+1][M]))}}function c(y){const _=new S;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const y=new S;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const x=p(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;o.push(x,1-R)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const _=o[y+0],x=o[y+2],R=o[y+4],A=Math.max(_,x,R),w=Math.min(_,x,R);A>.9&&w<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const y=new S,_=new S,x=new S,R=new S,A=new ht,w=new ht,N=new ht;for(let O=0,M=0;O<r.length;O+=9,M+=6){y.set(r[O+0],r[O+1],r[O+2]),_.set(r[O+3],r[O+4],r[O+5]),x.set(r[O+6],r[O+7],r[O+8]),A.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),N.set(o[M+4],o[M+5]),R.copy(y).add(_).add(x).divideScalar(3);const E=p(R);v(A,M+0,y,E),v(w,M+2,_,E),v(N,M+4,x,E)}}function v(y,_,x,R){R<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=R/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.vertices,t.indices,t.radius,t.details)}}class Ko extends jh{constructor(t){super(t),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new jh().fromJSON(i))}return this}}const lx={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Lf(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=dx(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)u=s[g],f=s[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Or(r,o,e,a,l,d,0),o}};function Lf(s,t,e,n,i){let r,o;if(i===Ex(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Kh(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Kh(r,s[r],s[r+1],o);return o&&Zo(o,o.next)&&(kr(o),o=o.next),o}function ms(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Zo(e,e.next)||Ce(e.prev,e,e.next)===0)){if(kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Or(s,t,e,n,i,r,o){if(!s)return;!o&&r&&vx(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?hx(s,n,i,r):cx(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),kr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=ux(ms(s),t,e),Or(s,t,e,n,i,r,2)):o===2&&fx(s,t,e,n,i,r):Or(ms(s),t,e,n,i,r,1);break}}}function cx(s){const t=s.prev,e=s,n=s.next;if(Ce(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&qs(i,a,r,l,o,c,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hx(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Ce(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=El(d,g,t,e,n),y=El(v,p,t,e,n);let _=s.prevZ,x=s.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&qs(a,h,l,u,c,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&qs(a,h,l,u,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&qs(a,h,l,u,c,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&qs(a,h,l,u,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ux(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Zo(i,r)&&If(i,n,n.next,r)&&Br(i,r)&&Br(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),kr(n),kr(n.next),n=s=r),n=n.next}while(n!==s);return ms(n)}function fx(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mx(o,a)){let l=Df(o,a);o=ms(o,o.next),l=ms(l,l.next),Or(o,t,e,n,i,r,0),Or(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function dx(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Lf(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(yx(c));for(i.sort(px),r=0;r<i.length;r++)e=mx(i[r],e);return e}function px(s,t){return s.x-t.x}function mx(s,t){const e=gx(s,t);if(!e)return t;const n=Df(e,s);return ms(n,n.next),ms(e,e.next)}function gx(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&qs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Br(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&_x(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function _x(s,t){return Ce(s.prev,s,t.prev)<0&&Ce(t.next,s,s.next)<0}function vx(s,t,e,n){let i=s;do i.z===0&&(i.z=El(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,xx(i)}function xx(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function El(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function yx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function qs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Mx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!bx(s,t)&&(Br(s,t)&&Br(t,s)&&Sx(s,t)&&(Ce(s.prev,s,t.prev)||Ce(s,t.prev,t))||Zo(s,t)&&Ce(s.prev,s,s.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Zo(s,t){return s.x===t.x&&s.y===t.y}function If(s,t,e,n){const i=bo(Ce(s,t,e)),r=bo(Ce(s,t,n)),o=bo(Ce(e,n,s)),a=bo(Ce(e,n,t));return!!(i!==r&&o!==a||i===0&&Mo(s,e,t)||r===0&&Mo(s,n,t)||o===0&&Mo(e,s,n)||a===0&&Mo(e,t,n))}function Mo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function bo(s){return s>0?1:s<0?-1:0}function bx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&If(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Br(s,t){return Ce(s.prev,s,s.next)<0?Ce(s,t,s.next)>=0&&Ce(s,s.prev,t)>=0:Ce(s,t,s.prev)<0||Ce(s,s.next,t)<0}function Sx(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Df(s,t){const e=new Tl(s.i,s.x,s.y),n=new Tl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kh(s,t,e,n){const i=new Tl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function kr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Tl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ex(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class zi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return zi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Zh(t),Jh(n,t);let o=t.length;e.forEach(Zh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Jh(n,e[l]);const a=lx.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Zh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Jh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ec extends ke{constructor(t=new Ko([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new le(i,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Tx;let _,x=!1,R,A,w,N;m&&(_=m.getSpacedPoints(h),x=!0,f=!1,R=m.computeFrenetFrames(h,!1),A=new S,w=new S,N=new S),f||(p=0,d=0,g=0,v=0);const O=a.extractPoints(c);let M=O.shape;const E=O.holes;if(!zi.isClockWise(M)){M=M.reverse();for(let I=0,ct=E.length;I<ct;I++){const tt=E[I];zi.isClockWise(tt)&&(E[I]=tt.reverse())}}const F=zi.triangulateShape(M,E),C=M;for(let I=0,ct=E.length;I<ct;I++){const tt=E[I];M=M.concat(tt)}function k(I,ct,tt){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(ct,tt)}const D=M.length,G=F.length;function W(I,ct,tt){let ft,rt,Rt;const St=I.x-ct.x,Dt=I.y-ct.y,ne=tt.x-I.x,P=tt.y-I.y,b=St*St+Dt*Dt,J=St*P-Dt*ne;if(Math.abs(J)>Number.EPSILON){const nt=Math.sqrt(b),lt=Math.sqrt(ne*ne+P*P),at=ct.x-Dt/nt,Pt=ct.y+St/nt,Ht=tt.x-P/lt,gt=tt.y+ne/lt,yt=((Ht-at)*P-(gt-Pt)*ne)/(St*P-Dt*ne);ft=at+St*yt-I.x,rt=Pt+Dt*yt-I.y;const Xt=ft*ft+rt*rt;if(Xt<=2)return new ht(ft,rt);Rt=Math.sqrt(Xt/2)}else{let nt=!1;St>Number.EPSILON?ne>Number.EPSILON&&(nt=!0):St<-Number.EPSILON?ne<-Number.EPSILON&&(nt=!0):Math.sign(Dt)===Math.sign(P)&&(nt=!0),nt?(ft=-Dt,rt=St,Rt=Math.sqrt(b)):(ft=St,rt=Dt,Rt=Math.sqrt(b/2))}return new ht(ft/Rt,rt/Rt)}const $=[];for(let I=0,ct=C.length,tt=ct-1,ft=I+1;I<ct;I++,tt++,ft++)tt===ct&&(tt=0),ft===ct&&(ft=0),$[I]=W(C[I],C[tt],C[ft]);const it=[];let st,Z=$.concat();for(let I=0,ct=E.length;I<ct;I++){const tt=E[I];st=[];for(let ft=0,rt=tt.length,Rt=rt-1,St=ft+1;ft<rt;ft++,Rt++,St++)Rt===rt&&(Rt=0),St===rt&&(St=0),st[ft]=W(tt[ft],tt[Rt],tt[St]);it.push(st),Z=Z.concat(st)}for(let I=0;I<p;I++){const ct=I/p,tt=d*Math.cos(ct*Math.PI/2),ft=g*Math.sin(ct*Math.PI/2)+v;for(let rt=0,Rt=C.length;rt<Rt;rt++){const St=k(C[rt],$[rt],ft);wt(St.x,St.y,-tt)}for(let rt=0,Rt=E.length;rt<Rt;rt++){const St=E[rt];st=it[rt];for(let Dt=0,ne=St.length;Dt<ne;Dt++){const P=k(St[Dt],st[Dt],ft);wt(P.x,P.y,-tt)}}}const ut=g+v;for(let I=0;I<D;I++){const ct=f?k(M[I],Z[I],ut):M[I];x?(w.copy(R.normals[0]).multiplyScalar(ct.x),A.copy(R.binormals[0]).multiplyScalar(ct.y),N.copy(_[0]).add(w).add(A),wt(N.x,N.y,N.z)):wt(ct.x,ct.y,0)}for(let I=1;I<=h;I++)for(let ct=0;ct<D;ct++){const tt=f?k(M[ct],Z[ct],ut):M[ct];x?(w.copy(R.normals[I]).multiplyScalar(tt.x),A.copy(R.binormals[I]).multiplyScalar(tt.y),N.copy(_[I]).add(w).add(A),wt(N.x,N.y,N.z)):wt(tt.x,tt.y,u/h*I)}for(let I=p-1;I>=0;I--){const ct=I/p,tt=d*Math.cos(ct*Math.PI/2),ft=g*Math.sin(ct*Math.PI/2)+v;for(let rt=0,Rt=C.length;rt<Rt;rt++){const St=k(C[rt],$[rt],ft);wt(St.x,St.y,u+tt)}for(let rt=0,Rt=E.length;rt<Rt;rt++){const St=E[rt];st=it[rt];for(let Dt=0,ne=St.length;Dt<ne;Dt++){const P=k(St[Dt],st[Dt],ft);x?wt(P.x,P.y+_[h-1].y,_[h-1].x+tt):wt(P.x,P.y,u+tt)}}}B(),et();function B(){const I=i.length/3;if(f){let ct=0,tt=D*ct;for(let ft=0;ft<G;ft++){const rt=F[ft];At(rt[2]+tt,rt[1]+tt,rt[0]+tt)}ct=h+p*2,tt=D*ct;for(let ft=0;ft<G;ft++){const rt=F[ft];At(rt[0]+tt,rt[1]+tt,rt[2]+tt)}}else{for(let ct=0;ct<G;ct++){const tt=F[ct];At(tt[2],tt[1],tt[0])}for(let ct=0;ct<G;ct++){const tt=F[ct];At(tt[0]+D*h,tt[1]+D*h,tt[2]+D*h)}}n.addGroup(I,i.length/3-I,0)}function et(){const I=i.length/3;let ct=0;Q(C,ct),ct+=C.length;for(let tt=0,ft=E.length;tt<ft;tt++){const rt=E[tt];Q(rt,ct),ct+=rt.length}n.addGroup(I,i.length/3-I,1)}function Q(I,ct){let tt=I.length;for(;--tt>=0;){const ft=tt;let rt=tt-1;rt<0&&(rt=I.length-1);for(let Rt=0,St=h+p*2;Rt<St;Rt++){const Dt=D*Rt,ne=D*(Rt+1),P=ct+ft+Dt,b=ct+rt+Dt,J=ct+rt+ne,nt=ct+ft+ne;_t(P,b,J,nt)}}}function wt(I,ct,tt){l.push(I),l.push(ct),l.push(tt)}function At(I,ct,tt){Gt(I),Gt(ct),Gt(tt);const ft=i.length/3,rt=y.generateTopUV(n,i,ft-3,ft-2,ft-1);It(rt[0]),It(rt[1]),It(rt[2])}function _t(I,ct,tt,ft){Gt(I),Gt(ct),Gt(ft),Gt(ct),Gt(tt),Gt(ft);const rt=i.length/3,Rt=y.generateSideWallUV(n,i,rt-6,rt-3,rt-2,rt-1);It(Rt[0]),It(Rt[1]),It(Rt[3]),It(Rt[1]),It(Rt[2]),It(Rt[3])}function Gt(I){i.push(l[I*3+0]),i.push(l[I*3+1]),i.push(l[I*3+2])}function It(I){r.push(I.x),r.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ax(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new zo[i.type]().fromJSON(i)),new ec(n,t.options)}}const Tx={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-u),new ht(f,1-g),new ht(v,1-m)]:[new ht(a,1-l),new ht(h,1-u),new ht(d,1-g),new ht(p,1-m)]}};function Ax(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class nc extends tc{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nc(t.radius,t.detail)}}class Ys extends ke{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new S,g=new ht;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const y=m+p,_=y,x=y+n+1,R=y+n+2,A=y+1;a.push(_,x,A),a.push(x,R,A)}}this.setIndex(a),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ho extends ke{constructor(t=new Ko([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new le(i,3)),this.setAttribute("normal",new le(r,3)),this.setAttribute("uv",new le(o,2));function c(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;zi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const y=g[p];zi.isClockWise(y)===!0&&(g[p]=y.reverse())}const v=zi.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const y=g[p];d=d.concat(y)}for(let p=0,m=d.length;p<m;p++){const y=d[p];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=v.length;p<m;p++){const y=v[p],_=y[0]+u,x=y[1]+u,R=y[2]+u;n.push(_,x,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return wx(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Ho(n,t.curveSegments)}}function wx(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class or extends ke{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new S,f=new S,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const y=[],_=m/n;let x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const A=R/e;u.x=-t*Math.cos(i+A*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+A*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(A+x,1-_),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const _=h[m][y+1],x=h[m][y],R=h[m+1][y],A=h[m+1][y+1];(m!==0||o>0)&&d.push(_,x,A),(m!==n-1||l<Math.PI)&&d.push(x,R,A)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ic extends ke{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new S,u=new S,f=new S;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,y=(i+1)*d+g;o.push(v,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ic(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Jo extends ke{constructor(t=new Cf(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new S,l=new S,c=new ht;let h=new S;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function v(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),y(),m()}function p(_){h=t.getPointAt(_/e,h);const x=o.normals[_],R=o.binormals[_];for(let A=0;A<=i;A++){const w=A/i*Math.PI*2,N=Math.sin(w),O=-Math.cos(w);l.x=O*x.x+N*R.x,l.y=O*x.y+N*R.y,l.z=O*x.z+N*R.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let x=1;x<=i;x++){const R=(i+1)*(_-1)+(x-1),A=(i+1)*_+(x-1),w=(i+1)*_+x,N=(i+1)*(_-1)+x;g.push(R,A,N),g.push(A,w,N)}}function y(){for(let _=0;_<=e;_++)for(let x=0;x<=i;x++)c.x=_/e,c.y=x/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Jo(new zo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class sc extends qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _i extends sc{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Qo extends qn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Vt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}function So(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Rx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Cx(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Qh(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Nf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class Xr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Px extends Xr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vs,endingEnd:Vs}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ws:r=t,a=2*e-n;break;case Do:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ws:o=t,l=2*n-e;break;case Do:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,y=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*v+.5*g,x=d*p-d*v;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+y*o[c+R]+_*o[l+R]+x*o[u+R];return r}}class Uf extends Xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}}class Lx extends Xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class si{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=So(e,this.TimeBufferType),this.values=So(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:So(t.times,Array),values:So(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Px(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case ir:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return ir;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Rx(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===la,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=ir;class hr extends si{}hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Ur;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ff extends si{}Ff.prototype.ValueTypeName="color";class ar extends si{}ar.prototype.ValueTypeName="number";class Ix extends Xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Ae.slerpFlat(r,0,o,c-a,o,c,l);return r}}class gs extends si{InterpolantFactoryMethodLinear(t){return new Ix(this.times,this.values,this.getValueSize(),t)}}gs.prototype.ValueTypeName="quaternion";gs.prototype.DefaultInterpolation=ir;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class ur extends si{}ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Ur;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;class lr extends si{}lr.prototype.ValueTypeName="vector";class Al{constructor(t,e=-1,n,i=Hl){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Fn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Nx(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(si.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=Cx(l);l=Qh(l,1,h),c=Qh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ar(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,v){if(d.length!==0){const p=[],m=[];Nf(d,p,m,g),p.length!==0&&v.push(new u(f,p,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(const v in d){const p=[],m=[];for(let y=0;y!==f[g].morphTargets.length;++y){const _=f[g];p.push(_.time),m.push(_.morphTarget===v?1:0)}i.push(new ar(".morphTargetInfluence["+v+"]",p,m))}l=d.length*o}else{const d=".bones["+e[u].name+"]";n(lr,d+".position",f,"pos",i),n(gs,d+".quaternion",f,"rot",i),n(lr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Dx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ar;case"vector":case"vector2":case"vector3":case"vector4":return lr;case"color":return Ff;case"quaternion":return gs;case"bool":case"boolean":return hr;case"string":return ur}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Nx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Dx(s.type);if(s.times===void 0){const e=[],n=[];Nf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Fi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Ux{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const Fx=new Ux;class fr{constructor(t){this.manager=t!==void 0?t:Fx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}fr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ui={};class Ox extends Error{constructor(t,e){super(t),this.response=e}}class Of extends fr{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Fi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ui[t]!==void 0){ui[t].push({onLoad:e,onProgress:n,onError:i});return}ui[t]=[],ui[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ui[t],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0;let v=0;const p=new ReadableStream({start(m){y();function y(){u.read().then(({done:_,value:x})=>{if(_)m.close();else{v+=x.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let A=0,w=h.length;A<w;A++){const N=h[A];N.onProgress&&N.onProgress(R)}m.enqueue(x),y()}})}}});return new Response(p)}else throw new Ox(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Fi.add(t,c);const h=ui[t];delete ui[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=ui[t];if(h===void 0)throw this.manager.itemError(t),c;delete ui[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Bx extends fr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Fi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Fr("img");function l(){h(),Fi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class kx extends fr{constructor(t){super(t)}load(t,e,n,i){const r=new Ve,o=new Bx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class ta extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}const za=new Kt,tu=new S,eu=new S;class rc{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ql,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(tu),eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eu),e.updateMatrixWorld(),za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(za),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class zx extends rc{constructor(){super(new vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=sr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Bf extends ta{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new zx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const nu=new Kt,br=new S,Ha=new S;class Hx extends rc{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),br.setFromMatrixPosition(t.matrixWorld),n.position.copy(br),Ha.copy(n.position),Ha.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ha),n.updateMatrixWorld(),i.makeTranslation(-br.x,-br.y,-br.z),nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu)}}class Gx extends ta{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Hx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Vx extends rc{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kf extends ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Vx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wx extends ta{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Pr{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Xx extends fr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Fi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Fi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Fi.add(t,l),r.manager.itemStart(t)}}class $x{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=iu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=iu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function iu(){return(typeof performance>"u"?Date:performance).now()}class qx{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Ae.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const o=this._workIndex*r;Ae.multiplyQuaternionsFlat(t,o,t,e,t,n),Ae.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){const a=e+o;t[a]=t[a]+t[n+o]*i}}}const oc="\\[\\]\\.:\\/",Yx=new RegExp("["+oc+"]","g"),ac="[^"+oc+"]",jx="[^"+oc.replace("\\.","")+"]",Kx=/((?:WC+[\/:])*)/.source.replace("WC",ac),Zx=/(WCOD+)?/.source.replace("WCOD",jx),Jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),Qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),ty=new RegExp("^"+Kx+Zx+Jx+Qx+"$"),ey=["material","materials","bones","map"];class ny{constructor(t,e,n){const i=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class fe{constructor(t,e,n){this.path=e,this.parsedPath=n||fe.parseTrackName(e),this.node=fe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new fe.Composite(t,e,n):new fe(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yx,"")}static parseTrackName(t){const e=ty.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);ey.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=fe.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}fe.Composite=ny;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class iy{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,o=r.length,a=new Array(o),l={endingStart:Vs,endingEnd:Vs};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=np,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case sp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Hl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const o=n===ip;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===ep){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Ws,i.endingEnd=Ws):(t?i.endingStart=this.zeroSlopeAtStart?Ws:Vs:i.endingStart=Do,e?i.endingEnd=this.zeroSlopeAtEnd?Ws:Vs:i.endingEnd=Do)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}}const sy=new Float32Array(1);class ry extends xs{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=i[u],d=f.name;let g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;g=new qx(fe.create(n,d,v),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Uf(new Float32Array(2),new Float32Array(2),1,sy),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let o=typeof t=="string"?Al.findByName(i,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Hl),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new iy(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){const n=e||this._root,i=n.uuid,r=typeof t=="string"?Al.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const su=new Kt;class oy{constructor(t,e,n=0,i=1/0){this.ray=new Wr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Xl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(su),this}intersectObject(t,e=!0,n=[]){return wl(t,this,n,e),n.sort(ru),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)wl(t[i],this,n,e);return n.sort(ru),n}}function ru(s,t){return s.distance-t.distance}function wl(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)wl(i[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);function _s(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ke;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=ou(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const g=ou(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ou(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Oe(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function au(s,t){if(t===rp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===_l||t===tf){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===_l)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}const jn=-1.1,ay=.88,ly=.92,zr=ay,Hr=ly,cy=1.33,hy=[{x:-.893,z:-.325},{x:-1.182,z:-.923},{x:-1.046,z:-1.61},{x:-.588,z:-2.193},{x:.588,z:-2.193},{x:1.046,z:-1.61},{x:1.182,z:-.923},{x:.893,z:-.325}];function lc(s){if(s===9)return{seats:hy.map(a=>({...a})),dealer:{x:0,z:-2.3}};const t=Math.max(1,s-1),e=Math.ceil(t/2),n=270/t,i=(a,l)=>{const c=a*Math.PI/180;return{x:Math.cos(c)*zr*l,z:jn+Math.sin(c)*Hr*l}},r=[];let o={x:0,z:-2.3};for(let a=0;a<=t;a++){const l=135+a*n;a===e?o=i(l,1.3):r.push(i(l,cy))}return{seats:r,dealer:o}}function uy(s){const t=-s.x,e=jn-s.z,n=Math.hypot(t,e)||1,i={x:t/n,z:e/n};return{toC:i,side:{x:-i.z,z:i.x}}}const fy=[100,500,1e3,5e3,25e3,1e5,5e5,25e5],dy=20;function py(s,t=100){const e=s.filter(a=>a>0);if(!e.length)return t;const n=e.reduce((a,l)=>a+l,0)/e.length,i=Math.max(t,n/dy),r=10**Math.floor(Math.log10(i)),o=i/r;return(o<1.5?1:o<3.5?2:o<7.5?5:10)*r}function my(s,t,e=0,n=10,i=120){if(!(s>0)||!(t>0))return[];const r=Math.min(i,Math.max(1,Math.round(s/t))),o=[];for(let a=r,l=0;a>0;l++){const c=Math.min(n,a);o.push({denom:(e*3+l*5)%fy.length,count:c}),a-=c}return o}function gy(s,t,e){const n=new Set(s),i=[];for(let r=1;r<=e;r++){const o=(t+r)%e;n.has(o)&&i.push(o)}return[...i,...i]}const ge={dealGap:.15,dealWindup:.105,dealGrip:.067,dealReturn:.045,dealFly:.28,burnFly:.18,boardFirst:.33,boardGap:.16,boardSlide:.3,flipGap:.14,flip:.22,riverSlowWait:.7,riverSlowFlip:1.1};function _y(s){return s>0?Math.round((ge.dealWindup+(s-1)*ge.dealGap+ge.dealFly+.12)*1e3):0}function zf(s,t){const e=s==="flop"?3:1,n=s==="river"&&t,i=n?ge.riverSlowFlip:ge.flip,r=ge.boardFirst+(e-1)*ge.boardGap+ge.boardSlide+(n?ge.riverSlowWait:0),o=Array.from({length:e},(a,l)=>({release:ge.boardFirst+l*ge.boardGap,flip:r+l*ge.flipGap}));return{slow:n,flipDuration:i,cards:o,end:r+(e-1)*ge.flipGap+i+(n?.5:.12)}}function vy(s,t){return Math.round(zf(s,t).end*1e3)}const sn={line:.632,oppCard:.62,cardGap:0,puckR:.1,tentScale:1,boardZ:-.948,pot:[-.16,.749],normal:{pull:.236,cards:[-10.366,.754],stack:[4.788,.742],bet:[12.883,.366],puck:[9.823,.209],tent:[-2.754,.513],fold:[-2.754,.513],show:[7,.6]},near:{pull:.555,cards:[-9.752,.751],stack:[3.306,.741],bet:[26.002,.563],puck:[4.928,.749],tent:[6.414,.513],fold:[6.414,.513],show:[0,.86]},hero:{stack:{x:.36,z:-.3},bet:{x:-.074,z:-.756},puck:{x:-.333,z:-.404},tent:{x:.006,z:-.614},fold:{x:.006,z:-.614},showTent:{x:0,z:-.468,scale:.52}},hole:[{x:-.108,z:-.52,ry:.06},{x:.108,z:-.52,ry:-.06}],heroShowZ:-.5,fold:{push:[0,0],across:.008,jitter:.004,spread:[.01,.025],yaw:.18,twist:[.03,.1]},heroFold:{scale:.62,across:.01,jitter:.005,spread:[.015,.035],yaw:.18,twist:[.03,.1]}},lu=sn.line,cu=.104;function xy(s){const t=s<=4?2:3,e=Math.ceil(s/t);return Array.from({length:s},(n,i)=>{const r=i/t|0,o=Math.min(t,s-r*t);return{a:(i%t-(o-1)/2)*cu,b:(r-(e-1)/2)*cu}})}function hu(s,t=sn){const e=lc(s).dealer,n=Math.atan2((e.z-jn)/Hr,e.x/zr)+t.pot[0]*Math.PI/180;return{x:Math.cos(n)*zr*t.pot[1],z:jn+Math.sin(n)*Hr*t.pot[1]}}function yy(s,t=sn){const e=lc(s),n=[],i=t.hero;n.push({L:0,seat:{x:0,z:0},sign:0,toC:{x:0,z:-1},side:{x:1,z:0},near:!1,cards:{x:0,z:-.5},stack:i.stack,bet:i.bet,puck:i.puck,tent:i.tent,fold:i.fold,show:{x:0,z:-.53}});for(let r=1;r<s;r++){const o=e.seats[r-1],a=r===1||r===s-1,l=o.x<0?1:-1,c=Math.atan2((o.z-jn)/Hr,o.x/zr)*180/Math.PI,h=a?t.near:t.normal,u=a?90:-90,f=(c-u+540)%360-180,d=u+f*(1-h.pull),g=(m,[y,_])=>{const x=(m+l*y)*Math.PI/180;return{x:Math.cos(x)*zr*_,z:jn+Math.sin(x)*Hr*_}},{toC:v,side:p}=uy(o);n.push({L:r,seat:o,sign:l,toC:v,side:p,near:a,cards:g(c,h.cards),stack:g(c,h.stack),bet:g(d,h.bet),puck:g(d,h.puck),tent:g(d,h.tent),fold:g(d,h.fold),show:g(c,h.show)})}return n}function My(s,t){const e=(o,a)=>o+t()*(a-o),n=e(s.push[0],s.push[1]),i=e(-s.across,s.across),r=e(-s.yaw,s.yaw);return[0,1].map(o=>{const a=n+e(-s.jitter,s.jitter),l=i+(o-.5)*e(s.spread[0],s.spread[1]);return{u:a,w:l,yaw:r+(o?1:-1)*e(s.twist[0],s.twist[1])}})}function by(s,t){const e=(r,o)=>r+t()*(o-r),n=e(-s.across,s.across),i=e(-s.yaw,s.yaw);return[0,1].map(r=>{const o=e(-s.jitter,s.jitter);return{dx:n+(r-.5)*e(s.spread[0],s.spread[1]),dz:o,ry:i+(r?1:-1)*e(s.twist[0],s.twist[1])}})}const ot={ink:"#1a1423",black:"#120d1c",cream:"#fff5dc",white:"#ffffff",felt:"#3a8fd0",feltLine:"#a8dcff",wine:"#a3172f",plumDark:"#2a2238",plumDeep:"#1a1423",amber:"#ffe066",amberDark:"#f5c02e",gold:"#c98a1b",wood:"#b07a4f",red:"#e83b3b",navy:"#1a2f6e",teal:"#2ec4a8",grey:"#7d7396",olive:"#2e9a4f",brown:"#7a4a2c",skin:"#ffd9b8",rose:"#ff7a6b",blue:"#2a5bd7",orange:"#f07f1f",sky:"#4fa3ff",beige:"#e9d8b8",beigeDark:"#cdb48a",ledBlue:"#1f6fa8",ledLight:"#a8dcff"},Un='"Avenir Next", "Arial Black", "Helvetica Neue", Arial, sans-serif';function En(s,t,e,{repeat:n=!1,mip:i=!0}={}){const r=document.createElement("canvas");r.width=s,r.height=t;const o=r.getContext("2d");e(o,s,t);const a=new jv(r);return a.magFilter=Ze,a.minFilter=i?ei:Ze,a.generateMipmaps=i,a.anisotropy=4,n&&(a.wrapS=a.wrapT=ps),a.userData.base=r,a.userData.refresh=()=>{a.needsUpdate=!0},a}function Lr(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}function Gi(s,t,e,n,i,r){s.fillStyle=r;const o=i*.27;if(t==="h")s.beginPath(),s.moveTo(e,n+i*.48),s.bezierCurveTo(e-i*.62,n+i*.05,e-i*.45,n-i*.55,e,n-i*.22),s.bezierCurveTo(e+i*.45,n-i*.55,e+i*.62,n+i*.05,e,n+i*.48),s.fill();else if(t==="d")s.beginPath(),s.moveTo(e,n-i*.52),s.quadraticCurveTo(e+i*.16,n-i*.16,e+i*.4,n),s.quadraticCurveTo(e+i*.16,n+i*.16,e,n+i*.52),s.quadraticCurveTo(e-i*.16,n+i*.16,e-i*.4,n),s.quadraticCurveTo(e-i*.16,n-i*.16,e,n-i*.52),s.fill();else if(t==="s")s.beginPath(),s.moveTo(e,n-i*.5),s.bezierCurveTo(e+i*.62,n-i*.02,e+i*.45,n+i*.5,e+i*.04,n+i*.18),s.lineTo(e-i*.04,n+i*.18),s.bezierCurveTo(e-i*.45,n+i*.5,e-i*.62,n-i*.02,e,n-i*.5),s.fill(),s.beginPath(),s.moveTo(e-i*.05,n+i*.1),s.lineTo(e+i*.05,n+i*.1),s.lineTo(e+i*.17,n+i*.5),s.lineTo(e-i*.17,n+i*.5),s.closePath(),s.fill();else{s.beginPath();for(const[a,l]of[[0,-.22],[-.23,.08],[.23,.08]])s.moveTo(e+a*i+o,n+l*i),s.arc(e+a*i,n+l*i,o,0,Math.PI*2);s.fill(),s.beginPath(),s.moveTo(e-i*.05,n),s.lineTo(e+i*.05,n),s.lineTo(e+i*.17,n+i*.5),s.lineTo(e-i*.17,n+i*.5),s.closePath(),s.fill()}}const Ir=128,Jn=178;function Sy(s){Lr(s,2,2,Ir-4,Jn-4,11)}const Ga=new Map;function Ey(s){return Ga.has(s)||Ga.set(s,new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=s})),Ga.get(s)}function Ty(s){Sy(s),s.fillStyle=ot.white,s.fill(),s.lineWidth=2.5,s.strokeStyle="#b4accb",s.stroke(),Lr(s,10,10,Ir-20,Jn-20,4),s.fillStyle=ot.white,s.fill(),s.save(),s.clip(),s.strokeStyle="#1a1423",s.lineWidth=3.2;for(let t=-Jn;t<Ir+Jn;t+=9)s.beginPath(),s.moveTo(t,0),s.lineTo(t+Jn,Jn),s.stroke(),s.beginPath(),s.moveTo(t,Jn),s.lineTo(t+Jn,0),s.stroke();s.restore();for(const[t,e,n]of[[24,30,!1],[Ir-24-70,Jn-30-26,!0]])s.save(),s.translate(t+35,e+13),n&&s.rotate(Math.PI),s.fillStyle=ot.white,s.fillRect(-35,-13,70,26),s.strokeStyle="#1a1423",s.lineWidth=2,s.strokeRect(-35,-13,70,26),Gi(s,"s",-22,0,16,"#1a1423"),s.fillStyle="#1a1423",s.font=`800 10px ${Un}`,s.textAlign="left",s.textBaseline="middle",s.fillText("POKER",-12,-5),s.fillText("FACE",-12,6),s.restore()}const Ge={W:2048,H:1024,cw:157,ch:204,fx:4,fy:2,fw:148,fh:199},Ay="A23456789TJQK",wy="shdc";function Rl(s,t){const e=s?Ay.indexOf(s):0,n=s?wy.indexOf(t):4;if(e<0||n<0)throw new Error(`沒有這張牌:${s}${t}`);const i=e*Ge.cw+Ge.fx,r=n*Ge.ch+Ge.fy;return[i/Ge.W,1-(r+Ge.fh)/Ge.H,(i+Ge.fw)/Ge.W,1-r/Ge.H]}function Ry(s="./cards/atlas.webp"){const t=En(Ge.W,Ge.H,n=>{n.save(),n.translate(Ge.fx,4*Ge.ch+Ge.fy),n.scale(Ge.fw/Ir,Ge.fh/Jn),Ty(n),n.restore()}),e=Ey(s).then(n=>{t.userData.base.getContext("2d").drawImage(n,0,0,Ge.W,Ge.H),t.userData.refresh()});return{tex:t,ready:e}}function Cy(){return En(128,128,s=>{const t="rgb(0,255,0)",e="rgb(0,0,255)",n="rgb(255,0,0)",i="rgb(255,255,255)";s.fillStyle="rgb(0,0,0)",s.fillRect(0,0,128,128);for(let a=0;a<8;a++)s.fillStyle=a%2?e:t,s.fillRect(a*8+2,112,4,16);const r=96,o=32;for(let a=0;a<8;a++){const l=a/8*Math.PI*2-.16,c=l+.32;s.fillStyle=a%2?e:t,s.beginPath(),s.arc(r,o,31,l,c),s.arc(r,o,24,c,l,!0),s.closePath(),s.fill()}s.fillStyle=n,s.beginPath(),s.arc(r,o,19,0,Math.PI*2),s.fill(),s.strokeStyle=i,s.lineWidth=1.6,s.beginPath(),s.arc(r,o,16,0,Math.PI*2),s.stroke(),Gi(s,"s",r,o,16,i)})}function Py(){return En(256,128,s=>{s.fillStyle=ot.white,s.fillRect(0,0,256,128),s.strokeStyle="#c9c2d8",s.lineWidth=3,s.beginPath(),s.arc(64,64,56,0,Math.PI*2),s.stroke(),s.fillStyle=ot.ink,s.font=`900 23px ${Un}`,s.textAlign="center",s.textBaseline="middle",s.fillText("DEALER",64,65),s.fillStyle=ot.ink,s.fillRect(128,0,128,10),s.fillRect(128,118,128,10)})}const Gr={side:.2,round:.022,box:.2,minX:-.1,minY:-.0577};function Hf(s=1){const t=Gr.side*Math.sqrt(3)/2*s,e=Gr.side*s;return[[0,2*t/3],[-e/2,-t/3],[e/2,-t/3]]}function Ly(){const s=Gr,t=([n,i])=>[128*(n-s.minX)/s.box,128*(1-(i-s.minY)/s.box)],e=(n,i,r)=>{const o=Hf(i).map(t);n.beginPath();for(let a=0;a<3;a++){const l=o[a],c=o[(a+1)%3],h=o[(a+2)%3],u=[(l[0]+c[0])/2,(l[1]+c[1])/2];a===0&&n.moveTo(u[0],u[1]),n.arcTo(c[0],c[1],h[0],h[1],r),n.lineTo((c[0]+h[0])/2,(c[1]+h[1])/2)}n.closePath()};return En(256,128,n=>{n.fillStyle="#d3202f",n.fillRect(0,0,256,128),n.fillStyle="#a3172f",n.fillRect(128,0,128,128),n.strokeStyle=ot.white,n.lineWidth=4.5,e(n,.8,8),n.stroke(),n.fillStyle=ot.white,n.font=`900 21px ${Un}`,n.textAlign="center",n.textBaseline="middle";const[i,r]=t([0,0]);n.fillText("ALL IN",i,r+6)})}function Iy(){return En(512,512,(s,t,e)=>{s.fillStyle=ot.felt,s.fillRect(0,0,t,e),s.strokeStyle=ot.feltLine,s.lineWidth=5,s.beginPath(),s.ellipse(t/2,e/2,t/2*lu,e/2*lu,0,0,Math.PI*2),s.stroke(),Gi(s,"s",t/2,66,44,ot.white)})}function Dy(){return En(128,128,s=>{s.fillStyle=ot.wine,s.fillRect(0,0,128,128);for(const[t,e]of[[32,32],[96,96]]){s.strokeStyle=ot.amberDark,s.lineWidth=4,s.beginPath(),s.arc(t,e,18,0,Math.PI*2),s.stroke(),s.strokeStyle=ot.gold,s.lineWidth=3,s.beginPath(),s.arc(t,e,9,0,Math.PI*2),s.stroke(),s.fillStyle=ot.amberDark;for(let n=0;n<8;n++){const i=n/8*Math.PI*2;s.beginPath(),s.arc(t+Math.cos(i)*25,e+Math.sin(i)*25,3.5,0,Math.PI*2),s.fill()}s.fillStyle=ot.blue,s.beginPath(),s.arc(t,e,4,0,Math.PI*2),s.fill()}for(const[t,e]of[[96,32],[32,96]])s.fillStyle=ot.navy,s.beginPath(),s.moveTo(t,e-16),s.lineTo(t+16,e),s.lineTo(t,e+16),s.lineTo(t-16,e),s.closePath(),s.fill(),s.strokeStyle=ot.sky,s.lineWidth=3,s.stroke(),s.fillStyle=ot.beige,s.beginPath(),s.arc(t,e,3,0,Math.PI*2),s.fill()},{repeat:!0})}function Ny(){return En(128,128,s=>{s.fillStyle=ot.beige,s.fillRect(0,0,128,128),s.strokeStyle=ot.beigeDark,s.lineWidth=3,s.strokeRect(14,14,100,66),s.fillStyle=ot.beigeDark,s.fillRect(0,0,5,128),s.fillStyle=ot.amberDark,s.fillRect(0,4,128,4),s.fillStyle=ot.wood,s.fillRect(0,92,128,36),s.fillStyle=ot.brown,s.fillRect(0,92,128,4)},{repeat:!0})}function js(s){return En(256,128,t=>{const e=t.createLinearGradient(0,0,0,128);if(e.addColorStop(0,ot.navy),e.addColorStop(1,ot.blue),t.fillStyle=e,t.fillRect(0,0,256,128),t.strokeStyle=ot.ledLight,t.lineWidth=4,t.strokeRect(2,2,252,124),t.textBaseline="middle",s===2||s===3){t.fillStyle=s===2?"#3b1f6e":"#5e1129",t.fillRect(4,4,248,120),t.strokeStyle=ot.amber,t.lineWidth=4,t.strokeRect(8,8,240,112),t.textAlign="center",t.font=`900 ${s===2?38:32}px ${Un}`,t.fillStyle=ot.amber,t.fillText(s===2?"FINAL":"HAND FOR",128,46),t.fillStyle=ot.white,t.fillText(s===2?"TABLE":"HAND",128,88);return}if(s===1){t.font=`900 26px ${Un}`,t.fillStyle=ot.amber,t.fillText("LEVEL 7",16,26),t.font=`700 20px ${Un}`;for(let n=0;n<3;n++)t.fillStyle=ot.white,t.fillText(`${n+1}`,16,60+n*24),t.fillStyle=ot.ledLight,t.fillRect(40,52+n*24,150-n*30,14);return}Gi(t,"s",46,64,56,ot.white),t.font=`900 40px ${Un}`,t.fillStyle=ot.white,t.fillText("POKER",86,46),t.fillStyle=ot.ledLight,t.fillText("FACE",92,88)})}function Uy(){return En(64,64,s=>{s.fillStyle=ot.plumDark,s.fillRect(0,0,64,64),s.fillStyle=ot.ink,s.fillRect(0,0,64,4),s.fillRect(0,0,4,64),s.fillStyle=ot.white,s.beginPath(),s.arc(34,34,5,0,Math.PI*2),s.fill()},{repeat:!0})}const Ke={cols:16,rows:4,dealer:12,FRONT:0,BACK:1,LEFT:2,RIGHT:3};function Fy(){const s=[ot.plumDark,ot.grey,ot.red,ot.blue,ot.cream,ot.olive,ot.orange,ot.black,ot.sky,ot.wine,ot.beigeDark,ot.teal],t=[ot.brown,ot.grey,ot.cream,ot.wood,ot.white,ot.black,ot.amberDark,"#b4accb"],e=(i,r,o,a,l)=>{i.beginPath(),i.ellipse(r,o,a,l,0,0,Math.PI*2),i.fill()},n=(i,r,o,a)=>{const l=o?ot.black:s[r%s.length],c=t[(r*5+1)%t.length],h=!o&&r%3===0?s[(r+3)%s.length]:null,u=r%2===0;if(a===Ke.FRONT||a===Ke.BACK){i.fillStyle=l,Lr(i,6,62,52,62,16),i.fill(),o&&a===Ke.FRONT&&(i.fillStyle=ot.white,i.fillRect(27,64,10,60),i.fillStyle=ot.red,i.fillRect(28,68,8,5)),i.fillStyle=c;for(const[f,d]of u?[[16,14],[48,14]]:[[8,26],[56,26]])e(i,f,d,9,9);if(e(i,32,38,24,22),h&&(i.fillStyle=h,i.beginPath(),i.ellipse(32,24,24,12,0,Math.PI,Math.PI*2),i.fill(),a===Ke.FRONT&&i.fillRect(32,22,26,5)),a===Ke.FRONT){if(i.fillStyle=ot.black,i.fillRect(19,42,9,3),i.fillRect(36,42,9,3),!o&&r%2===0){i.fillStyle=ot.white,i.strokeStyle=ot.ink,i.lineWidth=1.5;for(const f of[22,32])i.fillRect(f,74,10,14),i.strokeRect(f,74,10,14)}o&&(i.fillStyle=ot.white,i.fillRect(24,80,16,4))}else o&&(i.fillStyle=ot.white,i.fillRect(6,62,52,4));return}i.fillStyle=l,Lr(i,14,62,38,62,14),i.fill(),o&&(i.fillStyle=ot.white,i.fillRect(40,64,8,60)),i.fillStyle=c,e(i,u?24:16,u?14:26,8,9),e(i,30,38,21,21),e(i,47,45,10,8),h&&(i.fillStyle=h,i.beginPath(),i.ellipse(30,26,22,11,0,Math.PI,Math.PI*2),i.fill(),i.fillRect(30,24,26,5)),i.fillStyle=ot.black,i.fillRect(40,38,6,3),e(i,56,44,2.5,2.5),i.fillStyle=l,Lr(i,34,76,26,12,6),i.fill()};return En(1024,512,i=>{for(let r=0;r<=Ke.dealer;r++)for(let o=0;o<Ke.rows;o++)i.save(),i.translate(r*64,o*128),o===Ke.LEFT&&(i.translate(64,0),i.scale(-1,1)),n(i,r,r===Ke.dealer,o===Ke.LEFT?Ke.RIGHT:o),i.restore()})}function Oy(){const s=En(256,128,()=>{});return s.userData.draw=(t,e)=>{const n=s.userData.base.getContext("2d");n.fillStyle=ot.black,n.fillRect(0,0,256,128),n.fillStyle=ot.ledBlue,n.fillRect(0,0,256,6),n.fillRect(0,122,256,6),n.textAlign="center",n.textBaseline="middle",n.fillStyle=ot.white,n.font=`900 64px ${Un}`,n.fillText(t,128,52),n.fillStyle=ot.amber,n.font=`800 24px ${Un}`,n.fillText(e,128,104),s.userData.refresh()},s}const By={normal:["normal","smile"],poker:["poker","flat"],happy:["happy","grin"],shock:["shock","o"],think:["think","frown"],blink:["blink",null]},Hs=64*(10/14),ky={panda:{iris:"#1a1423",lid:"#24212b",rx:7,ry:7.5},white_cat:{iris:"#1fa7a8",lid:"#f8f5f0",rx:8.5,ry:9}};function uu(s,t,e,n,i,r){const o=ot.black;s.lineCap="round";const a=(g,v)=>{s.strokeStyle=o,s.lineWidth=3.2,s.beginPath(),s.moveTo(t-9,e-15+g-v*r),s.lineTo(t+9,e-15+g+v*r),s.stroke()};if(i==="happy"){s.strokeStyle=o,s.lineWidth=3.6,s.beginPath(),s.arc(t,e+5,8,Math.PI*1.1,Math.PI*1.9),s.stroke(),a(-3,0);return}if(i==="blink"){s.strokeStyle=o,s.lineWidth=3.4,s.beginPath(),s.moveTo(t-8,e+1),s.lineTo(t+8,e+1),s.stroke(),a(0,n==="leopard"?2:0);return}const l=n==="leopard",c=ky[n],h=i==="shock"?1.25:1,u=(c?.rx??(l?9:7.5))*h,f=(c?.ry??(l?6:8))*h,d=l||!!c||i==="shock"||i==="think";if(s.fillStyle=d?ot.white:o,s.beginPath(),s.ellipse(t,e,u,f,0,0,Math.PI*2),s.fill(),s.strokeStyle=o,s.lineWidth=2.4,s.stroke(),d){const g=i==="think"?-3:0,v=i==="think"?2*r:0,p=i==="shock"?2.6:4.2;s.fillStyle=c&&i!=="shock"?c.iris:l&&i!=="shock"?"#5f8f3a":o,s.beginPath(),s.arc(t+v,e+g,p,0,Math.PI*2),s.fill(),l&&i!=="shock"&&(s.fillStyle=o,s.fillRect(t+v-1,e+g-p,2,p*2))}s.fillStyle=ot.white,s.beginPath(),s.arc(t-u*.35,e-f*.35,1.8,0,Math.PI*2),s.fill(),i==="poker"&&(s.fillStyle=c?c.lid:l?"#d8ccc4":"#7a4a2c",s.fillRect(t-u-2,e-f-2,u*2+4,f+1),s.strokeStyle=o,s.lineWidth=3,s.beginPath(),s.moveTo(t-u,e-1),s.lineTo(t+u,e-1),s.stroke()),a(i==="shock"?-5:i==="think"?-3:0,l&&i==="normal"?2:i==="think"?-2:0)}function fu(s,t,e,n,i,r){const o=e+i/2,a=n+r/2;s.strokeStyle=ot.black,s.lineWidth=2.6,s.lineCap="round",s.beginPath(),t==="smile"?(s.arc(o-6,a-3,6,.15*Math.PI,.9*Math.PI),s.moveTo(o+12,a-2),s.arc(o+6,a-3,6,.1*Math.PI,.85*Math.PI),s.stroke()):t==="flat"?(s.moveTo(o-9,a),s.lineTo(o+9,a),s.stroke()):t==="frown"?(s.arc(o,a+7,8,1.2*Math.PI,1.8*Math.PI),s.stroke()):t==="grin"?(s.moveTo(o-11,a-4),s.lineTo(o+11,a-4),s.arc(o,a-4,11,0,Math.PI),s.closePath(),s.fillStyle="#c8202c",s.fill(),s.stroke()):(s.ellipse(o,a,6,7,0,0,Math.PI*2),s.fillStyle="#c8202c",s.fill(),s.stroke())}function du(s,t,e,n){const r="#241d22";if(s.save(),s.translate(t+n*4.5,20+5.5),s.rotate(-n*28*Math.PI/180),s.fillStyle=r,s.beginPath(),s.ellipse(0,0,16.5,21,0,0,Math.PI*2),s.fill(),s.restore(),s.lineCap="round",e==="blink"){s.strokeStyle="#9a939c",s.lineWidth=2.8,s.beginPath(),s.arc(t,15,10,.2*Math.PI,.8*Math.PI),s.stroke();return}if(e==="happy"){s.strokeStyle="#ffffff",s.lineWidth=4.2,s.beginPath(),s.arc(t,27,10,1.17*Math.PI,1.83*Math.PI),s.stroke();return}const o=e==="shock"?1.1:1,a=13.3*o,l=10.7*o;s.fillStyle="#ffffff",s.beginPath(),s.ellipse(t,20,a,l,0,0,Math.PI*2),s.fill();const c=e==="think"?-n*1:e==="shock"?0:-n*2.5,h=e==="think"?-4.5:e==="shock"?0:1.5,u=e==="shock"?.7:1;s.fillStyle="#100c10",s.beginPath(),s.ellipse(t+c,20+h,3.3*u,2.7*u,0,0,Math.PI*2),s.fill(),e==="poker"&&(s.save(),s.beginPath(),s.ellipse(t,20,a+.5,l+.5,0,0,Math.PI*2),s.clip(),s.fillStyle=r,s.fillRect(t-a-1,20-l-1,a*2+2,l*.95),s.restore())}function zy(s,t,e=!1){const[n,i]=By[t];return En(128,64,r=>{if(s==="panda"){du(r,34,e?"blink":n,-1),du(r,94,e?"blink":n,1),i&&fu(r,i,0,Hs,128/3,64-Hs);return}uu(r,34,Hs*.62,s,e?"blink":n,1),uu(r,94,Hs*.62,s,e?"blink":n,-1),i&&fu(r,i,0,Hs,128/3,64-Hs)})}const ds={teal:"#3ff2e0",violet:"#9b6bff",ice:"#7fd8ff"};function Hy(s,t,e,n){s.fillStyle=ot.white,s.beginPath(),s.arc(t,e,n,0,Math.PI*2),s.fill(),s.fillStyle="#0b1020",s.beginPath(),s.arc(t,e,n*.86,0,Math.PI*2),s.fill(),s.fillStyle=ot.white;for(let i=0;i<8;i++){const r=i/8*Math.PI*2;s.save(),s.translate(t+Math.cos(r)*n*.86,e+Math.sin(r)*n*.86),s.rotate(r),s.fillRect(-n*.1,-n*.16,n*.2,n*.32),s.restore()}s.fillStyle=ot.white,s.beginPath(),s.arc(t,e,n*.6,0,Math.PI*2),s.fill(),Gi(s,"s",t,e+n*.02,n*.75,"#0b1020")}function Gy(){return En(1024,128,s=>{s.fillStyle="#070a18",s.fillRect(0,0,1024,128),s.fillStyle=ds.teal,s.fillRect(0,0,1024,7),s.fillRect(0,121,1024,7),s.fillStyle=ds.violet,s.fillRect(0,11,1024,3),s.fillRect(0,114,1024,3),s.textBaseline="middle",s.textAlign="center",Hy(s,110,64,44),s.font=`900 60px ${Un}`,s.fillStyle=ot.white,s.fillText("POKER FACE",400,66),s.font=`900 44px ${Un}`,s.fillStyle=ot.amber,s.fillText("FINAL TABLE",820,66),Gi(s,"h",640,64,30,ot.rose),Gi(s,"d",990,64,30,ot.rose)},{repeat:!0})}function Vy(){return En(1024,256,s=>{s.fillStyle="#05060c",s.fillRect(0,0,1024,256),s.fillStyle=ds.teal,s.fillRect(0,0,1024,14),s.fillStyle=ds.violet,s.fillRect(0,240,1024,16),s.textBaseline="middle",s.textAlign="center",s.font=`900 108px ${Un}`,s.fillStyle=ot.white,s.fillText("POKER FACE",360,132),[["s",ot.white],["h",ot.rose],["d",ot.rose],["c",ot.white]].forEach(([t,e],n)=>Gi(s,t,748+n*72,128,62,e))},{repeat:!0})}class Va extends Bn{constructor(t,e,n,i){super(),this.ax=t,this.az=e,this.y=n,this.cz=i}getPoint(t,e=new S){const n=t*Math.PI*2;return e.set(Math.cos(n)*this.ax,this.y,this.cz+Math.sin(n)*this.az)}}function pu(s,t,e=!1){const n=new Map;for(const i of t){i.updateMatrixWorld(!0);const r=i.geometry.clone().applyMatrix4(i.matrixWorld);n.has(i.material)||n.set(i.material,[]),n.get(i.material).push(r)}for(const[i,r]of n){const o=new Ft(_s(r,!1),i);e&&(o.userData.decal=!0),s.add(o)}}function Wy({T:s,sprite:t,crowdCols:e,clockTex:n}){const i=new Nn;i.visible=!1;const r=[],o=[],a=(F,C={})=>new Je({color:F,...C}),l=a(ds.teal),c=a(ds.violet),h=a(16777215),u=a(ds.ice),f=a(16763210),d=s.cz,g=(F,C,k,D=d)=>{const G=new Ft(F.rotateX(-Math.PI/2),C);return G.position.set(0,k,D),G},v=(F,C,k,D,G,W=160)=>new Ft(new Jo(new Va(F,C,k,d),W,D,5,!0),G);r.push(g(new Js(15,48),a(658198),.001,0));const p=new Ft(new rn(15,15,10,48,1,!0),a(395021,{side:tn}));p.position.y=5;const m=new Ft(new Js(15,48).rotateX(Math.PI/2),a(329227));m.position.y=10,r.push(p,m),o.push(v(14.8,14.8,1.35,.03,l,96),v(14.8,14.8,1.5,.02,c,96)),o.forEach(F=>{F.position.z=-d}),r.push(g(new Js(3.3,64),a(1382441),.004)),o.push(g(new Ys(3.3,3.44,96),l,.006),g(new Ys(4.05,4.16,96),c,.006)),o.push(g(new Ys(2.3,2.36,80),a(3424378),.006)),o.push(v(s.ax+.2,s.az+.2,s.y-.07,.013,l,120)),o.push(g(new Ys(.46,.62,40),f,.008));const y=Vy();y.repeat.set(-9,1);const _=new Ft(new rn(6.2,6.2,1.05,96,1,!0),a(16777215,{map:y,side:tn}));_.position.set(0,.525,d),r.push(_),o.push(v(6.2,6.2,1.06,.03,l,120),v(6.2,6.2,.03,.025,c,120));for(const[F,C,k,D,G]of[[6.75,.95,1.3,.64,0],[7.45,1.15,1.3,.66,.5]]){const W=1.3333333333333333*Math.PI,$=Math.floor(F*W/D);for(let it=0;it<$;it++){const st=-W/2+(it+G)/$*W,Z=Math.sin(st)*F,ut=d-Math.cos(st)*F;r.push(t(k*.5,k,Z,C,ut,(it*7+Math.round(F*3))%e,0,d))}}const x=[a(16777215,{map:js(0)}),a(16777215,{map:js(2)})];[-46,-23,0,23,46].forEach((F,C)=>{const k=F*Math.PI/180,D=new Ft(new Sn(2.6,1.3),x[C%2]);D.position.set(Math.sin(k)*12.5,2.3,-Math.cos(k)*12.5),D.lookAt(0,2.3,0),r.push(D)});const R=Gy();R.repeat.set(-7,1);const A=new Ft(new rn(1,1,1,120,1,!0),a(16777215,{map:R,side:tn}));A.scale.set(9.5,1,8.5),A.position.set(0,2.85,d),r.push(A),o.push(v(9.5,8.5,2.35,.045,l),v(9.5,8.5,3.35,.045,c));const w=new Va(9.35,8.35,2.22,d),N=52;for(let F=0;F<N;F++){const C=w.getPoint(F/N),k=new Ft(new xn(.2,.11,.2),F%2?u:h);k.position.copy(C),o.push(k)}const O=a(2830144);r.push(v(9.2,8.2,3.55,.05,O),v(9.2,8.2,3.9,.05,O));const M=new Va(9.2,8.2,3.72,d);for(let F=0;F<40;F++){const C=new Ft(new xn(.05,.38,.05),O);C.position.copy(M.getPoint(F/40)),r.push(C)}const E=new Ft(new xn(2.16,1.12,.06),a(329228));E.position.set(0,2.85,d-8.5+.14);const X=new Ft(new Sn(2,1),a(16777215,{map:n}));return X.position.set(0,2.85,d-8.5+.18),i.add(E,X),pu(i,r),pu(i,o,!0),{group:i,update(F){y.offset.x=(y.offset.x+F*.035)%1,R.offset.x=(R.offset.x-F*.012)%1}}}const mi={y:.75,cz:-1.1,ax:.88,az:.92},vs=.088*3*(360/484),He=.088*3,mu=.05,Cl=.0085;let Pi=null;function Vr(){if(Pi)return Pi;const s=new Uint8Array([184,184,184,255,255,255,255,255]);return Pi=new jo(s,2,1,bn),Pi.minFilter=Pi.magFilter=Ne,Pi.generateMipmaps=!1,Pi.needsUpdate=!0,Pi}function Fe(s,t=null,e={}){return new Qo({color:s,map:t,gradientMap:Vr(),...e})}class Xy extends Bn{constructor(t,e,n,i){super(),this.ax=t,this.az=e,this.y=n,this.cz=i}getPoint(t,e=new S){const n=t*Math.PI*2;return e.set(Math.cos(n)*this.ax,this.y,this.cz+Math.sin(n)*this.az)}}function gu(s,t){const e=new Ko;return e.absellipse(0,0,s,t,0,Math.PI*2,!1,0),e}const _u=[0,1,1,1,0,0,1,0];function Gf(s,t,[e,n,i,r]){const o=s.attributes.uv;for(let a=0;a<4;a++)o.setXY(t+a,e+_u[a*2]*(i-e),n+_u[a*2+1]*(r-n));o.needsUpdate=!0}let Wa=null;function vu(s){Wa??(Wa=new Je({map:s,alphaTest:.5}));const t=new Sn(vs,He).rotateX(-Math.PI/2),e=new Sn(vs,He).rotateX(Math.PI/2).translate(0,-5e-4,0),n=_s([t,e],!1);Gf(n,4,Rl());const i=new Ft(n,Wa);return i.userData.sticker=!0,di(i,null),i}function di(s,t){s.userData.face!==t&&(s.userData.face=t,Gf(s.geometry,0,t?Rl(t[0],t[1]):Rl()))}function $y(){const s=new rn(mu,mu,Cl,12,1),t=s.attributes.uv,e=s.index;for(const n of s.groups){const i=new Set;for(let r=n.start;r<n.start+n.count;r++){const o=e.getX(r);if(i.has(o))continue;i.add(o);const a=t.getX(o),l=t.getY(o);n.materialIndex===0?t.setXY(o,a*.5,l*.125):t.setXY(o,.5+a*.5,.5+l*.5)}}return s.clearGroups(),s}const qy=$y(),Pl=[[3054159,16105518,8175850],[2761272,5219327,16777215],[8175850,16735416,16777215],[16105518,16735416,16777215],[15761183,2761272,16777215],[944992,16105518,8175850],[16752329,2761272,16777215],[15219515,8175850,16777215]].map(s=>s.map(t=>new Vt(t)));Pl.length;class Yy{constructor(t=1100){const e=Fe(16777215,Cy());e.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 accentA;
attribute vec3 accentB;
varying vec3 vAccA;
varying vec3 vAccB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
	vAccA = accentA;
	vAccB = accentB;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAccA;
varying vec3 vAccB;`).replace("#include <map_fragment>","vec4 chipTex = texture2D( map, vMapUv );").replace("#include <color_fragment>",["#include <color_fragment>","vec3 chipBase = diffuseColor.rgb;","float chipInk = chipTex.r * chipTex.g * chipTex.b;","diffuseColor.rgb = mix( diffuseColor.rgb, vAccA, chipTex.g * ( 1.0 - chipTex.r ) );","diffuseColor.rgb = mix( diffuseColor.rgb, vAccB, chipTex.b * ( 1.0 - chipTex.r ) );","diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.97, 0.96, 0.93 ), chipTex.r * ( 1.0 - chipInk ) );","diffuseColor.rgb = mix( diffuseColor.rgb, chipBase, chipInk );"].join(`
`))},this.geo=qy.clone(),this.part=new cs(new Float32Array(t),1),this.geo.setAttribute("part",this.part),this.accA=new cs(new Float32Array(t*3),3),this.accB=new cs(new Float32Array(t*3),3),this.geo.setAttribute("accentA",this.accA),this.geo.setAttribute("accentB",this.accB),this.mesh=new Sf(this.geo,e,t),this.mesh.instanceColor=new cs(new Float32Array(t*3),3),this.mesh.frustumCulled=!1,this.mesh.userData.sticker=!0,this.capacity=t,this.stacks=[]}add(t,e,n,i=1){const r={denom:t,count:e,pos:n.clone(),seed:i};return this.stacks.push(r),r}remove(t){const e=this.stacks.indexOf(t);e>=0&&this.stacks.splice(e,1)}update(){const t=this._t??(this._t={m:new Kt,q:new Ae,up:new S(0,1,0),one:new S(1,1,1),p:new S}),{m:e,q:n,up:i,one:r}=t;let o=0;this.stacks.forEach((a,l)=>{if(!a.hidden)for(let c=0;c<a.count&&o<this.capacity;c++,o++){const h=Math.sin(a.seed*97+c*13.1)*.5+.5;n.setFromAxisAngle(i,h*6.28),e.compose(t.p.set(a.pos.x+(h-.5)*.004,a.pos.y+Cl/2+c*Cl,a.pos.z+Math.cos(c*7.7+a.seed)*.002),n,r),this.mesh.setMatrixAt(o,e);const[u,f,d]=Pl[a.denom%Pl.length];this.mesh.setColorAt(o,u),this.accA.setXYZ(o,f.r,f.g,f.b),this.accB.setXYZ(o,d.r,d.g,d.b),this.part.setX(o,l+1)}}),this.mesh.count=o,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.part.needsUpdate=!0,this.accA.needsUpdate=!0,this.accB.needsUpdate=!0}}function xu(s){const t=new Nn,e=new Ft(new rn(.052,.064,1,8),Fe(ot.navy)),n=new Ft(new rn(.058,.058,.035,8),Fe(ot.white)),i=Fe(ot.skin),r=new Ft(new or(.056,10,8),i);r.scale.set(1,.72,1.25);const o=new Ft(new or(.024,8,6),i);t.add(e,n,r,o),[e,n,r,o].forEach((c,h)=>{c.geometry.setAttribute("part",new Oe(new Float32Array(c.geometry.attributes.position.count).fill(h+1),1))}),t.userData.sticker=!0;const a=new S(0,1,0),l=new S;return t.userData.update=(c,h)=>{const u=l.subVectors(c,h),f=u.length();u.normalize(),e.position.copy(h).addScaledVector(u,f/2),e.quaternion.setFromUnitVectors(a,u),e.scale.set(1,f,1),n.position.copy(c).addScaledVector(u,-.01),n.quaternion.copy(e.quaternion),r.position.copy(c).addScaledVector(u,.055),r.quaternion.copy(e.quaternion),r.rotateX(Math.PI/2),o.position.copy(r.position).add(new S(-s*.05,.012,0))},t}function jy(s,t){const e=new Map;for(const n of t){n.updateMatrixWorld(!0);const i=n.geometry.clone().applyMatrix4(n.matrixWorld);e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(i)}for(const[n,i]of e)s.add(new Ft(_s(i,!1),n))}function Ky(s){const t={pickTable:[]},e=[],n=new Nn;s.add(n);const i=14,r=Dy();r.repeat.set(20,20);const o=new Ft(new Sn(40,40),Fe(16777215,r));o.rotation.x=-Math.PI/2,n.add(o);const a=Ny();a.repeat.set(26,2);const l=new Ft(new rn(i,i,8,48,1,!0),Fe(16777215,a,{side:tn}));l.position.y=4,n.add(l);const c=Uy();c.repeat.set(14,14);const h=new Ft(new Js(i,48),new Je({map:c}));h.rotation.x=Math.PI/2,h.position.y=8,n.add(h);const u=Fe(ot.beige),f=Fe(ot.amberDark);for(let Z=0;Z<16;Z++){const ut=Z/16*Math.PI*2,B=new Ft(new xn(.7,8,.7),u);B.position.set(Math.sin(ut)*(i-.5),4,-Math.cos(ut)*(i-.5)),B.lookAt(0,4,0);const et=new Ft(new xn(1,.3,1),f);et.position.set(B.position.x,6.6,B.position.z),e.push(B,et)}const d=new Je({color:ot.amber});for(let Z=0;Z<8;Z++){const ut=Z/8*Math.PI*2+.2,B=new Ft(new nc(.45,0),d);B.scale.set(1.3,.7,1.3),B.position.set(Math.sin(ut)*8,6.4,-Math.cos(ut)*8),e.push(B)}const g=[new Je({map:js(0)}),new Je({map:js(1)})];for(let Z=0;Z<12;Z++){const ut=(Z+.5)/12*Math.PI*2;if(Math.abs(Math.sin(ut))<.2&&Math.cos(ut)>0)continue;const B=new Ft(new Sn(4.2,2.1),g[Z%3===1?1:0]);B.position.set(Math.sin(ut)*(i-.6),3.3,-Math.cos(ut)*(i-.6)),B.lookAt(0,3.3,0),e.push(B)}const v=Oy(),p=new Ft(new Sn(4.8,2.4),new Je({map:v}));p.position.set(0,3.2,-13.3);const m=new Ft(new xn(5,2.6,.12),Fe(ot.black));m.position.set(0,3.2,-13.4),n.add(m,p),t.clockTex=v;const y=g.map(Z=>Z.map),_={final:js(2),hand:js(3)};let x=null,R=null;t.update=Z=>{R?.group.visible&&R.update(Z)},t.setBroadcast=Z=>{if(!x&&Z){const ut=new Bf(16773590,24,9,.5,.45,1.6);ut.position.set(0,5.2,-1.1),ut.target.position.set(0,.75,-1.1);const B=new Je({color:16773576,transparent:!0,opacity:.07,depthWrite:!1,blending:ul,side:Wn}),et=[[0,-1.1,1.15],[-2.4,-2.6,.7],[2.4,-2.6,.7]].map(([Q,wt,At])=>{const _t=new Ft(new rn(.12,At,4.6,24,1,!0),B);return _t.position.set(Q,.75+2.3,wt),_t.userData.decal=!0,_t});x={spot:ut,beams:et,crowd0:O.color.clone()},s.add(ut,ut.target,...et)}x&&(Z&&!R&&(R=Wy({T:mi,sprite:X,crowdCols:12,clockTex:v}),s.add(R.group),t.arenaGroup=R.group),R&&(R.group.visible=Z),n.visible=!Z,x.spot.visible=Z,x.beams.forEach(ut=>{ut.visible=Z}),O.color.copy(Z?new Vt(6972536):x.crowd0))};let A=null;t.setLed=Z=>{Z!==A&&(A=Z,g.forEach((ut,B)=>{ut.map=Z?_[Z]:y[B],ut.needsUpdate=!0}))};const w=[Fe(ot.felt),Fe("#13877a")],N=Fe(ot.black),O=new Je({map:Fy(),alphaTest:.5}),M=new S,E=new S,X=(Z,ut,B,et,Q,wt,At,_t)=>{M.set(At-B,0,_t-Q).normalize(),E.set(-B,0,-Q).normalize();const Gt=M.dot(E),It=M.x*E.z-M.z*E.x,I=Gt>.45?Ke.FRONT:Gt<-.45?Ke.BACK:It>0?Ke.RIGHT:Ke.LEFT,ct=new Sn(Z,ut),tt=ct.attributes.uv;for(let rt=0;rt<tt.count;rt++)tt.setXY(rt,(wt+tt.getX(rt))/Ke.cols,1-(I+1-tt.getY(rt))/Ke.rows);const ft=new Ft(ct,O);return ft.position.set(B,et,Q),ft.lookAt(0,et,0),ft};let F=0;for(let Z=-11;Z<=11;Z+=3.7)for(let ut=-12;ut<=7;ut+=3.1){const B=Z+(Math.round(ut)&1?1.2:0),et=ut,Q=Math.hypot(B,et);if(Q>i-2.2||Q<3.4||Math.abs(B)<2.9&&et>-4.6&&et<2.2)continue;const wt=new Ft(new rn(1,1,.06,20),w[(F>>3)%2===0?0:1]);wt.scale.set(1.25,1,.72),wt.position.set(B,.75,et);const At=new Ft(new rn(1.1,1.1,.1,20,1,!0),N);At.scale.set(1.25,1,.72),At.position.set(B,.77,et),e.push(wt,At);for(let _t=0;_t<10;_t++){const Gt=_t/10*Math.PI*2+.3,It=_t===0;e.push(X(.52,.78,B+Math.cos(Gt)*1.55,.93,et+Math.sin(Gt)*1,It?Ke.dealer:F++%12,B,et))}}for(let Z=0;Z<14;Z++){const ut=Z/14*Math.PI*2+.25,B=4.2+Z%3*2.6;if(Math.abs(Math.sin(ut)*B)<2.6&&-Math.cos(ut)*B>-4.5&&-Math.cos(ut)*B<2.5)continue;const et=Math.sin(ut)*B,Q=-Math.cos(ut)*B,wt=ut+(Z%2?1.9:-1.9);e.push(X(.55,1.15,et,.6,Q,Z*7%12,et+Math.sin(wt),Q-Math.cos(wt)))}const C=mi,k=new Ft(new Ho(gu(C.ax,C.az),48),Fe(16777215,(()=>{const Z=Iy();return Z.repeat.set(1/(2*C.ax),1/(2*C.az)),Z.offset.set(.5,.5),Z})()));k.rotation.x=-Math.PI/2,k.position.set(0,C.y,C.cz),k.userData.pick="felt",t.pickTable.push(k);const D=new Ft(new Ho(gu(C.ax+.09,C.az+.09),48),Fe(ot.plumDark));D.rotation.x=-Math.PI/2,D.position.set(0,C.y-.003,C.cz);const G=new Ft(new Jo(new Xy(C.ax+.13,C.az+.13,C.y+.02,C.cz),80,.065,6,!0),Fe(ot.black)),W=new Ft(new rn(1,1,.12,48,1,!0),Fe(ot.black));W.scale.set(C.ax+.17,1,C.az+.17),W.position.set(0,C.y-.06,C.cz);const $=new Ft(new rn(.3,.42,.7,12),Fe(ot.plumDeep));$.position.set(0,.35,C.cz),s.add(k,D,G,W,$);const it=new Ft(new xn(.64,.05,.16),Fe(ot.black));it.position.set(0,C.y+.02,-1.92),s.add(it);const st=new Yy;t.chips=st,s.add(st.mesh);for(let Z=0;Z<5;Z++)st.add([0,1,2,3,4][Z],6,new S(-.24+Z*.12,C.y+.02,-1.92),40+Z);return jy(n,e),t.arms=[xu(-1),xu(1)],t.arms.forEach(Z=>s.add(Z)),t}class Zy extends fr{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new nM(e)}),this.register(function(e){return new uM(e)}),this.register(function(e){return new fM(e)}),this.register(function(e){return new dM(e)}),this.register(function(e){return new sM(e)}),this.register(function(e){return new rM(e)}),this.register(function(e){return new oM(e)}),this.register(function(e){return new aM(e)}),this.register(function(e){return new eM(e)}),this.register(function(e){return new lM(e)}),this.register(function(e){return new iM(e)}),this.register(function(e){return new hM(e)}),this.register(function(e){return new cM(e)}),this.register(function(e){return new Qy(e)}),this.register(function(e){return new pM(e)}),this.register(function(e){return new mM(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Pr.extractUrlBase(t);o=Pr.resolveURL(c,this.path)}else o=Pr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Of(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Vf){try{o[ae.KHR_BINARY_GLTF]=new gM(t)}catch(u){i&&i(u);return}r=JSON.parse(o[ae.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new CM(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ae.KHR_MATERIALS_UNLIT:o[u]=new tM;break;case ae.KHR_DRACO_MESH_COMPRESSION:o[u]=new _M(r,this.dracoLoader);break;case ae.KHR_TEXTURE_TRANSFORM:o[u]=new vM;break;case ae.KHR_MESH_QUANTIZATION:o[u]=new xM;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function Jy(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const ae={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Qy{constructor(t){this.parser=t,this.name=ae.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new Vt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],en);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new kf(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gx(h),c.distance=u;break;case"spot":c=new Bf(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class tM{constructor(){this.name=ae.KHR_MATERIALS_UNLIT}getMaterialType(){return Je}extendParams(t,e,n){const i=[];t.color=new Vt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],en),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,_n))}return Promise.all(i)}}class eM{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class nM{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ht(a,a)}return Promise.all(r)}}class iM{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class sM{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Vt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],en)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,_n)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class rM{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class oM{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Vt().setRGB(a[0],a[1],a[2],en),Promise.all(r)}}class aM{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class lM{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Vt().setRGB(a[0],a[1],a[2],en),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,_n)),Promise.all(r)}}class cM{constructor(t){this.parser=t,this.name=ae.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class hM{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class uM{constructor(t){this.parser=t,this.name=ae.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class fM{constructor(t){this.parser=t,this.name=ae.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class dM{constructor(t){this.parser=t,this.name=ae.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class pM{constructor(t){this.name=ae.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class mM{constructor(t){this.name=ae.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==In.TRIANGLES&&c.mode!==In.TRIANGLE_STRIP&&c.mode!==In.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const g of u){const v=new Kt,p=new S,m=new Ae,y=new S(1,1,1),_=new Sf(g.geometry,g.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,v.compose(p,m,y));for(const x in l)if(x==="_COLOR_0"){const R=l[x];_.instanceColor=new cs(R.array,R.itemSize,R.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);Se.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Vf="glTF",Sr=12,yu={JSON:1313821514,BIN:5130562};class gM{constructor(t){this.name=ae.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Sr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Vf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Sr,r=new DataView(t,Sr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===yu.JSON){const c=new Uint8Array(t,Sr+o,a);this.content=n.decode(c)}else if(l===yu.BIN){const c=Sr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class _M{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ae.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Ll[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Ll[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],d=Qs[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const g in d.attributes){const v=d.attributes[g],p=l[g];p!==void 0&&(v.normalized=p)}u(d)},a,c,en,f)})})}}class vM{constructor(){this.name=ae.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class xM{constructor(){this.name=ae.KHR_MESH_QUANTIZATION}}class Wf extends Xr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,g=t*c,v=g-c,p=-2*d+3*f,m=d-f,y=1-p,_=m-f+u;for(let x=0;x!==a;x++){const R=o[v+x+a],A=o[v+x+l]*h,w=o[g+x+a],N=o[g+x]*h;r[x]=y*R+_*A+p*w+m*N}return r}}const yM=new Ae;class MM extends Wf{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return yM.fromArray(r).normalize().toArray(r),r}}const In={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Qs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mu={9728:Ne,9729:Ze,9984:gl,9985:Ro,9986:Gs,9987:ei},bu={33071:Dn,33648:Io,10497:ps},Xa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ll={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bM={CUBICSPLINE:void 0,LINEAR:ir,STEP:Ur},$a={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function SM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new sc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),s.DefaultMaterial}function Qi(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Di(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function EM(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function TM(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function AM(s){let t;const e=s.extensions&&s.extensions[ae.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+qa(e.attributes):t=s.indices+":"+qa(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+qa(s.targets[n]);return t}function qa(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Il(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const RM=new Kt;class CM{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Jy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new kx(this.options.manager):this.textureLoader=new Xx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Of(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Qi(r,a,i),Di(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ae.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Pr.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Xa[i.type],a=Qs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Oe(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Xa[i.type],c=Qs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let v,p;if(d&&d!==u){const m=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let _=e.cache.get(y);_||(v=new c(a,m*d,i.count*d/h),_=new Gv(v,d/h),e.cache.add(y,_)),p=new jl(_,l,f%d/h,g)}else a===null?v=new c(i.count*l):v=new c(a,f,i.count*l),p=new Oe(v,l,g);if(i.sparse!==void 0){const m=Xa.SCALAR,y=Qs[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,R=new y(o[1],_,i.sparse.count*m),A=new c(o[2],x,i.sparse.count*l);a!==null&&(p=new Oe(p.array.slice(),p.itemSize,p.normalized));for(let w=0,N=R.length;w<N;w++){const O=R[w];if(p.setX(O,A[w*l]),l>=2&&p.setY(O,A[w*l+1]),l>=3&&p.setZ(O,A[w*l+2]),l>=4&&p.setW(O,A[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Mu[f.magFilter]||Ze,h.minFilter=Mu[f.minFilter]||ei,h.wrapS=bu[f.wrapS]||ps,h.wrapT=bu[f.wrapT]||ps,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(v){const p=new Ve(v);p.needsUpdate=!0,f(p)}),e.load(Pr.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||wM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ae.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ae.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ae.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Tf,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ef,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return sc}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[ae.KHR_MATERIALS_UNLIT]){const u=i[ae.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Vt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],en),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,_n)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Wn);const h=r.alphaMode||$a.OPAQUE;if(h===$a.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===$a.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Je&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ht(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Je&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Je){const u=r.emissiveFactor;a.emissive=new Vt().setRGB(u[0],u[1],u[2],en)}return r.emissiveTexture!==void 0&&o!==Je&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,_n)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Di(u,r),e.associations.set(u,{materials:t}),r.extensions&&Qi(i,u,r),u})}createUniqueName(t){const e=fe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ae.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Su(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=AM(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ae.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Su(new ke,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?SM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const v=h[d],p=o[d];let m;const y=c[d];if(p.mode===In.TRIANGLES||p.mode===In.TRIANGLE_STRIP||p.mode===In.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Mf(v,y):new Ft(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===In.TRIANGLE_STRIP?m.geometry=au(m.geometry,tf):p.mode===In.TRIANGLE_FAN&&(m.geometry=au(m.geometry,_l));else if(p.mode===In.LINES)m=new $v(v,y);else if(p.mode===In.LINE_STRIP)m=new Zl(v,y);else if(p.mode===In.LINE_LOOP)m=new qv(v,y);else if(p.mode===In.POINTS)m=new Yv(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&TM(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Di(m,r),p.extensions&&Qi(i,m,p),e.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&Qi(i,u[0],r),u[0];const f=new Nn;r.extensions&&Qi(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new vn(ko.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new qo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Di(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Kt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Kl(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],g=i.samplers[d.sampler],v=d.target,p=v.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],v=u[3],p=u[4],m=[];for(let y=0,_=f.length;y<_;y++){const x=f[y],R=d[y],A=g[y],w=v[y],N=p[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const O=n._createAnimationTracks(x,R,A,w,N);if(O)for(let M=0;M<O.length;M++)m.push(O[M])}return new Al(r,void 0,m)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,RM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new bf:c.length>1?h=new Nn:c.length===1?h=c[0]:h=new Se,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Di(h,r),r.extensions&&Qi(n,h,r),r.matrix!==void 0){const u=new Kt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new Nn;n.name&&(r.name=i.createUniqueName(n.name)),Di(r,n),n.extensions&&Qi(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof qn||f instanceof Ve)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,l=[];Li[r.path]===Li.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Li[r.path]){case Li.weights:c=ar;break;case Li.rotation:c=gs;break;case Li.position:case Li.scale:c=lr;break;default:n.itemSize===1?c=ar:c=lr;break}const h=i.interpolation!==void 0?bM[i.interpolation]:ir,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const g=new c(l[f]+"."+Li[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Il(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof gs?MM:Wf;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function PM(s,t,e){const n=t.attributes,i=new gi;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new S(l[0],l[1],l[2]),new S(c[0],c[1],c[2])),a.normalized){const h=Il(Qs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new S,l=new S;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const v=Il(Qs[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new ii;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Su(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=Ll[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return ue.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ue.workingColorSpace}" not supported.`),Di(s,t),PM(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?EM(s,t.targets,e):s})}function LM(s){const t=new Map,e=new Map,n=s.clone();return Xf(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=t.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xf(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Xf(s.children[n],t.children[n],e)}const Go=.56,IM=.86,Ya={panda:{scale:.8,lift:.172},rabbit_dealer:{scale:1,lift:.167}},$f=(s,t)=>s?.scale??(t?IM:1);function DM(s,t,e){return!s||!(t?.scale||e)?.29:.29+.845*Go-s*Go*$f(t,e)+(t?.lift??0)}const NM=/(Frost|markings|muzzle|Inner ears|nose|fur|mask|warmth)/i,UM=["position","normal","skinIndex","skinWeight","uv"],qf=1.05,Eu=.56*Go*qf,FM={leopard:{eyes:[0,1.372,.262],mouth:[0,1.205,.318]},otter:{eyes:[0,1.378,.25],mouth:[0,1.2,.305]},white_cat:{eyes:[0,1.345,.272],mouth:[0,1.19,.302],w:.44}},ja=new Map;function Dl(s,t,e=!1){const n=`${s}:${t}:${e}`;return ja.has(n)||ja.set(n,zy(s,t,e)),ja.get(n)}async function OM(s,t){const e=await new Zy().loadAsync(s),n=e.scene,i=[];n.traverse(O=>{O.isSkinnedMesh&&i.push(O)});const r=i.find(O=>/facedecal/i.test(O.name))??null,o=i.filter(O=>O!==r),a=[],l=[],c=o.find(O=>O.material.map)?.material.map??null;o.forEach((O,M)=>{const E=O.geometry.clone(),X=E.attributes.color??null,F=c?X:null;for(const G of Object.keys(E.attributes))UM.includes(G)||E.deleteAttribute(G);E.morphAttributes={};const C=E.attributes.position.count,k=new Float32Array(C).fill(M+1);if(F)for(let G=0;G<C;G++)k[G]=1+Math.round(F.getX(G)*16);else{const G=O.material.color,W=new Vt,$=new Float32Array(C*3);for(let it=0;it<C;it++)W.copy(G),X&&W.setRGB(G.r*X.getX(it),G.g*X.getY(it),G.b*X.getZ(it)),W.convertLinearToSRGB(),$.set([Math.min(1,W.r),Math.min(1,W.g),Math.min(1,W.b)],it*3);E.setAttribute("color",new Oe($,3))}E.setAttribute("part",new Oe(k,1));const D=E.attributes.skinIndex;E.setAttribute("skinIndex",new $l(Array.from(D.array),4)),E.setAttribute("skinWeight",new le(Array.from(E.attributes.skinWeight.array),4)),l.push({fur:NM.test(O.material.name),name:O.material.name,count:C}),a.push(E)});const h=_s(a,!1),u=o[0],f=c&&t==="rabbit_dealer"?new Je({map:c}):new Qo(c?{map:c,gradientMap:Vr()}:{vertexColors:!0,gradientMap:Vr()}),d=new Mf(h,f);d.name="body",d.position.copy(u.position),d.quaternion.copy(u.quaternion),d.scale.copy(u.scale),u.parent.add(d),d.bind(u.skeleton,u.bindMatrix);for(const O of o)O.parent.remove(O);d.frustumCulled=!1;const g=()=>new Je({map:Dl(t,"normal"),alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});n.updateMatrixWorld(!0);const v=Nl(n,"head"),p=FM[t],m=h.index.count/3,y=Nl(n,"chest").getWorldPosition(new S).y,_=v.matrixWorld.clone().invert();if(r){const O=r.geometry.clone();for(const X of Object.keys(O.attributes))X!=="position"&&X!=="uv"&&O.deleteAttribute(X);O.applyMatrix4(r.bindMatrix).applyMatrix4(_);const M=O.attributes.uv;for(let X=0;X<M.count;X++)M.setY(X,1-M.getY(X));O.computeVertexNormals(),r.parent.remove(r);const E=new Ft(O,g());return E.name="face",E.userData.decal=!0,v.add(E),{root:n,clip:e.animations[0],species:t,parts:l,tris:m,textured:!!c,chestZ:y,opt:Ya[t]??null}}if(!p)return{root:n,clip:e.animations[0],species:t,parts:l,tris:m,textured:!!c,chestZ:y,opt:Ya[t]??null};const x=(O,M,E,X,F,C,k)=>{const D=new Sn(O,M),G=D.attributes.uv;for(let W=0;W<G.count;W++)G.setXY(W,X+G.getX(W)*(F-X),C+G.getY(W)*(k-C));return D.translate(...E).applyMatrix4(_)},R=p.w??.34,A=R/.34,w=_s([x(R,.142*A,p.eyes,0,1,4/14,1),x(.12*A,.06*A,p.mouth,0,8/24,0,4/14)],!1),N=new Ft(w,g());return N.name="face",N.userData.decal=!0,v.add(N),{root:n,clip:e.animations[0],species:t,parts:l,tris:m,textured:!!c,chestZ:y,opt:Ya[t]??null}}function Tu(s){return s.replace(/[^a-z]/gi,"").toLowerCase()}function Nl(s,t){let e=null;const n=Tu(t);return s.traverse(i=>{!e&&i.isBone&&Tu(i.name)===n&&(e=i)}),e}function BM(s,t,e,n,i=null){const r=s.geometry.clone(),o=r.attributes.color,a=new Vt,l={};let c=0;for(const h of t){if(!h.fur)for(let u=c;u<c+h.count;u++)a.fromArray(o.array,u*3).getHSL(l),a.setHSL((l.h+e+1)%1,i??Math.min(1,l.s*1.4+.1),Math.min(.92,l.l*n)).toArray(o.array,u*3);c+=h.count}o.needsUpdate=!0,s.geometry=r}function ts(s,t){return new Ft(s,new Qo({color:t,gradientMap:Vr()}))}function kM(s,t,e){const n=[];for(const o of e){const[a,l="#e83b3b"]=o.split(":");if(a==="cap"||a==="capBack"){const c=ts(new or(.29,12,6,0,Math.PI*2,0,Math.PI/2),l);c.scale.set(1,.72,1.02),c.position.set(0,1.44,.02);const h=ts(new xn(.3,.025,.2),l);h.position.set(0,1.45,a==="cap"?.33:-.3),n.push(c,h)}else if(a==="beanie"){const c=ts(new or(.3,12,6,0,Math.PI*2,0,Math.PI/2),l);c.scale.set(1,.85,1),c.position.set(0,1.42,.02);const h=ts(new rn(.305,.305,.07,14,1,!0),"#fff5dc");h.position.set(0,1.44,.02),n.push(c,h)}else if(a==="shades"){const c=ts(new xn(.42,.08,.05),"#120d1c");c.position.set(0,1.375,.3),n.push(c)}else if(a==="phones"){const c=ts(new ic(.31,.024,6,16,Math.PI),l);c.position.set(0,1.36,0),n.push(c);for(const h of[-1,1]){const u=ts(new rn(.08,.08,.06,10),l);u.rotation.z=Math.PI/2,u.position.set(h*.3,1.36,0),n.push(u)}}}if(!n.length)return;s.updateMatrixWorld(!0);const i=n.map(o=>{s.add(o),o.updateMatrixWorld(!0),t.attach(o),o.updateMatrix();const a=o.geometry.clone().applyMatrix4(o.matrix),l=a.attributes.position.count,c=o.material.color,h=new Float32Array(l*3);for(let u=0;u<l;u++)h.set([c.r,c.g,c.b],u*3);return a.setAttribute("color",new Oe(h,3)),a.setAttribute("part",new Oe(new Float32Array(l).fill(90),1)),t.remove(o),a}),r=new Ft(_s(i,!1),new Qo({vertexColors:!0,gradientMap:Vr()}));r.name="accessories",t.add(r)}const hn=(s,t,e)=>new S(s,t,e).normalize(),Ln={a:new S,b:new S,q:new Ae,w:new Ae,pw:new Ae,upR:new S,foR:new S,dirs:Array.from({length:8},()=>new S),restU:new S,restF:new S},Ye={thighL:hn(.08,-.12,1),thighR:hn(-.08,-.12,1),shinL:hn(0,-1,.05),shinR:hn(0,-1,.05),upperL:hn(.22,-.32,1),upperR:hn(-.22,-.32,1),foreL:hn(-.3,-.06,1),foreR:hn(.3,-.06,1),pushUpperR:hn(-.08,-.12,1),pushForeR:hn(.08,-.1,1),foldUpperR:hn(-.2,.05,1),foldForeR:hn(.35,.35,1),restPushUpperR:hn(-.1,-.75,.65),restPushForeR:hn(.05,-.35,1),restFoldUpperR:hn(-.25,-.65,.7),restFoldForeR:hn(.3,-.15,1)},zM=new S(.104,.859,.251),Ka=new S(-.181,.817,.238),Au=new S(.062,.928,.267),HM=new S(.025,.018,.035),Za=s=>(s=ko.clamp(s,0,1),s*s*(3-2*s)),Vn={pos:new S,target:new S,shoulder:new S,elbow:new S,dir:new S,bend:new S,goal:new S,rot:new Ae};class Eo{constructor(t,e,n,i={}){this.species=t.species,this.armsRest=!!t.textured,this.root=LM(t.root),this.body=this.root.getObjectByName("body"),this.ownGeometry=i.hue!==void 0,this.ownGeometry&&BM(this.body,t.parts,i.hue,i.light??1,i.sat??null),this.wrap=new Nn,this.wrap.add(this.root);const r=t.opt??{},o=$f(r,this.armsRest);this.root.scale.setScalar(Go*o),this.root.position.y=DM(t.chestZ,r,this.armsRest);const a=new S(-e.x,0,mi.cz-e.z).normalize(),l=.17-(r.back??0);this.wrap.position.set(e.x+a.x*l,0,e.z+a.z*l),this.wrap.lookAt(0,0,mi.cz),this.wrap.userData.sticker=!0,this.mixer=new ry(this.root);const c=this.mixer.clipAction(t.clip);c.play(),c.time=n*.77%t.clip.duration,this.b={};for(const h of["hips","head","chest","thigh.L","thigh.R","shin.L","shin.R","foot.L","foot.R","upper_arm.L","upper_arm.R","forearm.L","forearm.R","paw.L","paw.R"])this.b[h]=Nl(this.root,h);this.faceMesh=this.root.getObjectByName("face")??null,this.faceMesh&&(this.faceMesh.material=this.faceMesh.material.clone()),this.face=i.face??"normal",this.blinkAt=1+Math.random()*3,this.action=null,this.deals=[],this.seat=e,this.setFace(this.face),i.acc&&kM(this.root,this.b.head,i.acc)}dispose(){this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.root),this.ownGeometry&&this.body.geometry.dispose(),this.faceMesh?.material.dispose();const t=this.root.getObjectByName("accessories");t&&(t.geometry.dispose(),t.material.dispose()),this.body.skeleton?.dispose()}setFace(t){this.face=t,this.faceMesh&&(this.faceMesh.material.map=Dl(this.species,t))}start(t,e){this.action={kind:t,t0:e,dur:t==="push"?1.3:t==="deal"?.32:.9}}queueDeal(t,e){if(this.species!=="rabbit_dealer")return null;const n=this.root.worldToLocal(t.clone()),i=ko.clamp(n.x/Math.max(.32,n.z),-1,1),r=new S(-.13+i*.13,.86,.315-.052*Math.abs(i)),o=HM.clone();o.x+=.04*i;const a={release:e,wrist:r,offset:o,from:this.root.localToWorld(r.clone().add(o))};return this.deals.push(a),a}heldDealCard(t,e,n){return this.root.localToWorld(this.dealerWrist(t,e,n).add(t.offset))}dealerWrist(t,e,n){if(!t)return n.copy(Ka);const i=e-t.release;return i<-.067?n.copy(Ka).lerp(Au,Za((i+ge.dealWindup)/(ge.dealWindup-ge.dealGrip))):i<=0?n.copy(Au).lerp(t.wrist,Za(1+i/ge.dealGrip)):n.copy(t.wrist).lerp(Ka,Za(i/ge.dealReturn))}reachDealer(t,e,n=!1){const i=this.b["upper_arm."+t],r=this.b["forearm."+t],o=this.b["paw."+t],a=i.getWorldPosition(Vn.shoulder),l=r.getWorldPosition(Vn.elbow),c=l.distanceTo(a),h=o.getWorldPosition(Vn.goal).distanceTo(l),u=Vn.dir.copy(e).sub(a),f=u.length();u.divideScalar(f);const d=ko.clamp(f,Math.abs(c-h)+.001,c+h-.001),g=(c*c-h*h+d*d)/(2*d),v=Vn.bend.set(t==="L"?1:-1,-.9,0).applyQuaternion(this.wrap.quaternion);v.addScaledVector(u,-v.dot(u)).normalize(),l.copy(a).addScaledVector(u,g).addScaledVector(v,Math.sqrt(Math.max(0,c*c-g*g))),Vn.goal.copy(a).addScaledVector(u,d),n&&o.getWorldQuaternion(Vn.rot),this.aim(i,r,u.copy(l).sub(a).normalize()),this.aim(r,o,u.copy(Vn.goal).sub(r.getWorldPosition(l)).normalize()),n&&(o.quaternion.copy(r.getWorldQuaternion(Ln.pw).invert().multiply(Vn.rot)),o.updateMatrixWorld(!0))}aim(t,e,n){const i=t.getWorldPosition(Ln.a),r=e.getWorldPosition(Ln.b).sub(i).normalize(),o=Ln.q.setFromUnitVectors(r,n),a=t.getWorldQuaternion(Ln.w),l=t.parent.getWorldQuaternion(Ln.pw);t.quaternion.copy(l.invert().multiply(o.multiply(a))),t.updateMatrixWorld(!0)}update(t,e){this.mixer.update(t);const n=this.b;n.head.scale.setScalar(qf),this.root.updateMatrixWorld(!0);const i=this.wrap.quaternion;let r=0;const o=f=>Ln.dirs[r++].copy(f).applyQuaternion(i);this.aim(n["thigh.L"],n["shin.L"],o(Ye.thighL)),this.aim(n["thigh.R"],n["shin.R"],o(Ye.thighR)),this.aim(n["shin.L"],n["foot.L"],o(Ye.shinL)),this.aim(n["shin.R"],n["foot.R"],o(Ye.shinR));let a=0,l=null;if(this.action){const f=(e-this.action.t0)/this.action.dur;f>=1?this.action=null:(a=Math.sin(Math.PI*f),l=this.action.kind)}const c=l==="push"||l==="deal",h=l?Ln.upR.copy(Ye.upperR).lerp(c?Ye.pushUpperR:Ye.foldUpperR,a).normalize():Ye.upperR,u=l?Ln.foR.copy(Ye.foreR).lerp(c?Ye.pushForeR:Ye.foldForeR,a).normalize():Ye.foreR;if(this.species==="rabbit_dealer"){for(;this.deals.length&&e>this.deals[0].release+ge.dealReturn;)this.deals.shift();const f=this.deals[0],d=f&&e>=f.release-ge.dealWindup?f:null;this.reachDealer("L",this.root.localToWorld(Vn.target.copy(zM)),!0),this.reachDealer("R",this.root.localToWorld(this.dealerWrist(d,e,Vn.pos)))}else if(this.armsRest){if(l){const f=(v,p,m)=>p.getWorldPosition(m).sub(v.getWorldPosition(Ln.a)).normalize(),d=f(n["upper_arm.R"],n["forearm.R"],Ln.restU);this.aim(n["upper_arm.R"],n["forearm.R"],d.lerp(o(c?Ye.restPushUpperR:Ye.restFoldUpperR),a).normalize());const g=f(n["forearm.R"],n["paw.R"],Ln.restF);this.aim(n["forearm.R"],n["paw.R"],g.lerp(o(c?Ye.restPushForeR:Ye.restFoldForeR),a).normalize())}}else this.aim(n["upper_arm.L"],n["forearm.L"],o(Ye.upperL)),this.aim(n["forearm.L"],n["paw.L"],o(Ye.foreL)),this.aim(n["upper_arm.R"],n["forearm.R"],o(h)),this.aim(n["forearm.R"],n["paw.R"],o(u));if(this.faceMesh&&e>this.blinkAt){const f=e<this.blinkAt+.13;this.faceMesh.material.map=Dl(this.species,this.face,f),f||(this.blinkAt=e+2+Math.random()*3.5)}return a}}const GM=[{key:"leopard",url:"./models/snow-leopard-q.glb"},{key:"otter",url:"./models/river-otter-q.glb"},{key:"panda",url:"./models/panda-q.glb"},{key:"rabbit_dealer",url:"./models/rabbit-dealer-q.glb"}],VM=[6164777,10688303,15219515,16743019,11749149,15761183,16754762,13208091,16105518,16769126,15325368,13481098,1989690,3054159,7328619,741194,944992,1279866,3065e3,928850,1716078,2060200,2776023,3837904,5219327,8175850,11066623,3874670,7028676,10976255,7214160,12724870,16735416,4860444,8014380,11565647,14725257,16767416,14208196,1183004,1709091,2761272,4931680,8221590,11840715,15262453,16774620,16777215],Yf=[390,300,240,195],WM=[720,560,...Yf];function XM(s,t,e,n){const i=/Android|iPhone|iPad|iPod|Mobile/i.test(e),r=n>1&&/Macintosh/i.test(e);return!(s||t||i||r)}function $M(s,t,e=195,n=1/0){const i=Math.max(1,Math.round(t/e),Math.ceil(Math.max(s,t)/n));return{k:i,W:Math.floor(s/i),H:Math.floor(t/i)}}function qM(s,t){const e=Math.round(5e5*(s/195)**2);return t?Math.min(e,4e6):e}const YM=422/2,jM=195;function wu(s,t,e=t==="fish"?150:100){const n=YM*(s/jM),i=e/2*Math.PI/180;return t==="fish"?n/i:n/Math.tan(i)}function KM(s,t,e,n){const i=Math.hypot(s,t);if(i===0)return{x:0,y:0};const r=n*Math.atan(i/e)/i;return{x:s*r,y:t*r}}function ZM(s,t,e,n,i){let r=0,o=0;const a=256;for(let u=0;u<=a;u++){const f=u/a;for(const[d,g]of[[f*s,0],[f*s,t],[0,f*t],[s,f*t]]){const v=d-s/2,p=g-t/2,m=Math.hypot(v,p);if(m===0)continue;const y=Math.min(m/e,n),_=Math.tan(y)/m;r=Math.max(r,Math.abs(v)*_),o=Math.max(o,Math.abs(p)*_)}}let l=e,c=1;const h=2*r*l*(2*o*l);return h>i&&(c=Math.sqrt(i/h)*.995,l*=c),{Wr:Math.ceil(2*r*l),Hr:Math.ceil(2*o*l),fr:l,sampleScale:c}}function JM(s){let t=Math.sqrt(s*4);return t=Math.ceil(t/4)*4,Math.max(t,4)}function QM(s,t,e,n){return s>e*.33&&s<e*.67&&t>n*.6}const tb=`
#include <common>
#include <skinning_pars_vertex>
attribute float part;
varying float vDepth;
varying float vPart;
varying vec2 vUv;
void main() {
  #include <skinbase_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vDepth = -mvPosition.z;
  vPart = part;
  vUv = uv;
}`,eb=`
uniform float uGroup;
uniform sampler2D map;
uniform float uUseMap;
varying float vDepth;
varying float vPart;
varying vec2 vUv;
void main() {
  if (uUseMap > 0.5 && texture2D(map, vUv).a < 0.5) discard;
  gl_FragColor = vec4(uGroup / 255.0, mod(vPart, 256.0) / 255.0, clamp(vDepth / 12.0, 0.0, 1.0), 1.0);
}`,Ru="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",nb=`
uniform sampler2D tColor;
uniform sampler2D tId;
uniform sampler2D tLut;
uniform vec2 uRes;
uniform vec2 uRtRes;
uniform float uFish;
uniform float uFOut;
uniform float uFr;
uniform float uCap;
uniform float uOutline;
uniform float uSticker;
uniform float uPalette;
uniform vec3 uInk;
uniform vec3 uCream;
uniform vec3 uVig;
varying vec2 vUv;

vec2 warp(vec2 p) {
  if (uFish < 0.5) return p / uRes;
  vec2 d = p - uRes * 0.5;
  float r = length(d);
  if (r < 0.0001) return vec2(0.5);
  float th = r / uFOut;
  if (th > uCap) return vec2(-1.0);
  return d * (uFr * tan(th) / r) / uRtRes + 0.5;
}
vec3 idAt(vec2 p) {
  vec2 uv = warp(p);
  if (uv.x < 0.0) return vec3(0.0, 0.0, 1.0);
  vec4 c = texture2D(tId, uv);
  return vec3(floor(c.r * 255.0 + 0.5), floor(c.g * 255.0 + 0.5), c.b);
}
vec3 lut(vec3 c) {
  vec3 q = floor(clamp(c, 0.0, 1.0) * 15.0 + 0.5);
  vec2 uv = vec2((q.r + 16.0 * q.b + 0.5) / 256.0, (q.g + 0.5) / 16.0);
  return texture2D(tLut, uv).rgb;
}
void main() {
  vec2 p = floor(vUv * uRes) + 0.5;
  vec2 uv = warp(p);
  if (uv.x < 0.0) { gl_FragColor = vec4(uVig, 1.0); return; }
  vec3 col = texture2D(tColor, uv).rgb;
  vec3 me = idAt(p);
  float ink = 0.0;
  float cream = 0.0;
  float inner = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 o = i == 0 ? vec2(1.0, 0.0) : i == 1 ? vec2(-1.0, 0.0) : i == 2 ? vec2(0.0, 1.0) : vec2(0.0, -1.0);
    vec3 n = idAt(p + o);
    if (abs(n.x - me.x) > 0.5) {
      bool nearer = me.z < n.z - 0.0005 || (abs(me.z - n.z) <= 0.0005 && me.x > n.x);
      if (me.x > 0.5 && nearer) ink = 1.0;
      else if (n.x > 127.5 && n.z < me.z) cream = 1.0;
    } else if (abs(n.y - me.y) > 0.5 && me.y > n.y) {
      inner = 1.0;
    }
  }
  if (uOutline > 0.5 && ink > 0.5) col = uInk;
  else if (uSticker > 0.5 && cream > 0.5) col = uCream;
  // 同一個角色內各塊顏色之間的細線不畫了(斑點、花紋周圍會變成一圈圈雜線)
  if (uPalette > 0.5) col = lut(col);
  gl_FragColor = vec4(col, 1.0);
}`,ib="uniform sampler2D tLow; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(tLow, vUv).rgb, 1.0); }";function sb(){const s=VM.map(n=>[n>>16&255,n>>8&255,n&255]),t=new Uint8Array(256*16*4);for(let n=0;n<16;n++)for(let i=0;i<16;i++)for(let r=0;r<16;r++){const o=[r*17,i*17,n*17];let a=0,l=1/0;s.forEach((h,u)=>{const f=2*(h[0]-o[0])**2+4*(h[1]-o[1])**2+3*(h[2]-o[2])**2;f<l&&(l=f,a=u)});const c=(i*256+r+16*n)*4;t.set([...s[a],255],c)}const e=new jo(t,256,16,bn);return e.minFilter=e.magFilter=Ne,e.generateMipmaps=!1,e.needsUpdate=!0,e}function Ja(s,t,e){return new Hi(s,t,{minFilter:Ne,magFilter:Ne,depthBuffer:e,stencilBuffer:e,generateMipmaps:!1})}const Qa=s=>new S((s>>16&255)/255,(s>>8&255)/255,(s&255)/255);class rb{constructor(t){this.renderer=t,this.cam=new vn(60,2,.1,40),this.cam.rotation.order="YXZ",this.opts={mode:"fish",fishDeg:135,capDeg:74,budget:5e5,outline:!0,sticker:!0,palette:!1,kOverride:0},this.quadCam=new qo(-1,1,1,-1,0,1),this.composite=new Yn({vertexShader:Ru,fragmentShader:nb,depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:null},tId:{value:null},tLut:{value:sb()},uRes:{value:new ht},uRtRes:{value:new ht},uFish:{value:1},uFOut:{value:1},uFr:{value:1},uCap:{value:1},uOutline:{value:1},uSticker:{value:1},uPalette:{value:1},uInk:{value:Qa(1709091)},uCream:{value:Qa(16774620)},uVig:{value:Qa(2761272)}}}),this.blit=new Yn({vertexShader:Ru,fragmentShader:ib,depthTest:!1,depthWrite:!1,uniforms:{tLow:{value:null}}});const e=new Sn(2,2);this.compScene=new bl,this.compScene.add(new Ft(e,this.composite)),this.blitScene=new bl,this.blitScene.add(new Ft(e,this.blit)),this.idMats=new Map,this.grid=null}resize(t,e,n){this.grid=n;const{W:i,H:r}=n,o=this.opts.mode==="fish",a=o?wu(r,"fish",this.opts.fishDeg):wu(r,"rect");let l=i,c=r,h=a;if(o){const f=ZM(i,r,a,this.opts.capDeg*Math.PI/180,this.opts.budget);({Wr:l,Hr:c,fr:h}=f),this.sampleScale=f.sampleScale}else this.sampleScale=1;this.f=a,this.fr=h,this.Wr=l,this.Hr=c,this.cam.aspect=l/c,this.cam.fov=2*Math.atan(c/2/h)*180/Math.PI,this.cam.updateProjectionMatrix();for(const f of[this.rtColor,this.rtId,this.rtLow])f?.dispose();this.rtColor=Ja(l,c,!0),this.rtId=Ja(l,c,!0),this.rtLow=Ja(i,r,!1);const u=this.composite.uniforms;u.uRes.value.set(i,r),u.uRtRes.value.set(l,c),u.uFish.value=o?1:0,u.uFOut.value=a,u.uFr.value=h,u.uCap.value=this.opts.capDeg*Math.PI/180,this.renderer.setSize(i*n.k,r*n.k,!1)}idMaterialFor(t,e){let n=this.idMats.get(t);if(!n){const i=t.material?.map&&t.material.alphaTest>0?t.material.map:null;n=new Yn({vertexShader:tb,fragmentShader:eb,uniforms:{uGroup:{value:e},map:{value:i},uUseMap:{value:i?1:0}},side:t.material?.side??ni}),this.idMats.set(t,n)}return n}render(t){const e=this.renderer,n=this.composite.uniforms;n.uOutline.value=this.opts.outline?1:0,n.uSticker.value=this.opts.sticker?1:0,n.uPalette.value=this.opts.palette?1:0,e.setRenderTarget(this.rtColor),e.setClearColor(2761272,1),e.clear(),e.render(t,this.cam);const i=[],r=[];t.traverse(o=>{if(o.isMesh){if(o.userData.decal){o.visible&&(o.visible=!1,r.push(o));return}i.push([o,o.material]),o.material=this.idMaterialFor(o,o.userData.group??1)}}),e.setRenderTarget(this.rtId),e.setClearColor(255,1),e.clear(),e.render(t,this.cam);for(const[o,a]of i)o.material=a;for(const o of r)o.visible=!0;n.tColor.value=this.rtColor.texture,n.tId.value=this.rtId.texture,e.setRenderTarget(this.rtLow),e.render(this.compScene,this.quadCam),this.blit.uniforms.tLow.value=this.rtLow.texture,e.setRenderTarget(null),e.render(this.blitScene,this.quadCam)}}function ob(s){const t=s.toFixed(1);te.skinning_pars_vertex=`
#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		float size = ${t};
		float j = i * 4.0;
		float y = floor( ( j + 0.5 ) / size );
		float x = j - y * size;
		float d = 1.0 / size;
		float v = d * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( d * ( x + 0.5 ), v ) );
		vec4 v2 = texture2D( boneTexture, vec2( d * ( x + 1.5 ), v ) );
		vec4 v3 = texture2D( boneTexture, vec2( d * ( x + 2.5 ), v ) );
		vec4 v4 = texture2D( boneTexture, vec2( d * ( x + 3.5 ), v ) );
		return mat4( v1, v2, v3, v4 );
	}
#endif
`}const Ue=s=>Math.round(s).toLocaleString("en-US"),tl=s=>{if(!Number.isFinite(s))return"--:--";const t=Math.max(0,Math.ceil(s)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=t%60;return e?`${e}:${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`:`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`},Cu=s=>`第 ${s} 名`;class ab{constructor(t,e,n){this.c=t,this.f=e,this.felt=n,this.m=null,this.c.addEventListener("click",i=>{i.stopPropagation(),this.f.classList.add("open"),this.render(this.m,!0)}),this.f.addEventListener("click",i=>{i.stopPropagation(),this.f.classList.remove("open")})}render(t,e=!1){if(this.m=t,!t)return;const n=Zf.levels[t.level]??null,i=`${Ue(t.smallBlind)}/${Ue(t.bigBlind)}`,r=n?`${Ue(n.smallBlind)}/${Ue(n.bigBlind)} (${Ue(n.ante)})`:"—",o=t.clock?t.clock.onBreak?tl(t.clock.onBreak.leftMs/1e3):tl(t.clock.levelLeft):`剩 ${t.handsLeftInLevel} 手`,a=t.clock?.onBreak?"休息中":t.clock?.nextBreakIn!=null?tl(t.clock.nextBreakIn):null,l=t.standing,c=l.finalTable&&l.tables===1&&l.entries>9?"決賽桌":l.table!==null?`第 ${l.table+1} 桌`:"",h=l.handForHand?"手對手":l.registrationOpen?"晚報名中":"",u=(t.payouts??[]).length,f=u?t.playersLeft>u?`差 ${Ue(t.playersLeft-u)} 人進錢圈`:"已進錢圈":"",d=[t.smallBlind,t.bigBlind,t.ante].join("|"),g=`<span>小盲 <b>${Ue(t.smallBlind)}</b></span><span>大盲 <b>${Ue(t.bigBlind)}</b></span><span>前注 <b>${Ue(t.ante)}</b></span>`;d!==this.blindKey&&(this.blindKey=d,this.felt.innerHTML=g);const v=[t.level,o,a,t.playersLeft,t.entrants,t.hero.rank,t.hero.seated,c,h,d].join("|");if(v!==this.key&&(this.key=v,this.c.innerHTML=`
        <div class="r1"><span class="lv">級別 <b>${t.level}</b></span><span class="time">${o}</span>${a?`<span class="brk">休息 <b>${a}</b></span>`:""}</div>
        <div class="r-blinds">${g}</div>
        <div class="r2">下一級 <b>${r}</b></div>
        <div class="r2">${h?`<span class="badge">${h}</span> `:""}剩 <b>${Ue(t.playersLeft)}/${Ue(t.entrants)}</b> · ${t.hero.seated?`你第 <b>${Ue(t.hero.rank)}</b> 名`:"你已出局"}${c&&t.hero.seated?` · ${c}`:""}</div>`),!e&&!this.f.classList.contains("open"))return;const p=t.payouts??[],m=p.slice(0,9).map((y,_)=>`<div><span>${Cu(_+1)}</span><b>$${Ue(y)}</b></div>`).join("");this.f.innerHTML=`
      <div class="ev">${t.eventName}</div>
      <div class="grid">
        <div class="pay"><div class="h">獎金${l.payoutsFinal?"":"(報名截止前會變)"}</div>${m}${p.length>9?`<div class="gap">⋯</div><div><span>${Cu(p.length)}</span><b>$${Ue(p[p.length-1])}</b></div>`:""}</div>
        <div class="mid"><div class="h">級別 ${t.level}</div><div class="clockbig">${o}</div>
          <div class="row"><div><div class="h">盲注</div><b>${i}</b></div><div><div class="h">前注</div><b>${Ue(t.ante)}</b></div></div>
          <div class="row"><div><div class="h">下一級</div><b>${r}</b></div></div></div>
        <div class="side"><div class="h">距離休息</div><b>${a??"—"}</b><div class="h">平均籌碼</div><b>${Ue(t.averageStack)}</b>
          <div class="h">剩餘人數</div><b>${Ue(t.playersLeft)}/${Ue(t.entrants)}</b><div class="h">獎池</div><b>$${Ue(t.prizePool)}</b>
          <div class="h">你的名次</div><b>${Ue(t.hero.rank)}</b>${f?`<div class="h">錢圈(前 ${Ue(u)} 名)</div><b>${f}</b>`:""}${c?`<div class="h">座位</div><b>${c}</b>`:""}</div>
      </div>
      <div class="close">點一下關閉</div>`}}const Pu=(s,t,e)=>Math.max(t,Math.min(e,s));function Dr(s,t,e,n,i,r=4){const o=Pu(s.x-t/2,n.left,n.right-t),a=Pu(s.y-e/2,n.top,n.bottom-e);if(t>n.right-n.left||e>n.bottom-n.top)return null;const l=d=>(g,v)=>Math.abs(g-d)-Math.abs(v-d),c=[o,n.left,n.right-t],h=[a,n.top,n.bottom-e];for(const d of i)c.push(d.left-r-t,d.right+r),h.push(d.top-r-e,d.bottom+r);let u=null,f=1/0;h.sort(l(a));for(const d of c.sort(l(o))){if(d<n.left||d+t>n.right)continue;const g=(d-o)**2;if(g>=f)break;for(const v of h){if(v<n.top||v+e>n.bottom)continue;const p=g+(v-a)**2;if(p>=f)break;if(!i.some(m=>d<m.right+r&&d+t>m.left-r&&v<m.bottom+r&&v+e>m.top-r)){u={left:d,top:v,right:d+t,bottom:v+e},f=p;break}}}return u}function lb(s,t){const e=document.createElement("div");e.id="feltBets",s.insertBefore(e,s.querySelector("#labels"));const n=Array.from({length:10},(a,l)=>{const c=document.createElement("div");c.className="felt-bet",c.dataset.layout=l,c.hidden=!0;const h=document.createElement("span"),u=document.createElement("b");return c.append(h,u),e.append(c),{el:c,title:h,amount:u,layout:l}});let i=[];function r(a){i=[];for(const l of n){const{el:c,layout:h,title:u,amount:f}=l,d=a?.seats.find(_=>_.layout===h),v=a?.phase==="playing"&&d&&!d.busted&&!d.empty&&!d.allIn&&(d.feltBet||(d.isHero&&!d.folded&&d.bet>0?{tag:null,amount:d.bet}:null));if(c.hidden=!v,!v)continue;const p=d.isHero?"你":d.position??`座位 ${d.seat+1}`,m=v.tag?`${p} · ${v.tag}`:d.isHero?`${p} · 已投`:p;u.textContent!==m&&(u.textContent=m);const y=v.amount>0?t(v.amount):"";f.textContent!==y&&(f.textContent=y),f.hidden=!y,c.dataset.tag=v.tag??"",i.push(l)}}function o(a,l,c,h){const u=l.right-l.left,f=u<740&&i.filter(({amount:_})=>!_.hidden).length>=6,d=f&&u<600;e.classList.toggle("felt-dense",f),e.classList.toggle("felt-one-line",d);const g=i.map(_=>{const{el:x,layout:R}=_,A=a(R);return{..._,point:A,w:x.offsetWidth,h:x.offsetHeight}});g.sort((_,x)=>+(x.layout===0)-+(_.layout===0)||Number(_.amount.hidden)-Number(x.amount.hidden)||(d?x.w-_.w:0));const v={x:(l.left+l.right)/2,y:l.bottom},p=d?3:4;function m(_){const x=[...h];return g.map(({point:R,w:A,h:w,layout:N})=>{const O=R&&!R.behind?R:v,M=_&&N!==0?Dr(_,A,w,c,x,p):Dr(O,A,w,l,x,p)??Dr(O,A,w,c,x,p);return M&&x.push(M),M})}let y=m();if(d&&y.includes(null)){const _=[{x:l.left,y:c.top},{x:l.right,y:c.top},{x:l.left,y:l.bottom},{x:l.right,y:l.bottom}];for(const x of _){const R=m(x);if(R.filter(Boolean).length>y.filter(Boolean).length&&(y=R),!y.includes(null))break}}g.forEach(({el:_},x)=>{const R=y[x];if(_.style.visibility=R?"":"hidden",!R)return;const A=`translate(${R.left.toFixed(1)}px,${R.top.toFixed(1)}px)`;_.style.transform!==A&&(_.style.transform=A)})}return{render:r,place:o,get active(){return i.length>0}}}function cb(s,t,e){let n=0,i=1;for(const[r,o,a,l]of[[s.x,t.x,e.left-1,e.right+1],[s.y,t.y,e.top-1,e.bottom+1]]){const c=o-r;if(!c){if(r<a||r>l)return!1;continue}const h=(a-r)/c,u=(l-r)/c;if(n=Math.max(n,Math.min(h,u)),i=Math.min(i,Math.max(h,u)),n>i)return!1}return!0}function hb(s,t){const e=s.querySelector(".allin-felt"),n=s.querySelector(".allin-dock"),i=s.querySelector(".allin-amounts"),r=s.querySelector(".allin-pots");let o=[],a=[],l="",c=!1,h=!1,u="",f=!1,d=0,g=0,v=0;const p=8;function m(x,R){const A=R&&x.phase!=="over",w=A?x.seats.filter(F=>F.allIn&&F.allInAmount>0&&!F.folded).sort((F,C)=>(F.layout||x.seats.length/2)-(C.layout||x.seats.length/2)):[],N=A&&(w.length||x.showdownPots.length>1)?x.showdownPots:[],O=JSON.stringify([w.map(F=>[F.layout,F.position,F.allInAmount]),N]);if(l===O)return!1;l=O,h=!1,f=N.length>0,s.hidden=w.length===0&&!f;const M=Math.max(...w.map(F=>F.allInAmount));o=w.map(F=>({layout:F.layout,label:`${F.isHero?"你":F.position??`座位 ${F.seat+1}`} · ALL IN`,amount:t(F.allInAmount),largest:F.allInAmount===M}));const E=({label:F,amount:C,largest:k})=>`<span>${F}</span><b${k?' class="allin-largest"':""}>${C}</b>`;e.innerHTML=o.map(F=>`<i aria-hidden="true"></i><div>${E(F)}</div>`).join(""),a=[...e.querySelectorAll("div")].map((F,C)=>({layout:o[C].layout,label:F,guide:F.previousElementSibling})),i.innerHTML=o.map(F=>`<div>${E(F)}</div>`).join(""),i.hidden=o.length===0;const X=(F,C,k="")=>`<div${k?` class="${k}"`:""}><span>${F}</span><b>${t(C)}</b></div>`;return r.innerHTML=f?X("總底池",N.reduce((F,C)=>F+C,0),"allin-total")+N.map((F,C)=>X(C===0?"主池":`邊池 ${C}`,F)).join(""):"",r.hidden=!f,!0}function y(x,R,A,w,N){const O=`${x}|${R}|${A}|${w}|${N}`;u!==O&&(h=!1),u=O,d=A+8,g=x-w-8;const M=g-d,E=o.length,X=Math.max(1,...o.map(it=>it.amount.length)),F=R<355||M<640,C=Math.min(222,(M-(E-1)*p)/Math.max(1,E)),k=Math.min(F?18:32,(C-16)/(X*.62));v=F?Math.min(C,Math.ceil(16+X*k*.62)):C,c=!s.hidden&&(f||E>4||R<300||k<16||h),s.dataset.mode=c?"dock":"felt",e.classList.toggle("allin-felt-compact",F),s.style.setProperty("--allin-width",`${Math.max(0,v)}px`),s.style.setProperty("--allin-size",`${Math.max(14,k)}px`),n.classList.toggle("allin-dense",R<350||E>4),n.classList.toggle("allin-tight",M<300);const D=Math.max(2,Math.floor(M/140)),G=Math.max(1,Math.min(E,E<=4&&(N||M<620)?2:D,5)),W=r.childElementCount,$=Math.max(2,Math.min(W,Math.floor(M/116),5));return n.classList.toggle("allin-pot-total-row",W>$&&(W-1)%$===0),n.style.setProperty("--allin-columns",G),n.style.setProperty("--pot-columns",$),n.classList.toggle("allin-scrollable",c&&n.scrollHeight>n.clientHeight),{height:c?n.offsetHeight:0,settled:f,felt:!s.hidden&&!c}}function _(x,R,A,w,N){if(s.hidden||c)return;const O=(d+g)/2,M=a.map($=>({...$,point:x($.layout),width:$.label.offsetWidth,height:$.label.offsetHeight})),E=({point:$})=>$&&!$.behind?$.x:O;M.sort(($,it)=>E($)-E(it));const X=R*.674,F=v+p;let C=d+v/2;const k=M.map(($,it)=>{const st=g-v/2-(M.length-it-1)*F,Z=Math.max(C,Math.min(E($),st));return C=Z+F,{x:Z,y:X-it%2*8}}),D=($,it)=>{const st=[...N];return M.map(({width:Z,height:ut},B)=>{const et=$??k[B],Q=Dr(et,Z,ut,it,st)??Dr(et,Z,ut,w,st);return Q&&st.push(Q),Q})};let G=D(null,A);if(G.includes(null)){for(const $ of[{x:A.left,y:A.bottom},{x:A.right,y:A.bottom},{x:A.left,y:w.top},{x:A.right,y:w.top}])if(G=D($,w),!G.includes(null))break}if(G.includes(null))return h=!0,!0;const W=[...N,...G];M.forEach(({label:$,guide:it,point:st,width:Z,height:ut},B)=>{const et=G[B],Q=et.left+Z/2,wt=et.top+ut/2;$.style.transform=`translate(${Q}px,${wt}px) translate(-50%,-50%)`;const At=!!st&&!st.behind&&st.x>=d&&st.x<=g&&st.y>=0&&st.y<=R;if(it.hidden=!0,At){const _t={x:Q,y:wt+(st.y<wt?-1:1)*ut/2},Gt=_t.x-st.x,It=_t.y-st.y,I=Math.hypot(Gt,It);I>4&&!W.some(ct=>ct!==et&&cb(st,_t,ct))&&(it.hidden=!1,it.style.width=`${I}px`,it.style.transform=`translate(${st.x}px,${st.y}px) rotate(${Math.atan2(It,Gt)}rad)`)}}),N.push(...G)}return{render:m,layout:y,place:_,get hasFelt(){return!s.hidden&&!c}}}const je=mi.y,Ul=sn.boardZ,Lu=s=>(s-2)*(vs+.014),Iu=new S(0,je+.035,-1.8),es=sn.hole,Er=sn.oppCard,Zn=(s,t=je)=>new S(s.x,t,s.z),ub=[new S(-.36,.86,.16),new S(.36,.86,.16)],Du=[new S(-.28,.79,-.3),new S(.29,.79,-.3)],fb=[{x:-.085,y:-.05,z:-.56,fan:.1},{x:.085,y:-.05,z:-.575,fan:-.1}],db=new Ae().setFromAxisAngle(new S(1,0,0),-Math.PI/2),el=new Ae,Nu=new Ae,pb=new Ae,mb=new On,nl=new S,Uu=new S,gb=new S(0,0,1),Fu=[{hue:0,acc:["capBack:#2a2238"]},{hue:0,light:.3,sat:.08,acc:["phones:#e83b3b"]},{hue:.55,light:1.3,sat:.12,acc:["cap:#4fa3ff"]},{hue:.02,light:1.1,acc:["shades"]},{hue:.6,light:.9,acc:["beanie:#f07f1f"]},{hue:0,light:1.6,sat:.05,acc:["cap:#2e9a4f","shades"]},{hue:.85,light:1,acc:[]},{hue:0,light:.95,acc:["phones:#2a2238"]}],Ou={normal:"normal",poker:"poker",think:"think",happy:"happy",smug:"happy",fired:"shock",meh:"think",shock:"shock",cry:"think"};function _b(s){let t=2166136261;for(let e=0;e<s.length;e++)t=Math.imul(t^s.charCodeAt(e),16777619);return t>>>0}const un=s=>s*s*(3-2*s),il=s=>Math.max(0,Math.min(1,s)),Po={unit:100};class ns{constructor(t,e){this.chips=t,this.seed=e,this.stacks=[],this.amount=0,this.unit=0,this.center=new S,this.ax=new S(1,0,0),this.az=new S(0,0,1)}orient(t){return this.az.set(-t.x,0,-t.z),this.ax.set(-t.z,0,t.x),this}at(t){return this.center.copy(t),this.place(),this}set(t){if(t===this.amount&&Po.unit===this.unit&&(this.stacks.length>0||t<=0))return this;this.clear(),this.amount=t,this.unit=Po.unit;const e=my(t,Po.unit,this.seed,12),n=xy(e.length);return e.forEach((i,r)=>{const o=this.chips.add(i.denom,i.count,this.center,this.seed+r*7);o.off=new S().addScaledVector(this.ax,n[r].a).addScaledVector(this.az,n[r].b),this.stacks.push(o)}),this.place(),this}place(){for(const t of this.stacks)t.pos.copy(this.center).add(t.off)}clear(){for(const t of this.stacks)this.chips.remove(t);this.stacks=[],this.amount=0}}const Fl=sn.puckR,jf=.035,sl=.32;function vb(){const s=new rn(Fl,Fl,jf,28,1),t=s.attributes.uv,e=new Set;for(const i of s.groups)for(let r=i.start;r<i.start+i.count;r++){const o=s.index.getX(r);e.has(o)||(e.add(o),i.materialIndex===0?t.setXY(o,.5+t.getX(o)*.5,t.getY(o)):t.setXY(o,t.getX(o)*.5,t.getY(o)))}s.clearGroups();const n=new Ft(s,Fe(16777215,Py()));return n.userData.sticker=!0,n}const Ol=.028,rl=.32;function xb(){const s=Hf(1),t=new Ko,e=Gr.round;for(let l=0;l<3;l++){const c=s[l],h=s[(l+1)%3],u=s[(l+2)%3],f=(v,p,m)=>{const y=p[0]-v[0],_=p[1]-v[1],x=Math.hypot(y,_);return[v[0]+y/x*m,v[1]+_/x*m]},d=f(h,c,e),g=f(h,u,e);l===0&&t.moveTo(...f(c,h,e)),t.lineTo(...d),t.quadraticCurveTo(h[0],h[1],g[0],g[1])}t.closePath();const n=new ec(t,{depth:Ol,bevelEnabled:!1,curveSegments:4}),i=n.attributes.position,r=n.attributes.uv,o=Gr;for(const l of n.groups)for(let c=l.start;c<l.start+l.count;c++)l.materialIndex===0?r.setXY(c,.5*(i.getX(c)-o.minX)/o.box,(i.getY(c)-o.minY)/o.box):r.setXY(c,.75,.5);n.clearGroups(),n.rotateX(-Math.PI/2).translate(0,-Ol/2,0),n.scale(sn.tentScale,1,sn.tentScale);const a=new Ft(n,Fe(16777215,Ly()));return a.userData.sticker=!0,a}function yb(s){const t=s.map(e=>{const n=new xn(.5,.75,.08),i=new S(e.x,0,e.z-jn).normalize(),r=new Se;return r.position.set(e.x+i.x*.3,.75,e.z+i.z*.3),r.lookAt(0,.75,jn),r.updateMatrix(),n.applyMatrix4(r.matrix)});return new Ft(_s(t,!1),Fe(ot.plumDark))}const To={bet:"bet",raise:"bet",call:"call",allin:null};class Mb{constructor(t,{species:e,atlas:n,chips:i,arms:r,cam:o,adopt:a,sfx:l=null}){Object.assign(this,{scene:t,species:e,atlas:n,chips:i,arms:r,cam:o,adopt:a,sfx:l}),this.zoomUntil=0,this.now=0,this.m=null,this.n=0,this.anims=[],this.tok=0,this.slots=[],this.chairs=null,this.dealer=null;const c=()=>{const h=vu(n);return h.visible=!1,t.add(h),a(h),h};this.board=Array.from({length:5},c),this.burns=Array.from({length:3},c),this.heroPivots=es.map(()=>{const h=new Nn,u=vu(n);return u.rotation.set(Math.PI,0,0),u.position.z=He/2,h.add(u),h.visible=!1,h.userData.card=u,t.add(h),a(h),h}),this.hero={mode:"none",act:null,slide:0};for(let h=0;h<10;h++){const u=h===0?[]:[c(),c()];this.slots.push({L:h,id:null,char:null,cards:u,stack:new ns(i,10+h*31),bet:new ns(i,300+h*17),tent:null,spots:null,hiddenChar:!1})}this.pot=new ns(i,900),this.potAt=Zn(hu(9)),this.flying=[],this.puck=vb(),this.puck.visible=!1,t.add(this.puck),a(this.puck),this.slots.forEach(h=>{h.tent=xb(),h.tent.visible=!1,t.add(h.tent),a(h.tent)})}buildRing(t){this.n=t;const e=lc(t);this.ring=e,this.potAt=Zn(hu(t)),this.pot.orient(new S(-this.potAt.x,0,jn-this.potAt.z).normalize());const n=yy(t);for(const r of this.slots){if(r.char&&(this.scene.remove(r.char.wrap),r.char.dispose(),r.char=null,r.id=null),r.L>=t){r.spots=null;continue}const o=n[r.L],a=new S(o.toC.x,0,o.toC.z),l=r.L===0?void 0:new S(o.seat.x+a.x*.27,je+.05,o.seat.z+a.z*.27),c=Math.atan2((o.seat.z-jn)/mi.az,o.seat.x/mi.ax),h=sn.line+.05,u=r.L===0?Zn(o.bet):new S(Math.cos(c)*mi.ax*h,je,jn+Math.sin(c)*mi.az*h);r.spots={seat:o.seat,sign:o.sign,toC:a,plate:l,act:u,cards:Zn(o.cards),stack:Zn(o.stack),bet:Zn(o.bet),puck:Zn(o.puck),tent:Zn(o.tent),fold:Zn(o.fold),show:Zn(o.show)},r.stack.orient(a),r.bet.orient(a)}this.chairs&&this.scene.remove(this.chairs),this.chairs=yb([...e.seats,e.dealer]),this.scene.add(this.chairs),this.dealer&&(this.scene.remove(this.dealer.wrap),this.dealer.dispose());const i=this.species.rabbit_dealer??this.species.white_cat;this.dealer=i?new Eo(i,e.dealer,9,{face:"normal"}):new Eo(this.species.leopard,e.dealer,9,{hue:.62,light:.45,face:"poker"}),this.scene.add(this.dealer.wrap),this.adopt(this.dealer.wrap)}seatPlayer(t,e){if(t.char&&(this.scene.remove(t.char.wrap),t.char.dispose(),t.char=null),t.id=e,!e)return;const n=_b(e),i=Fu[(n>>>1)%Fu.length],r=this.species.panda&&(n>>>3)%2===0?new Eo(this.species.panda,t.spots.seat,t.L,{}):new Eo(n&1?this.species.leopard:this.species.otter,t.spots.seat,t.L,{...i,hue:(i.hue+(n>>>5)%5*.13)%1});this.scene.add(r.wrap),this.adopt(r.wrap),t.char=r}anim(t,e,n,i,r){const o=++this.tok;t&&(t.userData.tok=o),this.anims.push({obj:t,tok:o,t0:this.now+e,dur:n,fn:i,done:r})}later(t,e){this.anims.push({obj:null,tok:0,t0:this.now+t,dur:0,fn:()=>{},done:e})}reset(){this.m=null}sync(t){const e=this.m;this.m=t,t.seats.length!==this.n&&this.buildRing(t.seats.length);const n=!e,i=!!e&&e.seats.length!==t.seats.length;for(const l of t.seats){const c=this.slots[l.layout];if(l.layout===0)continue;const h=l.empty?null:l.id;c.id!==h&&this.seatPlayer(c,h)}if(n||i||t.handNo!==e.handNo){this.startHand(t,n);return}const r=new Map(e.seats.map(l=>[l.layout,l])),o=l=>l.seats.reduce((c,h)=>c+h.bet,0),a=o(e)>0&&o(t)===0;for(const l of t.seats)this.seatDiff(r.get(l.layout),l,t,a);a?this.gather(t,r):t.pot!==e.pot&&t.phase==="playing"&&this.pot.at(this.potAt).set(t.pot),t.board.length>e.board.length&&this.dealBoard(e.board.length,t),t.phase==="handEnd"&&e.phase!=="handEnd"&&this.award(t)}startHand(t,e){this.anims=[],this.dealer?.deals&&(this.dealer.deals.length=0),this.zoomUntil=0,this.pushUntil=0,this.muckReadyAt=0,this.heroMucked=!1,this.heroPivots.forEach(l=>l.scale.setScalar(1));for(const l of this.slots)l.mucked=!1;for(const l of this.flying)l.clear();this.flying=[];for(const l of[...this.board,...this.burns])l.visible=!1,di(l,null);for(const l of this.slots){l.tent.visible=!1;for(const c of l.cards)c.visible=!1,di(c,null),c.scale.setScalar(Er);l.stack.clear(),l.bet.clear()}this.pot.clear(),Po.unit=py(t.seats.filter(l=>!l.empty&&!l.busted).map(l=>l.stack+l.bet)),this.hero={mode:"none",act:null,slide:0},this.heroPivots.forEach(l=>{l.visible=!1,di(l.userData.card,null)});const n=[];for(const l of t.seats){const c=this.slots[l.layout];c.spots&&(c.char&&(c.char.wrap.visible=!l.busted,c.char.setFace(Ou[l.face]??"normal"),c.char.action=null),!(l.empty||l.busted)&&(c.stack.at(c.spots.stack).set(l.stack),c.bet.at(c.spots.bet).set(l.bet),l.inHand&&n.push(l)))}this.pot.at(this.potAt).set(t.pot);const i=t.seats.find(l=>l.button);if(i){const l=this.slots[i.layout].spots.puck,c=this.puck,h=this.puckQuat(l),u=je+Fl*Math.sin(sl)+jf/2*Math.cos(sl);if(e||!c.visible)c.visible=!0,c.position.set(l.x,u,l.z),c.quaternion.copy(h);else{const f=c.position.clone(),d=c.quaternion.clone();this.anim(c,0,.5,g=>{const v=un(g);c.position.lerpVectors(f,l,v).setY(u+Math.sin(Math.PI*g)*.05),c.quaternion.slerpQuaternions(d,h,v)})}}const r=t.seats.find(l=>l.isHero);r?.inHand&&r.hole.length===2&&r.hole.forEach((l,c)=>di(this.heroPivots[c].userData.card,mr(l)));const o=gy(n.map(l=>l.layout),i?i.layout:0,this.n),a=t.board.length>0||t.seats.some(l=>l.folded||l.tabled||l.allIn);if(o.forEach((l,c)=>{const h=c<o.length/2?0:1;a?this.placeHole(l,h):this.flyHole(l,h,ge.dealWindup+c*ge.dealGap)}),a){for(const l of t.seats)l.folded&&this.fold(l.layout,!0),l.allIn&&this.showTent(l.layout,!0),l.tabled&&!l.folded&&this.showCards(l.layout,l.hole,!0);t.board.forEach((l,c)=>this.placeBoard(c,l,!0))}}faceQuat(t,e,n){const i=new S(this.cam.position.x-t.x,0,this.cam.position.z-t.z).normalize(),r=new Ae().setFromAxisAngle(new S(0,1,0),e+Math.atan2(i.x,i.z)),o=new S(0,1,0).cross(i).normalize();return new Ae().setFromAxisAngle(o,n).multiply(r)}puckQuat(t){return this.faceQuat(t,Math.PI/2,sl)}placeAllIn(t,e,n=1){t.position.set(e.x,je+n*(.0577*sn.tentScale*Math.sin(rl)+Ol/2*Math.cos(rl)),e.z),t.quaternion.copy(this.faceQuat(e,0,rl))}holeRest(t,e){const n=this.slots[t].spots,i=new S(-n.toC.z,0,n.toC.x),r=n.cards.clone().addScaledVector(i,(e-.5)*sn.cardGap).setY(je+.004+e*8e-4),o=Math.atan2(n.toC.x,n.toC.z)+(e?-1:1)*.12;return{pos:r,yaw:o}}placeHole(t,e){if(t===0){const r=this.heroPivots[e];r.visible=!0,this.hero.mode="held";return}const n=this.slots[t].cards[e],i=this.holeRest(t,e);n.visible=!0,n.position.copy(i.pos),n.rotation.set(0,i.yaw,Math.PI),n.scale.setScalar(Er)}say(t){this.sfx?.play(t)}dealCard(t,e,n,i,r,o,a,l=0){const c=this.dealer?.queueDeal?.(e,this.now+n),h=c?ge.dealGrip:0;this.later(n,()=>{c||this.dealer?.start("deal",this.now),this.say("deal")});const u=h+i+l;this.anim(t,n-h,u,f=>{const d=f*u-h,g=il(d/i);t.visible=!0,d<0&&c?this.dealer.heldDealCard(c,this.now,t.position):(t.position.lerpVectors(c?.from??Iu,e,un(g)),t.position.y+=Math.sin(Math.PI*g)*r),o(g,d)},a)}flyHole(t,e,n){if(t===0){const o=this.heroPivots[e],a=es[e].ry,l=new S(es[e].x,je+.003,es[e].z+He/2);l.x+=Math.sin(a)*He/2,l.z+=(Math.cos(a)-1)*He/2,this.dealCard(o,l,n,ge.dealFly,.028,c=>{this.hero.mode==="none"&&(this.hero.mode="dealing");const h=a+(1-c)*1.2;o.rotation.set(0,h,0),o.position.x-=Math.sin(h)*He/2,o.position.z-=Math.cos(h)*He/2},()=>{e===1&&this.hero.mode==="dealing"&&(this.hero.mode="held")});return}const i=this.slots[t].cards[e],r=this.holeRest(t,e);this.dealCard(i,r.pos,n,ge.dealFly,.028,o=>{i.rotation.set(0,r.yaw+(1-o)*2.4,Math.PI),i.scale.setScalar(Er)})}seatDiff(t,e,n,i){const r=this.slots[e.layout];if(!t||!r.spots||e.empty)return;const o=r.char;if(o){const c=Ou[e.face]??"normal";o.face!==c&&o.setFace(c),e.act!==t.act&&e.actKind&&e.actKind!=="check"&&e.actKind!=="out"&&o.start(e.actKind==="fold"?"fold":"push",this.now)}e.layout===0&&e.act!==t.act&&e.actKind&&e.actKind!=="check"&&(this.hero.act={kind:e.actKind==="fold"?"fold":"push",t0:this.now}),e.folded&&!t.folded&&this.fold(e.layout,!1);const a=e.act!==t.act?e.actKind:null;a==="check"&&this.later(.12,()=>this.say("check"));const l=t.stack-e.stack;i?(r.paid=l,r.paidSound=a in To?To[a]:"chips"):(e.bet>t.bet?this.push(e.layout,e.bet-t.bet,e.bet,a in To?To[a]:"chips"):e.bet!==t.bet&&r.bet.at(r.spots.bet).set(e.bet),e.stack!==t.stack&&!(n.phase==="handEnd"&&e.won>0)&&r.stack.at(r.spots.stack).set(e.stack)),e.allIn&&!t.allIn?this.showTent(e.layout,!1):!e.allIn&&t.allIn&&!e.busted&&(r.tent.visible=!1),e.tabled&&!t.tabled&&e.hole.length===2&&this.showCards(e.layout,e.hole,!1)}push(t,e,n,i="chips"){i&&this.later(t===0?.25:.3,()=>this.say(i));const r=this.slots[t].spots,o=new ns(this.chips,700+t).orient(r.toC).at(r.stack).set(e);this.flying.push(o);const a=r.stack.clone(),l=r.bet.clone(),c=t===0?.25:.3;this.pushUntil=Math.max(this.pushUntil??0,this.now+c+.32),this.anim(null,c,.32,h=>o.at(a.clone().lerp(l,un(h))),()=>{o.clear(),this.slots[t].bet.at(r.bet).set(n)})}gather(t,e){this.later(.05,()=>this.clearMucked());for(const i of t.seats){const r=this.slots[i.layout];if(!r.spots||i.empty)continue;const o=e.get(i.layout),a=r.paid??0,l=r.paidSound===void 0?"chips":r.paidSound;r.paid=0,r.paidSound=void 0,a>0&&this.push(i.layout,a,(o?.bet??0)+a,l)}const n=Math.max(0,(this.pushUntil??0)-this.now+.03);this.later(n,()=>{for(const i of t.seats){const r=this.slots[i.layout];if(!r.spots||r.bet.amount<=0)continue;const o=e.get(i.layout),a=r.bet;r.bet=new ns(this.chips,300+i.layout*17).orient(r.spots.toC),this.flying.push(a);const l=a.center.clone(),c=o?Math.max(0,Math.min(a.amount,i.stack-o.stack)):0;if(c>0){const h=new ns(this.chips,750+i.layout).orient(r.spots.toC).at(l).set(c);this.flying.push(h);const u=r.spots.stack.clone();if(this.anim(null,0,.42,f=>h.at(l.clone().lerp(u,un(f))),()=>{h.clear(),r.stack.at(r.spots.stack).set(i.stack)}),a.amount-c>0)a.set(a.amount-c);else{a.clear();continue}}this.anim(null,0,.42,h=>a.at(l.clone().lerp(this.potAt,un(h))),()=>a.clear()),this.later(.3,()=>this.say("chips"))}this.later(.45,()=>{this.pot.at(this.potAt).set(t.pot)})}),this.potReadyAt=this.now+n+.5;for(const i of t.seats){const r=this.slots[i.layout],o=e.get(i.layout);!r.spots||i.empty||o&&i.stack>o.stack||t.phase==="handEnd"&&i.won>0||r.stack.at(r.spots.stack).set(i.stack)}}fold(t,e){if(t===0){if(e){this.hero.mode="none",this.heroPivots.forEach(h=>{h.visible=!1});return}this.later(.25,()=>this.say("fold")),this.hero.mode="mucked",this.heroMucked=!0,this.muckReadyAt=Math.max(this.muckReadyAt??0,this.now+.65);const l=sn.heroFold,c=this.slots[0].spots.fold;by(l,Math.random).forEach((h,u)=>{const f=this.heroPivots[u],d=f.position.clone(),g=f.rotation.x,v=f.rotation.y,p=f.scale.x,m=new S(c.x+h.dx-Math.sin(h.ry)*l.scale*He/2,je+.003+u*.001,c.z+h.dz-Math.cos(h.ry)*l.scale*He/2);this.anim(f,.2+u*.05,.35,y=>{const _=un(y);f.position.lerpVectors(d,m,_).y+=Math.sin(Math.PI*y)*.03,f.rotation.set(g*(1-_),v+(h.ry-v)*_,0),f.scale.setScalar(p+(l.scale-p)*_)})});return}const n=this.slots[t];if(e){n.cards.forEach(l=>{l.visible=!1});return}this.later(.3,()=>this.say("fold")),n.mucked=!0,this.muckReadyAt=Math.max(this.muckReadyAt??0,this.now+.7);const i=n.spots,r=new S(-i.toC.z,0,i.toC.x),o=Math.atan2(i.toC.x,i.toC.z),a=My(sn.fold,Math.random);n.cards.forEach((l,c)=>{const h=l.position.clone(),u=l.quaternion.clone(),f=i.fold.clone().addScaledVector(i.toC,a[c].u).addScaledVector(r,a[c].w).setY(je+.004+c*8e-4),d=new Ae().setFromEuler(new On(0,o+a[c].yaw,Math.PI));this.anim(l,.25+c*.05,.35,g=>{const v=un(g);l.visible=!0,l.position.lerpVectors(h,f,v).y+=Math.sin(Math.PI*g)*.03,l.quaternion.slerpQuaternions(u,d,v)})})}clearMucked(){const t=(this.muckReadyAt??0)-this.now;if(t>.02){this.later(t,()=>this.clearMucked());return}for(const e of this.slots)if(e.mucked){e.mucked=!1;for(const n of e.cards){const i=n.scale.x;this.anim(n,0,.18,r=>{n.scale.setScalar(Math.max(.001,i*(1-r)))},()=>{n.visible=!1,n.scale.setScalar(Er)})}}this.heroMucked&&(this.heroMucked=!1,this.heroPivots.forEach(e=>{const n=e.scale.x;this.anim(e,0,.18,i=>e.scale.setScalar(Math.max(.001,n*(1-i))),()=>{e.visible=!1,e.scale.setScalar(1),this.hero.mode==="mucked"&&(this.hero.mode="none")})}))}showTent(t,e){const n=this.slots[t],i=n.spots.tent,r=n.tent;if(r.visible=!0,this.placeAllIn(r,i),e){r.scale.setScalar(1);return}this.later(.2,()=>this.say("allin")),this.anim(r,.2,.3,o=>r.scale.setScalar(Math.max(.01,1+Math.sin(Math.PI*o)*.25*(1-o))*(.3+.7*un(o))))}showCards(t,e,n){if(n||this.later(.15,()=>this.say("flip")),t===0){e.forEach((u,f)=>di(this.heroPivots[f].userData.card,mr(u))),this.hero.mode="tabling";const c=this.heroPivots.map(u=>({pos:u.position.clone(),rx:u.rotation.x}));this.anim(this.heroPivots[0],0,n?.01:.55,u=>{const f=un(u);this.heroPivots.forEach((d,g)=>{d.visible=!0,d.position.set(es[g].x*1.15,je+.004+Math.sin(Math.PI*u)*.06,c[g].pos.z+(sn.heroShowZ-c[g].pos.z)*f),d.rotation.set(c[g].rx+(-Math.PI-c[g].rx)*f,es[g].ry,0)})},()=>{this.hero.mode="tabled"});const h=sn.hero.showTent;this.slots[0].tent.visible&&h&&this.moveShowTent(this.slots[0].tent,h,n,.16,h.scale);return}const i=this.slots[t],r=i.spots,o=new S().subVectors(this.cam.position,r.show).setY(0).normalize(),a=new S(-o.z,0,o.x).negate();e.forEach((c,h)=>{const u=i.cards[h];di(u,mr(c));const f=r.show.clone().addScaledVector(a,(h-.5)*(vs+.012)).setY(je+.006+h*.001),d=new S(0,1,0),g=new S().crossVectors(d,o).normalize(),v=new Ae().setFromRotationMatrix(new Kt().makeBasis(g,d,o.clone())),p=u.quaternion.clone(),m=u.position.clone(),y=u.scale.x;u.visible=!0,this.anim(u,n?0:.1+h*.12,n?.01:.5,_=>{const x=un(_);u.position.lerpVectors(m,f,x).y+=Math.sin(Math.PI*_)*.08,u.quaternion.slerpQuaternions(p,v,x),u.scale.setScalar(y+(1-y)*x)})});const l=i.tent;if(l.visible){const c=r.show.clone().addScaledVector(o,.13).addScaledVector(a,.17);this.moveShowTent(l,c,n)}}moveShowTent(t,e,n,i=.35,r=1){const o=t.position.clone(),a=t.quaternion.clone(),l=t.scale.x,c=new Se;this.placeAllIn(c,e,r),this.anim(t,n?0:i,n?.01:.35,h=>{t.position.lerpVectors(o,c.position,un(h)),t.quaternion.slerpQuaternions(a,c.quaternion,un(h)),t.scale.setScalar(l+(r-l)*un(h))})}dealBoard(t,e){this.clearMucked();const n=e.board.length,i=n<=3?"flop":n===4?"turn":"river",r=e.phase==="playing"&&e.seats.some(h=>h.tabled),o=zf(i,r),a=n-o.cards.length;for(let h=t;h<a;h++)this.placeBoard(h,e.board[h]);const l=this.burns[n<=3?0:n-3],c=(this.dealer?.wrap?this.dealer.wrap.localToWorld(new S(-.27,0,.29)):Iu.clone()).setY(je+.012);l.scale.setScalar(Er),this.dealCard(l,c,ge.dealWindup,ge.burnFly,.014,h=>l.rotation.set(0,.4+h*.3,Math.PI),()=>{l.visible=!1}),o.slow&&(this.zoomUntil=this.now+o.end+.2);for(let h=Math.max(a,t);h<n;h++){const u=this.board[h];di(u,mr(e.board[h]));const f=new S(Lu(h),je+.002,Ul),{release:d,flip:g}=o.cards[h-a],{slow:v,flipDuration:p}=o;this.later(g+(v?p*.6:0),()=>this.say("flip")),this.dealCard(u,f,d,ge.boardSlide,.019,(m,y)=>{const _=il((y-(g-d))/p),x=v?_<.6?_*.5:.3+(_-.6)/.4*.7:un(_);u.position.y+=Math.sin(Math.PI*x)*(v?.09:.06),u.rotation.set(0,0,Math.PI*(1-un(x)))},void 0,g-d+p-ge.boardSlide)}}placeBoard(t,e){const n=this.board[t];di(n,mr(e)),n.visible=!0,n.position.set(Lu(t),je+.002,Ul),n.rotation.set(0,0,0)}award(t){this.clearMucked();const e=t.seats.filter(i=>i.won>0),n=Math.max(.7,(this.potReadyAt??0)-this.now+.3);this.later(n,()=>{this.pot.clear();for(const i of e){const r=this.slots[i.layout];if(!r.spots)continue;const o=new ns(this.chips,800+i.layout).orient(r.spots.toC).at(this.potAt).set(i.won);this.later(.5,()=>this.say("chips")),this.flying.push(o);const a=r.spots.stack.clone();this.anim(null,0,.8,l=>o.at(this.potAt.clone().lerp(a,un(l))),()=>{o.clear(),r.stack.at(r.spots.stack).set(i.stack)})}})}update(t,e,n,i=0){this.now=e;const r=this.anims;this.anims=[];for(const o of r){if(e<o.t0){this.anims.push(o);continue}if(o.obj&&o.obj.userData.tok!==o.tok)continue;const a=o.dur>0?il((e-o.t0)/o.dur):1;o.fn(a),a>=1?o.done?.():this.anims.push(o)}for(const o of this.slots)o.char?.update(t,e);this.dealer?.update(t,e),this.updateHero(n,i),this.chips.update()}updateHero(t,e=0){const n=this.hero,i=n.mode==="held",r=i?t:0,o=this.cam?.quaternion,a=i?e:0,l=a*a*(3-2*a);if(i||n.mode==="folding"){const u=n.mode==="folding"?n.slide:0;this.heroPivots.forEach((f,d)=>{const g=es[d];if(nl.set(g.x*(1-u)+.1*u,je+.003+r*.11,g.z-u*.8+r*.2),el.setFromEuler(mb.set(-r*1.32,g.ry*(1-r*.6),0)),l>.001&&o){const v=fb[d];Nu.copy(o).multiply(pb.setFromAxisAngle(gb,v.fan)).multiply(db),Uu.set(v.x+Math.sin(v.fan)*He/2,v.y-Math.cos(v.fan)*He/2,v.z).applyQuaternion(o).add(this.cam.position),f.position.lerpVectors(nl,Uu,l),f.quaternion.slerpQuaternions(el,Nu,l)}else f.position.copy(nl),f.quaternion.copy(el)})}const c=[Du[0].clone(),Du[1].clone()],h=Math.max(Math.min(1,r*3),l);if(h>.01&&this.heroPivots.forEach((u,f)=>{u.updateMatrixWorld();const d=u.localToWorld(new S((f===0?-1:1)*(vs/2+.03),-.02,He*(.75-.45*l)));c[f].lerp(d,h)}),n.act){const u=(this.now-n.act.t0)/1.3,f=Math.sin(Math.PI*Math.min(1,u));n.act.kind==="push"?c[1].lerp(new S(.3,.8,-.62),f):(c[0].lerp(new S(-.12,.79,-.62),f),c[1].lerp(new S(.12,.79,-.62),f)),u>=1&&(n.act=null)}this.arms.forEach((u,f)=>u.userData.update(c[f],ub[f]))}anchor(t,e,n){const i=this.slots[t];if(!i?.spots)return null;if(e==="allin")return n.copy(i.tent.visible?i.tent.position:i.spots.tent);if(e==="head")return!i.char||!i.char.wrap.visible?null:(i.char.b.head.getWorldPosition(n).y+=.33,n);const r=i.spots[e==="bet"?"act":e];return r?(n.copy(r),e==="show"&&(t===0?n.set(0,je+.01,sn.heroShowZ-He-.04):n.y+=He*.95),n):null}potAnchor(t){return t.copy(this.potAt).setY(je+.09)}}const ol=s=>Math.round(s).toLocaleString("en-US"),Bu=[{size:72,name:"72 人快速版",note:"人數少,比較快打完"},{size:4100,name:"4,100 人完整賽事",note:"照真實人數,背景同時模擬其他桌"}],Vo=[["新手","#6fd36b"],["業餘","#7cc0ea"],["職業","#ffa84a"],["高額職業","#a77bff"],["老闆","#ff5cb8"]],al={quick:'<svg viewBox="0 0 24 24"><path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="#ffe066" stroke="#1a1423" stroke-width="1.6" stroke-linejoin="round"/></svg>',mtt:'<svg viewBox="0 0 24 24"><path d="M7 3h10v4a5 5 0 0 1-10 0z M7 5H4a3 3 0 0 0 3 4 M17 5h3a3 3 0 0 1-3 4 M12 12v4 M8 21h8l-1-5H9z" fill="#ffd34d" stroke="#1a1423" stroke-width="1.6" stroke-linejoin="round"/></svg>',resume:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fff5dc" stroke="#1a1423" stroke-width="1.6"/><path d="M10 8l6 4-6 4z" fill="#1a1423"/></svg>'};function Bl(s){const t=s.reduce((n,[,i])=>n+i,0),e=Object.fromEntries(Vo.map(([n])=>[n,0]));for(const[n,i]of s)e[Jf[n]]+=i/t;return e}const bb=(()=>{const s=Bl(Gu("low",4100));return Vo.map(([t])=>[t,s[t]]).filter(([,t])=>t>=.05).sort((t,e)=>e[1]-t[1]).map(([t,e])=>`${t}約 ${Math.round(e*10)} 成`).join("、")})();function Sb(s,t){const e={page:"home",size:72,tier:"low",level:1,notice:null};function n(){const a=t.saveInfo();return`
      <div class="lb-home">
        <div class="lb-logo"><img class="wm" src="./art/logo.webp" alt="POKER FACE"><div class="sub">德州撲克錦標賽</div></div>
        <div class="lb-modes">
          <button class="lb-mode quick" data-go="quickPage"><i>${al.quick}</i><span><b>單桌快速模式</b><small>一般單桌 · 4,100 人決賽桌</small></span></button>
          <button class="lb-mode mtt" data-go="mtt"><i>${al.mtt}</i><span><b>多桌錦標賽模式</b><small>WSOP 2026 · 選賽事與買入</small></span></button>
          <button class="lb-mode resume" data-go="resume" ${a.live?"":"disabled"}><i>${al.resume}</i><span><b>回到上一場</b><small>${a.text}</small></span></button>
        </div>
        ${e.notice?`<div class="lb-notice">${e.notice}</div>`:""}
        <div class="lb-foot">存檔位置:${t.where()}${a.live?" · 開新的一場會覆蓋上一場":""}</div>
      </div>`}function i(){const a=fc[e.tier],l=Bu.find(f=>f.size===e.size),c=f=>Vo.map(([d,g])=>`<i style="flex:${(f[d]??0).toFixed(3)};background:${g}" title="${d}"></i>`).join(""),h=Object.values(fc).map(f=>{const d=Bl(f.mix),g=Bl(Gu(f.id,e.size)),v=e.size*f.buyIn*(1e4-f.withholdingBasisPoints)/1e4;return`<button class="lb-card tier ${f.id===e.tier?"sel":""}" data-tier="${f.id}">
          <b class="price">$${ol(f.buyIn)}</b><span class="tname">${f.name.replace(/^\$[\d,]+ /,"")}</span>
          <span class="crowd">${f.crowd}</span>
          <span class="bars"><em>報名</em><span class="bar">${c(d)}</span><em>決賽桌</em><span class="bar">${c(g)}</span></span>
          <span class="pool">獎池約 $${ol(v)}</span>
        </button>`}).join(""),u=Vo.map(([f,d])=>`<span><i style="background:${d}"></i>${f}</span>`).join("");return`
      <div class="lb-mttp">
        <div class="lb-head"><button class="lb-back" data-go="back">‹ 返回</button><b>多桌錦標賽</b><span class="lb-ev">WSOP 2026 · 第 25 場結構</span></div>
        <div class="lb-sec">① 選擇賽事</div>
        <div class="lb-row events">${Bu.map(f=>`<button class="lb-card ev ${f.size===e.size?"sel":""}" data-size="${f.size}"><b>${f.name}</b><small>${f.note}</small></button>`).join("")}</div>
        <div class="lb-sec">② 選擇買入 <span class="legend">${u}</span></div>
        <div class="lb-row tiers">${h}</div>
        <div class="lb-bottom">
          <div class="lb-level">晚報名:第 <button data-lv="-1">−</button><b>${e.level}</b><button data-lv="1">＋</button> 級進場</div>
          <button class="lb-start" data-go="start">報名 $${ol(a.buyIn)} · ${l.name}</button>
        </div>
      </div>`}function r(){return`
      <div class="lb-mttp">
        <div class="lb-head"><button class="lb-back" data-go="back">‹ 返回</button><b>單桌快速模式</b><span class="lb-ev">點一下直接開打</span></div>
        <div class="lb-row quick2">
          <button class="lb-card qm" data-go="quick">
            <b class="qt">一般單桌</b>
            <span class="qd">9 人一桌,每人 25,000 籌碼,從第 1 級打起;每 10 分鐘升一次盲注。</span>
            <span class="qs">開始 ›</span>
          </button>
          <button class="lb-card qm ft" data-go="final">
            <b class="qt">決賽桌模式 <em>FT</em></b>
            <span class="qd">WSOP 2026 第 25 場(4,100 人)的最後 9 人,最高規格:直播攝影棚、LED 吊環、聚光燈。</span>
            <span class="qd"><b>籌碼隨機</b>:你可能一坐下就是籌碼王(CL),也可能只剩 1 個大盲。從第 31 級(100,000/200,000)開始;獎金照官方第 1~9 名,冠軍 $196,066。</span>
            <span class="qd"><b>對手 = 遊戲自己打出來的決賽桌</b>:同一場($500、4,100 人)在遊戲裡從報名一路打到最後 9 人,留下來的${bb}。</span>
            <span class="qs">開始 ›</span>
          </button>
        </div>
      </div>`}function o(){s.innerHTML=`<div class="lb-bg"></div><div class="lb-shade"></div>${e.page==="home"?n():e.page==="quick"?r():i()}`}return s.addEventListener("click",a=>{const l=a.target.closest("button");!l||l.disabled||(a.stopPropagation(),l.dataset.go==="quickPage"?(e.page="quick",o()):l.dataset.go==="quick"?t.onQuick():l.dataset.go==="final"?t.onFinal():l.dataset.go==="resume"?t.onResume():l.dataset.go==="mtt"?(e.page="mtt",o()):l.dataset.go==="back"?(e.page="home",o()):l.dataset.go==="start"?t.onMtt({size:e.size,tier:e.tier,level:e.level}):l.dataset.size?(e.size=Number(l.dataset.size),o()):l.dataset.tier?(e.tier=l.dataset.tier,o()):l.dataset.lv&&(e.level=Math.max(1,Math.min(10,e.level+Number(l.dataset.lv))),o()))}),s.addEventListener("pointerdown",a=>a.stopPropagation()),{show(a=null){e.notice=a,e.page="home",o(),s.classList.add("on")},hide(){s.classList.remove("on")},get open(){return s.classList.contains("on")}}}const ll=s=>Math.round(s).toLocaleString("en-US"),ku="23456789TJQKA",Eb=["♠","♥","♦","♣"],Tb=s=>`<span class="hc ${(s&3)===1||(s&3)===2?"red":""}">${ku[s>>2]==="T"?"10":ku[s>>2]}${Eb[s&3]}</span>`,cl=s=>(s??[]).map(Tb).join(""),Ao=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Ab(s,t,e){let n=null,i=[];function r(){const o=i.map(c=>`
      <button class="hl-item ${c.handNo===n?"sel":""}" data-hand="${c.handNo}">
        <b>第 ${c.handNo+1} 手</b>${c.heroHole?cl(c.heroHole):'<span class="muted">沒拿牌</span>'}
        <span class="delta ${c.heroDelta>0?"up":c.heroDelta<0?"down":""}">${c.heroDelta>0?"+":""}${ll(c.heroDelta)}</span>
      </button>`).join(""),a=i.find(c=>c.handNo===n),l=a?`
      <div class="hd-top"><b>第 ${a.handNo+1} 手</b><span>${Ao(a.level)}</span><span>公共牌 ${a.board.length?cl(a.board):"—"}</span></div>
      <div class="hd-players">${a.players.map(c=>`<span class="${c.isHero?"me":""}">${Ao(c.name)}(${c.position})${c.hole?cl(c.hole):""} <i>${ll(c.start)}→${ll(c.end)}</i></span>`).join("")}</div>
      <div class="hd-steps">${a.steps.map(c=>`<div class="st ${c.kind}">${Ao(c.text)}</div>`).join("")}</div>
      <div class="hd-sum">${Ao(a.summary)}</div>`:'<div class="muted" style="padding:20px">還沒有打完的手</div>';s.innerHTML=`
      <div class="hist">
        <div class="hist-head"><b>手牌紀錄</b><span class="muted">打開時，牌局與思考倒數會暫停</span><button data-close="1">關閉</button></div>
        <div class="hist-body"><div class="hist-list">${o||'<div class="muted" style="padding:10px">還沒有打完的手</div>'}</div><div class="hist-detail">${l}</div></div>
      </div>`}return s.addEventListener("click",o=>{const a=o.target.closest("button");if(a){if(o.stopPropagation(),a.dataset.close){s.classList.remove("on"),e();return}a.dataset.hand&&(n=Number(a.dataset.hand),r(),s.querySelector(".hist-detail").scrollTop=0)}}),s.addEventListener("pointerdown",o=>o.stopPropagation()),{open(){i=t.list(),n=i[0]?.handNo??null,r(),s.classList.add("on")},get isOpen(){return s.classList.contains("on")}}}const hl={bet:{urls:["sfx/bet.wav"],gain:.55},call:{urls:["sfx/call.wav"],gain:1},check:{urls:["sfx/check.wav"],gain:1},fold:{urls:["sfx/fold.wav"],gain:.7},allin:{urls:["sfx/allin.wav"],gain:.8},deal:{urls:["sfx/deal1.wav","sfx/deal2.wav","sfx/deal3.wav","sfx/deal4.wav"],gain:.8},flip:{urls:["sfx/flip1.wav","sfx/flip2.wav","sfx/flip3.wav"],gain:.9},chips:{urls:["sfx/chips1.wav","sfx/chips2.wav","sfx/chips3.wav"],gain:.8},turn:{urls:["sfx/turn.wav"],gain:.9},win:{urls:["sfx/win.wav"],gain:.8},bubble:{urls:["sfx/bubble.wav"],gain:.8},heart:{urls:["sfx/heart.wav"],gain:.9}};class wb{constructor(t=!0){this.enabled=t,this.ctx=null,this.out=null,this.buffers={},this.loading=Promise.resolve(),this.heart=null}unlock(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume?.().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.out=e.createGain(),this.out.gain.value=.55,this.out.connect(e.destination),this.loading=this.loadSamples()}loadSamples(){const t=this.ctx,e=i=>new Promise((r,o)=>{const a=t.decodeAudioData(i,r,o);a&&a.then&&a.then(r,o)}),n=i=>Promise.resolve().then(()=>fetch(i)).then(r=>r.ok?r.arrayBuffer():Promise.reject(new Error(`${i} ${r.status}`))).then(e).catch(()=>null);return Promise.all(Object.entries(hl).map(([i,{urls:r}])=>Promise.all(r.map(n)).then(o=>{const a=o.filter(Boolean);a.length&&(this.buffers[i]=a)})))}setEnabled(t){this.enabled=t,t||this.stopHeart()}get ready(){return this.enabled&&this.ctx&&this.ctx.state==="running"}source(t,e,n=!1){const i=this.ctx,r=i.createBufferSource();r.buffer=t,r.loop=n;const o=i.createGain();return o.gain.value=e,r.connect(o),o.connect(this.out),r.start(i.currentTime+.005),r.onended=()=>{r.disconnect?.(),o.disconnect?.()},r}play(t){if(!this.ready)return;const e=this.buffers[t];if(e)try{this.source(e[Math.floor(Math.random()*e.length)],hl[t].gain)}catch{}}startHeart(){if(!(this.heart||!this.ready||!this.buffers.heart))try{this.heart=this.source(this.buffers.heart[0],hl.heart.gain,!0)}catch{this.heart=null}}stopHeart(){if(this.heart){try{this.heart.stop()}catch{}this.heart=null}}}function Rb(s){return!!s&&!s.hero.seated&&(s.phase!=="handEnd"||!!s.afterBust)}const wo=s=>String(s??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Cb({confirmQuit:s,m:t,heroGone:e,fmt:n,speedLabel:i}){if(s)return{html:'<h1>放棄這一場?</h1><p>存檔會刪掉,不能復原。</p><div class="btns"><button data-p="quitNo" class="alt">繼續打</button><button data-p="quitYes" style="background:#ff7a6b">放棄</button></div>',live:[]};if(t?.phase==="over"){const r=(t.results??[]).filter((o,a)=>a<10||o.isHero);return{html:`<h1>比賽結束</h1><p>${wo(t.banner)}</p><table>${r.map(o=>`<tr class="${o.isHero?"me":""}"><td>${o.place}</td><td>${wo(o.name)}</td><td>${o.prize>0?`$${n(o.prize)}`:""}</td></tr>`).join("")}</table>
        ${t.revealedSeed?`<p style="font-size:10px;word-break:break-all">種子 ${wo(t.revealedSeed)}</p>`:""}<div class="btns"><button data-p="lobby">回大廳</button></div>`,live:[]}}if(t&&e)return{html:'<h1>你出局了</h1><p data-live="0" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></p><p>比賽會在背景打完,結束後顯示名次。</p><div class="btns"><button data-p="lobby" class="alt">回大廳</button></div>',live:[t.ticker??""]};if(t?.clock?.onBreak){const r=i?'<button data-p="speed" data-live="1" class="alt"></button>':"";return{html:`<h1>${wo(t.clock.onBreak.name)}</h1><p data-live="0" style="font-size:30px;font-family:Menlo,monospace;font-weight:900"></p><div class="btns">${r}<button data-p="skip">跳過休息</button></div>`,live:i?[`${Math.ceil(t.clock.onBreak.leftMs/1e3)} 秒`,i]:[`${Math.ceil(t.clock.onBreak.leftMs/1e3)} 秒`]}}return{html:"",live:[]}}function Pb(s,{min:t,max:e,unit:n}){if(!(e>t))return e;const i=Math.min(1,Math.max(0,s));if(i>=1-1e-9)return e;const r=t*Math.pow(e/t,i),o=Math.round(r/n)*n;return Math.min(e,Math.max(t,o))}function Lb(s,{min:t,max:e}){return!(e>t)||s>=e?1:s<=t?0:Math.log(s/t)/Math.log(e/t)}function Ib(s,{pointOf:t,rectOf:e,onPick:n}){const i=s.querySelector(".fill"),r=s.querySelector(".thumb"),o=12;let a=null;const l=h=>{const u=t(h),f=e(),d=1-(u.y-(f.y+o))/Math.max(1,f.h-2*o);n(Math.min(1,Math.max(0,d)))};s.addEventListener("pointerdown",h=>{h.stopPropagation(),h.preventDefault(),a=h.pointerId;try{s.setPointerCapture(h.pointerId)}catch{}s.classList.add("drag"),l(h)}),s.addEventListener("pointermove",h=>{h.pointerId===a&&l(h)});const c=h=>{h.pointerId===a&&(a=null,s.classList.remove("drag"))};return s.addEventListener("pointerup",c),s.addEventListener("pointercancel",c),s.addEventListener("click",h=>h.stopPropagation()),{show(h,u){const f=Math.min(1,Math.max(0,h)),d=s.clientHeight-2*o;i.style.height=`${Math.round(o+f*d)}px`,r.style.bottom=`${Math.round(o+f*d-r.offsetHeight/2)}px`,s.classList.toggle("all",!!u)}}}ue.enabled=!1;try{"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&window.top===window&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}catch{}const Jt=s=>document.getElementById(s),Me=Jt("stage"),Tr=Jt("c"),Ii=Math.PI/180,Te=s=>Math.round(s).toLocaleString("en-US"),zu=/debug/.test(location.search),Wo=[["快",.4],["極快",.15],["真實",1]],ls={get(s){try{return localStorage.getItem(s)}catch{return null}},set(s,t){try{localStorage.setItem(s,t)}catch{}}};let hs=Number(ls.get("poker-mtt/speed")??0);Wo[hs]||(hs=0);const Hu=()=>Wo[hs][1],is=Qf({localKey:"poker-mtt/3d-save",cloudDoc:"3d-save"});function Db(s){ls.set("poker-mtt/3d-flat-reason",s),location.replace("./flat.html")}function Nb(){if(/[?&]flat/.test(location.search))return!1;try{const s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}}async function Ub(){const s=navigator.locks;if(s&&!await new Promise(z=>{try{s.request("poker-mtt/3d",{ifAvailable:!0},V=>(z(V!==null),V?new Promise(()=>{}):void 0)).catch(()=>z(!0))}catch{z(!0)}})){Kf("另一個分頁正在玩這個遊戲,請關掉其中一個。");return}if(!Nb()){Db("這支手機不支援 3D 畫面");return}const e=/webgl1/.test(location.search)?Tr.getContext("webgl",{antialias:!1,alpha:!1}):void 0,n=new yf({canvas:Tr,context:e,antialias:!1,alpha:!1,powerPreference:"high-performance"});n.outputColorSpace=en,n.setPixelRatio(1),n.info.autoReset=!1;const i=n.capabilities.isWebGL2?"WebGL 2":"WebGL 1",r=new bl,o=new Wx(16773858,1.45);r.add(o);const a=new kf(16774890,1.9);a.position.set(-2,6,3),r.add(a);const l=Ky(r),c=Ry(),h=GM,[u]=await Promise.all([Promise.all(h.map(L=>OM(L.url,L.key))),c.ready]),f=Object.fromEntries(h.map((L,z)=>[L.key,u[z]]));if(!n.capabilities.isWebGL2){const L=new Set(u.map(z=>z.root.getObjectByName("body").skeleton.bones.length));if(L.size!==1)throw new Error("WebGL 1 模式:角色骨頭數不一致");ob(JM([...L][0]))}let d=1,g=128;const v=(L,z)=>{let V=z;L.userData.sticker&&z===null&&(V=g,g=g>=254?128:g+1),L.isMesh&&(L.userData.group=V??(d=d>=126?1:d+1));for(const dt of L.children)v(dt,V)};for(const L of r.children)v(L,null);const p=new rb(n),m=p.cam,y=new wb(ls.get("poker-mtt/3d-sfx")!=="0");for(const L of["pointerdown","touchend"])addEventListener(L,()=>y.unlock(),{capture:!0});const _=new Mb(r,{species:f,atlas:c.tex,chips:l.chips,arms:l.arms,cam:m,adopt:L=>v(L,null),sfx:y}),x=hb(Jt("allinHud"),Te),R=lb(Me,Te),A=new ed,w=new Map;function N(L,z,V=!1){L.classList.add("on");const dt=V?L.getAnimations?.({subtree:!0})??[]:[];for(const Ut of dt)Ut.pause(),Ut.currentTime=0;w.set(L,{start:A.now(),duration:z,animations:dt})}function O(L){for(const[z,V]of w){const dt=L-V.start;if(dt>=V.duration)w.delete(z),z.classList.remove("on");else for(const Ut of V.animations)Ut.currentTime=dt}}const M=XM(matchMedia("(pointer: coarse)").matches,navigator.userAgentData?.mobile===!0,navigator.userAgent,navigator.maxTouchPoints),E=/[?&]q=([1-4])/.exec(location.search),X=M&&!E,F=X?WM:Yf;let C=E?Number(E[1])-1:0;const k={since:0,frames:0,settled:!!E,slowNoted:!1},D={rotate:!1,Ls:0,Ss:0,sceneHeight:0,dpr:1,left:0,top:0},G=Jt("you"),W=Jt("decide"),$=Jt("think"),it=L=>{let z=0,V=0;for(let dt=L;dt&&dt!==Me;dt=dt.offsetParent)z+=dt.offsetLeft,V+=dt.offsetTop;return{x:z,y:V,w:L.offsetWidth,h:L.offsetHeight}};function st(){let L=0;if(W.classList.contains("on")&&G.classList.contains("on")){const z=it($);D.Ls/2+G.offsetWidth/2+5>z.x&&(L=D.sceneHeight-z.y+5)}Me.style.setProperty("--you-clearance",`${Math.max(0,L)}px`),Me.classList.toggle("stack-clearance",L>D.sceneHeight*.165)}const Z=L=>$M(Math.round(D.Ls*D.dpr),Math.round(D.sceneHeight*D.dpr),F[L],X?n.capabilities.maxTextureSize:1/0),ut=Jt("safe");function B(L=!1){const z=document.documentElement.clientWidth||innerWidth,V=document.documentElement.clientHeight||innerHeight,dt=matchMedia("(pointer: coarse)").matches;D.rotate=dt&&V>z,D.Ls=D.rotate?V:z,D.Ss=D.rotate?z:V,D.dpr=Math.min(devicePixelRatio||1,3),Object.assign(Me.style,{width:`${D.Ls}px`,height:`${D.Ss}px`,transform:`translate(-50%, -50%)${D.rotate?" rotate(90deg)":""}`});const Ut=getComputedStyle(ut),[bt,vt,Lt,kt]=["paddingTop","paddingRight","paddingBottom","paddingLeft"].map($i=>parseFloat(Ut[$i])||0),[re,on,ce,$e]=D.rotate?[bt,vt,Lt,kt]:[kt,bt,vt,Lt];Me.style.setProperty("--sl",`${re}px`),Me.style.setProperty("--st",`${on}px`),Me.style.setProperty("--sr",`${ce}px`),Me.style.setProperty("--sb",`${$e}px`),Me.style.setProperty("--sh",`${D.Ss}px`);const pe=x.layout(D.Ls,D.Ss,re,ce,dt);D.sceneHeight=Math.max(90,D.Ss-pe.height),D.safeLeft=re,D.safeRight=ce,D.safeBottom=$e,Me.style.setProperty("--scene-height",`${D.sceneHeight}px`),Me.style.setProperty("--allin-dock-height",`${D.Ss-D.sceneHeight}px`),Me.classList.toggle("allin-docked",pe.height>0),Me.classList.toggle("allin-settled",pe.settled),Me.classList.toggle("felt-blinds",pe.height===0&&D.Ls-re-ce>=730&&D.sceneHeight>=(pe.felt?575:355)),st();const pn=Math.round(D.Ls*D.dpr),Cn=Math.round(D.sceneHeight*D.dpr),an=Z(C);(L||!p.grid||an.W!==p.grid.W||an.H!==p.grid.H||an.k!==p.grid.k)&&(p.opts.budget=qM(an.H,X),p.resize(pn,Cn,an));const ze=an.W*an.k,Ee=an.H*an.k;D.left=Math.floor((pn-ze)/2)/D.dpr,D.top=Math.floor((Cn-Ee)/2)/D.dpr,Object.assign(Tr.style,{width:`${ze/D.dpr}px`,height:`${Ee/D.dpr}px`,left:`${D.left}px`,top:`${D.top}px`})}B(),addEventListener("resize",()=>B());let et="";setInterval(()=>{const L=`${document.documentElement.clientWidth}x${document.documentElement.clientHeight}`;L!==et&&(et=L,B())},500);const Q={yawOff:0,pitchOff:0,lean:0,leanTarget:0,peek:0,peekTarget:0,drag:null},wt=-16*Ii;function At(L){const z=Me.getBoundingClientRect(),V=z.left+z.width/2,dt=z.top+z.height/2;let Ut=L.clientX-V,bt=L.clientY-dt;return D.rotate&&([Ut,bt]=[bt,-Ut]),{x:Ut+D.Ls/2,y:bt+D.Ss/2}}const _t=new oy;function Gt(L,z){const V=p.grid,dt=(L-D.left)*D.dpr/V.k,Ut=(z-D.top)*D.dpr/V.k,bt=dt-V.W/2,vt=V.H/2-Ut,Lt=Math.hypot(bt,vt)||1e-6,kt=Lt/p.f,re=new S(Math.sin(kt)*bt/Lt,Math.sin(kt)*vt/Lt,-Math.cos(kt)).applyQuaternion(m.quaternion);_t.set(m.position,re);const on=[..._.heroPivots,...l.pickTable].filter(pe=>pe.visible),ce=_t.intersectObjects(on,!0)[0];if(!ce)return null;const $e=ce.object;return _.heroPivots.some(pe=>pe===$e||pe.getObjectById($e.id))?{kind:"hero"}:$e.userData.pick==="felt"?{kind:"felt"}:null}Me.addEventListener("pointerdown",L=>{if(L.target.closest("button, #board, #boardFull, .ov"))return;const z=At(L);if(z.y>=D.sceneHeight)return;const V=Gt(z.x,z.y);if(Q.drag)return;const dt=V?.kind==="hero"||QM(z.x,z.y,D.Ls,D.sceneHeight);Q.drag={id:L.pointerId,x0:z.x,y0:z.y,moved:0,hit:V,yaw0:Q.yawOff,pitch0:Q.pitchOff,mode:dt?"peek":"look"},dt&&(Q.peekTarget=1);try{Me.setPointerCapture(L.pointerId)}catch{}}),Me.addEventListener("pointermove",L=>{if(!Q.drag||L.pointerId!==Q.drag.id)return;const z=At(L),V=z.x-Q.drag.x0,dt=z.y-Q.drag.y0;if(Q.drag.moved=Math.max(Q.drag.moved,Math.hypot(V,dt)),Q.drag.mode==="peek")Q.peekTarget=1;else{const Ut=70/D.Ss;Q.yawOff=Math.max(-40*Ii,Math.min(40*Ii,Q.drag.yaw0+V*Ut*Ii)),Q.pitchOff=Math.max(-30*Ii,Math.min(24*Ii,Q.drag.pitch0+dt*Ut*Ii))}});const It=(L,z=!1)=>{const V=Q.drag;if(!(!V||L.pointerId!==V.id)&&(Q.drag=null,Q.peekTarget=0,!(z||V.moved>8))){if(V.mode==="look"){const dt=ye(V.x0,V.y0);if(dt!==null){Mi(dt);return}}V.mode==="look"&&V.hit?.kind==="felt"&&(Q.leanTarget=Q.leanTarget>.5?0:1)}};Me.addEventListener("pointerup",It),Me.addEventListener("pointercancel",L=>It(L,!0));const I=new ab(Jt("board"),Jt("boardFull"),Jt("feltBlinds")),ct=Jt("toast");function tt(L,z=2.4,V=!1){ct.textContent=L,clearTimeout(tt.t),w.delete(ct),V?N(ct,z*1e3):(ct.classList.add("on"),tt.t=setTimeout(()=>ct.classList.remove("on"),z*1e3))}const ft=Jt("labels"),rt=L=>{const z=document.createElement("div");return z.className=`lbl ${L}`,ft.appendChild(z),z},Rt=Array.from({length:10},()=>({act:rt("act"),head:rt("act"),hand:rt("hand")})),St=Array.from({length:10},()=>rt("plate")),Dt="A23456789TJQK",ne="23456789TJQKA",P=L=>{const z=Dt.indexOf(ne[L>>2]),V=L&3,dt=26/148;return`<i class="mc" style="background-size:${(2048*dt).toFixed(1)}px auto;background-position:-${((z*157+4)*dt).toFixed(1)}px -${((V*204+2)*dt).toFixed(1)}px"></i>`},b={BTN:"btn",SB:"sb",BB:"bb"},J=Jt("pot"),nt=Jt("banner"),lt=(L,z,V)=>{if(!z){L.classList.remove("on");return}if(L.textContent!==z&&(L.textContent=z),V!==void 0){const dt=`lbl ${L.dataset.base} ${V} on`;L.className!==dt&&(L.className=dt)}else L.classList.add("on")};Rt.forEach(L=>{L.act.dataset.base="act",L.head.dataset.base="act",L.hand.dataset.base="hand"});const at=(L,z,V)=>{if(!z){L.classList.remove("on");return}L.dataset.html!==z&&(L.dataset.html=z,L.innerHTML=z);const dt=`lbl plate on ${V}`;L.className!==dt&&(L.className=dt)},Pt={raiseTo:0,turnKey:"",open:!1},Ht=Jt("raise"),gt=Jt("presets"),yt=Jt("thinkFill"),Xt=Jt("thinkText");function pt(L){return{legal:L.hero.legal,street:L.hero.street,pot:L.pot,currentBet:0,bigBlind:L.bigBlind,chipUnit:L.hero.chipUnit}}function Pe(L){const z=L.hero.options.filter(vt=>vt.label!=="全下");let V;if(L.hero.street==="preflop"){const vt=Lt=>parseFloat(Lt.label);V=[2.5,3,4].map(Lt=>z.reduce((kt,re)=>Math.abs(vt(re)-Lt)<Math.abs(vt(kt)-Lt)?re:kt,z[0])).filter(Boolean)}else V=["1/3池","2/3池","底池"].map(vt=>z.find(Lt=>Lt.label===vt)).filter(Boolean),V.length<3&&(V=[z[0],z[Math.floor(z.length/2)],z[z.length-1]].filter(Boolean));const dt=new Set,Ut=V.filter(vt=>vt&&!dt.has(vt.to)&&dt.add(vt.to)),bt=L.hero.options.find(vt=>vt.label==="全下");return bt&&Ut.push(bt),Ut}function ie(L){const z=!!(L.hero.toAct&&L.hero.legal);if(W.classList.toggle("on",z),!z){Pt.open=!1,Ht.classList.remove("on");return}const V=L.hero.legal,dt=`${L.handNo}:${L.hero.street}:${V.minRaiseTo}:${V.callAmount}`;if(dt!==Pt.turnKey){Pt.turnKey=dt,Pt.open=!1,y.play("turn");const ce=Pe(L);Pt.raiseTo=(ce[0]??{to:V.minRaiseTo}).to,gt.innerHTML=ce.map($e=>`<button data-to="${$e.to}" class="${$e.label==="全下"?"all":""}">${$e.label}<br><b>${Te($e.to)}</b></button>`).join("")}const Ut=Math.max(0,...L.seats.map(ce=>ce.bet)),bt=V.callAmount>0&&L.seats.some(ce=>ce.allIn&&!ce.isHero&&ce.bet===Ut&&ce.bet>0),vt=V.callAmount>0&&V.callAmount===L.hero.stack,Lt=Jt("callBtn");Lt.classList.toggle("allin-call",bt||vt);const kt=vt?"全下跟注":bt?"跟注需補":"跟注";Lt.innerHTML=V.canCheck?"過牌":`${kt}<br><b>${Te(V.callAmount)}</b>`,Jt("raiseBtn").style.display=V.canRaise?"":"none",Jt("raiseBtn").innerHTML=V.maxRaiseTo<=V.callAmount+(L.seats.find(ce=>ce.isHero)?.bet??0)?"全下…":`${L.hero.raiseWord==="下注"?"下注":"加注"}…`,Ht.classList.toggle("on",Pt.open);const re=Pt.raiseTo>=V.maxRaiseTo,on=Jt("goBtn");on.classList.toggle("allin-confirm",re),on.innerHTML=`${re?"確認全下":L.hero.raiseWord} <b>${Te(Pt.raiseTo)}</b>`,gt.querySelectorAll("button").forEach(ce=>ce.classList.toggle("sel",Number(ce.dataset.to)===Pt.raiseTo)),Pt.open&&xe.show(Lb(Pt.raiseTo,qt(L)),re)}function Bt(L){if(!Zt)return;const z=Zt.model(),V=z.hero.legal;if(!z.hero.toAct||!V)return;let dt;if(L==="fold")dt={type:"fold"};else if(L==="call")dt=V.canCheck?{type:"check"}:{type:"call"};else{const Ut=Math.min(Math.max(Pt.raiseTo||V.minRaiseTo,V.minRaiseTo),V.maxRaiseTo),bt=z.hero.chipUnit,vt=Ut>=V.maxRaiseTo?V.maxRaiseTo:Math.max(V.minRaiseTo,Math.round(Ut/bt)*bt);dt={type:"raise",to:Math.min(vt,V.maxRaiseTo)}}Pt.open=!1,W.classList.remove("on"),Zt.humanAct(dt)}const Ct=(L,z)=>Jt(L).addEventListener("click",V=>{V.stopPropagation(),z(V)});Ct("foldBtn",()=>Bt("fold")),Ct("callBtn",()=>Bt("call")),Ct("raiseBtn",()=>{Pt.open=!Pt.open,yn=!0}),Ct("goBtn",()=>Bt("raise")),gt.addEventListener("click",L=>{const z=L.target.closest("button[data-to]");z&&(L.stopPropagation(),Pt.raiseTo=Number(z.dataset.to),yn=!0)});const Ot=L=>{if(!Zt)return;const z=Zt.model();if(!z.hero.legal||!z.hero.street)return;const V=Math.max(z.hero.chipUnit,Math.round(z.bigBlind/2/z.hero.chipUnit)*z.hero.chipUnit);Pt.raiseTo=ud(pt(z),(Pt.raiseTo||z.hero.legal.minRaiseTo)+L*V),yn=!0};Ct("minusBtn",()=>Ot(-1)),Ct("plusBtn",()=>Ot(1));const oe=Jt("slider"),qt=L=>({min:L.hero.legal.minRaiseTo,max:L.hero.legal.maxRaiseTo,unit:L.hero.chipUnit}),xe=Ib(oe,{pointOf:At,rectOf:()=>it(oe),onPick:L=>{const z=Kn;if(!Zt||!z?.hero.toAct||!z.hero.legal)return;const V=Pb(L,qt(z));V!==Pt.raiseTo&&(Pt.raiseTo=V,yn=!0)}}),U=Jt("menu"),Mt=()=>`速度：${Wo[hs][0]}`,j=()=>{Jt("speedBtn").textContent=Mt()};j(),Ct("menuBtn",()=>U.classList.toggle("on"));let mt=0;const Et=L=>!U.contains(L)&&!Jt("menuBtn").contains(L);document.addEventListener("pointerdown",L=>{!U.classList.contains("on")||!Et(L.target)||(U.classList.remove("on"),mt=performance.now()+600,L.stopPropagation(),L.preventDefault())},!0),document.addEventListener("click",L=>{performance.now()>mt||(mt=0,L.stopPropagation(),L.preventDefault())},!0);function se(){hs=(hs+1)%Wo.length,ls.set("poker-mtt/speed",String(hs)),j(),yn=!0}Ct("speedBtn",se);const de=()=>{Jt("sfxBtn").textContent=`音效:${y.enabled?"開":"關"}`};de(),Ct("sfxBtn",()=>{y.unlock(),y.setEnabled(!y.enabled),ls.set("poker-mtt/3d-sfx",y.enabled?"1":"0"),de()});let Le=!1;const fn=Ab(Jt("histOv"),{list:()=>Zt?.historyList()??[]},()=>{Le=!1,Zt?.setPaused(!1)});Ct("histBtn",()=>{Zt&&(U.classList.remove("on"),Zt.setPaused(!0),y.stopHeart(),Le=!0,fn.open())}),Ct("quitBtn",()=>{U.classList.remove("on"),he=!0,yn=!0});let he=!1,Zt=null,Ie=!1,Vi=null,yn=!0;const ys=Jt("pauseOv"),vi=Jt("pauseCard"),Wi=Sb(Jt("lobby"),{where:()=>is.where,saveInfo:()=>{try{const L=is.load();return L?L.finished?{live:!1,text:"上一場已經打完"}:{live:!0,text:`${L.mode==="mtt"?`多桌賽 $${Te(ad(L).buyIn)} · ${Te(L.mtt.size)} 人`:L.ft?"決賽桌模式":"單桌快速模式"} · 第 ${L.actions.length} 個行動後`}:{live:!1,text:"還沒有存檔"}}catch{return{live:!0,text:"存檔格式看不懂(按了會說明原因)"}}},onQuick:()=>bs(sd(rd(L=>L in od),{levelMinutes:10})),onFinal:()=>bs(id()),onMtt:({size:L,tier:z,level:V})=>bs(nd(L,V,void 0,void 0,z)),onResume:()=>{const L=is.load();L&&bs(L)}});function xi(){U.classList.remove("on"),y.stopHeart(),$t(!1),x.render(null,!1)&&B(),R.render(null),Wi.show(Vi)}vi.addEventListener("click",L=>{const z=L.target.closest("button[data-p]");if(!z)return;L.stopPropagation();const V=z.dataset.p;V==="skip"?Zt?.skipBreak():V==="speed"?se():V==="quitYes"?(he=!1,Zt?.stop(),Zt=null,is.clear(),xi()):V==="quitNo"?he=!1:V==="lobby"&&(Zt?.stop(),Zt=null,xi()),yn=!0});function Ms(L){const z=Cb({confirmQuit:he,m:L,heroGone:Ie,fmt:Te,speedLabel:Mt()});z.html!==vi.dataset.html&&(vi.dataset.html=z.html,vi.innerHTML=z.html),z.live.forEach((V,dt)=>{const Ut=vi.querySelector(`[data-live="${dt}"]`);Ut&&Ut.textContent!==V&&(Ut.textContent=V)}),ys.classList.toggle("on",!!z.html)}function bs(L){let z;try{z=ld(L)}catch(Ut){z={ok:!1,reason:Ut.message}}if(!z.ok){Vi=`存檔讀不回來:${z.reason}。可以開新的一場(會覆蓋它)。`,xi();return}Pt.turnKey="",Pt.open=!1,$t(!!L.ft),zt=!!L.ft,jt(),is.write(L),Vi=null,Wi.hide(),Zt?.stop();const V={speed:Hu,playback:A,now:()=>performance.now(),sleep:Ut=>new Promise(bt=>setTimeout(bt,Ut))},dt=new cd(z.game,L,is,V,()=>{yn=!0},{showMucked:!0,hold:(Ut,bt)=>{if(Ut==="end")return bt?2200:400;if(Ut!=="deal")return vy(Ut,bt);const vt=dt.model();return _y(2*vt.seats.filter(Lt=>Lt.inHand).length)}});Zt=dt,Kn=null,Ie=!1,_.reset(),dt.run().catch(Ut=>{Zt===dt&&(Zt=null,Vi=`牌局中斷:${Ut.message}。存檔還在,可以按「繼續」。`,xi())}),ls.get("poker-mtt/3d-peek-tip")||(ls.set("poker-mtt/3d-peek-tip","1"),setTimeout(()=>tt("按住畫面正下方看你的牌 · 拖曳畫面可以轉頭",5),2500))}let Kn=null,yi=null,T=null;function H(L){const z=Kn;Kn=L,yi=L,Rb(L)&&(Ie=!0),Ie||_.sync(L),I.render(L),x.render(L,!Ie)&&B(),R.render(Ie?null:L),ie(L),Ms(L);for(let bt=0;bt<10;bt++){const vt=L.seats.find(Ee=>Ee.layout===bt),Lt=Rt[bt];if(Ie||!vt||vt.empty||vt.busted&&L.phase!=="handEnd"){for(const Ee in Lt)Lt[Ee].classList.remove("on");St[bt].classList.remove("on");continue}let kt=null,re="";const on=vt.allIn&&vt.allInAmount>0&&L.phase!=="over";if(L.phase==="handEnd"&&vt.won>0?(kt=`贏 ${Te(vt.won)}`,re="win"):vt.busted?(kt="出局",re="out"):!on&&vt.actKind==="check"?(kt=vt.act,re="check"):!on&&!vt.act&&vt.bet>0&&(vt.position==="SB"||vt.position==="BB")&&bt!==0&&(kt=`${vt.position} ${Te(vt.bet)}`,re="betn"),bt===0){lt(Lt.act,vt.tabled?null:kt,re),lt(Lt.hand,vt.tabled&&vt.handName?vt.handName:null,L.phase==="handEnd"&&vt.winner?"win":"");continue}Lt.act.classList.remove("on"),Lt.hand.classList.remove("on"),lt(Lt.head,vt.say||null,"say");const ce=vt.position??"",$e=vt.thinkingSince!==null,pe=$e?'<span class="act think">思考中…</span>':kt?`<span class="act ${re}">${kt}</span>`:"",pn=vt.tabled&&vt.hole.length===2?`<div class="pl-cards">${vt.hole.map(P).join("")}${vt.handName?`<span class="hn ${L.phase==="handEnd"&&vt.winner?"win":""}">${vt.handName}</span>`:""}</div>`:"",Cn=Ee=>Ee>=1e6?`${(Ee/1e6).toFixed(Ee>=1e8?0:2)}M`:Te(Ee),an=on&&vt.stack===0&&ce?"":vt.allIn&&vt.stack===0?'<b class="ai">ALL IN</b>':`<b>${Cn(vt.stack)}</b>`,ze=`<div class="pl-top">${ce?`<span class="pos ${b[ce]??""}">${ce}</span>`:""}${an}</div>${pe}${pn}`;at(St[bt],ze,`${vt.folded?"folded":""} ${$e?"thinking":""} ${on?"plate-allin":""} ${L.phase==="handEnd"&&vt.winner?"winner":""}`)}const V=L.seats.find(bt=>bt.isHero);if(V&&L.hero.seated){const bt=L.hero.position??"",vt=`${bt?`<span class="pos ${b[bt]??""}">${bt}</span> `:""}${Te(V.stack)}`;G.dataset.html!==vt&&(G.dataset.html=vt,G.innerHTML=vt),G.classList.add("on")}else G.classList.remove("on");st();const dt=L.phase==="handEnd"?L.banner:/^(背景|你已出局)/.test(L.ticker)?L.ticker:null;if(nt.textContent=dt??"",nt.classList.toggle("on",!!dt),L.phase==="playing"&&L.banner&&L.banner!==T&&(!z||z.handNo!==L.handNo)&&tt(L.banner,3.5,!0),T=L.banner,L.burst&&L.burst!==z?.burst&&L.burst==="你贏了!"&&(tt("你贏了!",2,!0),y.play("win")),!Ie&&L.phase==="playing"&&L.board.length<5&&L.seats.filter(bt=>bt.tabled).length>=2&&!Le?y.startHeart():y.stopHeart(),dn(z,L),Nt&&!Ie){if(zt&&L.hero.seated){zt=!1;const bt=L.seats.find(kt=>kt.isHero),vt=bt?bt.stack/(L.bigBlind||1):0,Lt=L.hero.rank;K("WSOP 決賽桌",`4,100 人只剩 ${L.playersLeft} 人 · 你 ${bt?Te(bt.stack):""}(${vt.toFixed(vt<10?1:0)} BB,第 ${Lt} 名)· 冠軍 $${Te(L.payouts[0]??0)}`,!0)}for(const bt of L.seats){const vt=z?.seats.find(Lt=>Lt.layout===bt.layout);bt.layout>0&&bt.act&&vt&&bt.act!==vt.act&&bt.actKind!=="allin"&&we(bt,L)}}nn!==null&&(z?.handNo!==L.handNo||z?.seats.find(bt=>bt.layout===nn)?.id!==L.seats.find(bt=>bt.layout===nn)?.id)&&jt()}const Y=Jt("announce");function K(L,z,V){Y.innerHTML=`<b>${L}</b>${z?`<span>${z}</span>`:""}`,Y.classList.remove("on"),Y.offsetWidth,N(Y,3600,!0),V&&y.play("bubble"),V&&q()}function q(){const L=Jt("confetti"),z=["#ff5cb8","#ffe066","#6fd36b","#4fa3ff","#ff7a1a","#a77bff"];L.innerHTML=Array.from({length:46},(V,dt)=>`<i style="left:${dt*37%100}%;background:${z[dt%z.length]};animation-delay:${dt*53%90/100}s;animation-duration:${1.8+dt*29%12/10}s"></i>`).join(""),L.classList.remove("on"),L.offsetWidth,N(L,3800,!0)}let Tt=!1,Nt=!1,zt=!1;function Wt(){o.color.set(Nt?14080255:Tt?16769736:16773858),o.intensity=Nt?.62:Tt?1.6:1.45,a.intensity=Nt?.7:Tt?2.2:1.9}function Qt(L){Tt!==L&&(Tt=L,Wt())}function $t(L){Nt=L,l.setBroadcast(L);const z=l.arenaGroup;z&&!z.userData.adopted&&(z.userData.adopted=!0,v(z,null)),Jt("live").classList.toggle("on",L),L||Jt("lower").classList.remove("on"),Wt()}const Yt=Jt("lower");function we(L,z){const V=z.bigBlind||1,dt=L.feltBet?.tag,Ut=dt?`${dt}${L.feltBet.amount?` ${Te(L.feltBet.amount)}`:""}`:L.act;Yt.innerHTML=`<b>${L.name}</b><span>${Te(L.stack)} · ${(L.stack/V).toFixed(L.stack/V<10?1:0)} BB</span>${Ut?`<em>${Ut}</em>`:""}`,N(Yt,2600)}function dn(L,z){const V=z.standing,dt=L?.standing,Ut=(z.payouts??[]).length,bt=V.finalTable&&V.tables===1&&V.entries>9;l.setLed(bt?"final":V.handForHand?"hand":null),Qt(bt),bt!==Nt&&$t(bt),!(!L||Ie)&&(V.handForHand&&!dt.handForHand&&K("手對手","錢圈泡沫期:每桌打完同一手才一起發下一手",!1),Ut&&L.playersLeft>Ut&&z.playersLeft<=Ut&&K("泡沫破了!",z.hero.seated?`你進錢圈了!剩下 ${Te(z.playersLeft)} 人都有獎金`:`剩下 ${Te(z.playersLeft)} 人全部進錢圈`,!0),bt&&!(dt.finalTable&&dt.tables===1)&&K("決賽桌!",`最後 ${Te(z.playersLeft)} 人 · 冠軍獎金 $${Te(z.payouts[0]??0)}`,!0))}const Re=Jt("pinfo");let nn=null;function ye(L,z){const V=Kn;if(!V)return null;let dt=null,Ut=60;for(const bt of V.seats){if(bt.layout===0||bt.empty)continue;const vt=_.anchor(bt.layout,"head",Rn);if(!vt)continue;vt.y-=.25;const Lt=kn(vt),kt=Math.hypot(Lt.x-L,Lt.y-z);kt<Ut&&(Ut=kt,dt=bt.layout)}return dt}function jt(){Re.classList.remove("on"),nn=null}function Mi(L){const z=Kn,V=z?.seats.find(bt=>bt.layout===L);if(!V)return;const dt=z.bigBlind||1,Ut=V.busted?"已出局":V.allIn?"全下中":V.folded?"這手已棄牌":V.inHand?"這手還在":"";Re.innerHTML=`<b>${V.name}</b><span>${V.position??""}${Ut?` · ${Ut}`:""}</span><span>籌碼 <b>${Te(V.stack)}</b>(${(V.stack/dt).toFixed(V.stack/dt<10?1:0)} BB)</span>`,Re.classList.add("on"),nn=L,clearTimeout(Mi.t),Mi.t=setTimeout(jt,4e3)}let _e=!1;Tr.addEventListener("webglcontextlost",L=>{L.preventDefault(),_e=!0,Jt("lost").style.display="flex"}),Tr.addEventListener("webglcontextrestored",()=>{_e=!1,Jt("lost").style.display="none",B(!0)});const wn=new S;function bi(L){wn.copy(L).project(m);const z=wn.x*p.Wr/2,V=wn.y*p.Hr/2;return p.opts.mode==="fish"?KM(z,V,p.fr,p.f):{x:z,y:V}}function kn(L){const z=bi(L),V=p.grid;return{x:(z.x+V.W/2)*V.k/D.dpr+D.left,y:(V.H/2-z.y)*V.k/D.dpr+D.top,behind:wn.z>1}}const Rn=new S,De=(L,z,V=-50,dt=-50)=>{if(!z){L.style.visibility="hidden";return}const Ut=kn(z);L.style.visibility=Ut.behind?"hidden":"",L.style.transform=`translate(${Ut.x.toFixed(1)}px, ${Ut.y.toFixed(1)}px) translate(${V}%, ${dt}%)`},ri="#labels .lbl.on, #you.on, #feltBlinds, #pot.on, #board, #banner.on, #pinfo.on, #lower.on, #live.on, #menuBtn, #menu.on, #toast.on, #decide.on > .row, #decide.on #think, #raise.on #slider, #raise.on #raiseL",dr=new S;function Mn(L){const z=Me.getBoundingClientRect(),V=[];for(const Lt of Me.querySelectorAll(ri)){if(!Lt.offsetWidth||Lt.style.visibility==="hidden")continue;const kt=Lt.getBoundingClientRect();V.push(D.rotate?{left:kt.top-z.top,right:kt.bottom-z.top,top:z.right-kt.right,bottom:z.right-kt.left}:{left:kt.left-z.left,right:kt.right-z.left,top:kt.top-z.top,bottom:kt.bottom-z.top})}const dt=[..._.board,..._.heroPivots.filter(Lt=>Lt.visible).map(Lt=>Lt.userData.card)];for(const Lt of L.seats)Lt.tabled&&!Lt.folded&&dt.push(..._.slots[Lt.layout].cards);for(const Lt of dt){if(!Lt.visible)continue;const kt=[];for(const re of[-vs/2,vs/2])for(const on of[-He/2,He/2]){const ce=kn(dr.set(re,0,on).applyMatrix4(Lt.matrixWorld));ce.behind||kt.push(ce)}kt.length&&V.push({left:Math.min(...kt.map(re=>re.x)),right:Math.max(...kt.map(re=>re.x)),top:Math.min(...kt.map(re=>re.y)),bottom:Math.max(...kt.map(re=>re.y))})}const Ut={left:D.safeLeft+6,right:D.Ls-D.safeRight-6,top:D.sceneHeight*.38,bottom:D.sceneHeight-D.safeBottom-6},bt={...Ut,top:D.sceneHeight*.08};if(x.place(Lt=>{const kt=_.anchor(Lt,"allin",Rn);return kt?kn(kt):null},D.sceneHeight,Ut,bt,V)){B();return}R.place(Lt=>{const kt=_.anchor(Lt,"bet",Rn);if(!kt)return null;const re=kn(kt);return{...re,y:re.y+(Lt===0?0:14)}},Ut,bt,V)}zu&&(window.__game={table:_,cam:m,S:Q,pipe:p,world:l,board:I,sfx:y,announce:K,showInfo:Mi,history:fn,get director(){return Zt},get model(){return Kn}});const Xi=new $x;Xi.start(),document.addEventListener("visibilitychange",()=>Xi.getDelta());let pr=0,Ss=performance.now(),ea=0,cc="",hc=-1,na=0;function uc(){requestAnimationFrame(uc);const L=Xi.getDelta(),z=Math.min(.1,L);if(_e)return;const V=Le||document.hidden?0:L/Hu(),dt=A.advance(V*1e3),Ut=dt/1e3;if(O(dt),l.update(V),n.info.reset(),yn&&Zt?(yn=!1,H(Zt.model())):yn&&(yn=!1,Ms(null)),na+=V,Zt&&(Zt.busyClock||Zt.busyThinking)&&na>=.1&&(na=0,yi=Zt.model(),I.render(yi),Ms(yi)),!Q.drag||Q.drag.mode!=="look"){const pe=Math.exp(-z*6);Q.yawOff*=pe,Q.pitchOff*=pe}const bt=Q.peekTarget>0||Q.peek>.05?0:Math.max(Q.leanTarget,_.zoomUntil>Ut?1:0),vt=bt>Q.leanTarget&&Q.peek<=.05?V:z;Q.lean+=(bt-Q.lean)*Math.min(1,vt*4),m.position.set(0,1.2-Q.lean*.1,-Q.lean*.28),m.rotation.set(wt-Q.lean*16*Ii+Q.pitchOff,Q.yawOff,0);const Lt=Kn,kt=yi?.clock,re=kt?Math.max(0,Math.ceil(kt.onBreak?kt.onBreak.leftMs/1e3:kt.levelLeft)):-1,on=kt?.onBreak?kt.onBreak.name:Lt?`LV ${Lt.level} ${Te(Lt.smallBlind)}/${Te(Lt.bigBlind)}`:"",ce=`${re}|${on}`;if(Lt&&ce!==cc){cc=ce;const pe=Math.floor(Math.max(0,re)/60),pn=Math.max(0,re)%60;l.clockTex.userData.draw(re>=0&&Number.isFinite(re)?`${String(pe).padStart(2,"0")}:${String(pn).padStart(2,"0")}`:`LV ${Lt.level}`,on)}if(Q.peek+=(Q.peekTarget-Q.peek)*Math.min(1,z*12),_.update(V,Ut,0,Q.peek),Me.classList.toggle("peeking",_.hero.mode==="held"&&Q.peek>.25),p.render(r),Lt){for(const ze of Lt.seats){const Ee=Rt[ze.layout];Ee&&(Ee.head.classList.contains("on")&&De(Ee.head,_.anchor(ze.layout,"head",Rn),-50,-100),Ee.act.classList.contains("on")&&De(Ee.act,_.anchor(ze.layout,"bet",Rn),-50,25),St[ze.layout].classList.contains("on")&&De(St[ze.layout],_.anchor(ze.layout,"plate",Rn),-50,-50),Ee.hand.classList.contains("on")&&De(Ee.hand,_.anchor(ze.layout,"show",Rn),-50,ze.layout===0?-50:-100))}const pe=Ie?0:_.pot.amount,pn=["翻牌前","","","翻牌","轉牌","河牌"][Lt.board.length]??"",Cn=`${pe}|${pn}`;Cn!==hc&&(hc=Cn,J.innerHTML=`<small>${pn}</small>底池 <b>${Te(pe)}</b>`,J.classList.toggle("on",pe>0)),G.classList.toggle("peek",_.hero.mode==="held"&&Q.peek>.3),G.classList.toggle("tabled",_.hero.mode==="tabling"||_.hero.mode==="tabled"),nn!==null&&De(Re,_.anchor(nn,"head",Rn),-50,-100);const an=yi?.hero.shotClock;if(W.classList.contains("on")&&an){const{left:ze,span:Ee,label:$i,extension:Si}=hd(an),$r=ze>10?Si?"#ffb347":"#6fd36b":ze>5?"#ffe066":"#ff7a6b";yt.style.width=`${Math.max(0,Math.min(1,ze/Ee))*100}%`,yt.style.background=$r,Xt.textContent!==$i&&(Xt.textContent=$i)}(R.active||x.hasFelt)&&!Me.classList.contains("peeking")&&Mn(Lt)}if(pr++,ea||(ea=performance.now()),!k.settled&&(document.hidden||X&&(!Zt||!_.n)))k.since=0,k.frames=0;else if(!k.settled){const pe=performance.now();if(!k.since)k.since=pe+1500;else if(pe>k.since&&(k.frames++,pe-k.since>2e3)){const pn=k.frames/((pe-k.since)/1e3);if(pn<45&&C<F.length-1){const Cn=p.grid.k;do C++;while(X&&C<F.length-1&&Z(C).k===Cn);B(),k.since=pe+1e3,k.frames=0}else k.settled=!0,pn<24&&!k.slowNoted&&(k.slowNoted=!0,tt("裝置跑得比較吃力，已自動降低畫質",4))}}const $e=performance.now();if(zu&&$e-Ss>500){const pe=pr/(($e-Ss)/1e3);pr=0,Ss=$e;const pn=n.info.render,Cn=new S(0,.75,Ul),an=bi(Cn.clone().add(new S(0,0,He/2))),ze=bi(Cn.clone().add(new S(0,0,-He/2))),Ee=_.slots.find(Si=>Si.char&&Si.spots?.seat&&Si.spots.seat.z<-2)?.char;let $i=0;if(Ee){const Si=Ee.b.head.getWorldPosition(new S).add(new S(0,.12,0)),$r=new S(1,0,0).applyQuaternion(m.quaternion);$i=Math.abs(bi(Si.clone().addScaledVector($r,Eu/2)).x-bi(Si.clone().addScaledVector($r,-Eu/2)).x)}Jt("stats").style.display="block",Jt("stats").innerHTML=[`${pe.toFixed(0)} fps · ${i}`,`算圖 ${p.grid.W}×${p.grid.H} · 每格 ${p.grid.k}×${p.grid.k} · 畫質第 ${C+1} 級 · 取樣 ${Math.round(p.Wr*p.Hr/1e3)}k`,`公牌高 ${Math.abs(an.y-ze.y).toFixed(1)} px · 最遠的頭 ${$i.toFixed(0)} px`,`三角面 ${(pn.triangles/1e3).toFixed(1)}k · 繪製 ${pn.calls} 次 · 載入 ${(ea/1e3).toFixed(1)} 秒`].join("<br>")}}uc(),await is.init(),xi(),td()}function Kf(s){const t=document.querySelector("#splash .load");t&&(t.textContent=s)}Ub().catch(s=>{Kf(`載入失敗:${s?.message??s}`),console.error(s)});
