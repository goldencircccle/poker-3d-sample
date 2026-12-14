var cp=Object.defineProperty;var hp=(s,t,e)=>t in s?cp(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Tn=(s,t,e)=>hp(s,typeof t!="symbol"?t+"":t,e);import{l as up,k as dp,w as fp,B as pp,t as k,m as ei,o as xc,q as Lr,r as zd,u as mp,v as Qc,T as yc,x as Zo,y as gp,z as _p,A as vp,H as xp,E as yp,b as Mp,h as bp,g as Sp,P as Ep,d as Tp,C as wp,F as Ap,n as Rp,c as Cp,j as Lp,G as Pp,i as Ip,D as Np,s as Dp,e as Up}from"./splash-DTaQV0Rt.js";const Mc="162",Fp=0,th=1,Op=2,Hd=1,Bp=2,Ti=3,pi=0,rn=1,Jn=2,ji=0,lr=1,$l=2,eh=3,nh=4,kp=5,Ms=100,zp=101,Hp=102,ih=103,sh=104,Gp=200,Vp=201,Wp=202,$p=203,Xl=204,ql=205,Xp=206,qp=207,Yp=208,jp=209,Kp=210,Zp=211,Jp=212,Qp=213,tm=214,em=0,nm=1,im=2,ra=3,sm=4,rm=5,om=6,am=7,Gd=0,lm=1,cm=2,Ki=0,hm=1,um=2,dm=3,fm=4,pm=5,mm=6,gm=7,rh="attached",_m="detached",Vd=300,dr=301,fr=302,Yl=303,jl=304,Ma=306,Cs=1e3,Gn=1001,oa=1002,Le=1003,Kl=1004,tr=1005,en=1006,Jo=1007,di=1008,Zi=1009,vm=1010,xm=1011,bc=1012,Wd=1013,qi=1014,Qn=1015,Qr=1016,$d=1017,Xd=1018,ws=1020,ym=1021,wn=1023,Mm=1024,bm=1025,As=1026,pr=1027,qd=1028,Yd=1029,Sm=1030,jd=1031,Kd=1033,Oa=33776,Ba=33777,ka=33778,za=33779,oh=35840,ah=35841,lh=35842,ch=35843,Zd=36196,hh=37492,uh=37496,dh=37808,fh=37809,ph=37810,mh=37811,gh=37812,_h=37813,vh=37814,xh=37815,yh=37816,Mh=37817,bh=37818,Sh=37819,Eh=37820,Th=37821,Ha=36492,wh=36494,Ah=36495,Em=36283,Rh=36284,Ch=36285,Lh=36286,Tm=2200,wm=2201,Am=2202,to=2300,mr=2301,Ga=2302,er=2400,nr=2401,aa=2402,Sc=2500,Rm=2501,Cm=0,Jd=1,Zl=2,Lm=3200,Pm=3201,Ec=0,Im=1,Xi="",Sn="srgb",on="srgb-linear",Tc="display-p3",ba="display-p3-linear",la="linear",Ae="srgb",ca="rec709",ha="p3",Us=7680,Ph=519,Nm=512,Dm=513,Um=514,Qd=515,Fm=516,Om=517,Bm=518,km=519,Jl=35044,Ih="300 es",Ql=1035,Ai=2e3,ua=2001;class Ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nh=1234567;const Xr=Math.PI/180,gr=180/Math.PI;function Wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[s&255]+fn[s>>8&255]+fn[s>>16&255]+fn[s>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function sn(s,t,e){return Math.max(t,Math.min(e,s))}function wc(s,t){return(s%t+t)%t}function zm(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Hm(s,t,e){return s!==t?(e-s)/(t-s):0}function qr(s,t,e){return(1-e)*s+e*t}function Gm(s,t,e,n){return qr(s,t,1-Math.exp(-e*n))}function Vm(s,t=1){return t-Math.abs(wc(s,t*2)-t)}function Wm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function $m(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Xm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function qm(s,t){return s+Math.random()*(t-s)}function Ym(s){return s*(.5-Math.random())}function jm(s){s!==void 0&&(Nh=s);let t=Nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Km(s){return s*Xr}function Zm(s){return s*gr}function tc(s){return(s&s-1)===0&&s!==0}function Jm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function da(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qm(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ti(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const fa={DEG2RAD:Xr,RAD2DEG:gr,generateUUID:Wn,clamp:sn,euclideanModulo:wc,mapLinear:zm,inverseLerp:Hm,lerp:qr,damp:Gm,pingpong:Vm,smoothstep:Wm,smootherstep:$m,randInt:Xm,randFloat:qm,randFloatSpread:Ym,seededRandom:jm,degToRad:Km,radToDeg:Zm,isPowerOfTwo:tc,ceilPowerOfTwo:Jm,floorPowerOfTwo:da,setQuaternionFromProperEuler:Qm,normalize:xe,denormalize:ti};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ie{constructor(t,e,n,i,r,o,a,l,c){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],v=i[4],x=i[7],C=i[2],A=i[5],w=i[8];return r[0]=o*_+a*y+l*C,r[3]=o*p+a*v+l*A,r[6]=o*m+a*x+l*w,r[1]=c*_+h*y+u*C,r[4]=c*p+h*v+u*A,r[7]=c*m+h*x+u*w,r[2]=d*_+f*y+g*C,r[5]=d*p+f*v+g*A,r[8]=d*m+f*x+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Va.makeScale(t,e)),this}rotate(t){return this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Va=new ie;function tf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function eo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tg(){const s=eo("canvas");return s.style.display="block",s}const Dh={};function ef(s){s in Dh||(Dh[s]=!0,console.warn(s))}const Uh=new ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fh=new ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),vo={[on]:{transfer:la,primaries:ca,toReference:s=>s,fromReference:s=>s},[Sn]:{transfer:Ae,primaries:ca,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ba]:{transfer:la,primaries:ha,toReference:s=>s.applyMatrix3(Fh),fromReference:s=>s.applyMatrix3(Uh)},[Tc]:{transfer:Ae,primaries:ha,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Fh),fromReference:s=>s.applyMatrix3(Uh).convertLinearToSRGB()}},eg=new Set([on,ba]),fe={enabled:!0,_workingColorSpace:on,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!eg.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=vo[t].toReference,i=vo[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return vo[s].primaries},getTransfer:function(s){return s===Xi?la:vo[s].transfer}};function cr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Wa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Fs;class nf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=eo("canvas")),Fs.width=t.width,Fs.height=t.height;const n=Fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=eo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=cr(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cr(e[n]/255)*255):e[n]=cr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ng=0;class Ac{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push($a(i[o].image)):r.push($a(i[o]))}else r=$a(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function $a(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?nf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ig=0;class Xe extends Ds{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=Gn,i=Gn,r=en,o=di,a=wn,l=Zi,c=Xe.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Wn(),this.name="",this.source=new Ac(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Vd;Xe.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,i=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,x=(f+1)/2,C=(m+1)/2,A=(h+d)/4,w=(u+_)/4,I=(g+p)/4;return v>x&&v>C?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=A/n,r=w/n):x>C?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=I/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=w/r,i=I/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sg extends Ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);const r=new Xe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ac(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends sg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class sf extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rg extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ge{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const C=Math.sqrt(v),A=Math.atan2(C,m*y);p=Math.sin(p*A)/C,a=Math.sin(a*A)/C}const x=a*y;if(l=l*p+d*x,c=c*p+f*x,h=h*p+g*x,u=u*p+_*x,p===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xa=new E,Oh=new ge;class Li{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),yo.subVectors(this.max,Pr),Os.subVectors(t.a,Pr),Bs.subVectors(t.b,Pr),ks.subVectors(t.c,Pr),Di.subVectors(Bs,Os),Ui.subVectors(ks,Bs),ls.subVectors(Os,ks);let e=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-ls.z,ls.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,ls.z,0,-ls.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-ls.y,ls.x,0];return!qa(e,Os,Bs,ks,yo)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,Os,Bs,ks,yo))?!1:(Mo.crossVectors(Di,Ui),e=[Mo.x,Mo.y,Mo.z],qa(e,Os,Bs,ks,yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const vi=[new E,new E,new E,new E,new E,new E,new E,new E],qn=new E,xo=new Li,Os=new E,Bs=new E,ks=new E,Di=new E,Ui=new E,ls=new E,Pr=new E,yo=new E,Mo=new E,cs=new E;function qa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){cs.fromArray(s,r);const a=i.x*Math.abs(cs.x)+i.y*Math.abs(cs.y)+i.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const og=new Li,Ir=new E,Ya=new E;class mi{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):og.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);const e=Ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ir,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Ya)),this.expandByPoint(Ir.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xi=new E,ja=new E,bo=new E,Fi=new E,Ka=new E,So=new E,Za=new E;class fo{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ja.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(ja);const r=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=Fi.dot(this.direction),l=-Fi.dot(bo),c=Fi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ja).addScaledVector(bo,d),f}intersectSphere(t,e){xi.subVectors(t.center,this.origin);const n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,i,r){Ka.subVectors(e,t),So.subVectors(n,t),Za.crossVectors(Ka,So);let o=this.direction.dot(Za),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);const l=a*this.direction.dot(So.crossVectors(Fi,So));if(l<0)return null;const c=a*this.direction.dot(Ka.cross(Fi));if(c<0||l+c>o)return null;const h=-a*Fi.dot(Za);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,p){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,p)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ag,t,lg)}lookAt(t,e,n){const i=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Oi.crossVectors(n,In),Oi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Oi.crossVectors(n,In)),Oi.normalize(),Eo.crossVectors(In,Oi),i[0]=Oi.x,i[4]=Eo.x,i[8]=In.x,i[1]=Oi.y,i[5]=Eo.y,i[9]=In.y,i[2]=Oi.z,i[6]=Eo.z,i[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],v=n[7],x=n[11],C=n[15],A=i[0],w=i[4],I=i[8],D=i[12],M=i[1],S=i[5],W=i[9],Q=i[13],N=i[2],V=i[6],H=i[10],z=i[14],$=i[3],Y=i[7],U=i[11],ct=i[15];return r[0]=o*A+a*M+l*N+c*$,r[4]=o*w+a*S+l*V+c*Y,r[8]=o*I+a*W+l*H+c*U,r[12]=o*D+a*Q+l*z+c*ct,r[1]=h*A+u*M+d*N+f*$,r[5]=h*w+u*S+d*V+f*Y,r[9]=h*I+u*W+d*H+f*U,r[13]=h*D+u*Q+d*z+f*ct,r[2]=g*A+_*M+p*N+m*$,r[6]=g*w+_*S+p*V+m*Y,r[10]=g*I+_*W+p*H+m*U,r[14]=g*D+_*Q+p*z+m*ct,r[3]=y*A+v*M+x*N+C*$,r[7]=y*w+v*S+x*V+C*Y,r[11]=y*I+v*W+x*H+C*U,r[15]=y*D+v*Q+x*z+C*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+p*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=u*p*c-_*d*c+_*l*f-a*p*f-u*l*m+a*d*m,v=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,x=h*_*c-g*u*c+g*a*f-o*_*f-h*a*m+o*u*m,C=g*u*l-h*_*l-g*a*d+o*_*d+h*a*p-o*u*p,A=e*y+n*v+i*x+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=y*w,t[1]=(_*d*r-u*p*r-_*i*f+n*p*f+u*i*m-n*d*m)*w,t[2]=(a*p*r-_*l*r+_*i*c-n*p*c-a*i*m+n*l*m)*w,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*w,t[4]=v*w,t[5]=(h*p*r-g*d*r+g*i*f-e*p*f-h*i*m+e*d*m)*w,t[6]=(g*l*r-o*p*r-g*i*c+e*p*c+o*i*m-e*l*m)*w,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*w,t[8]=x*w,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*m-e*u*m)*w,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*w,t[12]=C*w,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*p+e*u*p)*w,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*p-e*a*p)*w,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,y=l*c,v=l*h,x=l*u,C=n.x,A=n.y,w=n.z;return i[0]=(1-(_+m))*C,i[1]=(f+x)*C,i[2]=(g-v)*C,i[3]=0,i[4]=(f-x)*A,i[5]=(1-(d+m))*A,i[6]=(p+y)*A,i[7]=0,i[8]=(g+v)*w,i[9]=(p-y)*w,i[10]=(1-(d+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=zs.set(i[0],i[1],i[2]).length();const o=zs.set(i[4],i[5],i[6]).length(),a=zs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Yn.copy(this);const c=1/r,h=1/o,u=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Ai){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===Ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ua)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Ai){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,f=(n+i)*h;let g,_;if(a===Ai)g=(o+r)*u,_=-2*u;else if(a===ua)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zs=new E,Yn=new Kt,ag=new E(0,0,0),lg=new E(1,1,1),Oi=new E,Eo=new E,In=new E,Bh=new Kt,kh=new ge;class Fn{constructor(t=0,e=0,n=0,i=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kh.setFromEuler(this),this.setFromQuaternion(kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class Rc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cg=0;const zh=new E,Hs=new ge,yi=new Kt,To=new E,Nr=new E,hg=new E,ug=new ge,Hh=new E(1,0,0),Gh=new E(0,1,0),Vh=new E(0,0,1),dg={type:"added"},fg={type:"removed"},Ja={type:"childadded",child:null},Qa={type:"childremoved",child:null};class Te extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new E,e=new Fn,n=new ge,i=new E(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ie}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(Hh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Vh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?To.copy(t):To.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Nr,To,this.up):yi.lookAt(To,Nr,this.up),this.quaternion.setFromRotationMatrix(yi),i&&(yi.extractRotation(i.matrixWorld),Hs.setFromRotationMatrix(yi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(dg),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fg),Qa.child=t,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,hg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Te.DEFAULT_UP=new E(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new E,Mi=new E,tl=new E,bi=new E,Gs=new E,Vs=new E,Wh=new E,el=new E,nl=new E,il=new E;class ui{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),jn.subVectors(t,e),i.cross(jn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){jn.subVectors(i,e),Mi.subVectors(n,e),tl.subVectors(t,e);const o=jn.dot(jn),a=jn.dot(Mi),l=jn.dot(tl),c=Mi.dot(Mi),h=Mi.dot(tl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static isFrontFacing(t,e,n,i){return jn.subVectors(n,e),Mi.subVectors(t,e),jn.cross(Mi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),jn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ui.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return ui.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Gs.subVectors(i,n),Vs.subVectors(r,n),el.subVectors(t,n);const l=Gs.dot(el),c=Vs.dot(el);if(l<=0&&c<=0)return e.copy(n);nl.subVectors(t,i);const h=Gs.dot(nl),u=Vs.dot(nl);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Gs,o);il.subVectors(t,r);const f=Gs.dot(il),g=Vs.dot(il);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Vs,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Wh.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Wh,a);const m=1/(p+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(Gs,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function sl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=wc(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sl(o,r,t+1/3),this.g=sl(o,r,t),this.b=sl(o,r,t-1/3)}return fe.toWorkingColorSpace(this,i),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){const n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}copyLinearToSRGB(t){return this.r=Wa(t.r),this.g=Wa(t.g),this.b=Wa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return fe.fromWorkingColorSpace(pn.copy(this),t),Math.round(sn(pn.r*255,0,255))*65536+Math.round(sn(pn.g*255,0,255))*256+Math.round(sn(pn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(pn.copy(this),e);const n=pn.r,i=pn.g,r=pn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Sn){fe.fromWorkingColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,i=pn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(wo);const n=qr(Bi.h,wo.h,e),i=qr(Bi.s,wo.s,e),r=qr(Bi.l,wo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Wt;Wt.NAMES=rf;let pg=0;class ni extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=lr,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=ql,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xl&&(n.blendSrc=this.blendSrc),this.blendDst!==ql&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ra&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class nn extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new E,Ao=new pt;class Ue{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return ef("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jl&&(t.usage=this.usage),t}}class Cc extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class of extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}let mg=0;const kn=new Kt,rl=new Te,Ws=new E,Nn=new Li,Dr=new Li,Ke=new E;class ze extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tf(t)?of:Cc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return rl.lookAt(t),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new he(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Nn.min,Dr.min),Nn.expandByPoint(Ke),Ke.addVectors(Nn.max,Dr.max),Nn.expandByPoint(Ke)):(Nn.expandByPoint(Dr.min),Nn.expandByPoint(Dr.max))}Nn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ke.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(t,c),Ke.add(Ws)),i=Math.max(i,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new E,l[I]=new E;const c=new E,h=new E,u=new E,d=new pt,f=new pt,g=new pt,_=new E,p=new E;function m(I,D,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const S=1/(f.x*g.y-g.x*f.y);isFinite(S)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(S),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(S),a[I].add(_),a[D].add(_),a[M].add(_),l[I].add(p),l[D].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,D=y.length;I<D;++I){const M=y[I],S=M.start,W=M.count;for(let Q=S,N=S+W;Q<N;Q+=3)m(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}const v=new E,x=new E,C=new E,A=new E;function w(I){C.fromBufferAttribute(i,I),A.copy(C);const D=a[I];v.copy(D),v.sub(C.multiplyScalar(C.dot(D))).normalize(),x.crossVectors(A,D);const S=x.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,S)}for(let I=0,D=y.length;I<D;++I){const M=y[I],S=M.start,W=M.count;for(let Q=S,N=S+W;Q<N;Q+=3)w(t.getX(Q+0)),w(t.getX(Q+1)),w(t.getX(Q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new E,r=new E,o=new E,a=new E,l=new E,c=new E,h=new E,u=new E;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Ue(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $h=new Kt,hs=new fo,Ro=new mi,Xh=new E,$s=new E,Xs=new E,qs=new E,ol=new E,Co=new E,Lo=new pt,Po=new pt,Io=new pt,qh=new E,Yh=new E,jh=new E,No=new E,Do=new E;class Dt extends Te{constructor(t=new ze,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(ol.fromBufferAttribute(u,t),o?Co.addScaledVector(ol,h):Co.addScaledVector(ol.sub(e),h))}e.add(Co)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(Ro.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Ro,Xh)===null||hs.origin.distanceToSquared(Xh)>(t.far-t.near)**2))&&($h.copy(r).invert(),hs.copy(t.ray).applyMatrix4($h),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,C=v;x<C;x+=3){const A=a.getX(x),w=a.getX(x+1),I=a.getX(x+2);i=Uo(this,m,t,n,c,h,u,A,w,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);i=Uo(this,o,t,n,c,h,u,y,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,C=v;x<C;x+=3){const A=x,w=x+1,I=x+2;i=Uo(this,m,t,n,c,h,u,A,w,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=p,v=p+1,x=p+2;i=Uo(this,o,t,n,c,h,u,y,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function gg(s,t,e,n,i,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===pi,a),l===null)return null;Do.copy(a),Do.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:s}}function Uo(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,$s),s.getVertexPosition(l,Xs),s.getVertexPosition(c,qs);const h=gg(s,t,e,n,$s,Xs,qs,No);if(h){i&&(Lo.fromBufferAttribute(i,a),Po.fromBufferAttribute(i,l),Io.fromBufferAttribute(i,c),h.uv=ui.getInterpolation(No,$s,Xs,qs,Lo,Po,Io,new pt)),r&&(Lo.fromBufferAttribute(r,a),Po.fromBufferAttribute(r,l),Io.fromBufferAttribute(r,c),h.uv1=ui.getInterpolation(No,$s,Xs,qs,Lo,Po,Io,new pt)),o&&(qh.fromBufferAttribute(o,a),Yh.fromBufferAttribute(o,l),jh.fromBufferAttribute(o,c),h.normal=ui.getInterpolation(No,$s,Xs,qs,qh,Yh,jh,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new E,materialIndex:0};ui.getNormal($s,Xs,qs,u.normal),h.face=u}return h}class En extends ze{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(_,p,m,y,v,x,C,A,w,I,D){const M=x/w,S=C/I,W=x/2,Q=C/2,N=A/2,V=w+1,H=I+1;let z=0,$=0;const Y=new E;for(let U=0;U<H;U++){const ct=U*S-Q;for(let St=0;St<V;St++){const Ht=St*M-W;Y[_]=Ht*y,Y[p]=ct*v,Y[m]=N,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[m]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(St/w),u.push(1-U/I),z+=1}}for(let U=0;U<I;U++)for(let ct=0;ct<w;ct++){const St=d+ct+V*U,Ht=d+ct+V*(U+1),J=d+(ct+1)+V*(U+1),X=d+(ct+1)+V*U;l.push(St,Ht,X),l.push(Ht,J,X),$+=6}a.addGroup(f,$,D),f+=$,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _r(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function bn(s){const t={};for(let e=0;e<s.length;e++){const n=_r(s[e]);for(const i in n)t[i]=n[i]}return t}function _g(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function af(s){return s.getRenderTarget()===null?s.outputColorSpace:fe.workingColorSpace}const vg={clone:_r,merge:bn};var xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xg,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=_g(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class lf extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new E,Kh=new pt,Zh=new pt;class _n extends lf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,Zh),e.subVectors(Zh,Kh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ys=-90,js=1;class Mg extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new _n(Ys,js,t,e);i.layers=this.layers,this.add(i);const r=new _n(Ys,js,t,e);r.layers=this.layers,this.add(r);const o=new _n(Ys,js,t,e);o.layers=this.layers,this.add(o);const a=new _n(Ys,js,t,e);a.layers=this.layers,this.add(a);const l=new _n(Ys,js,t,e);l.layers=this.layers,this.add(l);const c=new _n(Ys,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class cf extends Xe{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:dr,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bg extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new cf(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new En(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ji});r.uniforms.tEquirect.value=e;const o=new Dt(i,r),a=e.minFilter;return e.minFilter===di&&(e.minFilter=en),new Mg(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const al=new E,Sg=new E,Eg=new ie;class xs{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=al.subVectors(n,e).cross(Sg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(al),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Eg.getNormalMatrix(t),i=this.coplanarPoint(al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const us=new mi,Fo=new E;class Lc{constructor(t=new xs,e=new xs,n=new xs,i=new xs,r=new xs,o=new xs){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],p=i[11],m=i[12],y=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-r,d-c,p-f,x-m).normalize(),n[1].setComponents(l+r,d+c,p+f,x+m).normalize(),n[2].setComponents(l+o,d+h,p+g,x+y).normalize(),n[3].setComponents(l-o,d-h,p-g,x-y).normalize(),n[4].setComponents(l-a,d-u,p-_,x-v).normalize(),e===Ai)n[5].setComponents(l+a,d+u,p+_,x+v).normalize();else if(e===ua)n[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Fo.x=i.normal.x>0?t.max.x:t.min.x,Fo.y=i.normal.y>0?t.max.y:t.min.y,Fo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Tg(s,t){const e=t.isWebGL2,n=new WeakMap;function i(c,h){const u=c.array,d=c.usage,f=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=s.SHORT;else if(u instanceof Uint32Array)_=s.UNSIGNED_INT;else if(u instanceof Int32Array)_=s.INT;else if(u instanceof Int8Array)_=s.BYTE;else if(u instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){const d=h.array,f=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),f.count===-1&&g.length===0&&s.bufferSubData(u,0,d),g.length!==0){for(let _=0,p=g.length;_<p;_++){const m=g[_];e?s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}class An extends ze{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const y=m*d-o;for(let v=0;v<c;v++){const x=v*u-r;g.push(x,-y,0),_.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const v=y+c*m,x=y+c*(m+1),C=y+1+c*(m+1),A=y+1+c*m;f.push(v,x,A),f.push(x,C,A)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.width,t.height,t.widthSegments,t.heightSegments)}}var wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,zg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`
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
}`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,p0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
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
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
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
#endif`,T0=`struct PhysicalMaterial {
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
}`,w0=`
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,I0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,N0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H0=`#ifdef USE_MORPHNORMALS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u_=`float getShadowMask() {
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
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,p_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,__=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`#include <common>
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
}`,N_=`#if DEPTH_PACKING == 3200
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
}`,D_=`#define DISTANCE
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
}`,U_=`#define DISTANCE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`uniform float scale;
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
}`,k_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,V_=`#define LAMBERT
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
}`,W_=`#define MATCAP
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
}`,$_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,K_=`#define STANDARD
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
}`,Z_=`#define STANDARD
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
}`,J_=`#define TOON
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
}`,Q_=`#define TOON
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
}`,tv=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:wg,alphahash_pars_fragment:Ag,alphamap_fragment:Rg,alphamap_pars_fragment:Cg,alphatest_fragment:Lg,alphatest_pars_fragment:Pg,aomap_fragment:Ig,aomap_pars_fragment:Ng,batching_pars_vertex:Dg,batching_vertex:Ug,begin_vertex:Fg,beginnormal_vertex:Og,bsdfs:Bg,iridescence_fragment:kg,bumpmap_pars_fragment:zg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Wg,color_fragment:$g,color_pars_fragment:Xg,color_pars_vertex:qg,color_vertex:Yg,common:jg,cube_uv_reflection_fragment:Kg,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Jg,displacementmap_vertex:Qg,emissivemap_fragment:t0,emissivemap_pars_fragment:e0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:s0,envmap_common_pars_fragment:r0,envmap_pars_fragment:o0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:x0,envmap_vertex:l0,fog_vertex:c0,fog_pars_vertex:h0,fog_fragment:u0,fog_pars_fragment:d0,gradientmap_pars_fragment:f0,lightmap_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:_0,lights_pars_begin:v0,lights_toon_fragment:y0,lights_toon_pars_fragment:M0,lights_phong_fragment:b0,lights_phong_pars_fragment:S0,lights_physical_fragment:E0,lights_physical_pars_fragment:T0,lights_fragment_begin:w0,lights_fragment_maps:A0,lights_fragment_end:R0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:I0,map_fragment:N0,map_pars_fragment:D0,map_particle_fragment:U0,map_particle_pars_fragment:F0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:B0,morphinstance_vertex:k0,morphcolor_vertex:z0,morphnormal_vertex:H0,morphtarget_pars_vertex:G0,morphtarget_vertex:V0,normal_fragment_begin:W0,normal_fragment_maps:$0,normal_pars_fragment:X0,normal_pars_vertex:q0,normal_vertex:Y0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:Q0,opaque_fragment:t_,packing:e_,premultiplied_alpha_fragment:n_,project_vertex:i_,dithering_fragment:s_,dithering_pars_fragment:r_,roughnessmap_fragment:o_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:c_,shadowmap_vertex:h_,shadowmask_pars_fragment:u_,skinbase_vertex:d_,skinning_pars_vertex:f_,skinning_vertex:p_,skinnormal_vertex:m_,specularmap_fragment:g_,specularmap_pars_fragment:__,tonemapping_fragment:v_,tonemapping_pars_fragment:x_,transmission_fragment:y_,transmission_pars_fragment:M_,uv_pars_fragment:b_,uv_pars_vertex:S_,uv_vertex:E_,worldpos_vertex:T_,background_vert:w_,background_frag:A_,backgroundCube_vert:R_,backgroundCube_frag:C_,cube_vert:L_,cube_frag:P_,depth_vert:I_,depth_frag:N_,distanceRGBA_vert:D_,distanceRGBA_frag:U_,equirect_vert:F_,equirect_frag:O_,linedashed_vert:B_,linedashed_frag:k_,meshbasic_vert:z_,meshbasic_frag:H_,meshlambert_vert:G_,meshlambert_frag:V_,meshmatcap_vert:W_,meshmatcap_frag:$_,meshnormal_vert:X_,meshnormal_frag:q_,meshphong_vert:Y_,meshphong_frag:j_,meshphysical_vert:K_,meshphysical_frag:Z_,meshtoon_vert:J_,meshtoon_frag:Q_,points_vert:tv,points_frag:ev,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},Mt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},hi={basic:{uniforms:bn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:bn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:bn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:bn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:bn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:bn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:bn([Mt.points,Mt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:bn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:bn([Mt.common,Mt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:bn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:bn([Mt.sprite,Mt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:bn([Mt.common,Mt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:bn([Mt.lights,Mt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};hi.physical={uniforms:bn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Oo={r:0,b:0,g:0},ds=new Fn,ov=new Kt;function av(s,t,e,n,i,r,o){const a=new Wt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(p,m){let y=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v===null?_(a,l):v&&v.isColor&&(_(v,1),y=!0);const x=s.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Ma)?(h===void 0&&(h=new Dt(new En(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:_r(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ds.copy(m.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(ds)),h.material.toneMapped=fe.getTransfer(v.colorSpace)!==Ae,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Dt(new An(2,2),new ii({name:"BackgroundMaterial",uniforms:_r(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=fe.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,m){p.getRGB(Oo,af(s)),n.buffers.color.setClear(Oo.r,Oo.g,Oo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(a,l)},render:g}}function lv(s,t,e,n){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null);let c=l,h=!1;function u(N,V,H,z,$){let Y=!1;if(o){const U=_(z,H,V);c!==U&&(c=U,f(c.object)),Y=m(N,z,H,$),Y&&y(N,z,H,$)}else{const U=V.wireframe===!0;(c.geometry!==z.id||c.program!==H.id||c.wireframe!==U)&&(c.geometry=z.id,c.program=H.id,c.wireframe=U,Y=!0)}$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,I(N,V,H,z),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(N){return n.isWebGL2?s.bindVertexArray(N):r.bindVertexArrayOES(N)}function g(N){return n.isWebGL2?s.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function _(N,V,H){const z=H.wireframe===!0;let $=a[N.id];$===void 0&&($={},a[N.id]=$);let Y=$[V.id];Y===void 0&&(Y={},$[V.id]=Y);let U=Y[z];return U===void 0&&(U=p(d()),Y[z]=U),U}function p(N){const V=[],H=[],z=[];for(let $=0;$<i;$++)V[$]=0,H[$]=0,z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:H,attributeDivisors:z,object:N,attributes:{},index:null}}function m(N,V,H,z){const $=c.attributes,Y=V.attributes;let U=0;const ct=H.getAttributes();for(const St in ct)if(ct[St].location>=0){const J=$[St];let X=Y[St];if(X===void 0&&(St==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),St==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),J===void 0||J.attribute!==X||X&&J.data!==X.data)return!0;U++}return c.attributesNum!==U||c.index!==z}function y(N,V,H,z){const $={},Y=V.attributes;let U=0;const ct=H.getAttributes();for(const St in ct)if(ct[St].location>=0){let J=Y[St];J===void 0&&(St==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),St==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));const X={};X.attribute=J,J&&J.data&&(X.data=J.data),$[St]=X,U++}c.attributes=$,c.attributesNum=U,c.index=z}function v(){const N=c.newAttributes;for(let V=0,H=N.length;V<H;V++)N[V]=0}function x(N){C(N,0)}function C(N,V){const H=c.newAttributes,z=c.enabledAttributes,$=c.attributeDivisors;H[N]=1,z[N]===0&&(s.enableVertexAttribArray(N),z[N]=1),$[N]!==V&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,V),$[N]=V)}function A(){const N=c.newAttributes,V=c.enabledAttributes;for(let H=0,z=V.length;H<z;H++)V[H]!==N[H]&&(s.disableVertexAttribArray(H),V[H]=0)}function w(N,V,H,z,$,Y,U){U===!0?s.vertexAttribIPointer(N,V,H,$,Y):s.vertexAttribPointer(N,V,H,z,$,Y)}function I(N,V,H,z){if(n.isWebGL2===!1&&(N.isInstancedMesh||z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();const $=z.attributes,Y=H.getAttributes(),U=V.defaultAttributeValues;for(const ct in Y){const St=Y[ct];if(St.location>=0){let Ht=$[ct];if(Ht===void 0&&(ct==="instanceMatrix"&&N.instanceMatrix&&(Ht=N.instanceMatrix),ct==="instanceColor"&&N.instanceColor&&(Ht=N.instanceColor)),Ht!==void 0){const J=Ht.normalized,X=Ht.itemSize,ot=e.get(Ht);if(ot===void 0)continue;const at=ot.buffer,yt=ot.type,et=ot.bytesPerElement,Gt=n.isWebGL2===!0&&(yt===s.INT||yt===s.UNSIGNED_INT||Ht.gpuType===Wd);if(Ht.isInterleavedBufferAttribute){const Lt=Ht.data,P=Lt.stride,ft=Ht.offset;if(Lt.isInstancedInterleavedBuffer){for(let nt=0;nt<St.locationSize;nt++)C(St.location+nt,Lt.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let nt=0;nt<St.locationSize;nt++)x(St.location+nt);s.bindBuffer(s.ARRAY_BUFFER,at);for(let nt=0;nt<St.locationSize;nt++)w(St.location+nt,X/St.locationSize,yt,J,P*et,(ft+X/St.locationSize*nt)*et,Gt)}else{if(Ht.isInstancedBufferAttribute){for(let Lt=0;Lt<St.locationSize;Lt++)C(St.location+Lt,Ht.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let Lt=0;Lt<St.locationSize;Lt++)x(St.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,at);for(let Lt=0;Lt<St.locationSize;Lt++)w(St.location+Lt,X/St.locationSize,yt,J,X*et,X/St.locationSize*Lt*et,Gt)}}else if(U!==void 0){const J=U[ct];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(St.location,J);break;case 3:s.vertexAttrib3fv(St.location,J);break;case 4:s.vertexAttrib4fv(St.location,J);break;default:s.vertexAttrib1fv(St.location,J)}}}}A()}function D(){W();for(const N in a){const V=a[N];for(const H in V){const z=V[H];for(const $ in z)g(z[$].object),delete z[$];delete V[H]}delete a[N]}}function M(N){if(a[N.id]===void 0)return;const V=a[N.id];for(const H in V){const z=V[H];for(const $ in z)g(z[$].object),delete z[$];delete V[H]}delete a[N.id]}function S(N){for(const V in a){const H=a[V];if(H[N.id]===void 0)continue;const z=H[N.id];for(const $ in z)g(z[$].object),delete z[$];delete H[N.id]}}function W(){Q(),h=!0,c!==l&&(c=l,f(c.object))}function Q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:W,resetDefaultState:Q,dispose:D,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:x,disableUnusedAttributes:A}}function cv(s,t,e,n){const i=n.isWebGL2;let r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function hv(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,x=o||t.has("OES_texture_float"),C=v&&x,A=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:x,floatVertexTextures:C,maxSamples:A}}function uv(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new xs,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{const y=r?0:n,v=y*4;let x=m.clippingState||null;l.value=x,x=h(g,d,v,f);for(let C=0;C!==v;++C)x[C]=e[C];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function dv(s){let t=new WeakMap;function e(o,a){return a===Yl?o.mapping=dr:a===jl&&(o.mapping=fr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yl||a===jl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new bg(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Sa extends lf{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ir=4,Jh=[.125,.215,.35,.446,.526,.582],bs=20,ll=new Sa,Qh=new Wt;let cl=null,hl=0,ul=0;const ys=(1+Math.sqrt(5))/2,Ks=1/ys,tu=[new E(1,1,1),new E(-1,1,1),new E(1,1,-1),new E(-1,1,-1),new E(0,ys,Ks),new E(0,ys,-Ks),new E(Ks,0,ys),new E(-Ks,0,ys),new E(ys,Ks,0),new E(-ys,Ks,0)];class eu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cl,hl,ul),t.scissorTest=!1,Bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===dr||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Qr,format:wn,colorSpace:on,depthBuffer:!1},i=nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fv(r)),this._blurMaterial=pv(r,t,e)}return i}_compileMaterial(t){const e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,ll)}_sceneToCubeUV(t,e,n,i){const a=new _n(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Qh),h.toneMapping=Ki,h.autoClear=!1;const f=new nn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new Dt(new En,f);let _=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(Qh),_=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const v=this._cubeSize;Bo(i,y*v,m>2?v:0,v,v),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===dr||t.mapping===fr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Bo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ll)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=tu[(i-1)%tu.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Dt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bs-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):bs;p>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${bs}`);const m=[];let y=0;for(let w=0;w<bs;++w){const I=w/_,D=Math.exp(-I*I/2);m.push(D),w===0?y+=D:w<p&&(y+=2*D)}for(let w=0;w<m.length;w++)m[w]=m[w]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const x=this._sizeLods[i],C=3*x*(i>v-ir?i-v+ir:0),A=4*(this._cubeSize-x);Bo(e,C,A,3*x,2*x),l.setRenderTarget(e),l.render(u,ll)}}function fv(s){const t=[],e=[],n=[];let i=s;const r=s-ir+1+Jh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-ir?l=Jh[o-s+ir-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*f),v=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let A=0;A<f;A++){const w=A%3*2/3-1,I=A>2?0:-1,D=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];y.set(D,_*g*A),v.set(d,p*g*A);const M=[A,A,A,A,A,A];x.set(M,m*g*A)}const C=new ze;C.setAttribute("position",new Ue(y,_)),C.setAttribute("uv",new Ue(v,p)),C.setAttribute("faceIndex",new Ue(x,m)),t.push(C),i>ir&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nu(s,t,e){const n=new Ci(s,t,e);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function pv(s,t,e){const n=new Float32Array(bs),i=new E(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function iu(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function su(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function mv(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Yl||l===jl,h=l===dr||l===fr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new eu(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{const u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new eu(s));const d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function gv(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function _v(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let v=0,x=y.length;v<x;v+=3){const C=y[v+0],A=y[v+1],w=y[v+2];d.push(C,A,A,w,w,C)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const C=v+0,A=v+1,w=v+2;d.push(C,A,A,w,w,C)}}else return;const p=new(tf(d)?of:Cc)(d,1);p.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function vv(s,t,e,n){const i=n.isWebGL2;let r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){s.drawElements(r,g,a,f*l),e.update(g,r,1)}function u(f,g,_){if(_===0)return;let p,m;if(i)p=s,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,f*l,_),e.update(g,r,_)}function d(f,g,_){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(f[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let m=0;for(let y=0;y<_;y++)m+=g[y];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function xv(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function yv(s,t){return s[0]-t[0]}function Mv(s,t){return Math.abs(t[1])-Math.abs(s[1])}function bv(s,t,e){const n={},i=new Float32Array(8),r=new WeakMap,o=new Me,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){const d=c.morphTargetInfluences;if(t.isWebGL2===!0){const f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0;let _=r.get(h);if(_===void 0||_.count!==g){let W=function(){M.dispose(),r.delete(h),h.removeEventListener("dispose",W)};_!==void 0&&_.texture.dispose();const p=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],C=h.morphAttributes.color||[];let A=0;p===!0&&(A=1),m===!0&&(A=2),y===!0&&(A=3);let w=h.attributes.position.count*A,I=1;w>t.maxTextureSize&&(I=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const D=new Float32Array(w*I*4*g),M=new sf(D,w,I,g);M.type=Qn,M.needsUpdate=!0;const S=A*4;for(let Q=0;Q<g;Q++){const N=v[Q],V=x[Q],H=C[Q],z=w*I*4*Q;for(let $=0;$<N.count;$++){const Y=$*S;p===!0&&(o.fromBufferAttribute(N,$),D[z+Y+0]=o.x,D[z+Y+1]=o.y,D[z+Y+2]=o.z,D[z+Y+3]=0),m===!0&&(o.fromBufferAttribute(V,$),D[z+Y+4]=o.x,D[z+Y+5]=o.y,D[z+Y+6]=o.z,D[z+Y+7]=0),y===!0&&(o.fromBufferAttribute(H,$),D[z+Y+8]=o.x,D[z+Y+9]=o.y,D[z+Y+10]=o.z,D[z+Y+11]=H.itemSize===4?o.w:1)}}_={count:g,texture:M,size:new pt(w,I)},r.set(h,_),h.addEventListener("dispose",W)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",c.morphTexture,e);else{let p=0;for(let y=0;y<d.length;y++)p+=d[y];const m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",m),u.getUniforms().setValue(s,"morphTargetInfluences",d)}u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{const f=d===void 0?0:d.length;let g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<f;v++){const x=g[v];x[0]=v,x[1]=d[v]}g.sort(Mv);for(let v=0;v<8;v++)v<f&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(yv);const _=h.morphAttributes.position,p=h.morphAttributes.normal;let m=0;for(let v=0;v<8;v++){const x=a[v],C=x[0],A=x[1];C!==Number.MAX_SAFE_INTEGER&&A?(_&&h.getAttribute("morphTarget"+v)!==_[C]&&h.setAttribute("morphTarget"+v,_[C]),p&&h.getAttribute("morphNormal"+v)!==p[C]&&h.setAttribute("morphNormal"+v,p[C]),i[v]=A,m+=A):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}const y=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Sv(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class uf extends Xe{constructor(t,e,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:As,h!==As&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===As&&(n=qi),n===void 0&&h===pr&&(n=ws),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Le,this.minFilter=l!==void 0?l:Le,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const df=new Xe,ff=new uf(1,1);ff.compareFunction=Qd;const pf=new sf,mf=new rg,gf=new cf,ru=[],ou=[],au=new Float32Array(16),lu=new Float32Array(9),cu=new Float32Array(4);function Mr(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ru[i];if(r===void 0&&(r=new Float32Array(i),ru[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function qe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ea(s,t){let e=ou[t];e===void 0&&(e=new Int32Array(t),ou[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ev(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Tv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2fv(this.addr,t),Ye(e,t)}}function wv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;s.uniform3fv(this.addr,t),Ye(e,t)}}function Av(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4fv(this.addr,t),Ye(e,t)}}function Rv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;cu.set(n),s.uniformMatrix2fv(this.addr,!1,cu),Ye(e,n)}}function Cv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;lu.set(n),s.uniformMatrix3fv(this.addr,!1,lu),Ye(e,n)}}function Lv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;au.set(n),s.uniformMatrix4fv(this.addr,!1,au),Ye(e,n)}}function Pv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Iv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2iv(this.addr,t),Ye(e,t)}}function Nv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3iv(this.addr,t),Ye(e,t)}}function Dv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4iv(this.addr,t),Ye(e,t)}}function Uv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Fv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2uiv(this.addr,t),Ye(e,t)}}function Ov(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3uiv(this.addr,t),Ye(e,t)}}function Bv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4uiv(this.addr,t),Ye(e,t)}}function kv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);const r=this.type===s.SAMPLER_2D_SHADOW?ff:df;e.setTexture2D(t||r,i)}function zv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||mf,i)}function Hv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||gf,i)}function Gv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||pf,i)}function Vv(s){switch(s){case 5126:return Ev;case 35664:return Tv;case 35665:return wv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Lv;case 5124:case 35670:return Pv;case 35667:case 35671:return Iv;case 35668:case 35672:return Nv;case 35669:case 35673:return Dv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Wv(s,t){s.uniform1fv(this.addr,t)}function $v(s,t){const e=Mr(t,this.size,2);s.uniform2fv(this.addr,e)}function Xv(s,t){const e=Mr(t,this.size,3);s.uniform3fv(this.addr,e)}function qv(s,t){const e=Mr(t,this.size,4);s.uniform4fv(this.addr,e)}function Yv(s,t){const e=Mr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function jv(s,t){const e=Mr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Kv(s,t){const e=Mr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Zv(s,t){s.uniform1iv(this.addr,t)}function Jv(s,t){s.uniform2iv(this.addr,t)}function Qv(s,t){s.uniform3iv(this.addr,t)}function tx(s,t){s.uniform4iv(this.addr,t)}function ex(s,t){s.uniform1uiv(this.addr,t)}function nx(s,t){s.uniform2uiv(this.addr,t)}function ix(s,t){s.uniform3uiv(this.addr,t)}function sx(s,t){s.uniform4uiv(this.addr,t)}function rx(s,t,e){const n=this.cache,i=t.length,r=Ea(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||df,r[o])}function ox(s,t,e){const n=this.cache,i=t.length,r=Ea(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||mf,r[o])}function ax(s,t,e){const n=this.cache,i=t.length,r=Ea(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||gf,r[o])}function lx(s,t,e){const n=this.cache,i=t.length,r=Ea(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||pf,r[o])}function cx(s){switch(s){case 5126:return Wv;case 35664:return $v;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return jv;case 35676:return Kv;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return Qv;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return lx}}class hx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vv(e.type)}}class ux{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cx(e.type)}}class dx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const dl=/(\w+)(\])?(\[|\.)?/g;function hu(s,t){s.seq.push(t),s.map[t.id]=t}function fx(s,t,e){const n=s.name,i=n.length;for(dl.lastIndex=0;;){const r=dl.exec(n),o=dl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){hu(e,c===void 0?new hx(a,s,t):new ux(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new dx(a),hu(e,u)),e=u}}}class Qo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);fx(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function uu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const px=37297;let mx=0;function gx(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function _x(s){const t=fe.getPrimaries(fe.workingColorSpace),e=fe.getPrimaries(s);let n;switch(t===e?n="":t===ha&&e===ca?n="LinearDisplayP3ToLinearSRGB":t===ca&&e===ha&&(n="LinearSRGBToLinearDisplayP3"),s){case on:case ba:return[n,"LinearTransferOETF"];case Sn:case Tc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function du(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+gx(s.getShaderSource(t),o)}else return i}function vx(s,t){const e=_x(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function xx(s,t){let e;switch(t){case hm:e="Linear";break;case um:e="Reinhard";break;case dm:e="OptimizedCineon";break;case fm:e="ACESFilmic";break;case mm:e="AgX";break;case gm:e="Neutral";break;case pm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function yx(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(sr).join(`
`)}function Mx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function bx(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sx(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function sr(s){return s!==""}function fu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(s){return s.replace(Ex,wx)}const Tx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function wx(s,t){let e=ee[t];if(e===void 0){const n=Tx.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ec(e)}const Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(s){return s.replace(Ax,Rx)}function Rx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Cx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Bp?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function Lx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case dr:case fr:t="ENVMAP_TYPE_CUBE";break;case Ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Px(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===fr&&(t="ENVMAP_MODE_REFRACTION"),t}function Ix(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Gd:t="ENVMAP_BLENDING_MULTIPLY";break;case lm:t="ENVMAP_BLENDING_MIX";break;case cm:t="ENVMAP_BLENDING_ADD";break}return t}function Nx(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Dx(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Cx(e),c=Lx(e),h=Px(e),u=Ix(e),d=Nx(e),f=e.isWebGL2?"":yx(e),g=Mx(e),_=bx(r),p=i.createProgram();let m,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(sr).join(`
`),m.length>0&&(m+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(sr).join(`
`),y.length>0&&(y+=`
`)):(m=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),y=[f,gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ki?xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,vx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),o=ec(o),o=fu(o,e),o=pu(o,e),a=ec(a),a=fu(a,e),a=pu(a,e),o=mu(o),a=mu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const x=v+m+o,C=v+y+a,A=uu(i,i.VERTEX_SHADER,x),w=uu(i,i.FRAGMENT_SHADER,C);i.attachShader(p,A),i.attachShader(p,w),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function I(W){if(s.debug.checkShaderErrors){const Q=i.getProgramInfoLog(p).trim(),N=i.getShaderInfoLog(A).trim(),V=i.getShaderInfoLog(w).trim();let H=!0,z=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,A,w);else{const $=du(i,A,"vertex"),Y=du(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+Q+`
`+$+`
`+Y)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(N===""||V==="")&&(z=!1);z&&(W.diagnostics={runnable:H,programLog:Q,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:y}})}i.deleteShader(A),i.deleteShader(w),D=new Qo(i,p),M=Sx(i,p)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(p,px)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=w,this}let Ux=0;class Fx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ox(t),e.set(t,n)),n}}class Ox{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}}function Bx(s,t,e,n,i,r,o){const a=new Rc,l=new Fx,c=new Set,h=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures;let g=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,W,Q,N){const V=Q.fog,H=N.geometry,z=M.isMeshStandardMaterial?Q.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||z),Y=$&&$.mapping===Ma?$.image.height:null,U=_[M.type];M.precision!==null&&(g=i.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));const ct=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,St=ct!==void 0?ct.length:0;let Ht=0;H.morphAttributes.position!==void 0&&(Ht=1),H.morphAttributes.normal!==void 0&&(Ht=2),H.morphAttributes.color!==void 0&&(Ht=3);let J,X,ot,at;if(U){const pe=hi[U];J=pe.vertexShader,X=pe.fragmentShader}else J=M.vertexShader,X=M.fragmentShader,l.update(M),ot=l.getVertexShaderID(M),at=l.getFragmentShaderID(M);const yt=s.getRenderTarget(),et=N.isInstancedMesh===!0,Gt=N.isBatchedMesh===!0,Lt=!!M.map,P=!!M.matcap,ft=!!$,nt=!!M.aoMap,mt=!!M.lightMap,st=!!M.bumpMap,bt=!!M.normalMap,Tt=!!M.displacementMap,Ct=!!M.emissiveMap,Qt=!!M.metalnessMap,L=!!M.roughnessMap,b=M.anisotropy>0,tt=M.clearcoat>0,it=M.iridescence>0,dt=M.sheen>0,lt=M.transmission>0,jt=b&&!!M.anisotropyMap,Vt=tt&&!!M.clearcoatMap,vt=tt&&!!M.clearcoatNormalMap,ht=tt&&!!M.clearcoatRoughnessMap,Xt=it&&!!M.iridescenceMap,_t=it&&!!M.iridescenceThicknessMap,Pe=dt&&!!M.sheenColorMap,ne=dt&&!!M.sheenRoughnessMap,kt=!!M.specularMap,Ut=!!M.specularColorMap,Ft=!!M.specularIntensityMap,re=lt&&!!M.transmissionMap,Bt=lt&&!!M.thicknessMap,ye=!!M.gradientMap,O=!!M.alphaMap,Et=M.alphaTest>0,j=!!M.alphaHash,gt=!!M.extensions;let At=Ki;M.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(At=s.toneMapping);const se={isWebGL2:u,shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:X,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:at,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:Gt,instancing:et,instancingColor:et&&N.instanceColor!==null,instancingMorph:et&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:yt===null?s.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:on,alphaToCoverage:!!M.alphaToCoverage,map:Lt,matcap:P,envMap:ft,envMapMode:ft&&$.mapping,envMapCubeUVHeight:Y,aoMap:nt,lightMap:mt,bumpMap:st,normalMap:bt,displacementMap:f&&Tt,emissiveMap:Ct,normalMapObjectSpace:bt&&M.normalMapType===Im,normalMapTangentSpace:bt&&M.normalMapType===Ec,metalnessMap:Qt,roughnessMap:L,anisotropy:b,anisotropyMap:jt,clearcoat:tt,clearcoatMap:Vt,clearcoatNormalMap:vt,clearcoatRoughnessMap:ht,iridescence:it,iridescenceMap:Xt,iridescenceThicknessMap:_t,sheen:dt,sheenColorMap:Pe,sheenRoughnessMap:ne,specularMap:kt,specularColorMap:Ut,specularIntensityMap:Ft,transmission:lt,transmissionMap:re,thicknessMap:Bt,gradientMap:ye,opaque:M.transparent===!1&&M.blending===lr&&M.alphaToCoverage===!1,alphaMap:O,alphaTest:Et,alphaHash:j,combine:M.combine,mapUv:Lt&&p(M.map.channel),aoMapUv:nt&&p(M.aoMap.channel),lightMapUv:mt&&p(M.lightMap.channel),bumpMapUv:st&&p(M.bumpMap.channel),normalMapUv:bt&&p(M.normalMap.channel),displacementMapUv:Tt&&p(M.displacementMap.channel),emissiveMapUv:Ct&&p(M.emissiveMap.channel),metalnessMapUv:Qt&&p(M.metalnessMap.channel),roughnessMapUv:L&&p(M.roughnessMap.channel),anisotropyMapUv:jt&&p(M.anisotropyMap.channel),clearcoatMapUv:Vt&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:vt&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(M.sheenRoughnessMap.channel),specularMapUv:kt&&p(M.specularMap.channel),specularColorMapUv:Ut&&p(M.specularColorMap.channel),specularIntensityMapUv:Ft&&p(M.specularIntensityMap.channel),transmissionMapUv:re&&p(M.transmissionMap.channel),thicknessMapUv:Bt&&p(M.thicknessMap.channel),alphaMapUv:O&&p(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(bt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(Lt||O),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&W.length>0,shadowMapType:s.shadowMap.type,toneMapping:At,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Lt&&M.map.isVideoTexture===!0&&fe.getTransfer(M.map.colorSpace)===Ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Jn,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:gt&&M.extensions.derivatives===!0,extensionFragDepth:gt&&M.extensions.fragDepth===!0,extensionDrawBuffers:gt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:gt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:gt&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function y(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const W in M.defines)S.push(W),S.push(M.defines[W]);return M.isRawShaderMaterial===!1&&(v(S,M),x(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.instancingMorph&&a.enable(4),S.matcap&&a.enable(5),S.envMap&&a.enable(6),S.normalMapObjectSpace&&a.enable(7),S.normalMapTangentSpace&&a.enable(8),S.clearcoat&&a.enable(9),S.iridescence&&a.enable(10),S.alphaTest&&a.enable(11),S.vertexColors&&a.enable(12),S.vertexAlphas&&a.enable(13),S.vertexUv1s&&a.enable(14),S.vertexUv2s&&a.enable(15),S.vertexUv3s&&a.enable(16),S.vertexTangents&&a.enable(17),S.anisotropy&&a.enable(18),S.alphaHash&&a.enable(19),S.batching&&a.enable(20),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),M.push(a.mask)}function C(M){const S=_[M.type];let W;if(S){const Q=hi[S];W=vg.clone(Q.uniforms)}else W=M.uniforms;return W}function A(M,S){let W;for(let Q=0,N=h.length;Q<N;Q++){const V=h[Q];if(V.cacheKey===S){W=V,++W.usedTimes;break}}return W===void 0&&(W=new Dx(s,S,M,r),h.push(W)),W}function w(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function I(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:C,acquireProgram:A,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:D}}function kx(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function zx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function _u(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function vu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||zx),n.length>1&&n.sort(d||_u),i.length>1&&i.sort(d||_u)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Hx(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new vu,s.set(n,[o])):i>=r.length?(o=new vu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Gx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new Wt};break;case"SpotLight":e={position:new E,direction:new E,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new E,halfWidth:new E,halfHeight:new E};break}return s[t.id]=e,e}}}function Vx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Wx=0;function $x(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Xx(s,t){const e=new Gx,n=Vx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new E);const r=new E,o=new Kt,a=new Kt;function l(h,u){let d=0,f=0,g=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let _=0,p=0,m=0,y=0,v=0,x=0,C=0,A=0,w=0,I=0,D=0;h.sort($x);const M=u===!0?Math.PI:1;for(let W=0,Q=h.length;W<Q;W++){const N=h[W],V=N.color,H=N.intensity,z=N.distance,$=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=V.r*H*M,f+=V.g*H*M,g+=V.b*H*M;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(N.sh.coefficients[Y],H);D++}else if(N.isDirectionalLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity*M),N.castShadow){const U=N.shadow,ct=n.get(N);ct.shadowBias=U.bias,ct.shadowNormalBias=U.normalBias,ct.shadowRadius=U.radius,ct.shadowMapSize=U.mapSize,i.directionalShadow[_]=ct,i.directionalShadowMap[_]=$,i.directionalShadowMatrix[_]=N.shadow.matrix,x++}i.directional[_]=Y,_++}else if(N.isSpotLight){const Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(V).multiplyScalar(H*M),Y.distance=z,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,i.spot[m]=Y;const U=N.shadow;if(N.map&&(i.spotLightMap[w]=N.map,w++,U.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[m]=U.matrix,N.castShadow){const ct=n.get(N);ct.shadowBias=U.bias,ct.shadowNormalBias=U.normalBias,ct.shadowRadius=U.radius,ct.shadowMapSize=U.mapSize,i.spotShadow[m]=ct,i.spotShadowMap[m]=$,A++}m++}else if(N.isRectAreaLight){const Y=e.get(N);Y.color.copy(V).multiplyScalar(H),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=Y,y++}else if(N.isPointLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity*M),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){const U=N.shadow,ct=n.get(N);ct.shadowBias=U.bias,ct.shadowNormalBias=U.normalBias,ct.shadowRadius=U.radius,ct.shadowMapSize=U.mapSize,ct.shadowCameraNear=U.camera.near,ct.shadowCameraFar=U.camera.far,i.pointShadow[p]=ct,i.pointShadowMap[p]=$,i.pointShadowMatrix[p]=N.shadow.matrix,C++}i.point[p]=Y,p++}else if(N.isHemisphereLight){const Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar(H*M),Y.groundColor.copy(N.groundColor).multiplyScalar(H*M),i.hemi[v]=Y,v++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;const S=i.hash;(S.directionalLength!==_||S.pointLength!==p||S.spotLength!==m||S.rectAreaLength!==y||S.hemiLength!==v||S.numDirectionalShadows!==x||S.numPointShadows!==C||S.numSpotShadows!==A||S.numSpotMaps!==w||S.numLightProbes!==D)&&(i.directional.length=_,i.spot.length=m,i.rectArea.length=y,i.point.length=p,i.hemi.length=v,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=A+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=D,S.directionalLength=_,S.pointLength=p,S.spotLength=m,S.rectAreaLength=y,S.hemiLength=v,S.numDirectionalShadows=x,S.numPointShadows=C,S.numSpotShadows=A,S.numSpotMaps=w,S.numLightProbes=D,i.version=Wx++)}function c(h,u){let d=0,f=0,g=0,_=0,p=0;const m=u.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){const x=h[y];if(x.isDirectionalLight){const C=i.directional[d];C.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),d++}else if(x.isSpotLight){const C=i.spot[g];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),g++}else if(x.isRectAreaLight){const C=i.rectArea[_];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(m),a.identity(),o.copy(x.matrixWorld),o.premultiply(m),a.extractRotation(o),C.halfWidth.set(x.width*.5,0,0),C.halfHeight.set(0,x.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){const C=i.point[f];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const C=i.hemi[p];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:i}}function xu(s,t){const e=new Xx(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qx(s,t){let e=new WeakMap;function n(r,o=0){const a=e.get(r);let l;return a===void 0?(l=new xu(s,t),e.set(r,[l])):o>=a.length?(l=new xu(s,t),a.push(l)):l=a[o],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class Yx extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jx extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`;function Jx(s,t,e){let n=new Lc;const i=new pt,r=new pt,o=new Me,a=new Yx({depthPacking:Pm}),l=new jx,c={},h=e.maxTextureSize,u={[pi]:rn,[rn]:pi,[Jn]:Jn},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Kx,fragmentShader:Zx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ze;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Dt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hd;let m=this.type;this.render=function(A,w,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const D=s.getRenderTarget(),M=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),W=s.state;W.setBlending(ji),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const Q=m!==Ti&&this.type===Ti,N=m===Ti&&this.type!==Ti;for(let V=0,H=A.length;V<H;V++){const z=A[V],$=z.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);const Y=$.getFrameExtents();if(i.multiply(Y),r.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,$.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,$.mapSize.y=r.y)),$.map===null||Q===!0||N===!0){const ct=this.type!==Ti?{minFilter:Le,magFilter:Le}:{};$.map!==null&&$.map.dispose(),$.map=new Ci(i.x,i.y,ct),$.map.texture.name=z.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();const U=$.getViewportCount();for(let ct=0;ct<U;ct++){const St=$.getViewport(ct);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),W.viewport(o),$.updateMatrices(z,ct),n=$.getFrustum(),x(w,I,$.camera,z,this.type)}$.isPointLightShadow!==!0&&this.type===Ti&&y($,I),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(D,M,S)};function y(A,w){const I=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ci(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(w,null,I,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(w,null,I,f,_,null)}function v(A,w,I,D){let M=null;const S=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)M=S;else if(M=I.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const W=M.uuid,Q=w.uuid;let N=c[W];N===void 0&&(N={},c[W]=N);let V=N[Q];V===void 0&&(V=M.clone(),N[Q]=V,w.addEventListener("dispose",C)),M=V}if(M.visible=w.visible,M.wireframe=w.wireframe,D===Ti?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const W=s.properties.get(M);W.light=I}return M}function x(A,w,I,D,M){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Ti)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const Q=t.update(A),N=A.material;if(Array.isArray(N)){const V=Q.groups;for(let H=0,z=V.length;H<z;H++){const $=V[H],Y=N[$.materialIndex];if(Y&&Y.visible){const U=v(A,Y,D,M);A.onBeforeShadow(s,A,w,I,Q,U,$),s.renderBufferDirect(I,null,Q,U,A,$),A.onAfterShadow(s,A,w,I,Q,U,$)}}}else if(N.visible){const V=v(A,N,D,M);A.onBeforeShadow(s,A,w,I,Q,V,null),s.renderBufferDirect(I,null,Q,V,A,null),A.onAfterShadow(s,A,w,I,Q,V,null)}}const W=A.children;for(let Q=0,N=W.length;Q<N;Q++)x(W[Q],w,I,D,M)}function C(A){A.target.removeEventListener("dispose",C);for(const I in c){const D=c[I],M=A.target.uuid;M in D&&(D[M].dispose(),delete D[M])}}}function Qx(s,t,e){const n=e.isWebGL2;function i(){let O=!1;const Et=new Me;let j=null;const gt=new Me(0,0,0,0);return{setMask:function(At){j!==At&&!O&&(s.colorMask(At,At,At,At),j=At)},setLocked:function(At){O=At},setClear:function(At,se,pe,He,vn){vn===!0&&(At*=He,se*=He,pe*=He),Et.set(At,se,pe,He),gt.equals(Et)===!1&&(s.clearColor(At,se,pe,He),gt.copy(Et))},reset:function(){O=!1,j=null,gt.set(-1,0,0,0)}}}function r(){let O=!1,Et=null,j=null,gt=null;return{setTest:function(At){At?et(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(At){Et!==At&&!O&&(s.depthMask(At),Et=At)},setFunc:function(At){if(j!==At){switch(At){case em:s.depthFunc(s.NEVER);break;case nm:s.depthFunc(s.ALWAYS);break;case im:s.depthFunc(s.LESS);break;case ra:s.depthFunc(s.LEQUAL);break;case sm:s.depthFunc(s.EQUAL);break;case rm:s.depthFunc(s.GEQUAL);break;case om:s.depthFunc(s.GREATER);break;case am:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=At}},setLocked:function(At){O=At},setClear:function(At){gt!==At&&(s.clearDepth(At),gt=At)},reset:function(){O=!1,Et=null,j=null,gt=null}}}function o(){let O=!1,Et=null,j=null,gt=null,At=null,se=null,pe=null,He=null,vn=null;return{setTest:function(_e){O||(_e?et(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(_e){Et!==_e&&!O&&(s.stencilMask(_e),Et=_e)},setFunc:function(_e,Be,Ln){(j!==_e||gt!==Be||At!==Ln)&&(s.stencilFunc(_e,Be,Ln),j=_e,gt=Be,At=Ln)},setOp:function(_e,Be,Ln){(se!==_e||pe!==Be||He!==Ln)&&(s.stencilOp(_e,Be,Ln),se=_e,pe=Be,He=Ln)},setLocked:function(_e){O=_e},setClear:function(_e){vn!==_e&&(s.clearStencil(_e),vn=_e)},reset:function(){O=!1,Et=null,j=null,gt=null,At=null,se=null,pe=null,He=null,vn=null}}}const a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap;let d={},f={},g=new WeakMap,_=[],p=null,m=!1,y=null,v=null,x=null,C=null,A=null,w=null,I=null,D=new Wt(0,0,0),M=0,S=!1,W=null,Q=null,N=null,V=null,H=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Y=0;const U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(U)[1]),$=Y>=1):U.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),$=Y>=2);let ct=null,St={};const Ht=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),X=new Me().fromArray(Ht),ot=new Me().fromArray(J);function at(O,Et,j,gt){const At=new Uint8Array(4),se=s.createTexture();s.bindTexture(O,se),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let pe=0;pe<j;pe++)n&&(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)?s.texImage3D(Et,0,s.RGBA,1,1,gt,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(Et+pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return se}const yt={};yt[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(yt[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),et(s.DEPTH_TEST),l.setFunc(ra),Tt(!1),Ct(th),et(s.CULL_FACE),st(ji);function et(O){d[O]!==!0&&(s.enable(O),d[O]=!0)}function Gt(O){d[O]!==!1&&(s.disable(O),d[O]=!1)}function Lt(O,Et){return f[O]!==Et?(s.bindFramebuffer(O,Et),f[O]=Et,n&&(O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Et),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Et)),!0):!1}function P(O,Et){let j=_,gt=!1;if(O){j=g.get(Et),j===void 0&&(j=[],g.set(Et,j));const At=O.textures;if(j.length!==At.length||j[0]!==s.COLOR_ATTACHMENT0){for(let se=0,pe=At.length;se<pe;se++)j[se]=s.COLOR_ATTACHMENT0+se;j.length=At.length,gt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,gt=!0);if(gt)if(e.isWebGL2)s.drawBuffers(j);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(j);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ft(O){return p!==O?(s.useProgram(O),p=O,!0):!1}const nt={[Ms]:s.FUNC_ADD,[zp]:s.FUNC_SUBTRACT,[Hp]:s.FUNC_REVERSE_SUBTRACT};if(n)nt[ih]=s.MIN,nt[sh]=s.MAX;else{const O=t.get("EXT_blend_minmax");O!==null&&(nt[ih]=O.MIN_EXT,nt[sh]=O.MAX_EXT)}const mt={[Gp]:s.ZERO,[Vp]:s.ONE,[Wp]:s.SRC_COLOR,[Xl]:s.SRC_ALPHA,[Kp]:s.SRC_ALPHA_SATURATE,[Yp]:s.DST_COLOR,[Xp]:s.DST_ALPHA,[$p]:s.ONE_MINUS_SRC_COLOR,[ql]:s.ONE_MINUS_SRC_ALPHA,[jp]:s.ONE_MINUS_DST_COLOR,[qp]:s.ONE_MINUS_DST_ALPHA,[Zp]:s.CONSTANT_COLOR,[Jp]:s.ONE_MINUS_CONSTANT_COLOR,[Qp]:s.CONSTANT_ALPHA,[tm]:s.ONE_MINUS_CONSTANT_ALPHA};function st(O,Et,j,gt,At,se,pe,He,vn,_e){if(O===ji){m===!0&&(Gt(s.BLEND),m=!1);return}if(m===!1&&(et(s.BLEND),m=!0),O!==kp){if(O!==y||_e!==S){if((v!==Ms||A!==Ms)&&(s.blendEquation(s.FUNC_ADD),v=Ms,A=Ms),_e)switch(O){case lr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $l:s.blendFunc(s.ONE,s.ONE);break;case eh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $l:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case eh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,C=null,w=null,I=null,D.set(0,0,0),M=0,y=O,S=_e}return}At=At||Et,se=se||j,pe=pe||gt,(Et!==v||At!==A)&&(s.blendEquationSeparate(nt[Et],nt[At]),v=Et,A=At),(j!==x||gt!==C||se!==w||pe!==I)&&(s.blendFuncSeparate(mt[j],mt[gt],mt[se],mt[pe]),x=j,C=gt,w=se,I=pe),(He.equals(D)===!1||vn!==M)&&(s.blendColor(He.r,He.g,He.b,vn),D.copy(He),M=vn),y=O,S=!1}function bt(O,Et){O.side===Jn?Gt(s.CULL_FACE):et(s.CULL_FACE);let j=O.side===rn;Et&&(j=!j),Tt(j),O.blending===lr&&O.transparent===!1?st(ji):st(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),a.setMask(O.colorWrite);const gt=O.stencilWrite;c.setTest(gt),gt&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),L(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(O){W!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),W=O)}function Ct(O){O!==Fp?(et(s.CULL_FACE),O!==Q&&(O===th?s.cullFace(s.BACK):O===Op?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),Q=O}function Qt(O){O!==N&&($&&s.lineWidth(O),N=O)}function L(O,Et,j){O?(et(s.POLYGON_OFFSET_FILL),(V!==Et||H!==j)&&(s.polygonOffset(Et,j),V=Et,H=j)):Gt(s.POLYGON_OFFSET_FILL)}function b(O){O?et(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function tt(O){O===void 0&&(O=s.TEXTURE0+z-1),ct!==O&&(s.activeTexture(O),ct=O)}function it(O,Et,j){j===void 0&&(ct===null?j=s.TEXTURE0+z-1:j=ct);let gt=St[j];gt===void 0&&(gt={type:void 0,texture:void 0},St[j]=gt),(gt.type!==O||gt.texture!==Et)&&(ct!==j&&(s.activeTexture(j),ct=j),s.bindTexture(O,Et||yt[O]),gt.type=O,gt.texture=Et)}function dt(){const O=St[ct];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function lt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function jt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Vt(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(O){X.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),X.copy(O))}function Ft(O){ot.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ot.copy(O))}function re(O,Et){let j=u.get(Et);j===void 0&&(j=new WeakMap,u.set(Et,j));let gt=j.get(O);gt===void 0&&(gt=s.getUniformBlockIndex(Et,O.name),j.set(O,gt))}function Bt(O,Et){const gt=u.get(Et).get(O);h.get(Et)!==gt&&(s.uniformBlockBinding(Et,gt,O.__bindingPointIndex),h.set(Et,gt))}function ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},ct=null,St={},f={},g=new WeakMap,_=[],p=null,m=!1,y=null,v=null,x=null,C=null,A=null,w=null,I=null,D=new Wt(0,0,0),M=0,S=!1,W=null,Q=null,N=null,V=null,H=null,X.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:et,disable:Gt,bindFramebuffer:Lt,drawBuffers:P,useProgram:ft,setBlending:st,setMaterial:bt,setFlipSided:Tt,setCullFace:Ct,setLineWidth:Qt,setPolygonOffset:L,setScissorTest:b,activeTexture:tt,bindTexture:it,unbindTexture:dt,compressedTexImage2D:lt,compressedTexImage3D:jt,texImage2D:ne,texImage3D:kt,updateUBOMapping:re,uniformBlockBinding:Bt,texStorage2D:_t,texStorage3D:Pe,texSubImage2D:Vt,texSubImage3D:vt,compressedTexSubImage2D:ht,compressedTexSubImage3D:Xt,scissor:Ut,viewport:Ft,reset:ye}}function ty(s,t,e,n,i,r,o){const a=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pt,u=new WeakMap;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,b){return g?new OffscreenCanvas(L,b):eo("canvas")}function p(L,b,tt,it){let dt=1;const lt=Qt(L);if((lt.width>it||lt.height>it)&&(dt=it/Math.max(lt.width,lt.height)),dt<1||b===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const jt=b?da:Math.floor,Vt=jt(dt*lt.width),vt=jt(dt*lt.height);d===void 0&&(d=_(Vt,vt));const ht=tt?_(Vt,vt):d;return ht.width=Vt,ht.height=vt,ht.getContext("2d").drawImage(L,0,0,Vt,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Vt+"x"+vt+")."),ht}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),L;return L}function m(L){const b=Qt(L);return tc(b.width)&&tc(b.height)}function y(L){return a?!1:L.wrapS!==Gn||L.wrapT!==Gn||L.minFilter!==Le&&L.minFilter!==en}function v(L,b){return L.generateMipmaps&&b&&L.minFilter!==Le&&L.minFilter!==en}function x(L){s.generateMipmap(L)}function C(L,b,tt,it,dt=!1){if(a===!1)return b;if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let lt=b;if(b===s.RED&&(tt===s.FLOAT&&(lt=s.R32F),tt===s.HALF_FLOAT&&(lt=s.R16F),tt===s.UNSIGNED_BYTE&&(lt=s.R8)),b===s.RED_INTEGER&&(tt===s.UNSIGNED_BYTE&&(lt=s.R8UI),tt===s.UNSIGNED_SHORT&&(lt=s.R16UI),tt===s.UNSIGNED_INT&&(lt=s.R32UI),tt===s.BYTE&&(lt=s.R8I),tt===s.SHORT&&(lt=s.R16I),tt===s.INT&&(lt=s.R32I)),b===s.RG&&(tt===s.FLOAT&&(lt=s.RG32F),tt===s.HALF_FLOAT&&(lt=s.RG16F),tt===s.UNSIGNED_BYTE&&(lt=s.RG8)),b===s.RG_INTEGER&&(tt===s.UNSIGNED_BYTE&&(lt=s.RG8UI),tt===s.UNSIGNED_SHORT&&(lt=s.RG16UI),tt===s.UNSIGNED_INT&&(lt=s.RG32UI),tt===s.BYTE&&(lt=s.RG8I),tt===s.SHORT&&(lt=s.RG16I),tt===s.INT&&(lt=s.RG32I)),b===s.RGBA){const jt=dt?la:fe.getTransfer(it);tt===s.FLOAT&&(lt=s.RGBA32F),tt===s.HALF_FLOAT&&(lt=s.RGBA16F),tt===s.UNSIGNED_BYTE&&(lt=jt===Ae?s.SRGB8_ALPHA8:s.RGBA8),tt===s.UNSIGNED_SHORT_4_4_4_4&&(lt=s.RGBA4),tt===s.UNSIGNED_SHORT_5_5_5_1&&(lt=s.RGB5_A1)}return(lt===s.R16F||lt===s.R32F||lt===s.RG16F||lt===s.RG32F||lt===s.RGBA16F||lt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function A(L,b,tt){return v(L,tt)===!0||L.isFramebufferTexture&&L.minFilter!==Le&&L.minFilter!==en?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function w(L){return L===Le||L===Kl||L===tr?s.NEAREST:s.LINEAR}function I(L){const b=L.target;b.removeEventListener("dispose",I),M(b),b.isVideoTexture&&u.delete(b)}function D(L){const b=L.target;b.removeEventListener("dispose",D),W(b)}function M(L){const b=n.get(L);if(b.__webglInit===void 0)return;const tt=L.source,it=f.get(tt);if(it){const dt=it[b.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&S(L),Object.keys(it).length===0&&f.delete(tt)}n.remove(L)}function S(L){const b=n.get(L);s.deleteTexture(b.__webglTexture);const tt=L.source,it=f.get(tt);delete it[b.__cacheKey],o.memory.textures--}function W(L){const b=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let dt=0;dt<b.__webglFramebuffer[it].length;dt++)s.deleteFramebuffer(b.__webglFramebuffer[it][dt]);else s.deleteFramebuffer(b.__webglFramebuffer[it]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)s.deleteFramebuffer(b.__webglFramebuffer[it]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let it=0;it<b.__webglColorRenderbuffer.length;it++)b.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[it]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const tt=L.textures;for(let it=0,dt=tt.length;it<dt;it++){const lt=n.get(tt[it]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(tt[it])}n.remove(L)}let Q=0;function N(){Q=0}function V(){const L=Q;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),Q+=1,L}function H(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function z(L,b){const tt=n.get(L);if(L.isVideoTexture&&Tt(L),L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){const it=L.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(tt,L,b);return}}e.bindTexture(s.TEXTURE_2D,tt.__webglTexture,s.TEXTURE0+b)}function $(L,b){const tt=n.get(L);if(L.version>0&&tt.__version!==L.version){ot(tt,L,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,tt.__webglTexture,s.TEXTURE0+b)}function Y(L,b){const tt=n.get(L);if(L.version>0&&tt.__version!==L.version){ot(tt,L,b);return}e.bindTexture(s.TEXTURE_3D,tt.__webglTexture,s.TEXTURE0+b)}function U(L,b){const tt=n.get(L);if(L.version>0&&tt.__version!==L.version){at(tt,L,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture,s.TEXTURE0+b)}const ct={[Cs]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[oa]:s.MIRRORED_REPEAT},St={[Le]:s.NEAREST,[Kl]:s.NEAREST_MIPMAP_NEAREST,[tr]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[Jo]:s.LINEAR_MIPMAP_NEAREST,[di]:s.LINEAR_MIPMAP_LINEAR},Ht={[Nm]:s.NEVER,[km]:s.ALWAYS,[Dm]:s.LESS,[Qd]:s.LEQUAL,[Um]:s.EQUAL,[Bm]:s.GEQUAL,[Fm]:s.GREATER,[Om]:s.NOTEQUAL};function J(L,b,tt){if(b.type===Qn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===en||b.magFilter===Jo||b.magFilter===tr||b.magFilter===di||b.minFilter===en||b.minFilter===Jo||b.minFilter===tr||b.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),tt?(s.texParameteri(L,s.TEXTURE_WRAP_S,ct[b.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ct[b.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ct[b.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,St[b.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,St[b.minFilter])):(s.texParameteri(L,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(L,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(b.wrapS!==Gn||b.wrapT!==Gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(L,s.TEXTURE_MAG_FILTER,w(b.magFilter)),s.texParameteri(L,s.TEXTURE_MIN_FILTER,w(b.minFilter)),b.minFilter!==Le&&b.minFilter!==en&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Ht[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Le||b.minFilter!==tr&&b.minFilter!==di||b.type===Qn&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===Qr&&t.has("OES_texture_half_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function X(L,b){let tt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",I));const it=b.source;let dt=f.get(it);dt===void 0&&(dt={},f.set(it,dt));const lt=H(b);if(lt!==L.__cacheKey){dt[lt]===void 0&&(dt[lt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),dt[lt].usedTimes++;const jt=dt[L.__cacheKey];jt!==void 0&&(dt[L.__cacheKey].usedTimes--,jt.usedTimes===0&&S(b)),L.__cacheKey=lt,L.__webglTexture=dt[lt].texture}return tt}function ot(L,b,tt){let it=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=s.TEXTURE_3D);const dt=X(L,b),lt=b.source;e.bindTexture(it,L.__webglTexture,s.TEXTURE0+tt);const jt=n.get(lt);if(lt.version!==jt.__version||dt===!0){e.activeTexture(s.TEXTURE0+tt);const Vt=fe.getPrimaries(fe.workingColorSpace),vt=b.colorSpace===Xi?null:fe.getPrimaries(b.colorSpace),ht=b.colorSpace===Xi||Vt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Xt=y(b)&&m(b.image)===!1;let _t=p(b.image,Xt,!1,i.maxTextureSize);_t=Ct(b,_t);const Pe=m(_t)||a,ne=r.convert(b.format,b.colorSpace);let kt=r.convert(b.type),Ut=C(b.internalFormat,ne,kt,b.colorSpace,b.isVideoTexture);J(it,b,Pe);let Ft;const re=b.mipmaps,Bt=a&&b.isVideoTexture!==!0&&Ut!==Zd,ye=jt.__version===void 0||dt===!0,O=lt.dataReady,Et=A(b,_t,Pe);if(b.isDepthTexture)Ut=s.DEPTH_COMPONENT,a?b.type===Qn?Ut=s.DEPTH_COMPONENT32F:b.type===qi?Ut=s.DEPTH_COMPONENT24:b.type===ws?Ut=s.DEPTH24_STENCIL8:Ut=s.DEPTH_COMPONENT16:b.type===Qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===As&&Ut===s.DEPTH_COMPONENT&&b.type!==bc&&b.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=qi,kt=r.convert(b.type)),b.format===pr&&Ut===s.DEPTH_COMPONENT&&(Ut=s.DEPTH_STENCIL,b.type!==ws&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=ws,kt=r.convert(b.type))),ye&&(Bt?e.texStorage2D(s.TEXTURE_2D,1,Ut,_t.width,_t.height):e.texImage2D(s.TEXTURE_2D,0,Ut,_t.width,_t.height,0,ne,kt,null));else if(b.isDataTexture)if(re.length>0&&Pe){Bt&&ye&&e.texStorage2D(s.TEXTURE_2D,Et,Ut,re[0].width,re[0].height);for(let j=0,gt=re.length;j<gt;j++)Ft=re[j],Bt?O&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Ft.width,Ft.height,ne,kt,Ft.data):e.texImage2D(s.TEXTURE_2D,j,Ut,Ft.width,Ft.height,0,ne,kt,Ft.data);b.generateMipmaps=!1}else Bt?(ye&&e.texStorage2D(s.TEXTURE_2D,Et,Ut,_t.width,_t.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t.width,_t.height,ne,kt,_t.data)):e.texImage2D(s.TEXTURE_2D,0,Ut,_t.width,_t.height,0,ne,kt,_t.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&ye&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,Ut,re[0].width,re[0].height,_t.depth);for(let j=0,gt=re.length;j<gt;j++)Ft=re[j],b.format!==wn?ne!==null?Bt?O&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Ft.width,Ft.height,_t.depth,ne,Ft.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Ut,Ft.width,Ft.height,_t.depth,0,Ft.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Ft.width,Ft.height,_t.depth,ne,kt,Ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,Ut,Ft.width,Ft.height,_t.depth,0,ne,kt,Ft.data)}else{Bt&&ye&&e.texStorage2D(s.TEXTURE_2D,Et,Ut,re[0].width,re[0].height);for(let j=0,gt=re.length;j<gt;j++)Ft=re[j],b.format!==wn?ne!==null?Bt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,Ft.width,Ft.height,ne,Ft.data):e.compressedTexImage2D(s.TEXTURE_2D,j,Ut,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?O&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Ft.width,Ft.height,ne,kt,Ft.data):e.texImage2D(s.TEXTURE_2D,j,Ut,Ft.width,Ft.height,0,ne,kt,Ft.data)}else if(b.isDataArrayTexture)Bt?(ye&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,Ut,_t.width,_t.height,_t.depth),O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,ne,kt,_t.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,_t.width,_t.height,_t.depth,0,ne,kt,_t.data);else if(b.isData3DTexture)Bt?(ye&&e.texStorage3D(s.TEXTURE_3D,Et,Ut,_t.width,_t.height,_t.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,ne,kt,_t.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,_t.width,_t.height,_t.depth,0,ne,kt,_t.data);else if(b.isFramebufferTexture){if(ye)if(Bt)e.texStorage2D(s.TEXTURE_2D,Et,Ut,_t.width,_t.height);else{let j=_t.width,gt=_t.height;for(let At=0;At<Et;At++)e.texImage2D(s.TEXTURE_2D,At,Ut,j,gt,0,ne,kt,null),j>>=1,gt>>=1}}else if(re.length>0&&Pe){if(Bt&&ye){const j=Qt(re[0]);e.texStorage2D(s.TEXTURE_2D,Et,Ut,j.width,j.height)}for(let j=0,gt=re.length;j<gt;j++)Ft=re[j],Bt?O&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,ne,kt,Ft):e.texImage2D(s.TEXTURE_2D,j,Ut,ne,kt,Ft);b.generateMipmaps=!1}else if(Bt){if(ye){const j=Qt(_t);e.texStorage2D(s.TEXTURE_2D,Et,Ut,j.width,j.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ne,kt,_t)}else e.texImage2D(s.TEXTURE_2D,0,Ut,ne,kt,_t);v(b,Pe)&&x(it),jt.__version=lt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function at(L,b,tt){if(b.image.length!==6)return;const it=X(L,b),dt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+tt);const lt=n.get(dt);if(dt.version!==lt.__version||it===!0){e.activeTexture(s.TEXTURE0+tt);const jt=fe.getPrimaries(fe.workingColorSpace),Vt=b.colorSpace===Xi?null:fe.getPrimaries(b.colorSpace),vt=b.colorSpace===Xi||jt===Vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const ht=b.isCompressedTexture||b.image[0].isCompressedTexture,Xt=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let j=0;j<6;j++)!ht&&!Xt?_t[j]=p(b.image[j],!1,!0,i.maxCubemapSize):_t[j]=Xt?b.image[j].image:b.image[j],_t[j]=Ct(b,_t[j]);const Pe=_t[0],ne=m(Pe)||a,kt=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type),Ft=C(b.internalFormat,kt,Ut,b.colorSpace),re=a&&b.isVideoTexture!==!0,Bt=lt.__version===void 0||it===!0,ye=dt.dataReady;let O=A(b,Pe,ne);J(s.TEXTURE_CUBE_MAP,b,ne);let Et;if(ht){re&&Bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,O,Ft,Pe.width,Pe.height);for(let j=0;j<6;j++){Et=_t[j].mipmaps;for(let gt=0;gt<Et.length;gt++){const At=Et[gt];b.format!==wn?kt!==null?re?ye&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,At.width,At.height,kt,At.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,Ft,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?ye&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,0,0,At.width,At.height,kt,Ut,At.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt,Ft,At.width,At.height,0,kt,Ut,At.data)}}}else{if(Et=b.mipmaps,re&&Bt){Et.length>0&&O++;const j=Qt(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,O,Ft,j.width,j.height)}for(let j=0;j<6;j++)if(Xt){re?ye&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,_t[j].width,_t[j].height,kt,Ut,_t[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ft,_t[j].width,_t[j].height,0,kt,Ut,_t[j].data);for(let gt=0;gt<Et.length;gt++){const se=Et[gt].image[j].image;re?ye&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,se.width,se.height,kt,Ut,se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,Ft,se.width,se.height,0,kt,Ut,se.data)}}else{re?ye&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,kt,Ut,_t[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ft,kt,Ut,_t[j]);for(let gt=0;gt<Et.length;gt++){const At=Et[gt];re?ye&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,0,0,kt,Ut,At.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,gt+1,Ft,kt,Ut,At.image[j])}}}v(b,ne)&&x(s.TEXTURE_CUBE_MAP),lt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function yt(L,b,tt,it,dt,lt){const jt=r.convert(tt.format,tt.colorSpace),Vt=r.convert(tt.type),vt=C(tt.internalFormat,jt,Vt,tt.colorSpace);if(!n.get(b).__hasExternalTextures){const Xt=Math.max(1,b.width>>lt),_t=Math.max(1,b.height>>lt);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,lt,vt,Xt,_t,b.depth,0,jt,Vt,null):e.texImage2D(dt,lt,vt,Xt,_t,0,jt,Vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),bt(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,dt,n.get(tt).__webglTexture,0,st(b)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,dt,n.get(tt).__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function et(L,b,tt){if(s.bindRenderbuffer(s.RENDERBUFFER,L),b.depthBuffer&&!b.stencilBuffer){let it=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(tt||bt(b)){const dt=b.depthTexture;dt&&dt.isDepthTexture&&(dt.type===Qn?it=s.DEPTH_COMPONENT32F:dt.type===qi&&(it=s.DEPTH_COMPONENT24));const lt=st(b);bt(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,it,b.width,b.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,it,b.width,b.height)}else s.renderbufferStorage(s.RENDERBUFFER,it,b.width,b.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,L)}else if(b.depthBuffer&&b.stencilBuffer){const it=st(b);tt&&bt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,b.width,b.height):bt(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,L)}else{const it=b.textures;for(let dt=0;dt<it.length;dt++){const lt=it[dt],jt=r.convert(lt.format,lt.colorSpace),Vt=r.convert(lt.type),vt=C(lt.internalFormat,jt,Vt,lt.colorSpace),ht=st(b);tt&&bt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,vt,b.width,b.height):bt(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,vt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,vt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Gt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const it=n.get(b.depthTexture).__webglTexture,dt=st(b);if(b.depthTexture.format===As)bt(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(b.depthTexture.format===pr)bt(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Lt(L){const b=n.get(L),tt=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");Gt(b.__webglFramebuffer,L)}else if(tt){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]=s.createRenderbuffer(),et(b.__webglDepthbuffer[it],L,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=s.createRenderbuffer(),et(b.__webglDepthbuffer,L,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function P(L,b,tt){const it=n.get(L);b!==void 0&&yt(it.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),tt!==void 0&&Lt(L)}function ft(L){const b=L.texture,tt=n.get(L),it=n.get(b);L.addEventListener("dispose",D);const dt=L.textures,lt=L.isWebGLCubeRenderTarget===!0,jt=dt.length>1,Vt=m(L)||a;if(jt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=b.version,o.memory.textures++),lt){tt.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(a&&b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer[vt]=[];for(let ht=0;ht<b.mipmaps.length;ht++)tt.__webglFramebuffer[vt][ht]=s.createFramebuffer()}else tt.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)tt.__webglFramebuffer[vt]=s.createFramebuffer()}else tt.__webglFramebuffer=s.createFramebuffer();if(jt)if(i.drawBuffers)for(let vt=0,ht=dt.length;vt<ht;vt++){const Xt=n.get(dt[vt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&bt(L)===!1){tt.__webglMultisampledFramebuffer=s.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let vt=0;vt<dt.length;vt++){const ht=dt[vt];tt.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,tt.__webglColorRenderbuffer[vt]);const Xt=r.convert(ht.format,ht.colorSpace),_t=r.convert(ht.type),Pe=C(ht.internalFormat,Xt,_t,ht.colorSpace,L.isXRRenderTarget===!0),ne=st(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,Pe,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,tt.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(tt.__webglDepthRenderbuffer=s.createRenderbuffer(),et(tt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),J(s.TEXTURE_CUBE_MAP,b,Vt);for(let vt=0;vt<6;vt++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)yt(tt.__webglFramebuffer[vt][ht],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ht);else yt(tt.__webglFramebuffer[vt],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);v(b,Vt)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(jt){for(let vt=0,ht=dt.length;vt<ht;vt++){const Xt=dt[vt],_t=n.get(Xt);e.bindTexture(s.TEXTURE_2D,_t.__webglTexture),J(s.TEXTURE_2D,Xt,Vt),yt(tt.__webglFramebuffer,L,Xt,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,0),v(Xt,Vt)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?vt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(vt,it.__webglTexture),J(vt,b,Vt),a&&b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)yt(tt.__webglFramebuffer[ht],L,b,s.COLOR_ATTACHMENT0,vt,ht);else yt(tt.__webglFramebuffer,L,b,s.COLOR_ATTACHMENT0,vt,0);v(b,Vt)&&x(vt),e.unbindTexture()}L.depthBuffer&&Lt(L)}function nt(L){const b=m(L)||a,tt=L.textures;for(let it=0,dt=tt.length;it<dt;it++){const lt=tt[it];if(v(lt,b)){const jt=L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Vt=n.get(lt).__webglTexture;e.bindTexture(jt,Vt),x(jt),e.unbindTexture()}}}function mt(L){if(a&&L.samples>0&&bt(L)===!1){const b=L.textures,tt=L.width,it=L.height;let dt=s.COLOR_BUFFER_BIT;const lt=[],jt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Vt=n.get(L),vt=b.length>1;if(vt)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){lt.push(s.COLOR_ATTACHMENT0+ht),L.depthBuffer&&lt.push(jt);const Xt=Vt.__ignoreDepthValues!==void 0?Vt.__ignoreDepthValues:!1;if(Xt===!1&&(L.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),vt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Vt.__webglColorRenderbuffer[ht]),Xt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[jt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[jt])),vt){const _t=n.get(b[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_t,0)}s.blitFramebuffer(0,0,tt,it,0,0,tt,it,dt,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,Vt.__webglColorRenderbuffer[ht]);const Xt=n.get(b[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}}function st(L){return Math.min(i.maxSamples,L.samples)}function bt(L){const b=n.get(L);return a&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Tt(L){const b=o.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function Ct(L,b){const tt=L.colorSpace,it=L.format,dt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Ql||tt!==on&&tt!==Xi&&(fe.getTransfer(tt)===Ae?a===!1?t.has("EXT_sRGB")===!0&&it===wn?(L.format=Ql,L.minFilter=en,L.generateMipmaps=!1):b=nf.sRGBToLinear(b):(it!==wn||dt!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),b}function Qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=$,this.setTexture3D=Y,this.setTextureCube=U,this.rebindTextures=P,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=bt}function ey(s,t,e){const n=e.isWebGL2;function i(r,o=Xi){let a;const l=fe.getTransfer(o);if(r===Zi)return s.UNSIGNED_BYTE;if(r===$d)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Xd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===vm)return s.BYTE;if(r===xm)return s.SHORT;if(r===bc)return s.UNSIGNED_SHORT;if(r===Wd)return s.INT;if(r===qi)return s.UNSIGNED_INT;if(r===Qn)return s.FLOAT;if(r===Qr)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===ym)return s.ALPHA;if(r===wn)return s.RGBA;if(r===Mm)return s.LUMINANCE;if(r===bm)return s.LUMINANCE_ALPHA;if(r===As)return s.DEPTH_COMPONENT;if(r===pr)return s.DEPTH_STENCIL;if(r===Ql)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===qd)return s.RED;if(r===Yd)return s.RED_INTEGER;if(r===Sm)return s.RG;if(r===jd)return s.RG_INTEGER;if(r===Kd)return s.RGBA_INTEGER;if(r===Oa||r===Ba||r===ka||r===za)if(l===Ae)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Oa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Oa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ba)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ka)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===za)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===oh||r===ah||r===lh||r===ch)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===oh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ah)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ch)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Zd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===hh||r===uh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===hh)return l===Ae?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===uh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===dh||r===fh||r===ph||r===mh||r===gh||r===_h||r===vh||r===xh||r===yh||r===Mh||r===bh||r===Sh||r===Eh||r===Th)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===dh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===fh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ph)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===mh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_h)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Mh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Sh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Eh)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Th)return l===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ha||r===wh||r===Ah)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Ha)return l===Ae?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ah)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Em||r===Rh||r===Ch||r===Lh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ha)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Rh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ch)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ws?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class ny extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Un extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iy={type:"move"};class fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(iy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`;class oy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Xe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){const n=e.cameras[0].viewport,i=new ii({extensions:{fragDepth:!0},vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Dt(new An(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}}class ay extends Ds{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new oy,p=e.getContextAttributes();let m=null,y=null;const v=[],x=[],C=new pt;let A=null;const w=new _n;w.layers.enable(1),w.viewport=new Me;const I=new _n;I.layers.enable(2),I.viewport=new Me;const D=[w,I],M=new ny;M.layers.enable(1),M.layers.enable(2);let S=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let X=v[J];return X===void 0&&(X=new fl,v[J]=X),X.getTargetRaySpace()},this.getControllerGrip=function(J){let X=v[J];return X===void 0&&(X=new fl,v[J]=X),X.getGripSpace()},this.getHand=function(J){let X=v[J];return X===void 0&&(X=new fl,v[J]=X),X.getHandSpace()};function Q(J){const X=x.indexOf(J.inputSource);if(X===-1)return;const ot=v[X];ot!==void 0&&(ot.update(J.inputSource,J.frame,c||o),ot.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){i.removeEventListener("select",Q),i.removeEventListener("selectstart",Q),i.removeEventListener("selectend",Q),i.removeEventListener("squeeze",Q),i.removeEventListener("squeezestart",Q),i.removeEventListener("squeezeend",Q),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",V);for(let J=0;J<v.length;J++){const X=x[J];X!==null&&(x[J]=null,v[J].disconnect(X))}S=null,W=null,_.reset(),t.setRenderTarget(m),f=null,d=null,u=null,i=null,y=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",Q),i.addEventListener("selectstart",Q),i.addEventListener("selectend",Q),i.addEventListener("squeeze",Q),i.addEventListener("squeezestart",Q),i.addEventListener("squeezeend",Q),i.addEventListener("end",N),i.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const X={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,X),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ci(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Zi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let X=null,ot=null,at=null;p.depth&&(at=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=p.stencil?pr:As,ot=p.stencil?ws:qi);const yt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(yt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ci(d.textureWidth,d.textureHeight,{format:wn,type:Zi,depthTexture:new uf(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});const et=t.properties.get(y);et.__ignoreDepthValues=d.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ht.setContext(i),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function V(J){for(let X=0;X<J.removed.length;X++){const ot=J.removed[X],at=x.indexOf(ot);at>=0&&(x[at]=null,v[at].disconnect(ot))}for(let X=0;X<J.added.length;X++){const ot=J.added[X];let at=x.indexOf(ot);if(at===-1){for(let et=0;et<v.length;et++)if(et>=x.length){x.push(ot),at=et;break}else if(x[et]===null){x[et]=ot,at=et;break}if(at===-1)break}const yt=v[at];yt&&yt.connect(ot)}}const H=new E,z=new E;function $(J,X,ot){H.setFromMatrixPosition(X.matrixWorld),z.setFromMatrixPosition(ot.matrixWorld);const at=H.distanceTo(z),yt=X.projectionMatrix.elements,et=ot.projectionMatrix.elements,Gt=yt[14]/(yt[10]-1),Lt=yt[14]/(yt[10]+1),P=(yt[9]+1)/yt[5],ft=(yt[9]-1)/yt[5],nt=(yt[8]-1)/yt[0],mt=(et[8]+1)/et[0],st=Gt*nt,bt=Gt*mt,Tt=at/(-nt+mt),Ct=Tt*-nt;X.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ct),J.translateZ(Tt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();const Qt=Gt+Tt,L=Lt+Tt,b=st-Ct,tt=bt+(at-Ct),it=P*Lt/L*Qt,dt=ft*Lt/L*Qt;J.projectionMatrix.makePerspective(b,tt,it,dt,Qt,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function Y(J,X){X===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(X.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;_.texture!==null&&(J.near=_.depthNear,J.far=_.depthFar),M.near=I.near=w.near=J.near,M.far=I.far=w.far=J.far,(S!==M.near||W!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,W=M.far,w.near=S,w.far=W,I.near=S,I.far=W,w.updateProjectionMatrix(),I.updateProjectionMatrix(),J.updateProjectionMatrix());const X=J.parent,ot=M.cameras;Y(M,X);for(let at=0;at<ot.length;at++)Y(ot[at],X);ot.length===2?$(M,w,I):M.projectionMatrix.copy(w.projectionMatrix),U(J,M,X)};function U(J,X,ot){ot===null?J.matrix.copy(X.matrixWorld):(J.matrix.copy(ot.matrixWorld),J.matrix.invert(),J.matrix.multiply(X.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(X.projectionMatrix),J.projectionMatrixInverse.copy(X.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=gr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null};let ct=null;function St(J,X){if(h=X.getViewerPose(c||o),g=X,h!==null){const ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let at=!1;ot.length!==M.cameras.length&&(M.cameras.length=0,at=!0);for(let et=0;et<ot.length;et++){const Gt=ot[et];let Lt=null;if(f!==null)Lt=f.getViewport(Gt);else{const ft=u.getViewSubImage(d,Gt);Lt=ft.viewport,et===0&&(t.setRenderTargetTextures(y,ft.colorTexture,d.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(y))}let P=D[et];P===void 0&&(P=new _n,P.layers.enable(et),P.viewport=new Me,D[et]=P),P.matrix.fromArray(Gt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Gt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),et===0&&(M.matrix.copy(P.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),at===!0&&M.cameras.push(P)}const yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const et=u.getDepthInformation(ot[0]);et&&et.isValid&&et.texture&&_.init(t,et,i.renderState)}}for(let ot=0;ot<v.length;ot++){const at=x[ot],yt=v[ot];at!==null&&yt!==void 0&&yt.update(at,X,c||o)}_.render(t,M),ct&&ct(J,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}const Ht=new hf;Ht.setAnimationLoop(St),this.setAnimationLoop=function(J){ct=J},this.dispose=function(){}}}const fs=new Fn,ly=new Kt;function cy(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,af(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),v=y.envMap,x=y.envMapRotation;if(v&&(p.envMap.value=v,fs.copy(x),fs.x*=-1,fs.y*=-1,fs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),p.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(fs)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;const C=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*C,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hy(s,t,e,n){let i={},r={},o=[];const a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){const x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=i[y.id];x===void 0&&(g(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",p));const C=v.program;n.updateUBOMapping(y,C);const A=t.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){const v=u();y.__bindingPointIndex=v;const x=s.createBuffer(),C=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,C,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const v=i[y.id],x=y.uniforms,C=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,w=x.length;A<w;A++){const I=Array.isArray(x[A])?x[A]:[x[A]];for(let D=0,M=I.length;D<M;D++){const S=I[D];if(f(S,A,D,C)===!0){const W=S.__offset,Q=Array.isArray(S.value)?S.value:[S.value];let N=0;for(let V=0;V<Q.length;V++){const H=Q[V],z=_(H);typeof H=="number"||typeof H=="boolean"?(S.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,W+N,S.__data)):H.isMatrix3?(S.__data[0]=H.elements[0],S.__data[1]=H.elements[1],S.__data[2]=H.elements[2],S.__data[3]=0,S.__data[4]=H.elements[3],S.__data[5]=H.elements[4],S.__data[6]=H.elements[5],S.__data[7]=0,S.__data[8]=H.elements[6],S.__data[9]=H.elements[7],S.__data[10]=H.elements[8],S.__data[11]=0):(H.toArray(S.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,W,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,x,C){const A=y.value,w=v+"_"+x;if(C[w]===void 0)return typeof A=="number"||typeof A=="boolean"?C[w]=A:C[w]=A.clone(),!0;{const I=C[w];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return C[w]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(y){const v=y.uniforms;let x=0;const C=16;for(let w=0,I=v.length;w<I;w++){const D=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,S=D.length;M<S;M++){const W=D[M],Q=Array.isArray(W.value)?W.value:[W.value];for(let N=0,V=Q.length;N<V;N++){const H=Q[N],z=_(H),$=x%C;$!==0&&C-$<z.boundary&&(x+=C-$),W.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=x,x+=z.storage}}}const A=x%C;return A>0&&(x+=C-A),y.__size=x,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){const v=y.target;v.removeEventListener("dispose",p);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class _f{constructor(t={}){const{canvas:e=tg(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this._useLegacyLights=!1,this.toneMapping=Ki,this.toneMappingExposure=1;const v=this;let x=!1,C=0,A=0,w=null,I=-1,D=null;const M=new Me,S=new Me;let W=null;const Q=new Wt(0);let N=0,V=e.width,H=e.height,z=1,$=null,Y=null;const U=new Me(0,0,V,H),ct=new Me(0,0,V,H);let St=!1;const Ht=new Lc;let J=!1,X=!1,ot=null;const at=new Kt,yt=new pt,et=new E,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Lt(){return w===null?z:1}let P=n;function ft(T,G){for(let K=0;K<T.length;K++){const Z=T[K],q=e.getContext(Z,G);if(q!==null)return q}return null}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mc}`),e.addEventListener("webglcontextlost",ye,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",Et,!1),P===null){const G=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&G.shift(),P=ft(G,T),P===null)throw ft(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let nt,mt,st,bt,Tt,Ct,Qt,L,b,tt,it,dt,lt,jt,Vt,vt,ht,Xt,_t,Pe,ne,kt,Ut,Ft;function re(){nt=new gv(P),mt=new hv(P,nt,t),nt.init(mt),kt=new ey(P,nt,mt),st=new Qx(P,nt,mt),bt=new xv(P),Tt=new kx,Ct=new ty(P,nt,st,Tt,mt,kt,bt),Qt=new dv(v),L=new mv(v),b=new Tg(P,mt),Ut=new lv(P,nt,b,mt),tt=new _v(P,b,bt,Ut),it=new Sv(P,tt,b,bt),_t=new bv(P,mt,Ct),vt=new uv(Tt),dt=new Bx(v,Qt,L,nt,mt,Ut,vt),lt=new cy(v,Tt),jt=new Hx,Vt=new qx(nt,mt),Xt=new av(v,Qt,L,st,it,d,l),ht=new Jx(v,it,mt),Ft=new hy(P,bt,mt,st),Pe=new cv(P,nt,bt,mt),ne=new vv(P,nt,bt,mt),bt.programs=dt.programs,v.capabilities=mt,v.extensions=nt,v.properties=Tt,v.renderLists=jt,v.shadowMap=ht,v.state=st,v.info=bt}re();const Bt=new ay(v,P);this.xr=Bt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(V,H,!1))},this.getSize=function(T){return T.set(V,H)},this.setSize=function(T,G,K=!0){if(Bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,H=G,e.width=Math.floor(T*z),e.height=Math.floor(G*z),K===!0&&(e.style.width=T+"px",e.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(V*z,H*z).floor()},this.setDrawingBufferSize=function(T,G,K){V=T,H=G,z=K,e.width=Math.floor(T*K),e.height=Math.floor(G*K),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(U)},this.setViewport=function(T,G,K,Z){T.isVector4?U.set(T.x,T.y,T.z,T.w):U.set(T,G,K,Z),st.viewport(M.copy(U).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(ct)},this.setScissor=function(T,G,K,Z){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,G,K,Z),st.scissor(S.copy(ct).multiplyScalar(z).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(T){st.setScissorTest(St=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){Y=T},this.getClearColor=function(T){return T.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(T=!0,G=!0,K=!0){let Z=0;if(T){let q=!1;if(w!==null){const Rt=w.texture.format;q=Rt===Kd||Rt===jd||Rt===Yd}if(q){const Rt=w.texture.type,Pt=Rt===Zi||Rt===qi||Rt===bc||Rt===ws||Rt===$d||Rt===Xd,Ot=Xt.getClearColor(),$t=Xt.getClearAlpha(),te=Ot.r,qt=Ot.g,Yt=Ot.b;Pt?(f[0]=te,f[1]=qt,f[2]=Yt,f[3]=$t,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=te,g[1]=qt,g[2]=Yt,g[3]=$t,P.clearBufferiv(P.COLOR,0,g))}else Z|=P.COLOR_BUFFER_BIT}G&&(Z|=P.DEPTH_BUFFER_BIT),K&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),jt.dispose(),Vt.dispose(),Tt.dispose(),Qt.dispose(),L.dispose(),it.dispose(),Ut.dispose(),Ft.dispose(),dt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",vn),Bt.removeEventListener("sessionend",_e),ot&&(ot.dispose(),ot=null),Be.stop()};function ye(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const T=bt.autoReset,G=ht.enabled,K=ht.autoUpdate,Z=ht.needsUpdate,q=ht.type;re(),bt.autoReset=T,ht.enabled=G,ht.autoUpdate=K,ht.needsUpdate=Z,ht.type=q}function Et(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){const G=T.target;G.removeEventListener("dispose",j),gt(G)}function gt(T){At(T),Tt.remove(T)}function At(T){const G=Tt.get(T).programs;G!==void 0&&(G.forEach(function(K){dt.releaseProgram(K)}),T.isShaderMaterial&&dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,K,Z,q,Rt){G===null&&(G=Gt);const Pt=q.isMesh&&q.matrixWorld.determinant()<0,Ot=ns(T,G,K,Z,q);st.setMaterial(Z,Pt);let $t=K.index,te=1;if(Z.wireframe===!0){if($t=tt.getWireframeAttribute(K),$t===void 0)return;te=2}const qt=K.drawRange,Yt=K.attributes.position;let Ie=qt.start*te,Ge=(qt.start+qt.count)*te;Rt!==null&&(Ie=Math.max(Ie,Rt.start*te),Ge=Math.min(Ge,(Rt.start+Rt.count)*te)),$t!==null?(Ie=Math.max(Ie,0),Ge=Math.min(Ge,$t.count)):Yt!=null&&(Ie=Math.max(Ie,0),Ge=Math.min(Ge,Yt.count));const we=Ge-Ie;if(we<0||we===1/0)return;Ut.setup(q,Z,Ot,K,$t);let Pn,be=Pe;if($t!==null&&(Pn=b.get($t),be=ne,be.setIndex(Pn)),q.isMesh)Z.wireframe===!0?(st.setLineWidth(Z.wireframeLinewidth*Lt()),be.setMode(P.LINES)):be.setMode(P.TRIANGLES);else if(q.isLine){let Jt=Z.linewidth;Jt===void 0&&(Jt=1),st.setLineWidth(Jt*Lt()),q.isLineSegments?be.setMode(P.LINES):q.isLineLoop?be.setMode(P.LINE_LOOP):be.setMode(P.LINE_STRIP)}else q.isPoints?be.setMode(P.POINTS):q.isSprite&&be.setMode(P.TRIANGLES);if(q.isBatchedMesh)be.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)be.renderInstances(Ie,we,q.count);else if(K.isInstancedBufferGeometry){const Jt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,is=Math.min(K.instanceCount,Jt);be.renderInstances(Ie,we,is)}else be.render(Ie,we)};function se(T,G,K){T.transparent===!0&&T.side===Jn&&T.forceSinglePass===!1?(T.side=rn,T.needsUpdate=!0,_i(T,G,K),T.side=pi,T.needsUpdate=!0,_i(T,G,K),T.side=Jn):_i(T,G,K)}this.compile=function(T,G,K=null){K===null&&(K=T),p=Vt.get(K),p.init(),y.push(p),K.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),T!==K&&T.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights(v._useLegacyLights);const Z=new Set;return T.traverse(function(q){const Rt=q.material;if(Rt)if(Array.isArray(Rt))for(let Pt=0;Pt<Rt.length;Pt++){const Ot=Rt[Pt];se(Ot,K,q),Z.add(Ot)}else se(Rt,K,q),Z.add(Rt)}),y.pop(),p=null,Z},this.compileAsync=function(T,G,K=null){const Z=this.compile(T,G,K);return new Promise(q=>{function Rt(){if(Z.forEach(function(Pt){Tt.get(Pt).currentProgram.isReady()&&Z.delete(Pt)}),Z.size===0){q(T);return}setTimeout(Rt,10)}nt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let pe=null;function He(T){pe&&pe(T)}function vn(){Be.stop()}function _e(){Be.start()}const Be=new hf;Be.setAnimationLoop(He),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(T){pe=T,Bt.setAnimationLoop(T),T===null?Be.stop():Be.start()},Bt.addEventListener("sessionstart",vn),Bt.addEventListener("sessionend",_e),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(G),G=Bt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,G,w),p=Vt.get(T,y.length),p.init(),y.push(p),at.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ht.setFromProjectionMatrix(at),X=this.localClippingEnabled,J=vt.init(this.clippingPlanes,X),_=jt.get(T,m.length),_.init(),m.push(_),Ln(T,G,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort($,Y),this.info.render.frame++,J===!0&&vt.beginShadows();const K=p.state.shadowsArray;if(ht.render(K,T,G),J===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1)&&Xt.render(_,T),p.setupLights(v._useLegacyLights),G.isArrayCamera){const Z=G.cameras;for(let q=0,Rt=Z.length;q<Rt;q++){const Pt=Z[q];wr(_,T,Pt,Pt.viewport)}}else wr(_,T,G);w!==null&&(Ct.updateMultisampleRenderTarget(w),Ct.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(v,T,G),Ut.resetDefaultState(),I=-1,D=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Ln(T,G,K,Z){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ht.intersectsSprite(T)){Z&&et.setFromMatrixPosition(T.matrixWorld).applyMatrix4(at);const Pt=it.update(T),Ot=T.material;Ot.visible&&_.push(T,Pt,Ot,K,et.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ht.intersectsObject(T))){const Pt=it.update(T),Ot=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),et.copy(T.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),et.copy(Pt.boundingSphere.center)),et.applyMatrix4(T.matrixWorld).applyMatrix4(at)),Array.isArray(Ot)){const $t=Pt.groups;for(let te=0,qt=$t.length;te<qt;te++){const Yt=$t[te],Ie=Ot[Yt.materialIndex];Ie&&Ie.visible&&_.push(T,Pt,Ie,K,et.z,Yt)}}else Ot.visible&&_.push(T,Pt,Ot,K,et.z,null)}}const Rt=T.children;for(let Pt=0,Ot=Rt.length;Pt<Ot;Pt++)Ln(Rt[Pt],G,K,Z)}function wr(T,G,K,Z){const q=T.opaque,Rt=T.transmissive,Pt=T.transparent;p.setupLightsView(K),J===!0&&vt.setGlobalState(v.clippingPlanes,K),Rt.length>0&&es(q,Rt,G,K),Z&&st.viewport(M.copy(Z)),q.length>0&&ue(q,G,K),Rt.length>0&&ue(Rt,G,K),Pt.length>0&&ue(Pt,G,K),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function es(T,G,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;const Rt=mt.isWebGL2;ot===null&&(ot=new Ci(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")?Qr:Zi,minFilter:di,samples:Rt?4:0})),v.getDrawingBufferSize(yt),Rt?ot.setSize(yt.x,yt.y):ot.setSize(da(yt.x),da(yt.y));const Pt=v.getRenderTarget();v.setRenderTarget(ot),v.getClearColor(Q),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear();const Ot=v.toneMapping;v.toneMapping=Ki,ue(T,K,Z),Ct.updateMultisampleRenderTarget(ot),Ct.updateRenderTargetMipmap(ot);let $t=!1;for(let te=0,qt=G.length;te<qt;te++){const Yt=G[te],Ie=Yt.object,Ge=Yt.geometry,we=Yt.material,Pn=Yt.group;if(we.side===Jn&&Ie.layers.test(Z.layers)){const be=we.side;we.side=rn,we.needsUpdate=!0,hn(Ie,K,Z,Ge,we,Pn),we.side=be,we.needsUpdate=!0,$t=!0}}$t===!0&&(Ct.updateMultisampleRenderTarget(ot),Ct.updateRenderTargetMipmap(ot)),v.setRenderTarget(Pt),v.setClearColor(Q,N),v.toneMapping=Ot}function ue(T,G,K){const Z=G.isScene===!0?G.overrideMaterial:null;for(let q=0,Rt=T.length;q<Rt;q++){const Pt=T[q],Ot=Pt.object,$t=Pt.geometry,te=Z===null?Pt.material:Z,qt=Pt.group;Ot.layers.test(K.layers)&&hn(Ot,G,K,$t,te,qt)}}function hn(T,G,K,Z,q,Rt){T.onBeforeRender(v,G,K,Z,q,Rt),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(v,G,K,Z,T,Rt),q.transparent===!0&&q.side===Jn&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,v.renderBufferDirect(K,G,Z,q,T,Rt),q.side=pi,q.needsUpdate=!0,v.renderBufferDirect(K,G,Z,q,T,Rt),q.side=Jn):v.renderBufferDirect(K,G,Z,q,T,Rt),T.onAfterRender(v,G,K,Z,q,Rt)}function _i(T,G,K){G.isScene!==!0&&(G=Gt);const Z=Tt.get(T),q=p.state.lights,Rt=p.state.shadowsArray,Pt=q.state.version,Ot=dt.getParameters(T,q.state,Rt,G,K),$t=dt.getProgramCacheKey(Ot);let te=Z.programs;Z.environment=T.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(T.isMeshStandardMaterial?L:Qt).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,te===void 0&&(T.addEventListener("dispose",j),te=new Map,Z.programs=te);let qt=te.get($t);if(qt!==void 0){if(Z.currentProgram===qt&&Z.lightsStateVersion===Pt)return Ar(T,Ot),qt}else Ot.uniforms=dt.getUniforms(T),T.onBuild(K,Ot,v),T.onBeforeCompile(Ot,v),qt=dt.acquireProgram(Ot,$t),te.set($t,qt),Z.uniforms=Ot.uniforms;const Yt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Yt.clippingPlanes=vt.uniform),Ar(T,Ot),Z.needsLights=Cr(T),Z.lightsStateVersion=Pt,Z.needsLights&&(Yt.ambientLightColor.value=q.state.ambient,Yt.lightProbe.value=q.state.probe,Yt.directionalLights.value=q.state.directional,Yt.directionalLightShadows.value=q.state.directionalShadow,Yt.spotLights.value=q.state.spot,Yt.spotLightShadows.value=q.state.spotShadow,Yt.rectAreaLights.value=q.state.rectArea,Yt.ltc_1.value=q.state.rectAreaLTC1,Yt.ltc_2.value=q.state.rectAreaLTC2,Yt.pointLights.value=q.state.point,Yt.pointLightShadows.value=q.state.pointShadow,Yt.hemisphereLights.value=q.state.hemi,Yt.directionalShadowMap.value=q.state.directionalShadowMap,Yt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Yt.spotShadowMap.value=q.state.spotShadowMap,Yt.spotLightMatrix.value=q.state.spotLightMatrix,Yt.spotLightMap.value=q.state.spotLightMap,Yt.pointShadowMap.value=q.state.pointShadowMap,Yt.pointShadowMatrix.value=q.state.pointShadowMatrix),Z.currentProgram=qt,Z.uniformsList=null,qt}function xn(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=Qo.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Ar(T,G){const K=Tt.get(T);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function ns(T,G,K,Z,q){G.isScene!==!0&&(G=Gt),Ct.resetTextureUnits();const Rt=G.fog,Pt=Z.isMeshStandardMaterial?G.environment:null,Ot=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:on,$t=(Z.isMeshStandardMaterial?L:Qt).get(Z.envMap||Pt),te=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qt=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Yt=!!K.morphAttributes.position,Ie=!!K.morphAttributes.normal,Ge=!!K.morphAttributes.color;let we=Ki;Z.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(we=v.toneMapping);const Pn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,be=Pn!==void 0?Pn.length:0,Jt=Tt.get(Z),is=p.state.lights;if(J===!0&&(X===!0||T!==D)){const je=T===D&&Z.id===I;vt.setState(Z,T,je)}let Se=!1;Z.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==is.state.version||Jt.outputColorSpace!==Ot||q.isBatchedMesh&&Jt.batching===!1||!q.isBatchedMesh&&Jt.batching===!0||q.isInstancedMesh&&Jt.instancing===!1||!q.isInstancedMesh&&Jt.instancing===!0||q.isSkinnedMesh&&Jt.skinning===!1||!q.isSkinnedMesh&&Jt.skinning===!0||q.isInstancedMesh&&Jt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Jt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Jt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Jt.instancingMorph===!1&&q.morphTexture!==null||Jt.envMap!==$t||Z.fog===!0&&Jt.fog!==Rt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==vt.numPlanes||Jt.numIntersection!==vt.numIntersection)||Jt.vertexAlphas!==te||Jt.vertexTangents!==qt||Jt.morphTargets!==Yt||Jt.morphNormals!==Ie||Jt.morphColors!==Ge||Jt.toneMapping!==we||mt.isWebGL2===!0&&Jt.morphTargetsCount!==be)&&(Se=!0):(Se=!0,Jt.__version=Z.version);let On=Jt.currentProgram;Se===!0&&(On=_i(Z,G,q));let si=!1,ss=!1,rs=!1;const Fe=On.getUniforms(),Xn=Jt.uniforms;if(st.useProgram(On.program)&&(si=!0,ss=!0,rs=!0),Z.id!==I&&(I=Z.id,ss=!0),si||D!==T){Fe.setValue(P,"projectionMatrix",T.projectionMatrix),Fe.setValue(P,"viewMatrix",T.matrixWorldInverse);const je=Fe.map.cameraPosition;je!==void 0&&je.setValue(P,et.setFromMatrixPosition(T.matrixWorld)),mt.logarithmicDepthBuffer&&Fe.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Fe.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),D!==T&&(D=T,ss=!0,rs=!0)}if(q.isSkinnedMesh){Fe.setOptional(P,q,"bindMatrix"),Fe.setOptional(P,q,"bindMatrixInverse");const je=q.skeleton;je&&(mt.floatVertexTextures?(je.boneTexture===null&&je.computeBoneTexture(),Fe.setValue(P,"boneTexture",je.boneTexture,Ct)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Fe.setOptional(P,q,"batchingTexture"),Fe.setValue(P,"batchingTexture",q._matricesTexture,Ct));const Ii=K.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0&&mt.isWebGL2===!0)&&_t.update(q,K,On),(ss||Jt.receiveShadow!==q.receiveShadow)&&(Jt.receiveShadow=q.receiveShadow,Fe.setValue(P,"receiveShadow",q.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Xn.envMap.value=$t,Xn.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),ss&&(Fe.setValue(P,"toneMappingExposure",v.toneMappingExposure),Jt.needsLights&&Rr(Xn,rs),Rt&&Z.fog===!0&&lt.refreshFogUniforms(Xn,Rt),lt.refreshMaterialUniforms(Xn,Z,z,H,ot),Qo.upload(P,xn(Jt),Xn,Ct)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Qo.upload(P,xn(Jt),Xn,Ct),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Fe.setValue(P,"center",q.center),Fe.setValue(P,"modelViewMatrix",q.modelViewMatrix),Fe.setValue(P,"normalMatrix",q.normalMatrix),Fe.setValue(P,"modelMatrix",q.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const je=Z.uniformsGroups;for(let ri=0,oi=je.length;ri<oi;ri++)if(mt.isWebGL2){const os=je[ri];Ft.update(os,On),Ft.bind(os,On)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return On}function Rr(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Cr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,G,K){Tt.get(T.texture).__webglTexture=G,Tt.get(T.depthTexture).__webglTexture=K;const Z=Tt.get(T);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,G){const K=Tt.get(T);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,K=0){w=T,C=G,A=K;let Z=!0,q=null,Rt=!1,Pt=!1;if(T){const $t=Tt.get(T);$t.__useDefaultFramebuffer!==void 0?(st.bindFramebuffer(P.FRAMEBUFFER,null),Z=!1):$t.__webglFramebuffer===void 0?Ct.setupRenderTarget(T):$t.__hasExternalTextures&&Ct.rebindTextures(T,Tt.get(T.texture).__webglTexture,Tt.get(T.depthTexture).__webglTexture);const te=T.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Pt=!0);const qt=Tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?q=qt[G][K]:q=qt[G],Rt=!0):mt.isWebGL2&&T.samples>0&&Ct.useMultisampledRTT(T)===!1?q=Tt.get(T).__webglMultisampledFramebuffer:Array.isArray(qt)?q=qt[K]:q=qt,M.copy(T.viewport),S.copy(T.scissor),W=T.scissorTest}else M.copy(U).multiplyScalar(z).floor(),S.copy(ct).multiplyScalar(z).floor(),W=St;if(st.bindFramebuffer(P.FRAMEBUFFER,q)&&mt.drawBuffers&&Z&&st.drawBuffers(T,q),st.viewport(M),st.scissor(S),st.setScissorTest(W),Rt){const $t=Tt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,$t.__webglTexture,K)}else if(Pt){const $t=Tt.get(T.texture),te=G||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,$t.__webglTexture,K||0,te)}I=-1},this.readRenderTargetPixels=function(T,G,K,Z,q,Rt,Pt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ot=Ot[Pt]),Ot){st.bindFramebuffer(P.FRAMEBUFFER,Ot);try{const $t=T.texture,te=$t.format,qt=$t.type;if(te!==wn&&kt.convert(te)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Yt=qt===Qr&&(nt.has("EXT_color_buffer_half_float")||mt.isWebGL2&&nt.has("EXT_color_buffer_float"));if(qt!==Zi&&kt.convert(qt)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qt===Qn&&(mt.isWebGL2||nt.has("OES_texture_float")||nt.has("WEBGL_color_buffer_float")))&&!Yt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-Z&&K>=0&&K<=T.height-q&&P.readPixels(G,K,Z,q,kt.convert(te),kt.convert(qt),Rt)}finally{const $t=w!==null?Tt.get(w).__webglFramebuffer:null;st.bindFramebuffer(P.FRAMEBUFFER,$t)}}},this.copyFramebufferToTexture=function(T,G,K=0){const Z=Math.pow(2,-K),q=Math.floor(G.image.width*Z),Rt=Math.floor(G.image.height*Z);Ct.setTexture2D(G,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,T.x,T.y,q,Rt),st.unbindTexture()},this.copyTextureToTexture=function(T,G,K,Z=0){const q=G.image.width,Rt=G.image.height,Pt=kt.convert(K.format),Ot=kt.convert(K.type);Ct.setTexture2D(K,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,K.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,K.unpackAlignment),G.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Z,T.x,T.y,q,Rt,Pt,Ot,G.image.data):G.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Z,T.x,T.y,G.mipmaps[0].width,G.mipmaps[0].height,Pt,G.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,Z,T.x,T.y,Pt,Ot,G.image),Z===0&&K.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),st.unbindTexture()},this.copyTextureToTexture3D=function(T,G,K,Z,q=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Rt=Math.round(T.max.x-T.min.x),Pt=Math.round(T.max.y-T.min.y),Ot=T.max.z-T.min.z+1,$t=kt.convert(Z.format),te=kt.convert(Z.type);let qt;if(Z.isData3DTexture)Ct.setTexture3D(Z,0),qt=P.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)Ct.setTexture2DArray(Z,0),qt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Z.unpackAlignment);const Yt=P.getParameter(P.UNPACK_ROW_LENGTH),Ie=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ge=P.getParameter(P.UNPACK_SKIP_PIXELS),we=P.getParameter(P.UNPACK_SKIP_ROWS),Pn=P.getParameter(P.UNPACK_SKIP_IMAGES),be=K.isCompressedTexture?K.mipmaps[q]:K.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,T.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,T.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,T.min.z),K.isDataTexture||K.isData3DTexture?P.texSubImage3D(qt,q,G.x,G.y,G.z,Rt,Pt,Ot,$t,te,be.data):Z.isCompressedArrayTexture?P.compressedTexSubImage3D(qt,q,G.x,G.y,G.z,Rt,Pt,Ot,$t,be.data):P.texSubImage3D(qt,q,G.x,G.y,G.z,Rt,Pt,Ot,$t,te,be),P.pixelStorei(P.UNPACK_ROW_LENGTH,Yt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ie),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),P.pixelStorei(P.UNPACK_SKIP_ROWS,we),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Pn),q===0&&Z.generateMipmaps&&P.generateMipmap(qt),st.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?Ct.setTextureCube(T,0):T.isData3DTexture?Ct.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ct.setTexture2DArray(T,0):Ct.setTexture2D(T,0),st.unbindTexture()},this.resetState=function(){C=0,A=0,w=null,st.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Tc?"display-p3":"srgb",e.unpackColorSpace=fe.workingColorSpace===ba?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class uy extends _f{}uy.prototype.isWebGL1Renderer=!0;class pa extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class dy{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return ef("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Mn=new E;class Ic{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ic(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const yu=new E,Mu=new Me,bu=new Me,fy=new E,Su=new Kt,ko=new E,pl=new mi,Eu=new Kt,ml=new fo;class vf extends Dt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rh,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Li),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ko),this.boundingBox.expandByPoint(ko)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ko),this.boundingSphere.expandByPoint(ko)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(i),t.ray.intersectsSphere(pl)!==!1&&(Eu.copy(i).invert(),ml.copy(t.ray).applyMatrix4(Eu),!(this.boundingBox!==null&&ml.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ml)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_m?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Mu.fromBufferAttribute(i.attributes.skinIndex,t),bu.fromBufferAttribute(i.attributes.skinWeight,t),yu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=bu.getComponent(r);if(o!==0){const a=Mu.getComponent(r);Su.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(fy.copy(yu).applyMatrix4(Su),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class xf extends Te{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ta extends Xe{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Le,h=Le,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Tu=new Kt,py=new Kt;class Nc{constructor(t=[],e=[]){this.uuid=Wn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:py;Tu.multiplyMatrices(a,e[r]),Tu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Nc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ta(e,t,t,wn,Qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new xf),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Ss extends Ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zs=new Kt,wu=new Kt,zo=[],Au=new Li,my=new Kt,Ur=new Dt,Fr=new mi;class yf extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,my)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Au.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Au)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Fr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zs),wu.multiplyMatrices(n,Zs),Ur.matrixWorld=wu,Ur.raycast(t,zo);for(let o=0,a=zo.length;o<a;o++){const l=zo[o];l.instanceId=r,l.object=this,e.push(l)}zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(i*this.count),i,this.count,qd,Qn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Mf extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ru=new E,Cu=new E,Lu=new Kt,gl=new fo,Ho=new mi;class Dc extends Te{constructor(t=new ze,e=new Mf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ru.fromBufferAttribute(e,i-1),Cu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ru.distanceTo(Cu);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(i),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;Lu.copy(i).invert(),gl.copy(t.ray).applyMatrix4(Lu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new E,h=new E,u=new E,d=new E,f=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){const m=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let v=m,x=y-1;v<x;v+=f){const C=g.getX(v),A=g.getX(v+1);if(c.fromBufferAttribute(p,C),h.fromBufferAttribute(p,A),gl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const I=t.ray.origin.distanceTo(d);I<t.near||I>t.far||e.push({distance:I,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{const m=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let v=m,x=y-1;v<x;v+=f){if(c.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),gl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const A=t.ray.origin.distanceTo(d);A<t.near||A>t.far||e.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const Pu=new E,Iu=new E;class gy extends Dc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Pu.fromBufferAttribute(e,i),Iu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Pu.distanceTo(Iu);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _y extends Dc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class bf extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nu=new Kt,nc=new fo,Go=new mi,Vo=new E;class vy extends Te{constructor(t=new ze,e=new bf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(i),Go.radius+=r,t.ray.intersectsSphere(Go)===!1)return;Nu.copy(i).invert(),nc.copy(t.ray).applyMatrix4(Nu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const p=c.getX(g);Vo.fromBufferAttribute(u,p),Du(Vo,p,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Vo.fromBufferAttribute(u,g),Du(Vo,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Du(s,t,e,n,i,r,o){const a=nc.distanceSqToPoint(s);if(a<e){const l=new E;nc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}class xy extends Xe{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new pt:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new E,i=[],r=[],o=[],a=new E,l=new Kt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new E)}r[0]=new E,o[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(sn(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(sn(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Uc extends $n{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yy extends Uc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Fc(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Wo=new E,_l=new Fc,vl=new Fc,xl=new Fc;class My extends $n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new E){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Wo.subVectors(i[0],i[1]).add(i[0]),c=Wo);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Wo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),_l.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,p),vl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,p),xl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),vl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),xl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_l.calc(l),vl.calc(l),xl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new E().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uu(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function by(s,t){const e=1-s;return e*e*t}function Sy(s,t){return 2*(1-s)*s*t}function Ey(s,t){return s*s*t}function Yr(s,t,e,n){return by(s,t)+Sy(s,e)+Ey(s,n)}function Ty(s,t){const e=1-s;return e*e*e*t}function wy(s,t){const e=1-s;return 3*e*e*s*t}function Ay(s,t){return 3*(1-s)*s*s*t}function Ry(s,t){return s*s*s*t}function jr(s,t,e,n,i){return Ty(s,t)+wy(s,e)+Ay(s,n)+Ry(s,i)}class Sf extends $n{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(t,i.x,r.x,o.x,a.x),jr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cy extends $n{constructor(t=new E,e=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new E){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(t,i.x,r.x,o.x,a.x),jr(t,i.y,r.y,o.y,a.y),jr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ef extends $n{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ly extends $n{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tf extends $n{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,i.x,r.x,o.x),Yr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wf extends $n{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,i.x,r.x,o.x),Yr(t,i.y,r.y,o.y),Yr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Af extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Uu(a,l.x,c.x,h.x,u.x),Uu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var ma=Object.freeze({__proto__:null,ArcCurve:yy,CatmullRomCurve3:My,CubicBezierCurve:Sf,CubicBezierCurve3:Cy,EllipseCurve:Uc,LineCurve:Ef,LineCurve3:Ly,QuadraticBezierCurve:Tf,QuadraticBezierCurve3:wf,SplineCurve:Af});class Py extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ma[i.type]().fromJSON(i))}return this}}class Fu extends Py{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ef(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Tf(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Sf(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Af(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Uc(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class hr extends ze{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new E,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class $e extends ze{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],p=n/2;let m=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function y(){const x=new E,C=new E;let A=0;const w=(e-t)/n;for(let I=0;I<=r;I++){const D=[],M=I/r,S=M*(e-t)+t;for(let W=0;W<=i;W++){const Q=W/i,N=Q*l+a,V=Math.sin(N),H=Math.cos(N);C.x=S*V,C.y=-M*n+p,C.z=S*H,u.push(C.x,C.y,C.z),x.set(V,w,H).normalize(),d.push(x.x,x.y,x.z),f.push(Q,1-M),D.push(g++)}_.push(D)}for(let I=0;I<i;I++)for(let D=0;D<r;D++){const M=_[D][I],S=_[D+1][I],W=_[D+1][I+1],Q=_[D][I+1];h.push(M,S,Q),h.push(S,W,Q),A+=6}c.addGroup(m,A,0),m+=A}function v(x){const C=g,A=new pt,w=new E;let I=0;const D=x===!0?t:e,M=x===!0?1:-1;for(let W=1;W<=i;W++)u.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),g++;const S=g;for(let W=0;W<=i;W++){const N=W/i*l+a,V=Math.cos(N),H=Math.sin(N);w.x=D*H,w.y=p*M,w.z=D*V,u.push(w.x,w.y,w.z),d.push(0,M,0),A.x=V*.5+.5,A.y=H*.5*M+.5,f.push(A.x,A.y),g++}for(let W=0;W<i;W++){const Q=C+W,N=S+W;x===!0?h.push(N,N+1,Q):h.push(N+1,N,Q),I+=3}c.addGroup(m,I,x===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oc extends ze{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new E,x=new E,C=new E;for(let A=0;A<e.length;A+=3)f(e[A+0],v),f(e[A+1],x),f(e[A+2],C),l(v,x,C,y)}function l(y,v,x,C){const A=C+1,w=[];for(let I=0;I<=A;I++){w[I]=[];const D=y.clone().lerp(x,I/A),M=v.clone().lerp(x,I/A),S=A-I;for(let W=0;W<=S;W++)W===0&&I===A?w[I][W]=D:w[I][W]=D.clone().lerp(M,W/S)}for(let I=0;I<A;I++)for(let D=0;D<2*(A-I)-1;D++){const M=Math.floor(D/2);D%2===0?(d(w[I][M+1]),d(w[I+1][M]),d(w[I][M])):(d(w[I][M+1]),d(w[I+1][M+1]),d(w[I+1][M]))}}function c(y){const v=new E;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){const y=new E;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];const x=p(y)/2/Math.PI+.5,C=m(y)/Math.PI+.5;o.push(x,1-C)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const v=o[y+0],x=o[y+2],C=o[y+4],A=Math.max(v,x,C),w=Math.min(v,x,C);A>.9&&w<.1&&(v<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){const x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const y=new E,v=new E,x=new E,C=new E,A=new pt,w=new pt,I=new pt;for(let D=0,M=0;D<r.length;D+=9,M+=6){y.set(r[D+0],r[D+1],r[D+2]),v.set(r[D+3],r[D+4],r[D+5]),x.set(r[D+6],r[D+7],r[D+8]),A.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),C.copy(y).add(v).add(x).divideScalar(3);const S=p(C);_(A,M+0,y,S),_(w,M+2,v,S),_(I,M+4,x,S)}}function _(y,v,x,C){C<0&&y.x===1&&(o[v]=y.x-1),x.x===0&&x.z===0&&(o[v]=C/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oc(t.vertices,t.indices,t.radius,t.details)}}class wa extends Fu{constructor(t){super(t),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Fu().fromJSON(i))}return this}}const Iy={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Rf(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=Oy(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return no(r,o,e,a,l,f,0),o}};function Rf(s,t,e,n,i){let r,o;if(i===Yy(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Ou(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ou(r,s[r],s[r+1],o);return o&&Aa(o,o.next)&&(so(o),o=o.next),o}function Ls(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Aa(e,e.next)||Ne(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Gy(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Dy(s,n,i,r):Ny(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),so(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Uy(Ls(s),t,e),no(s,t,e,n,i,r,2)):o===2&&Fy(s,t,e,n,i,r):no(Ls(s),t,e,n,i,r,1);break}}}function Ny(s){const t=s.prev,e=s,n=s.next;if(Ne(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&rr(i,a,r,l,o,c,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dy(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Ne(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,m=ic(f,g,t,e,n),y=ic(_,p,t,e,n);let v=s.prevZ,x=s.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&rr(a,h,l,u,c,d,v.x,v.y)&&Ne(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&rr(a,h,l,u,c,d,x.x,x.y)&&Ne(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&rr(a,h,l,u,c,d,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&rr(a,h,l,u,c,d,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Uy(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Aa(i,r)&&Cf(i,n,n.next,r)&&io(i,r)&&io(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),so(n),so(n.next),n=s=r),n=n.next}while(n!==s);return Ls(n)}function Fy(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$y(o,a)){let l=Lf(o,a);o=Ls(o,o.next),l=Ls(l,l.next),no(o,t,e,n,i,r,0),no(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Oy(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Rf(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Wy(c));for(i.sort(By),r=0;r<i.length;r++)e=ky(i[r],e);return e}function By(s,t){return s.x-t.x}function ky(s,t){const e=zy(s,t);if(!e)return t;const n=Lf(e,s);return Ls(n,n.next),Ls(e,e.next)}function zy(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&rr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),io(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Hy(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Hy(s,t){return Ne(s.prev,s,t.prev)<0&&Ne(t.next,s,s.next)<0}function Gy(s,t,e,n){let i=s;do i.z===0&&(i.z=ic(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Vy(i)}function Vy(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function ic(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Wy(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function rr(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function $y(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Xy(s,t)&&(io(s,t)&&io(t,s)&&qy(s,t)&&(Ne(s.prev,s,t.prev)||Ne(s,t.prev,t))||Aa(s,t)&&Ne(s.prev,s,s.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Aa(s,t){return s.x===t.x&&s.y===t.y}function Cf(s,t,e,n){const i=Xo(Ne(s,t,e)),r=Xo(Ne(s,t,n)),o=Xo(Ne(e,n,s)),a=Xo(Ne(e,n,t));return!!(i!==r&&o!==a||i===0&&$o(s,e,t)||r===0&&$o(s,n,t)||o===0&&$o(e,s,n)||a===0&&$o(e,t,n))}function $o(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Xo(s){return s>0?1:s<0?-1:0}function Xy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Cf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function io(s,t){return Ne(s.prev,s,s.next)<0?Ne(s,t,s.next)>=0&&Ne(s,s.prev,t)>=0:Ne(s,t,s.prev)<0||Ne(s,s.next,t)<0}function qy(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Lf(s,t){const e=new sc(s.i,s.x,s.y),n=new sc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ou(s,t,e,n){const i=new sc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function so(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yy(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Ji{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ji.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Bu(t),ku(n,t);let o=t.length;e.forEach(Bu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ku(n,e[l]);const a=Iy.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Bu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ku(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Bc extends ze{constructor(t=new wa([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new he(i,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:jy;let v,x=!1,C,A,w,I;m&&(v=m.getSpacedPoints(h),x=!0,d=!1,C=m.computeFrenetFrames(h,!1),A=new E,w=new E,I=new E),d||(p=0,f=0,g=0,_=0);const D=a.extractPoints(c);let M=D.shape;const S=D.holes;if(!Ji.isClockWise(M)){M=M.reverse();for(let P=0,ft=S.length;P<ft;P++){const nt=S[P];Ji.isClockWise(nt)&&(S[P]=nt.reverse())}}const Q=Ji.triangulateShape(M,S),N=M;for(let P=0,ft=S.length;P<ft;P++){const nt=S[P];M=M.concat(nt)}function V(P,ft,nt){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(ft,nt)}const H=M.length,z=Q.length;function $(P,ft,nt){let mt,st,bt;const Tt=P.x-ft.x,Ct=P.y-ft.y,Qt=nt.x-P.x,L=nt.y-P.y,b=Tt*Tt+Ct*Ct,tt=Tt*L-Ct*Qt;if(Math.abs(tt)>Number.EPSILON){const it=Math.sqrt(b),dt=Math.sqrt(Qt*Qt+L*L),lt=ft.x-Ct/it,jt=ft.y+Tt/it,Vt=nt.x-L/dt,vt=nt.y+Qt/dt,ht=((Vt-lt)*L-(vt-jt)*Qt)/(Tt*L-Ct*Qt);mt=lt+Tt*ht-P.x,st=jt+Ct*ht-P.y;const Xt=mt*mt+st*st;if(Xt<=2)return new pt(mt,st);bt=Math.sqrt(Xt/2)}else{let it=!1;Tt>Number.EPSILON?Qt>Number.EPSILON&&(it=!0):Tt<-Number.EPSILON?Qt<-Number.EPSILON&&(it=!0):Math.sign(Ct)===Math.sign(L)&&(it=!0),it?(mt=-Ct,st=Tt,bt=Math.sqrt(b)):(mt=Tt,st=Ct,bt=Math.sqrt(b/2))}return new pt(mt/bt,st/bt)}const Y=[];for(let P=0,ft=N.length,nt=ft-1,mt=P+1;P<ft;P++,nt++,mt++)nt===ft&&(nt=0),mt===ft&&(mt=0),Y[P]=$(N[P],N[nt],N[mt]);const U=[];let ct,St=Y.concat();for(let P=0,ft=S.length;P<ft;P++){const nt=S[P];ct=[];for(let mt=0,st=nt.length,bt=st-1,Tt=mt+1;mt<st;mt++,bt++,Tt++)bt===st&&(bt=0),Tt===st&&(Tt=0),ct[mt]=$(nt[mt],nt[bt],nt[Tt]);U.push(ct),St=St.concat(ct)}for(let P=0;P<p;P++){const ft=P/p,nt=f*Math.cos(ft*Math.PI/2),mt=g*Math.sin(ft*Math.PI/2)+_;for(let st=0,bt=N.length;st<bt;st++){const Tt=V(N[st],Y[st],mt);at(Tt.x,Tt.y,-nt)}for(let st=0,bt=S.length;st<bt;st++){const Tt=S[st];ct=U[st];for(let Ct=0,Qt=Tt.length;Ct<Qt;Ct++){const L=V(Tt[Ct],ct[Ct],mt);at(L.x,L.y,-nt)}}}const Ht=g+_;for(let P=0;P<H;P++){const ft=d?V(M[P],St[P],Ht):M[P];x?(w.copy(C.normals[0]).multiplyScalar(ft.x),A.copy(C.binormals[0]).multiplyScalar(ft.y),I.copy(v[0]).add(w).add(A),at(I.x,I.y,I.z)):at(ft.x,ft.y,0)}for(let P=1;P<=h;P++)for(let ft=0;ft<H;ft++){const nt=d?V(M[ft],St[ft],Ht):M[ft];x?(w.copy(C.normals[P]).multiplyScalar(nt.x),A.copy(C.binormals[P]).multiplyScalar(nt.y),I.copy(v[P]).add(w).add(A),at(I.x,I.y,I.z)):at(nt.x,nt.y,u/h*P)}for(let P=p-1;P>=0;P--){const ft=P/p,nt=f*Math.cos(ft*Math.PI/2),mt=g*Math.sin(ft*Math.PI/2)+_;for(let st=0,bt=N.length;st<bt;st++){const Tt=V(N[st],Y[st],mt);at(Tt.x,Tt.y,u+nt)}for(let st=0,bt=S.length;st<bt;st++){const Tt=S[st];ct=U[st];for(let Ct=0,Qt=Tt.length;Ct<Qt;Ct++){const L=V(Tt[Ct],ct[Ct],mt);x?at(L.x,L.y+v[h-1].y,v[h-1].x+nt):at(L.x,L.y,u+nt)}}}J(),X();function J(){const P=i.length/3;if(d){let ft=0,nt=H*ft;for(let mt=0;mt<z;mt++){const st=Q[mt];yt(st[2]+nt,st[1]+nt,st[0]+nt)}ft=h+p*2,nt=H*ft;for(let mt=0;mt<z;mt++){const st=Q[mt];yt(st[0]+nt,st[1]+nt,st[2]+nt)}}else{for(let ft=0;ft<z;ft++){const nt=Q[ft];yt(nt[2],nt[1],nt[0])}for(let ft=0;ft<z;ft++){const nt=Q[ft];yt(nt[0]+H*h,nt[1]+H*h,nt[2]+H*h)}}n.addGroup(P,i.length/3-P,0)}function X(){const P=i.length/3;let ft=0;ot(N,ft),ft+=N.length;for(let nt=0,mt=S.length;nt<mt;nt++){const st=S[nt];ot(st,ft),ft+=st.length}n.addGroup(P,i.length/3-P,1)}function ot(P,ft){let nt=P.length;for(;--nt>=0;){const mt=nt;let st=nt-1;st<0&&(st=P.length-1);for(let bt=0,Tt=h+p*2;bt<Tt;bt++){const Ct=H*bt,Qt=H*(bt+1),L=ft+mt+Ct,b=ft+st+Ct,tt=ft+st+Qt,it=ft+mt+Qt;et(L,b,tt,it)}}}function at(P,ft,nt){l.push(P),l.push(ft),l.push(nt)}function yt(P,ft,nt){Gt(P),Gt(ft),Gt(nt);const mt=i.length/3,st=y.generateTopUV(n,i,mt-3,mt-2,mt-1);Lt(st[0]),Lt(st[1]),Lt(st[2])}function et(P,ft,nt,mt){Gt(P),Gt(ft),Gt(mt),Gt(ft),Gt(nt),Gt(mt);const st=i.length/3,bt=y.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);Lt(bt[0]),Lt(bt[1]),Lt(bt[3]),Lt(bt[1]),Lt(bt[2]),Lt(bt[3])}function Gt(P){i.push(l[P*3+0]),i.push(l[P*3+1]),i.push(l[P*3+2])}function Lt(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ky(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ma[i.type]().fromJSON(i)),new Bc(n,t.options)}}const jy={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(d,1-g),new pt(_,1-m)]:[new pt(a,1-l),new pt(h,1-u),new pt(f,1-g),new pt(p,1-m)]}};function Ky(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class kc extends Oc{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new kc(t.radius,t.detail)}}class or extends ze{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new E,g=new pt;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const p=_*(n+1);for(let m=0;m<n;m++){const y=m+p,v=y,x=y+n+1,C=y+n+2,A=y+1;a.push(v,x,A),a.push(x,C,A)}}this.setIndex(a),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ga extends ze{constructor(t=new wa([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new he(i,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;Ji.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const y=g[p];Ji.isClockWise(y)===!0&&(g[p]=y.reverse())}const _=Ji.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const y=g[p];f=f.concat(y)}for(let p=0,m=f.length;p<m;p++){const y=f[p];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=_.length;p<m;p++){const y=_[p],v=y[0]+u,x=y[1]+u,C=y[2]+u;n.push(v,x,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Zy(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new ga(n,t.curveSegments)}}function Zy(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class fi extends ze{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new E,d=new E,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const y=[],v=m/n;let x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const A=C/e;u.x=-t*Math.cos(i+A*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+A*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(A+x,1-v),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const v=h[m][y+1],x=h[m][y],C=h[m+1][y],A=h[m+1][y+1];(m!==0||o>0)&&f.push(v,x,A),(m!==n-1||l<Math.PI)&&f.push(x,C,A)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zc extends ze{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new E,u=new E,d=new E;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(_,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ra extends ze{constructor(t=new wf(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new E,l=new E,c=new pt;let h=new E;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function _(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),y(),m()}function p(v){h=t.getPointAt(v/e,h);const x=o.normals[v],C=o.binormals[v];for(let A=0;A<=i;A++){const w=A/i*Math.PI*2,I=Math.sin(w),D=-Math.cos(w);l.x=D*x.x+I*C.x,l.y=D*x.y+I*C.y,l.z=D*x.z+I*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let x=1;x<=i;x++){const C=(i+1)*(v-1)+(x-1),A=(i+1)*v+(x-1),w=(i+1)*v+x,I=(i+1)*(v-1)+x;g.push(C,A,I),g.push(A,w,I)}}function y(){for(let v=0;v<=e;v++)for(let x=0;x<=i;x++)c.x=v/e,c.y=x/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ra(new ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Hc extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pi extends Hc{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return sn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ca extends ni{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Wt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}function qo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Jy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Qy(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function zu(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Pf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class po{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class tM extends po{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:er,endingEnd:er}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case nr:r=t,a=2*e-n;break;case aa:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nr:o=t,l=2*n-e;break;case aa:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*p+(1.5+f)*_+.5*g,x=f*p-f*_;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+y*o[c+C]+v*o[l+C]+x*o[u+C];return r}}class If extends po{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class eM extends po{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class gi{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qo(e,this.TimeBufferType),this.values=qo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qo(t.times,Array),values:qo(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new eM(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new If(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tM(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case mr:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Jy(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ga,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=mr;class br extends gi{}br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=to;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;class Nf extends gi{}Nf.prototype.ValueTypeName="color";class vr extends gi{}vr.prototype.ValueTypeName="number";class nM extends po{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)ge.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Ps extends gi{InterpolantFactoryMethodLinear(t){return new nM(this.times,this.values,this.getValueSize(),t)}}Ps.prototype.ValueTypeName="quaternion";Ps.prototype.DefaultInterpolation=mr;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;class Sr extends gi{}Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=to;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class xr extends gi{}xr.prototype.ValueTypeName="vector";class rc{constructor(t,e=-1,n,i=Sc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Wn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(sM(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(gi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=Qy(l);l=zu(l,1,h),c=zu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new vr(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const p=[],m=[];Pf(f,p,m,g),p.length!==0&&_.push(new u(d,p,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const p=[],m=[];for(let y=0;y!==d[g].morphTargets.length;++y){const v=d[g];p.push(v.time),m.push(v.morphTarget===_?1:0)}i.push(new vr(".morphTargetInfluence["+_+"]",p,m))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(xr,f+".position",d,"pos",i),n(Ps,f+".quaternion",d,"rot",i),n(xr,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function iM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vr;case"vector":case"vector2":case"vector3":case"vector4":return xr;case"color":return Nf;case"quaternion":return Ps;case"bool":case"boolean":return br;case"string":return Sr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function sM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=iM(s.type);if(s.times===void 0){const e=[],n=[];Pf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Yi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class rM{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const oM=new rM;class Er{constructor(t){this.manager=t!==void 0?t:oM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Er.DEFAULT_MATERIAL_NAME="__DEFAULT";const Si={};class aM extends Error{constructor(t,e){super(t),this.response=e}}class Df extends Er{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Yi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Si[t]!==void 0){Si[t].push({onLoad:e,onProgress:n,onError:i});return}Si[t]=[],Si[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Si[t],u=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0;let _=0;const p=new ReadableStream({start(m){y();function y(){u.read().then(({done:v,value:x})=>{if(v)m.close();else{_+=x.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let A=0,w=h.length;A<w;A++){const I=h[A];I.onProgress&&I.onProgress(C)}m.enqueue(x),y()}})}}});return new Response(p)}else throw new aM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Yi.add(t,c);const h=Si[t];delete Si[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Si[t];if(h===void 0)throw this.manager.itemError(t),c;delete Si[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class lM extends Er{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Yi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=eo("img");function l(){h(),Yi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class cM extends Er{constructor(t){super(t)}load(t,e,n,i){const r=new Xe,o=new lM(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class La extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}const yl=new Kt,Hu=new E,Gu=new E;class Gc{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lc,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class hM extends Gc{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=gr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Uf extends La{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Vu=new Kt,Or=new E,Ml=new E;class uM extends Gc{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Or.setFromMatrixPosition(t.matrixWorld),n.position.copy(Or),Ml.copy(n.position),Ml.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ml),n.updateMatrixWorld(),i.makeTranslation(-Or.x,-Or.y,-Or.z),Vu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vu)}}class dM extends La{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class fM extends Gc{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vc extends La{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new fM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ff extends La{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Kr{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class pM extends Er{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Yi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Yi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Yi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Yi.add(t,l),r.manager.itemStart(t)}}class mM{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Wu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Wu(){return(typeof performance>"u"?Date:performance).now()}class gM{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){ge.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const o=this._workIndex*r;ge.multiplyQuaternionsFlat(t,o,t,e,t,n),ge.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){const a=e+o;t[a]=t[a]+t[n+o]*i}}}const Wc="\\[\\]\\.:\\/",_M=new RegExp("["+Wc+"]","g"),$c="[^"+Wc+"]",vM="[^"+Wc.replace("\\.","")+"]",xM=/((?:WC+[\/:])*)/.source.replace("WC",$c),yM=/(WCOD+)?/.source.replace("WCOD",vM),MM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),bM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),SM=new RegExp("^"+xM+yM+MM+bM+"$"),EM=["material","materials","bones","map"];class TM{constructor(t,e,n){const i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class me{constructor(t,e,n){this.path=e,this.parsedPath=n||me.parseTrackName(e),this.node=me.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new me.Composite(t,e,n):new me(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_M,"")}static parseTrackName(t){const e=SM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);EM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=me.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}me.Composite=TM;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class wM{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,o=r.length,a=new Array(o),l={endingStart:er,endingEnd:er};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=wm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Rm:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Sc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const o=n===Am;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===Tm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=nr,i.endingEnd=nr):(t?i.endingStart=this.zeroSlopeAtStart?nr:er:i.endingStart=aa,e?i.endingEnd=this.zeroSlopeAtEnd?nr:er:i.endingEnd=aa)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}}const AM=new Float32Array(1);class RM extends Ds{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const d=i[u],f=d.name;let g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const _=e&&e._propertyBindings[u].binding.parsedPath;g=new gM(me.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new If(new Float32Array(2),new Float32Array(2),1,AM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let o=typeof t=="string"?rc.findByName(i,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Sc),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new wM(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){const n=e||this._root,i=n.uuid,r=typeof t=="string"?rc.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const $u=new Kt;class CM{constructor(t,e,n=0,i=1/0){this.ray=new fo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Rc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $u.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(t,e=!0,n=[]){return oc(t,this,n,e),n.sort(Xu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)oc(t[i],this,n,e);return n.sort(Xu),n}}function Xu(s,t){return s.distance-t.distance}function oc(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)oc(i[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mc);function Is(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ze;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=qu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const g=qu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function qu(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ue(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Yu(s,t){if(t===Cm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Zl||t===Jd){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Zl)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}const Rn=-1.1,Of=.88,Bf=.92,ro=Of,oo=Bf,LM=1.33,PM=[{x:-.893,z:-.325},{x:-1.182,z:-.923},{x:-1.046,z:-1.61},{x:-.588,z:-2.193},{x:.588,z:-2.193},{x:1.046,z:-1.61},{x:1.182,z:-.923},{x:.893,z:-.325}];function Xc(s){if(s===9)return{seats:PM.map(a=>({...a})),dealer:{x:0,z:-2.3}};const t=Math.max(1,s-1),e=Math.ceil(t/2),n=270/t,i=(a,l)=>{const c=a*Math.PI/180;return{x:Math.cos(c)*ro*l,z:Rn+Math.sin(c)*oo*l}},r=[];let o={x:0,z:-2.3};for(let a=0;a<=t;a++){const l=135+a*n;a===e?o=i(l,1.3):r.push(i(l,LM))}return{seats:r,dealer:o}}function IM(s){const t=-s.x,e=Rn-s.z,n=Math.hypot(t,e)||1,i={x:t/n,z:e/n};return{toC:i,side:{x:-i.z,z:i.x}}}const NM=[100,500,1e3,5e3,25e3,1e5,5e5,25e5],DM=20;function UM(s,t=100){const e=s.filter(a=>a>0);if(!e.length)return t;const n=e.reduce((a,l)=>a+l,0)/e.length,i=Math.max(t,n/DM),r=10**Math.floor(Math.log10(i)),o=i/r;return(o<1.5?1:o<3.5?2:o<7.5?5:10)*r}function FM(s,t,e=0,n=10,i=120){if(!(s>0)||!(t>0))return[];const r=Math.min(i,Math.max(1,Math.round(s/t))),o=[];for(let a=r,l=0;a>0;l++){const c=Math.min(n,a);o.push({denom:(e*3+l*5)%NM.length,count:c}),a-=c}return o}function OM(s,t,e){const n=new Set(s),i=[];for(let r=1;r<=e;r++){const o=(t+r)%e;n.has(o)&&i.push(o)}return[...i,...i]}const le={dealGap:.15,dealWindup:.105,dealGrip:.067,dealReturn:.045,dealFly:.28,burnFly:.18,boardFirst:.33,boardGap:.16,boardSlide:.3,flipGap:.14,flip:.22,riverSlowWait:.7,riverSlowFlip:1.1};function BM(s){return s>0?Math.round((le.dealWindup+(s-1)*le.dealGap+le.dealFly+.12)*1e3):0}function kf(s,t){const e=s==="flop"?3:1,n=s==="river"&&t,i=n?le.riverSlowFlip:le.flip,r=le.boardFirst+(e-1)*le.boardGap+le.boardSlide+(n?le.riverSlowWait:0),o=Array.from({length:e},(a,l)=>({release:le.boardFirst+l*le.boardGap,flip:r+l*le.flipGap}));return{slow:n,flipDuration:i,cards:o,end:r+(e-1)*le.flipGap+i+(n?.5:.12)}}function kM(s,t){return Math.round(kf(s,t).end*1e3)}const cn={line:.632,oppCard:.62,cardGap:0,puckR:.1,tentScale:1,boardZ:-.948,pot:[-.16,.749],normal:{pull:.236,cards:[-10.366,.754],stack:[4.788,.742],bet:[12.883,.366],puck:[9.823,.209],tent:[-2.754,.513],fold:[-2.754,.513],show:[7,.6]},near:{pull:.555,cards:[-9.752,.751],stack:[3.306,.741],bet:[26.002,.563],puck:[4.928,.749],tent:[6.414,.513],fold:[6.414,.513],show:[0,.86]},hero:{stack:{x:.36,z:-.3},bet:{x:-.074,z:-.756},puck:{x:-.333,z:-.404},tent:{x:.006,z:-.614},fold:{x:.006,z:-.614},showTent:{x:0,z:-.468,scale:.52}},hole:[{x:-.108,z:-.52,ry:.06},{x:.108,z:-.52,ry:-.06}],heroShowZ:-.5,fold:{push:[0,0],across:.008,jitter:.004,spread:[.01,.025],yaw:.18,twist:[.03,.1]},heroFold:{scale:.62,across:.01,jitter:.005,spread:[.015,.035],yaw:.18,twist:[.03,.1]}},ju=cn.line,Ku=.104;function zM(s){const t=s<=4?2:3,e=Math.ceil(s/t);return Array.from({length:s},(n,i)=>{const r=i/t|0,o=Math.min(t,s-r*t);return{a:(i%t-(o-1)/2)*Ku,b:(r-(e-1)/2)*Ku}})}function Zu(s,t=cn){const e=Xc(s).dealer,n=Math.atan2((e.z-Rn)/oo,e.x/ro)+t.pot[0]*Math.PI/180;return{x:Math.cos(n)*ro*t.pot[1],z:Rn+Math.sin(n)*oo*t.pot[1]}}function HM(s,t=cn){const e=Xc(s),n=[],i=t.hero;n.push({L:0,seat:{x:0,z:0},sign:0,toC:{x:0,z:-1},side:{x:1,z:0},near:!1,cards:{x:0,z:-.5},stack:i.stack,bet:i.bet,puck:i.puck,tent:i.tent,fold:i.fold,show:{x:0,z:-.53}});for(let r=1;r<s;r++){const o=e.seats[r-1],a=r===1||r===s-1,l=o.x<0?1:-1,c=Math.atan2((o.z-Rn)/oo,o.x/ro)*180/Math.PI,h=a?t.near:t.normal,u=a?90:-90,d=(c-u+540)%360-180,f=u+d*(1-h.pull),g=(m,[y,v])=>{const x=(m+l*y)*Math.PI/180;return{x:Math.cos(x)*ro*v,z:Rn+Math.sin(x)*oo*v}},{toC:_,side:p}=IM(o);n.push({L:r,seat:o,sign:l,toC:_,side:p,near:a,cards:g(c,h.cards),stack:g(c,h.stack),bet:g(f,h.bet),puck:g(f,h.puck),tent:g(f,h.tent),fold:g(f,h.fold),show:g(c,h.show)})}return n}function GM(s,t){const e=(o,a)=>o+t()*(a-o),n=e(s.push[0],s.push[1]),i=e(-s.across,s.across),r=e(-s.yaw,s.yaw);return[0,1].map(o=>{const a=n+e(-s.jitter,s.jitter),l=i+(o-.5)*e(s.spread[0],s.spread[1]);return{u:a,w:l,yaw:r+(o?1:-1)*e(s.twist[0],s.twist[1])}})}function VM(s,t){const e=(r,o)=>r+t()*(o-r),n=e(-s.across,s.across),i=e(-s.yaw,s.yaw);return[0,1].map(r=>{const o=e(-s.jitter,s.jitter);return{dx:n+(r-.5)*e(s.spread[0],s.spread[1]),dz:o,ry:i+(r?1:-1)*e(s.twist[0],s.twist[1])}})}const WM=dp,an=up(WM);let Br=null;function $M(){if(Br)return Br;try{Br=Object.assign({})}catch{Br={}}return Br}function qc(s){return typeof s!="string"?null:s.startsWith("game:")?`./${s.slice(5)}`:s.startsWith("pack:")?$M()[`../../packs/${s.slice(5)}`]??null:null}const ae={ink:"#1a1423",black:"#120d1c",cream:"#fff5dc",white:"#ffffff",wine:"#a3172f",plumDark:"#2a2238",amberDark:"#f5c02e",wood:"#b07a4f",red:"#e83b3b",navy:"#1a2f6e",teal:"#2ec4a8",grey:"#7d7396",olive:"#2e9a4f",brown:"#7a4a2c",skin:"#ffd9b8",blue:"#2a5bd7",orange:"#f07f1f",sky:"#4fa3ff",beigeDark:"#cdb48a"},Vn='"Avenir Next", "Arial Black", "Helvetica Neue", Arial, sans-serif';function Cn(s,t,e,{repeat:n=!1,mip:i=!0}={}){const r=document.createElement("canvas");r.width=s,r.height=t;const o=r.getContext("2d");e(o,s,t);const a=new xy(r);return a.magFilter=en,a.minFilter=i?di:en,a.generateMipmaps=i,a.anisotropy=4,n&&(a.wrapS=a.wrapT=Cs),a.userData.base=r,a.userData.refresh=()=>{a.needsUpdate=!0},a}function Tr(s,t,e=null){if(!t)return Promise.resolve(!1);const n=qc(t);return n?ta(n).then(i=>{const r=s.userData.base,[o,a,l,c]=e??[0,0,r.width,r.height],h=r.getContext("2d");return h.clearRect(o,a,l,c),h.drawImage(i,o,a,l,c),s.userData.refresh(),!0},()=>(console.warn(`[look] image failed to load: ${t}`),!1)):(console.warn(`[look] asset not found: ${t}`),Promise.resolve(!1))}function Qi(s,t,e,n,i){s.measureText(t).width>i?s.fillText(t,e,n,i):s.fillText(t,e,n)}function Zr(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}function ts(s,t,e,n,i,r){s.fillStyle=r;const o=i*.27;if(t==="h")s.beginPath(),s.moveTo(e,n+i*.48),s.bezierCurveTo(e-i*.62,n+i*.05,e-i*.45,n-i*.55,e,n-i*.22),s.bezierCurveTo(e+i*.45,n-i*.55,e+i*.62,n+i*.05,e,n+i*.48),s.fill();else if(t==="d")s.beginPath(),s.moveTo(e,n-i*.52),s.quadraticCurveTo(e+i*.16,n-i*.16,e+i*.4,n),s.quadraticCurveTo(e+i*.16,n+i*.16,e,n+i*.52),s.quadraticCurveTo(e-i*.16,n+i*.16,e-i*.4,n),s.quadraticCurveTo(e-i*.16,n-i*.16,e,n-i*.52),s.fill();else if(t==="s")s.beginPath(),s.moveTo(e,n-i*.5),s.bezierCurveTo(e+i*.62,n-i*.02,e+i*.45,n+i*.5,e+i*.04,n+i*.18),s.lineTo(e-i*.04,n+i*.18),s.bezierCurveTo(e-i*.45,n+i*.5,e-i*.62,n-i*.02,e,n-i*.5),s.fill(),s.beginPath(),s.moveTo(e-i*.05,n+i*.1),s.lineTo(e+i*.05,n+i*.1),s.lineTo(e+i*.17,n+i*.5),s.lineTo(e-i*.17,n+i*.5),s.closePath(),s.fill();else{s.beginPath();for(const[a,l]of[[0,-.22],[-.23,.08],[.23,.08]])s.moveTo(e+a*i+o,n+l*i),s.arc(e+a*i,n+l*i,o,0,Math.PI*2);s.fill(),s.beginPath(),s.moveTo(e-i*.05,n),s.lineTo(e+i*.05,n),s.lineTo(e+i*.17,n+i*.5),s.lineTo(e-i*.17,n+i*.5),s.closePath(),s.fill()}}const Jr=128,li=178;function XM(s){Zr(s,2,2,Jr-4,li-4,11)}const bl=new Map;function ta(s){return bl.has(s)||bl.set(s,new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=s})),bl.get(s)}function qM(s,t){const{paper:e,border:n,ink:i}=t.cards.back;XM(s),s.fillStyle=e,s.fill(),s.lineWidth=2.5,s.strokeStyle=n,s.stroke(),Zr(s,10,10,Jr-20,li-20,4),s.fillStyle=e,s.fill(),s.save(),s.clip(),s.strokeStyle=i,s.lineWidth=3.2;for(let r=-li;r<Jr+li;r+=9)s.beginPath(),s.moveTo(r,0),s.lineTo(r+li,li),s.stroke(),s.beginPath(),s.moveTo(r,li),s.lineTo(r+li,0),s.stroke();s.restore();for(const[r,o,a]of[[24,30,!1],[Jr-24-70,li-30-26,!0]]){s.save(),s.translate(r+35,o+13),a&&s.rotate(Math.PI),s.fillStyle=e,s.fillRect(-35,-13,70,26),s.strokeStyle=i,s.lineWidth=2,s.strokeRect(-35,-13,70,26),ts(s,t.logo.symbol,-22,0,16,i),s.fillStyle=i,s.font=`800 10px ${Vn}`,s.textAlign="left",s.textBaseline="middle";const[l,c]=t.logo.words;c===void 0?Qi(s,l,-12,.5,45):(Qi(s,l,-12,-5,45),Qi(s,c,-12,6,45)),s.restore()}}const Ce={W:2048,H:1024,cw:157,ch:204,fx:4,fy:2,fw:148,fh:199},YM="A23456789TJQK",jM="shdc";function ac(s,t){const e=s?YM.indexOf(s):0,n=s?jM.indexOf(t):4;if(e<0||n<0)throw new Error(`沒有這張牌:${s}${t}`);const i=e*Ce.cw+Ce.fx,r=n*Ce.ch+Ce.fy;return[i/Ce.W,1-(r+Ce.fh)/Ce.H,(i+Ce.fw)/Ce.W,1-r/Ce.H]}function KM(s=an){const t=Cn(Ce.W,Ce.H,o=>{o.save(),o.translate(Ce.fx,4*Ce.ch+Ce.fy),o.scale(Ce.fw/Jr,Ce.fh/li),qM(o,s),o.restore()}),e="./cards/atlas.webp";let n=qc(s.cards.face);n||(console.warn(`[look] asset not found: ${s.cards.face}`),n=e);const r=(n===e?ta(n):ta(n).catch(()=>(console.warn(`[look] image failed to load: ${s.cards.face}`),ta(e)))).then(o=>{t.userData.base.getContext("2d").drawImage(o,0,0,Ce.W,Ce.H),t.userData.refresh()}).then(()=>Tr(t,s.cards.back.image,[Ce.fx,4*Ce.ch+Ce.fy,Ce.fw,Ce.fh]));return{tex:t,ready:r}}function ZM(s=an){return Cn(128,128,t=>{const e="rgb(0,255,0)",n="rgb(0,0,255)",i="rgb(255,0,0)",r="rgb(255,255,255)";t.fillStyle="rgb(0,0,0)",t.fillRect(0,0,128,128);for(let l=0;l<8;l++)t.fillStyle=l%2?n:e,t.fillRect(l*8+2,112,4,16);const o=96,a=32;for(let l=0;l<8;l++){const c=l/8*Math.PI*2-.16,h=c+.32;t.fillStyle=l%2?n:e,t.beginPath(),t.arc(o,a,31,c,h),t.arc(o,a,24,h,c,!0),t.closePath(),t.fill()}t.fillStyle=i,t.beginPath(),t.arc(o,a,19,0,Math.PI*2),t.fill(),t.strokeStyle=r,t.lineWidth=1.6,t.beginPath(),t.arc(o,a,16,0,Math.PI*2),t.stroke(),ts(t,s.logo.symbol,o,a,16,r)})}function JM(){return Cn(256,128,s=>{s.fillStyle=ae.white,s.fillRect(0,0,256,128),s.strokeStyle="#c9c2d8",s.lineWidth=3,s.beginPath(),s.arc(64,64,56,0,Math.PI*2),s.stroke(),s.fillStyle=ae.ink,s.font=`900 23px ${Vn}`,s.textAlign="center",s.textBaseline="middle",s.fillText("DEALER",64,65),s.fillStyle=ae.ink,s.fillRect(128,0,128,10),s.fillRect(128,118,128,10)})}const ao={side:.2,round:.022,box:.2,minX:-.1,minY:-.0577};function zf(s=1){const t=ao.side*Math.sqrt(3)/2*s,e=ao.side*s;return[[0,2*t/3],[-e/2,-t/3],[e/2,-t/3]]}function QM(){const s=ao,t=([n,i])=>[128*(n-s.minX)/s.box,128*(1-(i-s.minY)/s.box)],e=(n,i,r)=>{const o=zf(i).map(t);n.beginPath();for(let a=0;a<3;a++){const l=o[a],c=o[(a+1)%3],h=o[(a+2)%3],u=[(l[0]+c[0])/2,(l[1]+c[1])/2];a===0&&n.moveTo(u[0],u[1]),n.arcTo(c[0],c[1],h[0],h[1],r),n.lineTo((c[0]+h[0])/2,(c[1]+h[1])/2)}n.closePath()};return Cn(256,128,n=>{n.fillStyle="#d3202f",n.fillRect(0,0,256,128),n.fillStyle="#a3172f",n.fillRect(128,0,128,128),n.strokeStyle=ae.white,n.lineWidth=4.5,e(n,.8,8),n.stroke(),n.fillStyle=ae.white,n.font=`900 21px ${Vn}`,n.textAlign="center",n.textBaseline="middle";const[i,r]=t([0,0]);n.fillText("ALL IN",i,r+6)})}function tb(s=an){const t=s.table.felt,e=Cn(512,512,(n,i,r)=>{n.fillStyle=t.color,n.fillRect(0,0,i,r),n.strokeStyle=t.line,n.lineWidth=5,n.beginPath(),n.ellipse(i/2,r/2,i/2*ju,r/2*ju,0,0,Math.PI*2),n.stroke(),ts(n,s.logo.symbol,i/2,66,44,t.mark)});return Tr(e,t.image),e}function eb(s=an){const t=s.venue.hall.carpet,e=Cn(128,128,n=>{n.fillStyle=t.base,n.fillRect(0,0,128,128);for(const[i,r]of[[32,32],[96,96]]){n.strokeStyle=t.ring,n.lineWidth=4,n.beginPath(),n.arc(i,r,18,0,Math.PI*2),n.stroke(),n.strokeStyle=t.innerRing,n.lineWidth=3,n.beginPath(),n.arc(i,r,9,0,Math.PI*2),n.stroke(),n.fillStyle=t.dots;for(let o=0;o<8;o++){const a=o/8*Math.PI*2;n.beginPath(),n.arc(i+Math.cos(a)*25,r+Math.sin(a)*25,3.5,0,Math.PI*2),n.fill()}n.fillStyle=t.center,n.beginPath(),n.arc(i,r,4,0,Math.PI*2),n.fill()}for(const[i,r]of[[96,32],[32,96]])n.fillStyle=t.diamond,n.beginPath(),n.moveTo(i,r-16),n.lineTo(i+16,r),n.lineTo(i,r+16),n.lineTo(i-16,r),n.closePath(),n.fill(),n.strokeStyle=t.diamondEdge,n.lineWidth=3,n.stroke(),n.fillStyle=t.diamondDot,n.beginPath(),n.arc(i,r,3,0,Math.PI*2),n.fill()},{repeat:!0});return Tr(e,t.image),e}function nb(s=an){const t=s.venue.hall.wall,e=Cn(128,128,n=>{n.fillStyle=t.base,n.fillRect(0,0,128,128),n.strokeStyle=t.panel,n.lineWidth=3,n.strokeRect(14,14,100,66),n.fillStyle=t.panel,n.fillRect(0,0,5,128),n.fillStyle=t.trim,n.fillRect(0,4,128,4),n.fillStyle=t.wainscot,n.fillRect(0,92,128,36),n.fillStyle=t.wainscotTop,n.fillRect(0,92,128,4)},{repeat:!0});return Tr(e,t.image),e}function ar(s,t=an){const e=t.venue.hall.screens,n=Cn(256,128,i=>{const r=i.createLinearGradient(0,0,0,128);if(r.addColorStop(0,e.top),r.addColorStop(1,e.bottom),i.fillStyle=r,i.fillRect(0,0,256,128),i.strokeStyle=e.frame,i.lineWidth=4,i.strokeRect(2,2,252,124),i.textBaseline="middle",s===2||s===3){i.fillStyle=s===2?e.finalBackground:e.handBackground,i.fillRect(4,4,248,120),i.strokeStyle=e.highlight,i.lineWidth=4,i.strokeRect(8,8,240,112),i.textAlign="center",i.font=`900 ${s===2?38:32}px ${Vn}`,i.fillStyle=e.highlight,i.fillText(s===2?"FINAL":"HAND FOR",128,46),i.fillStyle=e.text,i.fillText(s===2?"TABLE":"HAND",128,88);return}if(s===1){i.font=`900 26px ${Vn}`,i.fillStyle=e.highlight,i.fillText("LEVEL 7",16,26),i.font=`700 20px ${Vn}`;for(let l=0;l<3;l++)i.fillStyle=e.text,i.fillText(`${l+1}`,16,60+l*24),i.fillStyle=e.accent,i.fillRect(40,52+l*24,150-l*30,14);return}ts(i,t.logo.symbol,46,64,56,e.text),i.font=`900 40px ${Vn}`;const[o,a]=t.logo.words;if(a===void 0){i.fillStyle=e.text,Qi(i,o,86,67,162);return}i.fillStyle=e.text,Qi(i,o,86,46,162),i.fillStyle=e.accent,Qi(i,a,92,88,156)});return s===0&&Tr(n,e.image),n}function ib(s=an){const t=s.venue.hall.ceiling,e=Cn(64,64,n=>{n.fillStyle=t.base,n.fillRect(0,0,64,64),n.fillStyle=t.grid,n.fillRect(0,0,64,4),n.fillRect(0,0,4,64),n.fillStyle=t.light,n.beginPath(),n.arc(34,34,5,0,Math.PI*2),n.fill()},{repeat:!0});return Tr(e,t.image),e}const tn={cols:16,rows:4,dealer:12,FRONT:0,BACK:1,LEFT:2,RIGHT:3};function sb(s=an){const t=s.dealer.far,e=[ae.plumDark,ae.grey,ae.red,ae.blue,ae.cream,ae.olive,ae.orange,ae.black,ae.sky,ae.wine,ae.beigeDark,ae.teal],n=[ae.brown,ae.grey,ae.cream,ae.wood,ae.white,ae.black,ae.amberDark,"#b4accb"],i=(o,a,l,c,h)=>{o.beginPath(),o.ellipse(a,l,c,h,0,0,Math.PI*2),o.fill()},r=(o,a,l,c)=>{const h=l?t.jacket:e[a%e.length],u=n[(a*5+1)%n.length],d=!l&&a%3===0?e[(a+3)%e.length]:null,f=a%2===0;if(c===tn.FRONT||c===tn.BACK){o.fillStyle=h,Zr(o,6,62,52,62,16),o.fill(),l&&c===tn.FRONT&&(o.fillStyle=t.shirt,o.fillRect(27,64,10,60),o.fillStyle=t.tie,o.fillRect(28,68,8,5)),o.fillStyle=u;for(const[g,_]of f?[[16,14],[48,14]]:[[8,26],[56,26]])i(o,g,_,9,9);if(i(o,32,38,24,22),d&&(o.fillStyle=d,o.beginPath(),o.ellipse(32,24,24,12,0,Math.PI,Math.PI*2),o.fill(),c===tn.FRONT&&o.fillRect(32,22,26,5)),c===tn.FRONT){if(o.fillStyle=ae.black,o.fillRect(19,42,9,3),o.fillRect(36,42,9,3),!l&&a%2===0){o.fillStyle=ae.white,o.strokeStyle=ae.ink,o.lineWidth=1.5;for(const g of[22,32])o.fillRect(g,74,10,14),o.strokeRect(g,74,10,14)}l&&(o.fillStyle=ae.white,o.fillRect(24,80,16,4))}else l&&(o.fillStyle=t.shirt,o.fillRect(6,62,52,4));return}o.fillStyle=h,Zr(o,14,62,38,62,14),o.fill(),l&&(o.fillStyle=t.shirt,o.fillRect(40,64,8,60)),o.fillStyle=u,i(o,f?24:16,f?14:26,8,9),i(o,30,38,21,21),i(o,47,45,10,8),d&&(o.fillStyle=d,o.beginPath(),o.ellipse(30,26,22,11,0,Math.PI,Math.PI*2),o.fill(),o.fillRect(30,24,26,5)),o.fillStyle=ae.black,o.fillRect(40,38,6,3),i(o,56,44,2.5,2.5),o.fillStyle=h,Zr(o,34,76,26,12,6),o.fill()};return Cn(1024,512,o=>{for(let a=0;a<=tn.dealer;a++)for(let l=0;l<tn.rows;l++)o.save(),o.translate(a*64,l*128),l===tn.LEFT&&(o.translate(64,0),o.scale(-1,1)),r(o,a,a===tn.dealer,l===tn.LEFT?tn.RIGHT:l),o.restore()})}function rb(s=an){const t=s.scoreboard.screen,e=Cn(256,128,()=>{});return e.userData.draw=(n,i)=>{const r=e.userData.base.getContext("2d");r.fillStyle=t.background,r.fillRect(0,0,256,128),r.fillStyle=t.bars,r.fillRect(0,0,256,6),r.fillRect(0,122,256,6),r.textAlign="center",r.textBaseline="middle",r.fillStyle=t.time,r.font=`900 64px ${Vn}`,r.fillText(n,128,52),r.fillStyle=t.info,r.font=`800 24px ${Vn}`,r.fillText(i,128,104),e.userData.refresh()},e}const ob={normal:["normal","smile"],poker:["poker","flat"],happy:["happy","grin"],shock:["shock","o"],think:["think","frown"],blink:["blink",null]},Js=64*(10/14),ab={panda:{iris:"#1a1423",lid:"#24212b",rx:7,ry:7.5},white_cat:{iris:"#1fa7a8",lid:"#f8f5f0",rx:8.5,ry:9}};function Ju(s,t,e,n,i,r){const o=ae.black;s.lineCap="round";const a=(g,_)=>{s.strokeStyle=o,s.lineWidth=3.2,s.beginPath(),s.moveTo(t-9,e-15+g-_*r),s.lineTo(t+9,e-15+g+_*r),s.stroke()};if(i==="happy"){s.strokeStyle=o,s.lineWidth=3.6,s.beginPath(),s.arc(t,e+5,8,Math.PI*1.1,Math.PI*1.9),s.stroke(),a(-3,0);return}if(i==="blink"){s.strokeStyle=o,s.lineWidth=3.4,s.beginPath(),s.moveTo(t-8,e+1),s.lineTo(t+8,e+1),s.stroke(),a(0,n==="leopard"?2:0);return}const l=n==="leopard",c=ab[n],h=i==="shock"?1.25:1,u=(c?.rx??(l?9:7.5))*h,d=(c?.ry??(l?6:8))*h,f=l||!!c||i==="shock"||i==="think";if(s.fillStyle=f?ae.white:o,s.beginPath(),s.ellipse(t,e,u,d,0,0,Math.PI*2),s.fill(),s.strokeStyle=o,s.lineWidth=2.4,s.stroke(),f){const g=i==="think"?-3:0,_=i==="think"?2*r:0,p=i==="shock"?2.6:4.2;s.fillStyle=c&&i!=="shock"?c.iris:l&&i!=="shock"?"#5f8f3a":o,s.beginPath(),s.arc(t+_,e+g,p,0,Math.PI*2),s.fill(),l&&i!=="shock"&&(s.fillStyle=o,s.fillRect(t+_-1,e+g-p,2,p*2))}s.fillStyle=ae.white,s.beginPath(),s.arc(t-u*.35,e-d*.35,1.8,0,Math.PI*2),s.fill(),i==="poker"&&(s.fillStyle=c?c.lid:l?"#d8ccc4":"#7a4a2c",s.fillRect(t-u-2,e-d-2,u*2+4,d+1),s.strokeStyle=o,s.lineWidth=3,s.beginPath(),s.moveTo(t-u,e-1),s.lineTo(t+u,e-1),s.stroke()),a(i==="shock"?-5:i==="think"?-3:0,l&&i==="normal"?2:i==="think"?-2:0)}function Qu(s,t,e,n,i,r){const o=e+i/2,a=n+r/2;s.strokeStyle=ae.black,s.lineWidth=2.6,s.lineCap="round",s.beginPath(),t==="smile"?(s.arc(o-6,a-3,6,.15*Math.PI,.9*Math.PI),s.moveTo(o+12,a-2),s.arc(o+6,a-3,6,.1*Math.PI,.85*Math.PI),s.stroke()):t==="flat"?(s.moveTo(o-9,a),s.lineTo(o+9,a),s.stroke()):t==="frown"?(s.arc(o,a+7,8,1.2*Math.PI,1.8*Math.PI),s.stroke()):t==="grin"?(s.moveTo(o-11,a-4),s.lineTo(o+11,a-4),s.arc(o,a-4,11,0,Math.PI),s.closePath(),s.fillStyle="#c8202c",s.fill(),s.stroke()):(s.ellipse(o,a,6,7,0,0,Math.PI*2),s.fillStyle="#c8202c",s.fill(),s.stroke())}function td(s,t,e,n){const r="#241d22";if(s.save(),s.translate(t+n*4.5,20+5.5),s.rotate(-n*28*Math.PI/180),s.fillStyle=r,s.beginPath(),s.ellipse(0,0,16.5,21,0,0,Math.PI*2),s.fill(),s.restore(),s.lineCap="round",e==="blink"){s.strokeStyle="#9a939c",s.lineWidth=2.8,s.beginPath(),s.arc(t,15,10,.2*Math.PI,.8*Math.PI),s.stroke();return}if(e==="happy"){s.strokeStyle="#ffffff",s.lineWidth=4.2,s.beginPath(),s.arc(t,27,10,1.17*Math.PI,1.83*Math.PI),s.stroke();return}const o=e==="shock"?1.1:1,a=13.3*o,l=10.7*o;s.fillStyle="#ffffff",s.beginPath(),s.ellipse(t,20,a,l,0,0,Math.PI*2),s.fill();const c=e==="think"?-n*1:e==="shock"?0:-n*2.5,h=e==="think"?-4.5:e==="shock"?0:1.5,u=e==="shock"?.7:1;s.fillStyle="#100c10",s.beginPath(),s.ellipse(t+c,20+h,3.3*u,2.7*u,0,0,Math.PI*2),s.fill(),e==="poker"&&(s.save(),s.beginPath(),s.ellipse(t,20,a+.5,l+.5,0,0,Math.PI*2),s.clip(),s.fillStyle=r,s.fillRect(t-a-1,20-l-1,a*2+2,l*.95),s.restore())}function lb(s,t,e=!1){const[n,i]=ob[t];return Cn(128,64,r=>{if(s==="panda"){td(r,34,e?"blink":n,-1),td(r,94,e?"blink":n,1),i&&Qu(r,i,0,Js,128/3,64-Js);return}Ju(r,34,Js*.62,s,e?"blink":n,1),Ju(r,94,Js*.62,s,e?"blink":n,-1),i&&Qu(r,i,0,Js,128/3,64-Js)})}function cb(s,t,e,n,i,r,o){s.fillStyle=i,s.beginPath(),s.arc(t,e,n,0,Math.PI*2),s.fill(),s.fillStyle=r,s.beginPath(),s.arc(t,e,n*.86,0,Math.PI*2),s.fill(),s.fillStyle=i;for(let a=0;a<8;a++){const l=a/8*Math.PI*2;s.save(),s.translate(t+Math.cos(l)*n*.86,e+Math.sin(l)*n*.86),s.rotate(l),s.fillRect(-n*.1,-n*.16,n*.2,n*.32),s.restore()}s.fillStyle=i,s.beginPath(),s.arc(t,e,n*.6,0,Math.PI*2),s.fill(),ts(s,o,t,e+n*.02,n*.75,r)}function hb(s=an){const{neon:t,ring:e}=s.venue.final;return Cn(1024,128,n=>{n.fillStyle=e.background,n.fillRect(0,0,1024,128),n.fillStyle=t.teal,n.fillRect(0,0,1024,7),n.fillRect(0,121,1024,7),n.fillStyle=t.violet,n.fillRect(0,11,1024,3),n.fillRect(0,114,1024,3),n.textBaseline="middle",n.textAlign="center",cb(n,110,64,44,e.badgeLight,e.badgeDark,s.logo.symbol),n.font=`900 60px ${Vn}`,n.fillStyle=e.text,Qi(n,s.logo.words.join(" "),400,66,430),n.font=`900 44px ${Vn}`,n.fillStyle=e.highlight,n.fillText("FINAL TABLE",820,66),ts(n,"h",640,64,30,e.suits),ts(n,"d",990,64,30,e.suits)},{repeat:!0})}function ub(s=an){const{neon:t,rail:e}=s.venue.final;return Cn(1024,256,n=>{n.fillStyle=e.background,n.fillRect(0,0,1024,256),n.fillStyle=t.teal,n.fillRect(0,0,1024,14),n.fillStyle=t.violet,n.fillRect(0,240,1024,16),n.textBaseline="middle",n.textAlign="center",n.font=`900 108px ${Vn}`,n.fillStyle=e.text,Qi(n,s.logo.words.join(" "),360,132,740),[["s",e.text],["h",e.suits],["d",e.suits],["c",e.text]].forEach(([i,r],o)=>ts(n,i,748+o*72,128,62,r))},{repeat:!0})}class Sl extends $n{constructor(t,e,n,i){super(),this.ax=t,this.az=e,this.y=n,this.cz=i}getPoint(t,e=new E){const n=t*Math.PI*2;return e.set(Math.cos(n)*this.ax,this.y,this.cz+Math.sin(n)*this.az)}}function ed(s,t,e=!1){const n=new Map;for(const i of t){i.updateMatrixWorld(!0);const r=i.geometry.clone().applyMatrix4(i.matrixWorld);n.has(i.material)||n.set(i.material,[]),n.get(i.material).push(r)}for(const[i,r]of n){const o=new Dt(Is(r,!1),i);e&&(o.userData.decal=!0),s.add(o)}}function db({T:s,sprite:t,crowdCols:e,clockTex:n,look:i=an}){const r=new Un;r.visible=!1;const o=[],a=[],l=i.venue.final,c=(V,H={})=>new nn({color:V,...H}),h=c(l.neon.teal),u=c(l.neon.violet),d=c(l.lamp),f=c(l.neon.ice),g=c(l.tableGlow),_=s.cz,p=(V,H,z,$=_)=>{const Y=new Dt(V.rotateX(-Math.PI/2),H);return Y.position.set(0,z,$),Y},m=(V,H,z,$,Y,U=160)=>new Dt(new Ra(new Sl(V,H,z,_),U,$,5,!0),Y);o.push(p(new hr(15,48),c(l.floor),.001,0));const y=new Dt(new $e(15,15,10,48,1,!0),c(l.wall,{side:rn}));y.position.y=5;const v=new Dt(new hr(15,48).rotateX(Math.PI/2),c(l.ceiling));v.position.y=10,o.push(y,v),a.push(m(14.8,14.8,1.35,.03,h,96),m(14.8,14.8,1.5,.02,u,96)),a.forEach(V=>{V.position.z=-_}),o.push(p(new hr(3.3,64),c(l.stage),.004)),a.push(p(new or(3.3,3.44,96),h,.006),p(new or(4.05,4.16,96),u,.006)),a.push(p(new or(2.3,2.36,80),c(l.stageRing),.006)),a.push(m(s.ax+.2,s.az+.2,s.y-.07,.013,h,120)),a.push(p(new or(.46,.62,40),g,.008));const x=ub(i);x.repeat.set(-9,1);const C=new Dt(new $e(6.2,6.2,1.05,96,1,!0),c(16777215,{map:x,side:rn}));C.position.set(0,.525,_),o.push(C),a.push(m(6.2,6.2,1.06,.03,h,120),m(6.2,6.2,.03,.025,u,120));for(const[V,H,z,$,Y]of[[6.75,.95,1.3,.64,0],[7.45,1.15,1.3,.66,.5]]){const U=1.3333333333333333*Math.PI,ct=Math.floor(V*U/$);for(let St=0;St<ct;St++){const Ht=-U/2+(St+Y)/ct*U,J=Math.sin(Ht)*V,X=_-Math.cos(Ht)*V;o.push(t(z*.5,z,J,H,X,(St*7+Math.round(V*3))%e,0,_))}}const A=[c(16777215,{map:ar(0,i)}),c(16777215,{map:ar(2,i)})];[-46,-23,0,23,46].forEach((V,H)=>{const z=V*Math.PI/180,$=new Dt(new An(2.6,1.3),A[H%2]);$.position.set(Math.sin(z)*12.5,2.3,-Math.cos(z)*12.5),$.lookAt(0,2.3,0),o.push($)});const w=hb(i);w.repeat.set(-7,1);const I=new Dt(new $e(1,1,1,120,1,!0),c(16777215,{map:w,side:rn}));I.scale.set(9.5,1,8.5),I.position.set(0,2.85,_),o.push(I),a.push(m(9.5,8.5,2.35,.045,h),m(9.5,8.5,3.35,.045,u));const D=new Sl(9.35,8.35,2.22,_),M=52;for(let V=0;V<M;V++){const H=D.getPoint(V/M),z=new Dt(new En(.2,.11,.2),V%2?f:d);z.position.copy(H),a.push(z)}const S=c(l.truss);o.push(m(9.2,8.2,3.55,.05,S),m(9.2,8.2,3.9,.05,S));const W=new Sl(9.2,8.2,3.72,_);for(let V=0;V<40;V++){const H=new Dt(new En(.05,.38,.05),S);H.position.copy(W.getPoint(V/40)),o.push(H)}const Q=new Dt(new En(2.16,1.12,.06),c(l.clockFrame));Q.position.set(0,2.85,_-8.5+.14);const N=new Dt(new An(2,1),c(16777215,{map:n}));return N.position.set(0,2.85,_-8.5+.18),r.add(Q,N),ed(r,o),ed(r,a,!0),{group:r,update(V){x.offset.x=(x.offset.x+V*.035)%1,w.offset.x=(w.offset.x-V*.012)%1}}}const Ri={y:.75,cz:-1.1,ax:.88,az:.92},Ns=.088*3*(360/484),We=.088*3,nd=.05,lc=.0085;let zi=null;function lo(){if(zi)return zi;const s=new Uint8Array([184,184,184,255,255,255,255,255]);return zi=new Ta(s,2,1,wn),zi.minFilter=zi.magFilter=Le,zi.generateMipmaps=!1,zi.needsUpdate=!0,zi}function De(s,t=null,e={}){return new Ca({color:s,map:t,gradientMap:lo(),...e})}class fb extends $n{constructor(t,e,n,i){super(),this.ax=t,this.az=e,this.y=n,this.cz=i}getPoint(t,e=new E){const n=t*Math.PI*2;return e.set(Math.cos(n)*this.ax,this.y,this.cz+Math.sin(n)*this.az)}}function id(s,t){const e=new wa;return e.absellipse(0,0,s,t,0,Math.PI*2,!1,0),e}const sd=[0,1,1,1,0,0,1,0];function Hf(s,t,[e,n,i,r]){const o=s.attributes.uv;for(let a=0;a<4;a++)o.setXY(t+a,e+sd[a*2]*(i-e),n+sd[a*2+1]*(r-n));o.needsUpdate=!0}let El=null;function rd(s){El??(El=new nn({map:s,alphaTest:.5}));const t=new An(Ns,We).rotateX(-Math.PI/2),e=new An(Ns,We).rotateX(Math.PI/2).translate(0,-5e-4,0),n=Is([t,e],!1);Hf(n,4,ac());const i=new Dt(n,El);return i.userData.sticker=!0,wi(i,null),i}function wi(s,t){s.userData.face!==t&&(s.userData.face=t,Hf(s.geometry,0,t?ac(t[0],t[1]):ac()))}function pb(){const s=new $e(nd,nd,lc,12,1),t=s.attributes.uv,e=s.index;for(const n of s.groups){const i=new Set;for(let r=n.start;r<n.start+n.count;r++){const o=e.getX(r);if(i.has(o))continue;i.add(o);const a=t.getX(o),l=t.getY(o);n.materialIndex===0?t.setXY(o,a*.5,l*.125):t.setXY(o,.5+a*.5,.5+l*.5)}}return s.clearGroups(),s}const mb=pb(),gb=s=>s.chips.denominations.map(t=>[t.color,...t.edges].map(e=>new Wt(e)));an.chips.denominations.length;class _b{constructor(t=1100,e=an){this.denoms=gb(e);const n=De(16777215,ZM(e));n.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 accentA;
attribute vec3 accentB;
varying vec3 vAccA;
varying vec3 vAccB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
	vAccA = accentA;
	vAccB = accentB;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAccA;
varying vec3 vAccB;`).replace("#include <map_fragment>","vec4 chipTex = texture2D( map, vMapUv );").replace("#include <color_fragment>",["#include <color_fragment>","vec3 chipBase = diffuseColor.rgb;","float chipInk = chipTex.r * chipTex.g * chipTex.b;","diffuseColor.rgb = mix( diffuseColor.rgb, vAccA, chipTex.g * ( 1.0 - chipTex.r ) );","diffuseColor.rgb = mix( diffuseColor.rgb, vAccB, chipTex.b * ( 1.0 - chipTex.r ) );","diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.97, 0.96, 0.93 ), chipTex.r * ( 1.0 - chipInk ) );","diffuseColor.rgb = mix( diffuseColor.rgb, chipBase, chipInk );"].join(`
`))},this.geo=mb.clone(),this.part=new Ss(new Float32Array(t),1),this.geo.setAttribute("part",this.part),this.accA=new Ss(new Float32Array(t*3),3),this.accB=new Ss(new Float32Array(t*3),3),this.geo.setAttribute("accentA",this.accA),this.geo.setAttribute("accentB",this.accB),this.mesh=new yf(this.geo,n,t),this.mesh.instanceColor=new Ss(new Float32Array(t*3),3),this.mesh.frustumCulled=!1,this.mesh.userData.sticker=!0,this.capacity=t,this.stacks=[]}add(t,e,n,i=1){const r={denom:t,count:e,pos:n.clone(),seed:i};return this.stacks.push(r),r}remove(t){const e=this.stacks.indexOf(t);e>=0&&this.stacks.splice(e,1)}update(){const t=this._t??(this._t={m:new Kt,q:new ge,up:new E(0,1,0),one:new E(1,1,1),p:new E}),{m:e,q:n,up:i,one:r}=t;let o=0;this.stacks.forEach((a,l)=>{if(!a.hidden)for(let c=0;c<a.count&&o<this.capacity;c++,o++){const h=Math.sin(a.seed*97+c*13.1)*.5+.5;n.setFromAxisAngle(i,h*6.28),e.compose(t.p.set(a.pos.x+(h-.5)*.004,a.pos.y+lc/2+c*lc,a.pos.z+Math.cos(c*7.7+a.seed)*.002),n,r),this.mesh.setMatrixAt(o,e);const[u,d,f]=this.denoms[a.denom%this.denoms.length];this.mesh.setColorAt(o,u),this.accA.setXYZ(o,d.r,d.g,d.b),this.accB.setXYZ(o,f.r,f.g,f.b),this.part.setX(o,l+1)}}),this.mesh.count=o,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.part.needsUpdate=!0,this.accA.needsUpdate=!0,this.accB.needsUpdate=!0}}function od(s){const t=new Un,e=new Dt(new $e(.052,.064,1,8),De(ae.navy)),n=new Dt(new $e(.058,.058,.035,8),De(ae.white)),i=De(ae.skin),r=new Dt(new fi(.056,10,8),i);r.scale.set(1,.72,1.25);const o=new Dt(new fi(.024,8,6),i);t.add(e,n,r,o),[e,n,r,o].forEach((c,h)=>{c.geometry.setAttribute("part",new Ue(new Float32Array(c.geometry.attributes.position.count).fill(h+1),1))}),t.userData.sticker=!0;const a=new E(0,1,0),l=new E;return t.userData.update=(c,h)=>{const u=l.subVectors(c,h),d=u.length();u.normalize(),e.position.copy(h).addScaledVector(u,d/2),e.quaternion.setFromUnitVectors(a,u),e.scale.set(1,d,1),n.position.copy(c).addScaledVector(u,-.01),n.quaternion.copy(e.quaternion),r.position.copy(c).addScaledVector(u,.055),r.quaternion.copy(e.quaternion),r.rotateX(Math.PI/2),o.position.copy(r.position).add(new E(-s*.05,.012,0))},t}function vb(s,t){const e=new Map;for(const n of t){n.updateMatrixWorld(!0);const i=n.geometry.clone().applyMatrix4(n.matrixWorld);e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(i)}for(const[n,i]of e)s.add(new Dt(Is(i,!1),n))}function xb(s,t=an){const e={pickTable:[]},n=t.venue.hall,i=t.table,r=[],o=new Un;s.add(o);const a=14,l=eb(t);l.repeat.set(20,20);const c=new Dt(new An(40,40),De(16777215,l));c.rotation.x=-Math.PI/2,o.add(c);const h=nb(t);h.repeat.set(26,2);const u=new Dt(new $e(a,a,8,48,1,!0),De(16777215,h,{side:rn}));u.position.y=4,o.add(u);const d=ib(t);d.repeat.set(14,14);const f=new Dt(new hr(a,48),new nn({map:d}));f.rotation.x=Math.PI/2,f.position.y=8,o.add(f);const g=De(n.columns.body),_=De(n.columns.cap);for(let X=0;X<16;X++){const ot=X/16*Math.PI*2,at=new Dt(new En(.7,8,.7),g);at.position.set(Math.sin(ot)*(a-.5),4,-Math.cos(ot)*(a-.5)),at.lookAt(0,4,0);const yt=new Dt(new En(1,.3,1),_);yt.position.set(at.position.x,6.6,at.position.z),r.push(at,yt)}const p=new nn({color:n.lamps});for(let X=0;X<8;X++){const ot=X/8*Math.PI*2+.2,at=new Dt(new kc(.45,0),p);at.scale.set(1.3,.7,1.3),at.position.set(Math.sin(ot)*8,6.4,-Math.cos(ot)*8),r.push(at)}const m=[new nn({map:ar(0,t)}),new nn({map:ar(1,t)})];for(let X=0;X<12;X++){const ot=(X+.5)/12*Math.PI*2;if(Math.abs(Math.sin(ot))<.2&&Math.cos(ot)>0)continue;const at=new Dt(new An(4.2,2.1),m[X%3===1?1:0]);at.position.set(Math.sin(ot)*(a-.6),3.3,-Math.cos(ot)*(a-.6)),at.lookAt(0,3.3,0),r.push(at)}const y=rb(t),v=new Dt(new An(4.8,2.4),new nn({map:y}));v.position.set(0,3.2,-13.3);const x=new Dt(new En(5,2.6,.12),De(t.scoreboard.screen.frame));x.position.set(0,3.2,-13.4),o.add(x,v),e.clockTex=y;const C=m.map(X=>X.map),A={final:ar(2,t),hand:ar(3,t)};let w=null,I=null;e.update=X=>{I?.group.visible&&I.update(X)},e.setBroadcast=X=>{if(!w&&X){const ot=t.venue.final,at=new Uf(ot.spotlight,24,9,.5,.45,1.6);at.position.set(0,5.2,-1.1),at.target.position.set(0,.75,-1.1);const yt=new nn({color:ot.beam,transparent:!0,opacity:.07,depthWrite:!1,blending:$l,side:Jn}),et=[[0,-1.1,1.15],[-2.4,-2.6,.7],[2.4,-2.6,.7]].map(([Gt,Lt,P])=>{const ft=new Dt(new $e(.12,P,4.6,24,1,!0),yt);return ft.position.set(Gt,.75+2.3,Lt),ft.userData.decal=!0,ft});w={spot:at,beams:et,crowd0:W.color.clone()},s.add(at,at.target,...et)}w&&(X&&!I&&(I=db({T:Ri,sprite:V,crowdCols:12,clockTex:y,look:t}),s.add(I.group),e.arenaGroup=I.group),I&&(I.group.visible=X),o.visible=!X,w.spot.visible=X,w.beams.forEach(ot=>{ot.visible=X}),W.color.copy(X?new Wt(t.venue.final.crowdTint):w.crowd0))};let D=null;e.setLed=X=>{X!==D&&(D=X,m.forEach((ot,at)=>{ot.map=X?A[X]:C[at],ot.needsUpdate=!0}))};const M=[De(i.felt.color),De(n.otherFelt)],S=De(i.rail),W=new nn({map:sb(t),alphaTest:.5}),Q=new E,N=new E,V=(X,ot,at,yt,et,Gt,Lt,P)=>{Q.set(Lt-at,0,P-et).normalize(),N.set(-at,0,-et).normalize();const ft=Q.dot(N),nt=Q.x*N.z-Q.z*N.x,mt=ft>.45?tn.FRONT:ft<-.45?tn.BACK:nt>0?tn.RIGHT:tn.LEFT,st=new An(X,ot),bt=st.attributes.uv;for(let Ct=0;Ct<bt.count;Ct++)bt.setXY(Ct,(Gt+bt.getX(Ct))/tn.cols,1-(mt+1-bt.getY(Ct))/tn.rows);const Tt=new Dt(st,W);return Tt.position.set(at,yt,et),Tt.lookAt(0,yt,0),Tt};let H=0;for(let X=-11;X<=11;X+=3.7)for(let ot=-12;ot<=7;ot+=3.1){const at=X+(Math.round(ot)&1?1.2:0),yt=ot,et=Math.hypot(at,yt);if(et>a-2.2||et<3.4||Math.abs(at)<2.9&&yt>-4.6&&yt<2.2)continue;const Gt=new Dt(new $e(1,1,.06,20),M[(H>>3)%2===0?0:1]);Gt.scale.set(1.25,1,.72),Gt.position.set(at,.75,yt);const Lt=new Dt(new $e(1.1,1.1,.1,20,1,!0),S);Lt.scale.set(1.25,1,.72),Lt.position.set(at,.77,yt),r.push(Gt,Lt);for(let P=0;P<10;P++){const ft=P/10*Math.PI*2+.3,nt=P===0;r.push(V(.52,.78,at+Math.cos(ft)*1.55,.93,yt+Math.sin(ft)*1,nt?tn.dealer:H++%12,at,yt))}}for(let X=0;X<14;X++){const ot=X/14*Math.PI*2+.25,at=4.2+X%3*2.6;if(Math.abs(Math.sin(ot)*at)<2.6&&-Math.cos(ot)*at>-4.5&&-Math.cos(ot)*at<2.5)continue;const yt=Math.sin(ot)*at,et=-Math.cos(ot)*at,Gt=ot+(X%2?1.9:-1.9);r.push(V(.55,1.15,yt,.6,et,X*7%12,yt+Math.sin(Gt),et-Math.cos(Gt)))}const z=Ri,$=new Dt(new ga(id(z.ax,z.az),48),De(16777215,(()=>{const X=tb(t);return X.repeat.set(1/(2*z.ax),1/(2*z.az)),X.offset.set(.5,.5),X})()));$.rotation.x=-Math.PI/2,$.position.set(0,z.y,z.cz),$.userData.pick="felt",e.pickTable.push($);const Y=new Dt(new ga(id(z.ax+.09,z.az+.09),48),De(i.rim));Y.rotation.x=-Math.PI/2,Y.position.set(0,z.y-.003,z.cz);const U=new Dt(new Ra(new fb(z.ax+.13,z.az+.13,z.y+.02,z.cz),80,.065,6,!0),De(i.rail)),ct=new Dt(new $e(1,1,.12,48,1,!0),De(i.rail));ct.scale.set(z.ax+.17,1,z.az+.17),ct.position.set(0,z.y-.06,z.cz);const St=new Dt(new $e(.3,.42,.7,12),De(i.base));St.position.set(0,.35,z.cz),s.add($,Y,U,ct,St);const Ht=new Dt(new En(.64,.05,.16),De(i.rail));Ht.position.set(0,z.y+.02,-1.92),s.add(Ht);const J=new _b(1100,t);e.chips=J,s.add(J.mesh);for(let X=0;X<5;X++)J.add([0,1,2,3,4][X],6,new E(-.24+X*.12,z.y+.02,-1.92),40+X);return vb(o,r),e.arms=[od(-1),od(1)],e.arms.forEach(X=>s.add(X)),e}class yb extends Er{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Tb(e)}),this.register(function(e){return new Db(e)}),this.register(function(e){return new Ub(e)}),this.register(function(e){return new Fb(e)}),this.register(function(e){return new Ab(e)}),this.register(function(e){return new Rb(e)}),this.register(function(e){return new Cb(e)}),this.register(function(e){return new Lb(e)}),this.register(function(e){return new Eb(e)}),this.register(function(e){return new Pb(e)}),this.register(function(e){return new wb(e)}),this.register(function(e){return new Nb(e)}),this.register(function(e){return new Ib(e)}),this.register(function(e){return new bb(e)}),this.register(function(e){return new Ob(e)}),this.register(function(e){return new Bb(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Kr.extractUrlBase(t);o=Kr.resolveURL(c,this.path)}else o=Kr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Df(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Gf){try{o[ce.KHR_BINARY_GLTF]=new kb(t)}catch(u){i&&i(u);return}r=JSON.parse(o[ce.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Jb(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ce.KHR_MATERIALS_UNLIT:o[u]=new Sb;break;case ce.KHR_DRACO_MESH_COMPRESSION:o[u]=new zb(r,this.dracoLoader);break;case ce.KHR_TEXTURE_TRANSFORM:o[u]=new Hb;break;case ce.KHR_MESH_QUANTIZATION:o[u]=new Gb;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function Mb(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const ce={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bb{constructor(t){this.parser=t,this.name=ce.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new Wt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],on);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Vc(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new dM(h),c.distance=u;break;case"spot":c=new Uf(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class Sb{constructor(){this.name=ce.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(t,e,n){const i=[];t.color=new Wt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],on),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Sn))}return Promise.all(i)}}class Eb{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class Tb{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new pt(a,a)}return Promise.all(r)}}class wb{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Ab{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Wt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],on)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Sn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Rb{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Cb{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Wt().setRGB(a[0],a[1],a[2],on),Promise.all(r)}}class Lb{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Pb{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Wt().setRGB(a[0],a[1],a[2],on),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Sn)),Promise.all(r)}}class Ib{constructor(t){this.parser=t,this.name=ce.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Nb{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Db{constructor(t){this.parser=t,this.name=ce.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class Ub{constructor(t){this.parser=t,this.name=ce.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Fb{constructor(t){this.parser=t,this.name=ce.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Ob{constructor(t){this.name=ce.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Bb{constructor(t){this.name=ce.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==zn.TRIANGLES&&c.mode!==zn.TRIANGLE_STRIP&&c.mode!==zn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new Kt,p=new E,m=new ge,y=new E(1,1,1),v=new yf(g.geometry,g.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),v.setMatrixAt(x,_.compose(p,m,y));for(const x in l)if(x==="_COLOR_0"){const C=l[x];v.instanceColor=new Ss(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);Te.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Gf="glTF",kr=12,ad={JSON:1313821514,BIN:5130562};class kb{constructor(t){this.name=ce.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,kr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Gf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-kr,r=new DataView(t,kr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===ad.JSON){const c=new Uint8Array(t,kr+o,a);this.content=n.decode(c)}else if(l===ad.BIN){const c=kr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class zb{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ce.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=cc[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=cc[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=ur[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}u(f)},a,c,on,d)})})}}class Hb{constructor(){this.name=ce.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Gb{constructor(){this.name=ce.KHR_MESH_QUANTIZATION}}class Vf extends po{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,_=g-c,p=-2*f+3*d,m=f-d,y=1-p,v=m-d+u;for(let x=0;x!==a;x++){const C=o[_+x+a],A=o[_+x+l]*h,w=o[g+x+a],I=o[g+x]*h;r[x]=y*C+v*A+p*w+m*I}return r}}const Vb=new ge;class Wb extends Vf{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return Vb.fromArray(r).normalize().toArray(r),r}}const zn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ld={9728:Le,9729:en,9984:Kl,9985:Jo,9986:tr,9987:di},cd={33071:Gn,33648:oa,10497:Cs},Tl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$b={CUBICSPLINE:void 0,LINEAR:mr,STEP:to},wl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Xb(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Hc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pi})),s.DefaultMaterial}function ps(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Wi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function qb(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Yb(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jb(s){let t;const e=s.extensions&&s.extensions[ce.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Al(e.attributes):t=s.indices+":"+Al(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Al(s.targets[n]);return t}function Al(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function hc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const Zb=new Kt;class Jb{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Mb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new cM(this.options.manager):this.textureLoader=new pM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Df(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ps(r,a,i),Wi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ce.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Kr.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Tl[i.type],a=ur[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ue(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Tl[i.type],c=ur[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,p;if(f&&f!==u){const m=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let v=e.cache.get(y);v||(_=new c(a,m*f,i.count*f/h),v=new dy(_,f/h),e.cache.add(y,v)),p=new Ic(v,l,d%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),p=new Ue(_,l,g);if(i.sparse!==void 0){const m=Tl.SCALAR,y=ur[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,C=new y(o[1],v,i.sparse.count*m),A=new c(o[2],x,i.sparse.count*l);a!==null&&(p=new Ue(p.array.slice(),p.itemSize,p.normalized));for(let w=0,I=C.length;w<I;w++){const D=C[w];if(p.setX(D,A[w*l]),l>=2&&p.setY(D,A[w*l+1]),l>=3&&p.setZ(D,A[w*l+2]),l>=4&&p.setW(D,A[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=ld[d.magFilter]||en,h.minFilter=ld[d.minFilter]||di,h.wrapS=cd[d.wrapS]||Cs,h.wrapT=cd[d.wrapT]||Cs,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(_){const p=new Xe(_);p.needsUpdate=!0,d(p)}),e.load(Kr.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||Kb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ce.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ce.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ce.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new bf,ni.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Mf,ni.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Hc}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[ce.KHR_MATERIALS_UNLIT]){const u=i[ce.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Wt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],on),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Sn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Jn);const h=r.alphaMode||wl.OPAQUE;if(h===wl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===wl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==nn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new pt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==nn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==nn){const u=r.emissiveFactor;a.emissive=new Wt().setRGB(u[0],u[1],u[2],on)}return r.emissiveTexture!==void 0&&o!==nn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Sn)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Wi(u,r),e.associations.set(u,{materials:t}),r.extensions&&ps(i,u,r),u})}createUniqueName(t){const e=me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ce.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return hd(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=jb(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ce.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=hd(new ze,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Xb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],p=o[f];let m;const y=c[f];if(p.mode===zn.TRIANGLES||p.mode===zn.TRIANGLE_STRIP||p.mode===zn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new vf(_,y):new Dt(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===zn.TRIANGLE_STRIP?m.geometry=Yu(m.geometry,Jd):p.mode===zn.TRIANGLE_FAN&&(m.geometry=Yu(m.geometry,Zl));else if(p.mode===zn.LINES)m=new gy(_,y);else if(p.mode===zn.LINE_STRIP)m=new Dc(_,y);else if(p.mode===zn.LINE_LOOP)m=new _y(_,y);else if(p.mode===zn.POINTS)m=new vy(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Yb(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Wi(m,r),p.extensions&&ps(i,m,p),e.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&ps(i,u[0],r),u[0];const d=new Un;r.extensions&&ps(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new _n(fa.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Sa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Wi(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Kt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Nc(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,p=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let y=0,v=d.length;y<v;y++){const x=d[y],C=f[y],A=g[y],w=_[y],I=p[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const D=n._createAnimationTracks(x,C,A,w,I);if(D)for(let M=0;M<D.length;M++)m.push(D[M])}return new rc(r,void 0,m)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Zb)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new xf:c.length>1?h=new Un:c.length===1?h=c[0]:h=new Te,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Wi(h,r),r.extensions&&ps(n,h,r),r.matrix!==void 0){const u=new Kt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new Un;n.name&&(r.name=i.createUniqueName(n.name)),Wi(r,n),n.extensions&&ps(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof ni||d instanceof Xe)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,l=[];Hi[r.path]===Hi.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Hi[r.path]){case Hi.weights:c=vr;break;case Hi.rotation:c=Ps;break;case Hi.position:case Hi.scale:c=xr;break;default:n.itemSize===1?c=vr:c=xr;break}const h=i.interpolation!==void 0?$b[i.interpolation]:mr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+Hi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=hc(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Ps?Wb:Vf;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Qb(s,t,e){const n=t.attributes,i=new Li;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),a.normalized){const h=hc(ur[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new E,l=new E;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=hc(ur[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new mi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function hd(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=cc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return fe.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${fe.workingColorSpace}" not supported.`),Wi(s,t),Qb(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?qb(s,t.targets,e):s})}function tS(s){const t=new Map,e=new Map,n=s.clone();return Wf(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=t.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Wf(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Wf(s.children[n],t.children[n],e)}const co=.56,eS=.86,Rl={panda:{scale:.7,lift:.21,gap:.155,rail:.37,palm:[-.064,-.103,.08],pushLean:20},rabbit_dealer:{scale:1,lift:.167},polar_bear:{scale:1,lift:.033,back:.24,rail:.3}},$f=(s,t)=>s?.scale??(t?eS:1);function nS(s,t,e){return!s||!(t?.scale||e)?.29:.29+.845*co-s*co*$f(t,e)+(t?.lift??0)}function iS(s,t){if(s?.gap!==void 0&&t){const e=-t.x,n=Rn-t.z,i=Math.hypot(e,n)||1;return Xf(t.x,t.z,e/i,n/i)-s.gap}return .17-(s?.back??0)}const $i={a:Of+.13,b:Bf+.13,y:.75+.02,r:.065},sS=$i.y+$i.r;function Xf(s,t,e,n){const i=t-Rn,r=(e/$i.a)**2+(n/$i.b)**2,o=2*(s*e/$i.a**2+i*n/$i.b**2),a=(s/$i.a)**2+(i/$i.b)**2-1;return(-o-Math.sqrt(Math.max(0,o*o-4*r*a)))/(2*r)}const rS=.03,oS=.03;function aS(s,t,e){const n=-s.x,i=Rn-s.z,r=Math.hypot(n,i)||1,o=n/r,a=i/r,l=s.x+o*t,c=s.z+a*t,h=u=>{const d=l+a*u*e,f=c-o*u*e,g=Xf(d,f,o,a)-rS;return{x:d+o*g,y:sS+oS,z:f+a*g}};return{L:h(1),R:h(-1)}}const lS=.2,cS=.07,hS=.06,uS=.14;function dS(s,t,e,n,i){const r=e==="push"||e==="deal"?n:0,o=e==="fold"?n:0,a=lS*r+hS*o;return i.x=s.x+t.x*a,i.y=s.y-cS*r+uS*o,i.z=s.z+t.z*a,i}function fS(s,t,e){return!s?.pushLean||t!=="push"&&t!=="deal"?0:s.pushLean*Math.PI/180*e}const Es=Math.PI/180,ci={limits:{yaw:45*Es,up:10*Es,down:30*Es},gain:{yaw:.9,pitch:.75},omega:7,maxSpeed:200*Es,remoteStale:1.5},pS={panda:{down:24*Es},polar_bear:{down:24*Es},rabbit_dealer:{down:24*Es}};function mS(s){return{...ci.limits,...pS[s]??{}}}const ud={yaw:0,pitch:0};function gS(s,t,e,n=ci.gain,i={yaw:0,pitch:0}){const r=e.x-s.x,o=e.y-s.y,a=e.z-s.z,l=Math.cos(t),c=Math.sin(t),h=r*l-a*c,u=r*c+a*l,d=Math.hypot(h,u);return d<1e-9&&Math.abs(o)<1e-9?(i.yaw=0,i.pitch=0,i):(i.yaw=Math.atan2(h,u)*n.yaw,i.pitch=Math.atan2(o,d)*n.pitch,i)}function dd(s,t=ci.limits,e={yaw:0,pitch:0}){const n=Number.isFinite(s.yaw)?s.yaw:0,i=Number.isFinite(s.pitch)?s.pitch:0;return e.yaw=Math.max(-t.yaw,Math.min(t.yaw,n)),e.pitch=Math.max(-t.down,Math.min(t.up,i)),e}function fd(s,t,e,n,i,r){const o=s-e,a=Math.exp(-i*n),l=(t+i*o)*n;let c=e+(o+l)*a,h=(t-i*l)*a;const u=c-s,d=r*n;return Math.abs(u)>d&&(c=s+Math.sign(u)*d,h=Math.sign(u)*Math.min(Math.abs(h),r)),[c,h]}class _S{constructor(t=ci.limits){Tn(this,"yaw",0);Tn(this,"pitch",0);Tn(this,"vy",0);Tn(this,"vp",0);Tn(this,"limits");Tn(this,"target",null);Tn(this,"targetBuf",{yaw:0,pitch:0});Tn(this,"remote",null);Tn(this,"goalBuf",{yaw:0,pitch:0});this.limits=t}setTarget(t){if(!t){this.target=null;return}this.targetBuf.yaw=t.yaw,this.targetBuf.pitch=t.pitch,this.target=this.targetBuf}setRemote(t,e){this.remote=t?{yaw:t.yaw,pitch:t.pitch,at:e}:null}goal(t){const e=this.remote&&t-this.remote.at<=ci.remoteStale?this.remote:null;return dd(e??this.target??ud,this.limits,{yaw:0,pitch:0})}step(t,e){if(!(t>0))return this;t=Math.min(t,10);const n=this.remote&&e-this.remote.at<=ci.remoteStale?this.remote:null,i=dd(n??this.target??ud,this.limits,this.goalBuf);[this.yaw,this.vy]=fd(this.yaw,this.vy,i.yaw,t,ci.omega,ci.maxSpeed),[this.pitch,this.vp]=fd(this.pitch,this.vp,i.pitch,t,ci.omega,ci.maxSpeed);const r=this.limits;return Math.abs(this.yaw)>r.yaw&&(this.yaw=Math.sign(this.yaw)*r.yaw,this.vy=0),this.pitch>r.up&&(this.pitch=r.up,this.vp=0),this.pitch<-r.down&&(this.pitch=-r.down,this.vp=0),this}}const Hn={hero:1,event:2,cards:3},zr={heroFirst:[3,12],heroEvery:[7,16],heroFor:[.9,1.6],heroRetry:[1,3]},Hr=(s,t)=>s[0]+(s[1]-s[0])*t;class Cl{constructor(t=Math.random,e){Tn(this,"glances",[]);Tn(this,"nextHero");Tn(this,"seq",0);Tn(this,"rng");this.rng=t,this.nextHero=e===void 0?NaN:e+Hr(zr.heroFirst,t())}glance(t,e,n,i,r){r>Hn.hero&&(this.glances=this.glances.filter(o=>o.prio!==Hn.hero)),this.glances.push({focus:t,from:e+n,until:e+n+i,prio:r,seq:++this.seq})}clear(){this.glances=[]}pick(t,e){Number.isNaN(this.nextHero)&&(this.nextHero=t+Hr(zr.heroFirst,this.rng())),this.glances.length&&(this.glances=this.glances.filter(r=>r.until>t)),this.glances.some(r=>r.from<=t&&r.prio>Hn.hero)&&(this.glances=this.glances.filter(r=>r.prio!==Hn.hero));const n=e.actor!==null&&e.actor===e.self;if(t>=this.nextHero)if((e.heroBusy||this.glances.some(o=>o.from<=t&&o.prio>Hn.hero))&&!n)this.nextHero=t+Hr(zr.heroRetry,this.rng());else{const o=Hr(zr.heroFor,this.rng());n||this.glance({kind:"hero"},t,0,o,Hn.hero),this.nextHero=t+o+Hr(zr.heroEvery,this.rng())}let i=null;for(const r of this.glances)r.from>t||n&&r.prio===Hn.hero||(!i||r.prio>i.prio||r.prio===i.prio&&r.seq>i.seq)&&(i=r);return i?i.focus:n?{kind:"board"}:e.actor==="hero"?{kind:"hero"}:typeof e.actor=="number"?{kind:"seat",L:e.actor}:{kind:"rest"}}}const vS=/(Frost|markings|muzzle|Inner ears|nose|fur|mask|warmth)/i,xS=["position","normal","skinIndex","skinWeight","uv"],qf=1.05,pd=.56*co*qf,yS={leopard:{eyes:[0,1.372,.262],mouth:[0,1.205,.318]},otter:{eyes:[0,1.378,.25],mouth:[0,1.2,.305]},white_cat:{eyes:[0,1.345,.272],mouth:[0,1.19,.302],w:.44}},Ll=new Map;function uc(s,t,e=!1){const n=`${s}:${t}:${e}`;return Ll.has(n)||Ll.set(n,lb(s,t,e)),Ll.get(n)}const Pl=new Map;function MS(s,t){return Pl.has(t)||Pl.set(t,new Promise((e,n)=>{const i=new Image;i.onload=()=>{const r=s.clone();r.source=new Ac(i),r.needsUpdate=!0,e(r)},i.onerror=n,i.src=t})),Pl.get(t)}async function bS(s,t){const e=await new yb().loadAsync(s),n=e.scene,i=[];n.traverse(D=>{D.isSkinnedMesh&&i.push(D)});const r=i.find(D=>/facedecal/i.test(D.name))??null,o=i.filter(D=>D!==r),a=[],l=[],c=o.find(D=>D.material.map)?.material.map??null;o.forEach((D,M)=>{const S=D.geometry.clone(),W=S.attributes.color??null,Q=c?W:null;for(const z of Object.keys(S.attributes))xS.includes(z)||S.deleteAttribute(z);S.morphAttributes={};const N=S.attributes.position.count,V=new Float32Array(N).fill(M+1);if(Q)for(let z=0;z<N;z++)V[z]=1+Math.round(Q.getX(z)*16);else{const z=D.material.color,$=new Wt,Y=new Float32Array(N*3);for(let U=0;U<N;U++)$.copy(z),W&&$.setRGB(z.r*W.getX(U),z.g*W.getY(U),z.b*W.getZ(U)),$.convertLinearToSRGB(),Y.set([Math.min(1,$.r),Math.min(1,$.g),Math.min(1,$.b)],U*3);S.setAttribute("color",new Ue(Y,3))}S.setAttribute("part",new Ue(V,1));const H=S.attributes.skinIndex;S.setAttribute("skinIndex",new Cc(Array.from(H.array),4)),S.setAttribute("skinWeight",new he(Array.from(S.attributes.skinWeight.array),4)),l.push({fur:vS.test(D.material.name),name:D.material.name,count:N}),a.push(S)});const h=Is(a,!1),u=o[0],d=c&&t==="rabbit_dealer"?new nn({map:c}):new Ca(c?{map:c,gradientMap:lo()}:{vertexColors:!0,gradientMap:lo()}),f=new vf(h,d);f.name="body",f.position.copy(u.position),f.quaternion.copy(u.quaternion),f.scale.copy(u.scale),u.parent.add(f),f.bind(u.skeleton,u.bindMatrix);for(const D of o)D.parent.remove(D);f.frustumCulled=!1;const g=()=>new nn({map:uc(t,"normal"),alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});n.updateMatrixWorld(!0);const _=dc(n,"head"),p=yS[t],m=h.index.count/3,y=dc(n,"chest").getWorldPosition(new E).y,v=_.matrixWorld.clone().invert();if(r){const D=r.geometry.clone();for(const W of Object.keys(D.attributes))W!=="position"&&W!=="uv"&&D.deleteAttribute(W);D.applyMatrix4(r.bindMatrix).applyMatrix4(v);const M=D.attributes.uv;for(let W=0;W<M.count;W++)M.setY(W,1-M.getY(W));D.computeVertexNormals(),r.parent.remove(r);const S=new Dt(D,g());return S.name="face",S.userData.decal=!0,_.add(S),{root:n,clip:e.animations[0],species:t,parts:l,tris:m,textured:!!c,chestZ:y,opt:Rl[t]??null}}if(!p)return{root:n,clip:e.animations[0],species:t,parts:l,tris:m,textured:!!c,chestZ:y,opt:Rl[t]??null};const x=(D,M,S,W,Q,N,V)=>{const H=new An(D,M),z=H.attributes.uv;for(let $=0;$<z.count;$++)z.setXY($,W+z.getX($)*(Q-W),N+z.getY($)*(V-N));return H.translate(...S).applyMatrix4(v)},C=p.w??.34,A=C/.34,w=Is([x(C,.142*A,p.eyes,0,1,4/14,1),x(.12*A,.06*A,p.mouth,0,8/24,0,4/14)],!1),I=new Dt(w,g());return I.name="face",I.userData.decal=!0,_.add(I),{root:n,clip:e.animations[0],species:t,parts:l,tris:m,textured:!!c,chestZ:y,opt:Rl[t]??null}}function md(s){return s.replace(/[^a-z]/gi,"").toLowerCase()}function dc(s,t){let e=null;const n=md(t);return s.traverse(i=>{!e&&i.isBone&&md(i.name)===n&&(e=i)}),e}function SS(s,t,e,n,i=null){const r=s.geometry.clone(),o=r.attributes.color,a=new Wt,l={};let c=0;for(const h of t){if(!h.fur)for(let u=c;u<c+h.count;u++)a.fromArray(o.array,u*3).getHSL(l),a.setHSL((l.h+e+1)%1,i??Math.min(1,l.s*1.4+.1),Math.min(.92,l.l*n)).toArray(o.array,u*3);c+=h.count}o.needsUpdate=!0,s.geometry=r}function ms(s,t){return new Dt(s,new Ca({color:t,gradientMap:lo()}))}function ES(s,t,e){const n=[];for(const o of e){const[a,l="#e83b3b"]=o.split(":");if(a==="cap"||a==="capBack"){const c=ms(new fi(.29,12,6,0,Math.PI*2,0,Math.PI/2),l);c.scale.set(1,.72,1.02),c.position.set(0,1.44,.02);const h=ms(new En(.3,.025,.2),l);h.position.set(0,1.45,a==="cap"?.33:-.3),n.push(c,h)}else if(a==="beanie"){const c=ms(new fi(.3,12,6,0,Math.PI*2,0,Math.PI/2),l);c.scale.set(1,.85,1),c.position.set(0,1.42,.02);const h=ms(new $e(.305,.305,.07,14,1,!0),"#fff5dc");h.position.set(0,1.44,.02),n.push(c,h)}else if(a==="shades"){const c=ms(new En(.42,.08,.05),"#120d1c");c.position.set(0,1.375,.3),n.push(c)}else if(a==="phones"){const c=ms(new zc(.31,.024,6,16,Math.PI),l);c.position.set(0,1.36,0),n.push(c);for(const h of[-1,1]){const u=ms(new $e(.08,.08,.06,10),l);u.rotation.z=Math.PI/2,u.position.set(h*.3,1.36,0),n.push(u)}}}if(!n.length)return;s.updateMatrixWorld(!0);const i=n.map(o=>{s.add(o),o.updateMatrixWorld(!0),t.attach(o),o.updateMatrix();const a=o.geometry.clone().applyMatrix4(o.matrix),l=a.attributes.position.count,c=o.material.color,h=new Float32Array(l*3);for(let u=0;u<l;u++)h.set([c.r,c.g,c.b],u*3);return a.setAttribute("color",new Ue(h,3)),a.setAttribute("part",new Ue(new Float32Array(l).fill(90),1)),t.remove(o),a}),r=new Dt(Is(i,!1),new Ca({vertexColors:!0,gradientMap:lo()}));r.name="accessories",t.add(r)}const mn=(s,t,e)=>new E(s,t,e).normalize(),ln={a:new E,b:new E,q:new ge,w:new ge,pw:new ge,upR:new E,foR:new E,dirs:Array.from({length:8},()=>new E),restU:new E,restF:new E,railR:new E},Ze={thighL:mn(.08,-.12,1),thighR:mn(-.08,-.12,1),shinL:mn(0,-1,.05),shinR:mn(0,-1,.05),upperL:mn(.22,-.32,1),upperR:mn(-.22,-.32,1),foreL:mn(-.3,-.06,1),foreR:mn(.3,-.06,1),pushUpperR:mn(-.08,-.12,1),pushForeR:mn(.08,-.1,1),foldUpperR:mn(-.2,.05,1),foldForeR:mn(.35,.35,1),restPushUpperR:mn(-.1,-.75,.65),restPushForeR:mn(.05,-.35,1),restFoldUpperR:mn(-.25,-.65,.7),restFoldForeR:mn(.3,-.15,1)},TS=new E(.104,.859,.251),Il=new E(-.181,.817,.238),gd=new E(.062,.928,.267),wS=new E(.025,.018,.035),Nl=s=>(s=fa.clamp(s,0,1),s*s*(3-2*s)),Kn={pos:new E,target:new E,shoulder:new E,elbow:new E,dir:new E,bend:new E,goal:new E,rot:new ge},AS=.1,Gi={pos:new E,look:{yaw:0,pitch:0},eu:new Fn,d:new ge,inv:new ge,hw:new ge,pw:new ge};class $r{constructor(t,e,n,i={}){this.species=t.species,this.armsRest=!!t.textured,this.root=tS(t.root),this.body=this.root.getObjectByName("body"),this.ownGeometry=i.hue!==void 0,this.ownGeometry&&SS(this.body,t.parts,i.hue,i.light??1,i.sat??null),this.wrap=new Un,this.wrap.add(this.root);const r=t.opt??{};this.opt=r,this.spineQ0=new ge,this.bowed=!1;const o=$f(r,this.armsRest);this.root.scale.setScalar(co*o),this.root.position.y=nS(t.chestZ,r,this.armsRest);const a=new E(-e.x,0,Ri.cz-e.z).normalize(),l=iS(r,e);if(this.wrap.position.set(e.x+a.x*l,0,e.z+a.z*l),this.wrap.lookAt(0,0,Ri.cz),this.armsRest&&r.rail){const u=aS(e,l,r.rail*co*o);this.rail={L:new E(u.L.x,u.L.y,u.L.z),R:new E(u.R.x,u.R.y,u.R.z),toC:{x:a.x,z:a.z}}}this.wrap.userData.sticker=!0,this.mixer=new RM(this.root);const c=this.mixer.clipAction(t.clip);c.play(),c.time=n*.77%t.clip.duration,this.b={};for(const u of["hips","spine","head","chest","thigh.L","thigh.R","shin.L","shin.R","foot.L","foot.R","upper_arm.L","upper_arm.R","forearm.L","forearm.R","paw.L","paw.R"])this.b[u]=dc(this.root,u);if(this.rail&&r.palm){this.wrap.updateMatrixWorld(!0),this.palm={};for(const[u,d]of[["L",1],["R",-1]]){const f=this.b["paw."+u],g=new Te,_=this.root.worldToLocal(f.getWorldPosition(new E));_.x+=r.palm[0]*d,_.y+=r.palm[1],_.z+=r.palm[2],g.position.copy(f.worldToLocal(this.root.localToWorld(_))),f.add(g),this.palm[u]=g}}this.faceMesh=this.root.getObjectByName("face")??null,this.faceMesh&&(this.faceMesh.material=this.faceMesh.material.clone()),this.face=i.face??"normal",this.blinkAt=1+Math.random()*3,this.action=null,this.deals=[],this.seat=e,this.setFace(this.face),i.acc&&ES(this.root,this.b.head,i.acc),this.look=new _S(mS(this.species)),this.lookOn=!1,this.lookPt=new E;const h=new E(0,0,1).applyQuaternion(this.wrap.quaternion);this.facing=Math.atan2(h.x,h.z),this.headQ0=new ge,this.turned=!1}setLookAt(t){this.lookOn=!!t,t&&this.lookPt.copy(t)}setRemoteLook(t,e){this.look.setRemote(t,e)}turnHead(t,e){const n=this.b.head;if(!n)return;this.lookOn?(n.getWorldPosition(Gi.pos).y+=AS,this.look.setTarget(gS(Gi.pos,this.facing,this.lookPt,void 0,Gi.look))):this.look.setTarget(null);const{yaw:i,pitch:r}=this.look.step(t,e);if(Math.abs(i)<1e-4&&Math.abs(r)<1e-4)return;this.headQ0.copy(n.quaternion),this.turned=!0;const o=this.wrap.quaternion,a=Gi.d.setFromEuler(Gi.eu.set(-r,i,0,"YXZ"));a.premultiply(o).multiply(Gi.inv.copy(o).invert());const l=n.getWorldQuaternion(Gi.hw),c=n.parent.getWorldQuaternion(Gi.pw);n.quaternion.copy(c.invert().multiply(a.multiply(l))),n.updateMatrixWorld(!0)}setOutfit(t){const e=this.body.material.map,n=qc(t);return!e||!n?(t&&console.warn(`[look] outfit not applied: ${t}`),Promise.resolve(!1)):MS(e,n).then(i=>{if(this.disposed)return!1;const r=this.body.material.clone();return r.map=i,this.body.material=r,this.outfitMat=r,!0},()=>(console.warn(`[look] outfit failed to load: ${t}`),!1))}dispose(){this.disposed=!0,this.outfitMat?.dispose(),this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.root),this.ownGeometry&&this.body.geometry.dispose(),this.faceMesh?.material.dispose();const t=this.root.getObjectByName("accessories");t&&(t.geometry.dispose(),t.material.dispose()),this.body.skeleton?.dispose()}setFace(t){this.face=t,this.faceMesh&&(this.faceMesh.material.map=uc(this.species,t))}start(t,e){this.action={kind:t,t0:e,dur:t==="push"?1.3:t==="deal"?.32:.9}}queueDeal(t,e){if(this.species!=="rabbit_dealer")return null;const n=this.root.worldToLocal(t.clone()),i=fa.clamp(n.x/Math.max(.32,n.z),-1,1),r=new E(-.13+i*.13,.86,.315-.052*Math.abs(i)),o=wS.clone();o.x+=.04*i;const a={release:e,wrist:r,offset:o,from:this.root.localToWorld(r.clone().add(o))};return this.deals.push(a),a}heldDealCard(t,e,n){return this.root.localToWorld(this.dealerWrist(t,e,n).add(t.offset))}dealerWrist(t,e,n){if(!t)return n.copy(Il);const i=e-t.release;return i<-.067?n.copy(Il).lerp(gd,Nl((i+le.dealWindup)/(le.dealWindup-le.dealGrip))):i<=0?n.copy(gd).lerp(t.wrist,Nl(1+i/le.dealGrip)):n.copy(t.wrist).lerp(Il,Nl(i/le.dealReturn))}reachDealer(t,e,n=!1){const i=this.b["upper_arm."+t],r=this.b["forearm."+t],o=this.b["paw."+t],a=this.palm?.[t]??o,l=i.getWorldPosition(Kn.shoulder),c=r.getWorldPosition(Kn.elbow),h=c.distanceTo(l),u=a.getWorldPosition(Kn.goal).distanceTo(c),d=Kn.dir.copy(e).sub(l),f=d.length();d.divideScalar(f);const g=fa.clamp(f,Math.abs(h-u)+.001,h+u-.001),_=(h*h-u*u+g*g)/(2*g),p=Kn.bend.set(t==="L"?1:-1,-.9,0).applyQuaternion(this.wrap.quaternion);p.addScaledVector(d,-p.dot(d)).normalize(),c.copy(l).addScaledVector(d,_).addScaledVector(p,Math.sqrt(Math.max(0,h*h-_*_))),Kn.goal.copy(l).addScaledVector(d,g),n&&o.getWorldQuaternion(Kn.rot),this.aim(i,r,d.copy(c).sub(l).normalize()),this.aim(r,a,d.copy(Kn.goal).sub(r.getWorldPosition(c)).normalize()),n&&(o.quaternion.copy(r.getWorldQuaternion(ln.pw).invert().multiply(Kn.rot)),o.updateMatrixWorld(!0))}aim(t,e,n){const i=t.getWorldPosition(ln.a),r=e.getWorldPosition(ln.b).sub(i).normalize(),o=ln.q.setFromUnitVectors(r,n),a=t.getWorldQuaternion(ln.w),l=t.parent.getWorldQuaternion(ln.pw);t.quaternion.copy(l.invert().multiply(o.multiply(a))),t.updateMatrixWorld(!0)}update(t,e){this.bowed&&(this.b.spine.quaternion.copy(this.spineQ0),this.bowed=!1),this.turned&&(this.b.head.quaternion.copy(this.headQ0),this.turned=!1),this.mixer.update(t);const n=this.b;n.head.scale.setScalar(qf),this.root.updateMatrixWorld(!0);const i=this.wrap.quaternion;let r=0;const o=d=>ln.dirs[r++].copy(d).applyQuaternion(i);this.aim(n["thigh.L"],n["shin.L"],o(Ze.thighL)),this.aim(n["thigh.R"],n["shin.R"],o(Ze.thighR)),this.aim(n["shin.L"],n["foot.L"],o(Ze.shinL)),this.aim(n["shin.R"],n["foot.R"],o(Ze.shinR));let a=0,l=null;if(this.action){const d=(e-this.action.t0)/this.action.dur;d>=1?this.action=null:(a=Math.sin(Math.PI*d),l=this.action.kind)}const c=l==="push"||l==="deal",h=l?ln.upR.copy(Ze.upperR).lerp(c?Ze.pushUpperR:Ze.foldUpperR,a).normalize():Ze.upperR,u=l?ln.foR.copy(Ze.foreR).lerp(c?Ze.pushForeR:Ze.foldForeR,a).normalize():Ze.foreR;if(this.species==="rabbit_dealer"){for(;this.deals.length&&e>this.deals[0].release+le.dealReturn;)this.deals.shift();const d=this.deals[0],f=d&&e>=d.release-le.dealWindup?d:null;this.reachDealer("L",this.root.localToWorld(Kn.target.copy(TS)),!0),this.reachDealer("R",this.root.localToWorld(this.dealerWrist(f,e,Kn.pos)))}else if(this.armsRest){if(this.rail){const d=fS(this.opt,l,a);if(d&&n.spine){this.spineQ0.copy(n.spine.quaternion),this.bowed=!0;const f=ln.q.setFromAxisAngle(ln.a.set(1,0,0).applyQuaternion(this.wrap.quaternion),d),g=n.spine.getWorldQuaternion(ln.w),_=n.spine.parent.getWorldQuaternion(ln.pw);n.spine.quaternion.copy(_.invert().multiply(f.multiply(g))),n.spine.updateMatrixWorld(!0)}this.reachDealer("L",this.rail.L),this.reachDealer("R",dS(this.rail.R,this.rail.toC,l,a,ln.railR))}else if(l){const d=(_,p,m)=>p.getWorldPosition(m).sub(_.getWorldPosition(ln.a)).normalize(),f=d(n["upper_arm.R"],n["forearm.R"],ln.restU);this.aim(n["upper_arm.R"],n["forearm.R"],f.lerp(o(c?Ze.restPushUpperR:Ze.restFoldUpperR),a).normalize());const g=d(n["forearm.R"],n["paw.R"],ln.restF);this.aim(n["forearm.R"],n["paw.R"],g.lerp(o(c?Ze.restPushForeR:Ze.restFoldForeR),a).normalize())}}else this.aim(n["upper_arm.L"],n["forearm.L"],o(Ze.upperL)),this.aim(n["forearm.L"],n["paw.L"],o(Ze.foreL)),this.aim(n["upper_arm.R"],n["forearm.R"],o(h)),this.aim(n["forearm.R"],n["paw.R"],o(u));if(this.turnHead(t,e),this.faceMesh&&e>this.blinkAt){const d=e<this.blinkAt+.13;this.faceMesh.material.map=uc(this.species,this.face,d),d||(this.blinkAt=e+2+Math.random()*3.5)}return a}}const _d={panda:{sleeve:"#a04c26",cuff:"#6e2f1c",paw:"#1d1820",claw:null,stud:null},polar_bear:{sleeve:"#e8ecf5",cuff:null,paw:"#d0d8e5",claw:"#2b2733",stud:null},otter:{sleeve:"#975336",cuff:"#075365",paw:"#975336",claw:null,stud:null},leopard:{sleeve:"#f1dbd1",cuff:"#f7e5d9",paw:"#ddd0cd",claw:null,stud:"#e4a842"}},vd=new E(0,1,0);function Qs(s,t,e,n){s.setAttribute("part",new Ue(new Float32Array(s.attributes.position.count).fill(n),1));const i=new Dt(s,t);return i.name=e,i}function RS(s,t){const e=new Un;e.name="hero-hand",e.visible=!1;const n={sleeve:t("#ffffff"),cuff:t("#ffffff"),paw:t("#ffffff"),claw:t("#ffffff"),stud:t("#ffffff")},i=Qs(new $e(.052,.064,1,8),n.sleeve,"hero-sleeve",1),r=Qs(new $e(.058,.058,.035,8),n.cuff,"hero-cuff",2),o=Qs(new fi(.056,10,8),n.paw,"hero-paw",3);o.scale.set(1,.72,1.25);const a=Qs(new fi(.024,8,6),n.paw,"hero-thumb",4),l=[-.3,0,.3].map((d,f)=>{const g=new E(d,.78,-.58).normalize(),_=Qs(new fi(1,8,6),n.claw,`hero-claw-${f}`,5);return _.scale.set(.003,.003,.011),_.quaternion.setFromUnitVectors(vd,g),_.position.copy(g).multiplyScalar(.056-.0015),_.userData.detail=!0,o.add(_),_}),c=Qs(new fi(.009,8,6),n.stud,"hero-stud",6);c.position.copy(new E(s*.45,0,.89).normalize().multiplyScalar(.0535)),c.userData.detail=!0,r.add(c),e.add(i,r,o,a);const h=new E,u=new E;return{group:e,place(d,f){h.subVectors(d,f);const g=h.length();h.normalize(),i.position.copy(f).addScaledVector(h,g/2),i.quaternion.setFromUnitVectors(vd,h),i.scale.set(1,g,1),r.position.copy(d).addScaledVector(h,-.01),r.quaternion.copy(i.quaternion),o.position.copy(d).addScaledVector(h,.055),o.quaternion.copy(i.quaternion),o.rotateX(Math.PI/2),a.position.copy(o.position).add(u.set(-s*.05,.012,0))},paint(d){n.sleeve.color.set(d.sleeve),n.paw.color.set(d.paw),r.visible=!!d.cuff,d.cuff&&n.cuff.color.set(d.cuff);for(const f of l)f.visible=!!d.claw;d.claw&&n.claw.color.set(d.claw),c.visible=!!d.stud,d.stud&&n.stud.color.set(d.stud)}}}function CS(s,{toon:t}){const e=s.map((i,r)=>{const o=[...i.children],a=RS(r===0?-1:1,t);i.add(a.group);const l=i.userData.update;return i.userData.update=(c,h)=>{l?.(c,h),a.group.visible&&a.place(c,h)},{own:o,rig:a}});let n=null;return{get current(){return n},set(i){const r=typeof i=="string"&&Object.prototype.hasOwnProperty.call(_d,i)?_d[i]:null;n=r?i:null;for(const{own:o,rig:a}of e){for(const l of o)l.visible=!r;a.group.visible=!!r,r&&a.paint(r)}}}}const LS=[{key:"leopard",url:"./models/snow-leopard-q.glb"},{key:"otter",url:"./models/river-otter-q.glb"},{key:"panda",url:"./models/panda-q.glb"},{key:"polar_bear",url:"./models/polar-bear-q.glb"},{key:"rabbit_dealer",url:"./models/rabbit-dealer-q.glb"}],PS=["leopard","otter","panda","polar_bear"];function IS(s,t){if(t("panda")&&(s>>>3)%2===0)return"panda";const e=PS.filter(i=>i!=="panda"&&t(i));if(!e.length)return t("panda")?"panda":"leopard";const n=Math.imul((s^s>>>16)>>>0,73244475)>>>0;return e[(n>>>8)%e.length]}const Yf="poker-mtt/3d-hero",jf=["panda","polar_bear","otter","leopard"];function Yc(s){return typeof s=="string"&&jf.includes(s)?s:null}function NS(s){return Yc(s.get(Yf))}function DS(s,t){if(Yc(t)===null)throw new Error(`不能選的角色:${String(t)}`);s.set(Yf,t)}const US=[26,20,35],FS=[255,245,220];function OS(s,t,e){const n=(r,o)=>r<0||r>=t||o<0?!1:s[((e-1-Math.min(o,e-1))*t+r)*4+3]>=128,i=new Uint8ClampedArray(t*e*4);for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=(r*t+o)*4,l=[n(o+1,r),n(o-1,r),n(o,r+1),n(o,r-1)];if(n(o,r))if(l.every(Boolean)){const c=((e-1-r)*t+o)*4;i.set([s[c],s[c+1],s[c+2],255],a)}else i.set([...US,255],a);else l.some(Boolean)&&i.set([...FS,255],a)}return i}const xd=48,yd=120;function BS(s,t,e){const n=s*t;let i=Math.max(1,Math.round(e)),r=Math.round(n/i);r>yd?(i=Math.ceil(n/yd),r=Math.round(n/i)):r<xd&&(i=Math.max(1,Math.floor(n/xd)),r=Math.round(n/i));const o=Math.round(r*.9);return{w:o,h:r,n:i,cssW:o*i/t,cssH:r*i/t}}function kS(s,t,e,n){const i=document.createElement("canvas");i.width=t*n,i.height=e*n;const r=new Uint8ClampedArray(i.width*i.height*4);for(let o=0;o<i.height;o++){const a=Math.floor(o/n);for(let l=0;l<i.width;l++){const c=(a*t+Math.floor(l/n))*4;r.set(s.subarray(c,c+4),(o*i.width+l)*4)}}return i.getContext("2d").putImageData(new ImageData(r,i.width,i.height),0,0),i.toDataURL("image/png")}const zS={x:0,z:-2.25},fc=.8,Md=16,HS=1.1;function GS(s){const t=new E,e=s.geometry.attributes.position,n={minX:1/0,maxX:-1/0,maxZ:-1/0,top:-1/0};for(let i=0;i<e.count;i+=2)s.getVertexPosition(i,t).applyMatrix4(s.matrixWorld),!(t.y<fc)&&(n.minX=Math.min(n.minX,t.x),n.maxX=Math.max(n.maxX,t.x),n.maxZ=Math.max(n.maxZ,t.z),n.top=Math.max(n.top,t.y));return n}function VS(s,t,e,n,i){const r=new pa;r.add(new Ff(16773858,1.45));const o=new Vc(16774890,1.9);o.position.set(-2,6,3),r.add(o);const a=new e(t,zS,0,{});r.add(a.wrap),r.updateMatrixWorld(!0),a.update(0,0),r.updateMatrixWorld(!0);const l=GS(a.body),c=Math.tan(Md/2*Math.PI/180),h=Math.max((l.top-fc)/2,(l.maxX-l.minX)/2/(n/i))*HS,u=(l.minX+l.maxX)/2,d=(l.top+fc)/2,f=new _n(Md,n/i,.1,30);f.position.set(u,d,l.maxZ+h/c),f.lookAt(u,d,l.maxZ);const g=new Ci(n,i,{minFilter:Le,magFilter:Le,depthBuffer:!0,generateMipmaps:!1}),_=s.getClearColor(new Wt),p=s.getClearAlpha(),m=new Uint8Array(n*i*4);try{s.setRenderTarget(g),s.setClearColor(0,0),s.clear(),s.render(r,f),s.readRenderTargetPixels(g,0,0,n,i,m)}finally{s.setRenderTarget(null),s.setClearColor(_,p),g.dispose(),r.remove(a.wrap),a.dispose()}return OS(m,n,i)}const WS=an.palette.colors.map(s=>parseInt(s.slice(1),16)),Kf=[390,300,240,195],$S=[720,560,...Kf];function XS(s,t,e,n){const i=/Android|iPhone|iPad|iPod|Mobile/i.test(e),r=n>1&&/Macintosh/i.test(e);return!(s||t||i||r)}function qS(s,t,e=195,n=1/0){const i=Math.max(1,Math.round(t/e),Math.ceil(Math.max(s,t)/n));return{k:i,W:Math.floor(s/i),H:Math.floor(t/i)}}function YS(s,t){const e=Math.round(5e5*(s/195)**2);return t?Math.min(e,4e6):e}const jS=422/2,KS=195;function bd(s,t,e=t==="fish"?150:100){const n=jS*(s/KS),i=e/2*Math.PI/180;return t==="fish"?n/i:n/Math.tan(i)}function ZS(s,t,e,n){const i=Math.hypot(s,t);if(i===0)return{x:0,y:0};const r=n*Math.atan(i/e)/i;return{x:s*r,y:t*r}}function JS(s,t,e,n,i){let r=0,o=0;const a=256;for(let u=0;u<=a;u++){const d=u/a;for(const[f,g]of[[d*s,0],[d*s,t],[0,d*t],[s,d*t]]){const _=f-s/2,p=g-t/2,m=Math.hypot(_,p);if(m===0)continue;const y=Math.min(m/e,n),v=Math.tan(y)/m;r=Math.max(r,Math.abs(_)*v),o=Math.max(o,Math.abs(p)*v)}}let l=e,c=1;const h=2*r*l*(2*o*l);return h>i&&(c=Math.sqrt(i/h)*.995,l*=c),{Wr:Math.ceil(2*r*l),Hr:Math.ceil(2*o*l),fr:l,sampleScale:c}}function QS(s){let t=Math.sqrt(s*4);return t=Math.ceil(t/4)*4,Math.max(t,4)}function tE(s,t,e,n){return s>e*.33&&s<e*.67&&t>n*.6}const eE=`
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
}`,nE=`
uniform float uGroup;
uniform sampler2D map;
uniform float uUseMap;
varying float vDepth;
varying float vPart;
varying vec2 vUv;
void main() {
  if (uUseMap > 0.5 && texture2D(map, vUv).a < 0.5) discard;
  gl_FragColor = vec4(uGroup / 255.0, mod(vPart, 256.0) / 255.0, clamp(vDepth / 12.0, 0.0, 1.0), 1.0);
}`,Sd="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",iE=`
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
}`,sE="uniform sampler2D tLow; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(tLow, vUv).rgb, 1.0); }";function rE(){const s=WS.map(n=>[n>>16&255,n>>8&255,n&255]),t=new Uint8Array(256*16*4);for(let n=0;n<16;n++)for(let i=0;i<16;i++)for(let r=0;r<16;r++){const o=[r*17,i*17,n*17];let a=0,l=1/0;s.forEach((h,u)=>{const d=2*(h[0]-o[0])**2+4*(h[1]-o[1])**2+3*(h[2]-o[2])**2;d<l&&(l=d,a=u)});const c=(i*256+r+16*n)*4;t.set([...s[a],255],c)}const e=new Ta(t,256,16,wn);return e.minFilter=e.magFilter=Le,e.generateMipmaps=!1,e.needsUpdate=!0,e}function Dl(s,t,e){return new Ci(s,t,{minFilter:Le,magFilter:Le,depthBuffer:e,stencilBuffer:e,generateMipmaps:!1})}const Ul=s=>new E((s>>16&255)/255,(s>>8&255)/255,(s&255)/255);class oE{constructor(t){this.renderer=t,this.cam=new _n(60,2,.1,40),this.cam.rotation.order="YXZ",this.opts={mode:"fish",fishDeg:135,capDeg:74,budget:5e5,outline:!0,sticker:!0,palette:!1,kOverride:0},this.quadCam=new Sa(-1,1,1,-1,0,1),this.composite=new ii({vertexShader:Sd,fragmentShader:iE,depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:null},tId:{value:null},tLut:{value:rE()},uRes:{value:new pt},uRtRes:{value:new pt},uFish:{value:1},uFOut:{value:1},uFr:{value:1},uCap:{value:1},uOutline:{value:1},uSticker:{value:1},uPalette:{value:1},uInk:{value:Ul(1709091)},uCream:{value:Ul(16774620)},uVig:{value:Ul(2761272)}}}),this.blit=new ii({vertexShader:Sd,fragmentShader:sE,depthTest:!1,depthWrite:!1,uniforms:{tLow:{value:null}}});const e=new An(2,2);this.compScene=new pa,this.compScene.add(new Dt(e,this.composite)),this.blitScene=new pa,this.blitScene.add(new Dt(e,this.blit)),this.idMats=new Map,this.grid=null}resize(t,e,n){this.grid=n;const{W:i,H:r}=n,o=this.opts.mode==="fish",a=o?bd(r,"fish",this.opts.fishDeg):bd(r,"rect");let l=i,c=r,h=a;if(o){const d=JS(i,r,a,this.opts.capDeg*Math.PI/180,this.opts.budget);({Wr:l,Hr:c,fr:h}=d),this.sampleScale=d.sampleScale}else this.sampleScale=1;this.f=a,this.fr=h,this.Wr=l,this.Hr=c,this.cam.aspect=l/c,this.cam.fov=2*Math.atan(c/2/h)*180/Math.PI,this.cam.updateProjectionMatrix();for(const d of[this.rtColor,this.rtId,this.rtLow])d?.dispose();this.rtColor=Dl(l,c,!0),this.rtId=Dl(l,c,!0),this.rtLow=Dl(i,r,!1);const u=this.composite.uniforms;u.uRes.value.set(i,r),u.uRtRes.value.set(l,c),u.uFish.value=o?1:0,u.uFOut.value=a,u.uFr.value=h,u.uCap.value=this.opts.capDeg*Math.PI/180,this.renderer.setSize(i*n.k,r*n.k,!1)}idMaterialFor(t,e){let n=this.idMats.get(t);if(!n){const i=t.material?.map&&t.material.alphaTest>0?t.material.map:null;n=new ii({vertexShader:eE,fragmentShader:nE,uniforms:{uGroup:{value:e},map:{value:i},uUseMap:{value:i?1:0}},side:t.material?.side??pi}),this.idMats.set(t,n)}return n}render(t){const e=this.renderer,n=this.composite.uniforms;n.uOutline.value=this.opts.outline?1:0,n.uSticker.value=this.opts.sticker?1:0,n.uPalette.value=this.opts.palette?1:0,e.setRenderTarget(this.rtColor),e.setClearColor(2761272,1),e.clear(),e.render(t,this.cam);const i=[],r=[];t.traverse(o=>{if(o.isMesh){if(o.userData.decal){o.visible&&(o.visible=!1,r.push(o));return}i.push([o,o.material]),o.material=this.idMaterialFor(o,o.userData.group??1)}}),e.setRenderTarget(this.rtId),e.setClearColor(255,1),e.clear(),e.render(t,this.cam);for(const[o,a]of i)o.material=a;for(const o of r)o.visible=!0;n.tColor.value=this.rtColor.texture,n.tId.value=this.rtId.texture,e.setRenderTarget(this.rtLow),e.render(this.compScene,this.quadCam),this.blit.uniforms.tLow.value=this.rtLow.texture,e.setRenderTarget(null),e.render(this.blitScene,this.quadCam)}}function aE(s){const t=s.toFixed(1);ee.skinning_pars_vertex=`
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
`}const lE={frame:s=>`#board{border-color:${s}}#boardFull .ev{border-bottom-color:${s}}#boardFull .pay{border-right-color:${s}}#boardFull .side{border-left-color:${s}}`,shadow:s=>`#board{box-shadow:0 2px 0 ${s}}`,label:s=>`#board .lv,#board .brk,#board .r2,#boardFull .ev,#boardFull .h{color:${s}}`,highlight:s=>`#board .time,#boardFull .pay b,#boardFull .clockbig{color:${s}}#board .badge{background:${s}}`};function cE(s,t=pp.scoreboard.panel){return Object.entries(lE).filter(([e])=>s[e]!==t[e]).map(([e,n])=>n(s[e])).join(`
`)}const hE=fp();function uE(s){return hE[s]??null}const Je=xc,Fl=s=>{if(!Number.isFinite(s))return"--:--";const t=Math.max(0,Math.ceil(s)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=t%60;return e?`${e}:${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`:`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`},Ed=s=>k("board.place",{n:s});class dE{constructor(t,e,n){this.c=t,this.f=e,this.felt=n,this.m=null;const i=cE(an.scoreboard.panel);if(i){const r=document.createElement("style");r.dataset.packLook="scoreboard",r.textContent=i,document.head.append(r)}this.c.addEventListener("click",r=>{r.stopPropagation(),this.f.classList.add("open"),this.render(this.m,!0)}),this.f.addEventListener("click",r=>{r.stopPropagation(),this.f.classList.remove("open")})}render(t,e=!1){if(this.m=t,!t)return;const n=uE(t.level),i=`${Je(t.smallBlind)}/${Je(t.bigBlind)}`,r=n?`${Je(n.smallBlind)}/${Je(n.bigBlind)} (${Je(n.ante)})`:"—",o=t.clock?t.clock.onBreak?Fl(t.clock.onBreak.leftMs/1e3):Fl(t.clock.levelLeft):k("board.handsLeft",{n:t.handsLeftInLevel}),a=t.clock?.onBreak?k("board.onBreak"):t.clock?.nextBreakIn!=null?Fl(t.clock.nextBreakIn):null,l=t.standing,c=l.finalTable&&l.tables===1&&l.entries>9?k("board.ft"):l.table!==null?k("board.table",{n:l.table+1}):"",h=l.handForHand?k("board.hfh"):l.registrationOpen?k("board.lateReg"):"",u=(t.payouts??[]).length,d=u?t.playersLeft>u?k("board.toMoney",{n:Je(t.playersLeft-u)}):k("board.inMoney"):"",f=[t.smallBlind,t.bigBlind,t.ante].join("|"),g=`<span>${k("blind.small")} <b>${Je(t.smallBlind)}</b></span><span>${k("blind.big")} <b>${Je(t.bigBlind)}</b></span><span>${k("word.ante")} <b>${Je(t.ante)}</b></span>`;f!==this.blindKey&&(this.blindKey=f,this.felt.innerHTML=g);const _=[t.level,o,a,t.playersLeft,t.entrants,t.hero.rank,t.hero.seated,c,h,f].join("|");if(_!==this.key&&(this.key=_,this.c.innerHTML=`
        <div class="r1"><span class="lv">${k("board.level")} <b>${t.level}</b></span><span class="time">${o}</span>${a?`<span class="brk">${k("board.break")} <b>${a}</b></span>`:""}</div>
        <div class="r-blinds">${g}</div>
        <div class="r2">${k("board.next")} <b>${r}</b></div>
        <div class="r2">${h?`<span class="badge">${h}</span> `:""}${k("board.leftOf",{left:Je(t.playersLeft),entries:Je(t.entrants)})} · ${t.hero.seated?k("board.yourRank",{rank:Je(t.hero.rank)}):k("board.youOut")}${c&&t.hero.seated?` · ${c}`:""}</div>`),!e&&!this.f.classList.contains("open"))return;const p=t.payouts??[],m=p.slice(0,9).map((y,v)=>`<div><span>${Ed(v+1)}</span><b>${ei(y)}</b></div>`).join("");this.f.innerHTML=`
      <div class="ev">${t.eventName}</div>
      <div class="grid">
        <div class="pay"><div class="h">${k("board.payouts")}${l.payoutsFinal?"":k("board.payoutsLive")}</div>${m}${p.length>9?`<div class="gap">⋯</div><div><span>${Ed(p.length)}</span><b>${ei(p[p.length-1])}</b></div>`:""}</div>
        <div class="mid"><div class="h">${k("board.levelN",{n:t.level})}</div><div class="clockbig">${o}</div>
          <div class="row"><div><div class="h">${k("board.blinds")}</div><b>${i}</b></div><div><div class="h">${k("word.ante")}</div><b>${Je(t.ante)}</b></div></div>
          <div class="row"><div><div class="h">${k("board.next")}</div><b>${r}</b></div></div></div>
        <div class="side"><div class="h">${k("board.toBreak")}</div><b>${a??"—"}</b><div class="h">${k("board.avg")}</div><b>${Je(t.averageStack)}</b>
          <div class="h">${k("board.players")}</div><b>${Je(t.playersLeft)}/${Je(t.entrants)}</b><div class="h">${k("board.pool")}</div><b>${ei(t.prizePool)}</b>
          <div class="h">${k("board.yourPlace")}</div><b>${Je(t.hero.rank)}</b>${d?`<div class="h">${k("board.money",{n:Je(u)})}</div><b>${d}</b>`:""}${c?`<div class="h">${k("board.seat")}</div><b>${c}</b>`:""}</div>
      </div>
      <div class="close">${k("board.close")}</div>`}}const pc=(s,t,e)=>Math.max(t,Math.min(e,s));function ho(s,t,e,n,i,r=4){if(t>n.right-n.left||e>n.bottom-n.top)return null;const o=pc(s.x-t/2,n.left,n.right-t),a=pc(s.y-e/2,n.top,n.bottom-e),l=(g,_)=>!i.some(p=>g<p.right+r&&g+t>p.left-r&&_<p.bottom+r&&_+e>p.top-r);if(l(o,a))return{left:o,top:a,right:o+t,bottom:a+e};const c=g=>(_,p)=>Math.abs(_-g)-Math.abs(p-g),h=[o,n.left,n.right-t],u=[a,n.top,n.bottom-e];for(const g of i)h.push(g.left-r-t,g.right+r),u.push(g.top-r-e,g.bottom+r);let d=null,f=1/0;u.sort(c(a));for(const g of h.sort(c(o))){if(g<n.left||g+t>n.right)continue;const _=(g-o)**2;if(_>=f)break;for(const p of u){if(p<n.top||p+e>n.bottom)continue;const m=_+(p-a)**2;if(m>=f)break;if(l(g,p)){d={left:g,top:p,right:g+t,bottom:p+e},f=m;break}}}return d}function _a(s,t,e,n,i,r,o,a=1){if(t>n.right-n.left)return null;const l=pc(s.x,n.left+t/2,n.right-t/2),c=Math.min(60,(n.right-n.left)*.055)*a,h={left:Math.max(n.left,l-c-t/2),right:Math.min(n.right,l+c+t/2)};return ho(s,t,e,{...n,...h},r,o)??ho(s,t,e,{...i,...h},r,o)}function fE(s,t,e){const n=document.createElement("div");n.id="feltBets",s.insertBefore(n,s.querySelector("#labels"));const i=Array.from({length:10},(l,c)=>{const h=document.createElement("div");h.className="felt-bet",h.dataset.layout=c,h.hidden=!0;const u=document.createElement("span"),d=document.createElement("b");return h.append(u,d),(c===0?t:n).append(h),{el:h,title:u,amount:d,layout:c}});let r=[];function o(l){r=[];let c=!1;for(const h of i){const{el:u,layout:d,title:f,amount:g}=h,_=l?.seats.find(x=>x.layout===d);let p=null;if(l?.phase==="playing"&&_&&!_.busted&&!_.empty&&(_.allIn?_.isHero&&l.hero.seated&&!_.folded&&!l.showdownPots.length&&_.allInAmount>0&&(p={tag:"ALL IN",amount:_.allInAmount}):p=_.feltBet||(_.isHero&&!_.folded&&_.bet>0?{tag:null,amount:_.bet}:null)),u.hidden=!p,!p)continue;const m=_.isHero?k("who.you"):_.position??k("seat.n",{n:_.seat+1}),y=p.tag?`${m} · ${p.tag}`:_.isHero?k("felt.committed",{seat:m}):m;f.textContent!==y&&(f.textContent=y);const v=p.amount>0?e(p.amount):"";g.textContent!==v&&(g.textContent=v),g.hidden=!v,u.dataset.tag=p.tag??"",d===0?c=!0:r.push(h)}s.classList.toggle("hero-wager-visible",c)}function a(l,c,h,u,d){if(!r.length)return;const f=c.right-c.left,g=f<740&&r.filter(({amount:x})=>!x.hidden).length>=6,_=f<600&&(g||d);n.classList.toggle("felt-dense",g),n.classList.toggle("felt-one-line",_);const p=r.map(x=>{const{el:C,layout:A}=x,w=l(A);return{...x,point:w,w:C.offsetWidth,h:C.offsetHeight}});p.sort((x,C)=>Number(x.amount.hidden)-Number(C.amount.hidden)||(_?C.w-x.w:0));const m=_?3:4;function y(x,C=!1){const A=[...u],I=(C?p.slice().reverse():p).map(({point:D,w:M,h:S})=>{if(!D||D.behind)return null;const W=x?_a(D,M,S,c,h,A,m,x):ho(D,M,S,h,A,m);return W&&A.push(W),W});return C?I.reverse():I}let v=y(1);for(const x of[1,2,0]){if(v.every(Boolean))break;const C=y(x,x===1);C.filter(Boolean).length>v.filter(Boolean).length&&(v=C)}p.forEach(({el:x},C)=>{const A=v[C];if(x.style.visibility=A?"":"hidden",!A)return;const w=`translate(${A.left.toFixed(1)}px,${A.top.toFixed(1)}px)`;x.style.transform!==w&&(x.style.transform=w)})}return{render:o,place:a}}function pE(s,t){const e=s.querySelector(".allin-felt"),n=s.querySelector(".allin-dock"),i=s.querySelector(".allin-amounts"),r=s.querySelector(".allin-pots");let o=[],a=[],l="",c=!1,h=!1,u="",d=!1;const f=8;function g(m,y){const v=y&&m.phase!=="over",x=v?m.seats.filter(S=>S.allIn&&S.allInAmount>0&&!S.folded).sort((S,W)=>(S.layout||m.seats.length/2)-(W.layout||m.seats.length/2)):[],C=v&&(x.length||m.showdownPots.length>1)?m.showdownPots:[],A=v&&m.phase==="playing"&&m.hero.seated&&!C.length?x.filter(S=>!S.isHero):x,w=JSON.stringify([A.map(S=>[S.layout,S.position,S.allInAmount]),C]);if(l===w)return!1;l=w,h=!1,d=C.length>0,s.hidden=A.length===0&&!d;const I=Math.max(...A.map(S=>S.allInAmount));o=A.map(S=>({layout:S.layout,label:`${S.isHero?k("who.you"):S.position??k("seat.n",{n:S.seat+1})} · ALL IN`,amount:t(S.allInAmount),largest:S.allInAmount===I}));const D=({label:S,amount:W,largest:Q})=>`<span>${S}</span><b${Q?' class="allin-largest"':""}>${W}</b>`;e.innerHTML=o.map(S=>`<div data-layout="${S.layout}">${D(S)}</div>`).join(""),a=[...e.querySelectorAll("div")].map((S,W)=>({layout:o[W].layout,label:S})),i.innerHTML=o.map(S=>`<div>${D(S)}</div>`).join(""),i.hidden=o.length===0;const M=(S,W,Q="")=>`<div${Q?` class="${Q}"`:""}><span>${S}</span><b>${t(W)}</b></div>`;return r.innerHTML=d?M(k("pot.total"),C.reduce((S,W)=>S+W,0),"allin-total")+C.map((S,W)=>M(W===0?k("pot.main"):k("pot.side",{n:W}),S)).join(""):"",r.hidden=!d,!0}function _(m,y,v,x,C){const A=`${m}|${y}|${v}|${x}|${C}`;u!==A&&(h=!1),u=A;const w=m-v-x-16,I=o.length,D=Math.max(1,...o.map(Y=>Y.amount.length)),M=y<355||w<640,S=Math.min(222,(w-(I-1)*f)/Math.max(1,I)),W=Math.min(M?18:27,(S-16)/(D*.62));c=!s.hidden&&(d||I>4||y<300||W<16||h),s.dataset.mode=c?"dock":"felt",e.classList.toggle("allin-felt-compact",M),s.style.setProperty("--allin-size",`${Math.max(14,W)}px`),n.classList.toggle("allin-dense",y<350||I>4),n.classList.toggle("allin-tight",w<300);const Q=Math.max(2,Math.floor(w/140)),N=Math.max(2,Math.floor(w/130)),V=y<355?N:C||w<620?2:Q,H=Math.max(1,Math.min(I,I<=4?V:Q,5)),z=r.childElementCount,$=Math.max(2,Math.min(z,Math.floor(w/116),5));return n.classList.toggle("allin-pot-total-row",z>$&&(z-1)%$===0),n.style.setProperty("--allin-columns",H),n.style.setProperty("--pot-columns",$),n.classList.toggle("allin-scrollable",c&&n.scrollHeight>n.clientHeight),{height:c?n.offsetHeight:0,settled:d,felt:!s.hidden&&!c}}function p(m,y,v,x){if(s.hidden||c)return;const C=a.map(I=>({...I,point:m(I.layout),width:I.label.offsetWidth,height:I.label.offsetHeight})),A=(I,D)=>{const M=[...x];return I.map(({point:S,width:W,height:Q})=>{const N=S&&!S.behind?_a(S,W,Q,y,v,M,4,D):null;return N&&M.push(N),N})};let w=A(C,1);if(w.includes(null)&&(w=A(C.slice().reverse(),1).reverse()),w.includes(null)&&(w=A(C,2)),w.includes(null))return h=!0,!0;C.forEach(({label:I},D)=>{const M=w[D];I.style.transform=`translate(${M.left.toFixed(1)}px,${M.top.toFixed(1)}px)`}),x.push(...w)}return{render:g,layout:_,place:p}}const Ve=Ri.y,ea=cn.boardZ,Td=s=>(s-2)*(Ns+.014),wd=new E(0,Ve+.035,-1.8),gs=cn.hole,Gr=cn.oppCard,ai=(s,t=Ve)=>new E(s.x,t,s.z),mE=[new E(-.36,.86,.16),new E(.36,.86,.16)],Ad=[new E(-.28,.79,-.3),new E(.29,.79,-.3)],gE=[{x:-.085,y:-.05,z:-.56,fan:.1},{x:.085,y:-.05,z:-.575,fan:-.1}],_E=new ge().setFromAxisAngle(new E(1,0,0),-Math.PI/2),Ol=new ge,Rd=new ge,vE=new ge,xE=new Fn,Bl=new E,Cd=new E,yE=new E(0,0,1),Ld=[{hue:0,acc:["capBack:#2a2238"]},{hue:0,light:.3,sat:.08,acc:["phones:#e83b3b"]},{hue:.55,light:1.3,sat:.12,acc:["cap:#4fa3ff"]},{hue:.02,light:1.1,acc:["shades"]},{hue:.6,light:.9,acc:["beanie:#f07f1f"]},{hue:0,light:1.6,sat:.05,acc:["cap:#2e9a4f","shades"]},{hue:.85,light:1,acc:[]},{hue:0,light:.95,acc:["phones:#2a2238"]}],Pd={normal:"normal",poker:"poker",think:"think",happy:"happy",smug:"happy",fired:"shock",meh:"think",shock:"shock",cry:"think"};function ME(s){let t=2166136261;for(let e=0;e<s.length;e++)t=Math.imul(t^s.charCodeAt(e),16777619);return t>>>0}const gn=s=>s*s*(3-2*s),kl=s=>Math.max(0,Math.min(1,s)),Vr={kind:"rest"},_s=Math.random,Id=new E,bE=1.15,na={unit:100};class vs{constructor(t,e){this.chips=t,this.seed=e,this.stacks=[],this.amount=0,this.unit=0,this.center=new E,this.ax=new E(1,0,0),this.az=new E(0,0,1)}orient(t){return this.az.set(-t.x,0,-t.z),this.ax.set(-t.z,0,t.x),this}at(t){return this.center.copy(t),this.place(),this}set(t){if(t===this.amount&&na.unit===this.unit&&(this.stacks.length>0||t<=0))return this;this.clear(),this.amount=t,this.unit=na.unit;const e=FM(t,na.unit,this.seed,12),n=zM(e.length);return e.forEach((i,r)=>{const o=this.chips.add(i.denom,i.count,this.center,this.seed+r*7);o.off=new E().addScaledVector(this.ax,n[r].a).addScaledVector(this.az,n[r].b),this.stacks.push(o)}),this.place(),this}place(){for(const t of this.stacks)t.pos.copy(this.center).add(t.off)}clear(){for(const t of this.stacks)this.chips.remove(t);this.stacks=[],this.amount=0}}const mc=cn.puckR,Zf=.035,zl=.32;function SE(){const s=new $e(mc,mc,Zf,28,1),t=s.attributes.uv,e=new Set;for(const i of s.groups)for(let r=i.start;r<i.start+i.count;r++){const o=s.index.getX(r);e.has(o)||(e.add(o),i.materialIndex===0?t.setXY(o,.5+t.getX(o)*.5,t.getY(o)):t.setXY(o,t.getX(o)*.5,t.getY(o)))}s.clearGroups();const n=new Dt(s,De(16777215,JM()));return n.userData.sticker=!0,n}const gc=.028,Hl=.32;function EE(){const s=zf(1),t=new wa,e=ao.round;for(let l=0;l<3;l++){const c=s[l],h=s[(l+1)%3],u=s[(l+2)%3],d=(_,p,m)=>{const y=p[0]-_[0],v=p[1]-_[1],x=Math.hypot(y,v);return[_[0]+y/x*m,_[1]+v/x*m]},f=d(h,c,e),g=d(h,u,e);l===0&&t.moveTo(...d(c,h,e)),t.lineTo(...f),t.quadraticCurveTo(h[0],h[1],g[0],g[1])}t.closePath();const n=new Bc(t,{depth:gc,bevelEnabled:!1,curveSegments:4}),i=n.attributes.position,r=n.attributes.uv,o=ao;for(const l of n.groups)for(let c=l.start;c<l.start+l.count;c++)l.materialIndex===0?r.setXY(c,.5*(i.getX(c)-o.minX)/o.box,(i.getY(c)-o.minY)/o.box):r.setXY(c,.75,.5);n.clearGroups(),n.rotateX(-Math.PI/2).translate(0,-gc/2,0),n.scale(cn.tentScale,1,cn.tentScale);const a=new Dt(n,De(16777215,QM()));return a.userData.sticker=!0,a}function TE(s,t){const e=s.map(n=>{const i=new En(.5,.75,.08),r=new E(n.x,0,n.z-Rn).normalize(),o=new Te;return o.position.set(n.x+r.x*.3,.75,n.z+r.z*.3),o.lookAt(0,.75,Rn),o.updateMatrix(),i.applyMatrix4(o.matrix)});return new Dt(Is(e,!1),De(t))}const Yo={bet:"bet",raise:"bet",call:"call",allin:null};class wE{constructor(t,{species:e,atlas:n,chips:i,arms:r,cam:o,adopt:a,sfx:l=null,look:c=an}){Object.assign(this,{scene:t,species:e,atlas:n,chips:i,arms:r,cam:o,adopt:a,sfx:l,look:c}),this.zoomUntil=0,this.now=0,this.m=null,this.n=0,this.anims=[],this.tok=0,this.slots=[],this.chairs=null,this.dealer=null;const h=()=>{const u=rd(n);return u.visible=!1,t.add(u),a(u),u};this.board=Array.from({length:5},h),this.burns=Array.from({length:3},h),this.heroPivots=gs.map(()=>{const u=new Un,d=rd(n);return d.rotation.set(Math.PI,0,0),d.position.z=We/2,u.add(d),u.visible=!1,u.userData.card=d,t.add(u),a(u),u}),this.hero={mode:"none",act:null,slide:0};for(let u=0;u<10;u++){const d=u===0?[]:[h(),h()];this.slots.push({L:u,id:null,char:null,cards:d,stack:new vs(i,10+u*31),bet:new vs(i,300+u*17),tent:null,spots:null,hiddenChar:!1,brain:new Cl,focus:Vr})}this.dealerBrain=new Cl,this.dealerFocus=Vr,this.pot=new vs(i,900),this.potAt=ai(Zu(9)),this.flying=[],this.puck=SE(),this.puck.visible=!1,t.add(this.puck),a(this.puck),this.slots.forEach(u=>{u.tent=EE(),u.tent.visible=!1,t.add(u.tent),a(u.tent)})}buildRing(t){this.n=t;const e=Xc(t);this.ring=e,this.potAt=ai(Zu(t)),this.pot.orient(new E(-this.potAt.x,0,Rn-this.potAt.z).normalize());const n=HM(t);for(const o of this.slots){if(o.char&&(this.scene.remove(o.char.wrap),o.char.dispose(),o.char=null,o.id=null),o.L>=t){o.spots=null;continue}const a=n[o.L],l=new E(a.toC.x,0,a.toC.z),c=o.L===0?void 0:new E(a.seat.x+l.x*.27,Ve+.05,a.seat.z+l.z*.27),h=Math.atan2((a.seat.z-Rn)/Ri.az,a.seat.x/Ri.ax),u=cn.line+.05,d=o.L===0?ai(a.bet):new E(Math.cos(h)*Ri.ax*u,Ve,Rn+Math.sin(h)*Ri.az*u);o.spots={seat:a.seat,sign:a.sign,toC:l,plate:c,act:d,cards:ai(a.cards),stack:ai(a.stack),bet:ai(a.bet),puck:ai(a.puck),tent:ai(a.tent),fold:ai(a.fold),show:ai(a.show)},o.stack.orient(l),o.bet.orient(l)}this.chairs&&this.scene.remove(this.chairs),this.chairs=TE([...e.seats,e.dealer],this.look.table.chairs),this.scene.add(this.chairs),this.dealer&&(this.scene.remove(this.dealer.wrap),this.dealer.dispose());const i=this.species[this.look.dealer.model],r=i??this.species.rabbit_dealer??this.species.white_cat;this.dealer=r?new $r(r,e.dealer,9,{face:"normal"}):new $r(this.species.leopard,e.dealer,9,{hue:.62,light:.45,face:"poker"}),i&&this.look.dealer.outfit&&this.dealer.setOutfit?.(this.look.dealer.outfit),this.scene.add(this.dealer.wrap),this.adopt(this.dealer.wrap)}seatPlayer(t,e){if(t.char&&(this.scene.remove(t.char.wrap),t.char.dispose(),t.char=null),t.id=e,t.brain=new Cl,t.focus=Vr,!e)return;const n=ME(e),i=Ld[(n>>>1)%Ld.length],r=this.species[IS(n,a=>!!this.species[a])],o=r?.textured?new $r(r,t.spots.seat,t.L,{}):new $r(r,t.spots.seat,t.L,{...i,hue:(i.hue+(n>>>5)%5*.13)%1});this.scene.add(o.wrap),this.adopt(o.wrap),t.char=o}anim(t,e,n,i,r){const o=++this.tok;t&&(t.userData.tok=o),this.anims.push({obj:t,tok:o,t0:this.now+e,dur:n,fn:i,done:r})}later(t,e){this.anims.push({obj:null,tok:0,t0:this.now+t,dur:0,fn:()=>{},done:e})}reset(){this.m=null}sync(t){const e=this.m;this.m=t,t.seats.length!==this.n&&this.buildRing(t.seats.length);const n=!e,i=!!e&&e.seats.length!==t.seats.length;for(const l of t.seats){const c=this.slots[l.layout];if(l.layout===0)continue;const h=l.empty?null:l.id;c.id!==h&&this.seatPlayer(c,h)}if(n||i||t.handNo!==e.handNo){this.startHand(t,n);return}const r=new Map(e.seats.map(l=>[l.layout,l])),o=l=>l.seats.reduce((c,h)=>c+h.bet,0),a=o(e)>0&&o(t)===0;for(const l of t.seats)this.seatDiff(r.get(l.layout),l,t,a);a?this.gather(t,r):t.pot!==e.pot&&t.phase==="playing"&&this.pot.at(this.potAt).set(t.pot),t.board.length>e.board.length&&this.dealBoard(e.board.length,t),t.phase==="handEnd"&&e.phase!=="handEnd"&&this.award(t)}startHand(t,e){this.anims=[],this.dealer?.deals&&(this.dealer.deals.length=0),this.zoomUntil=0,this.pushUntil=0,this.muckReadyAt=0,this.heroMucked=!1,this.heroPivots.forEach(l=>l.scale.setScalar(1));for(const l of this.slots)l.mucked=!1;for(const l of this.flying)l.clear();this.flying=[];for(const l of[...this.board,...this.burns])l.visible=!1,wi(l,null);for(const l of this.slots){l.tent.visible=!1;for(const c of l.cards)c.visible=!1,wi(c,null),c.scale.setScalar(Gr);l.stack.clear(),l.bet.clear()}this.pot.clear(),na.unit=UM(t.seats.filter(l=>!l.empty&&!l.busted).map(l=>l.stack+l.bet)),this.hero={mode:"none",act:null,slide:0},this.heroPivots.forEach(l=>{l.visible=!1,wi(l.userData.card,null)});const n=[];for(const l of t.seats){const c=this.slots[l.layout];c.spots&&(c.char&&(c.char.wrap.visible=!l.busted,c.char.setFace(Pd[l.face]??"normal"),c.char.action=null),!(l.empty||l.busted)&&(c.stack.at(c.spots.stack).set(l.stack),c.bet.at(c.spots.bet).set(l.bet),l.inHand&&n.push(l)))}this.pot.at(this.potAt).set(t.pot);const i=t.seats.find(l=>l.button);if(i){const l=this.slots[i.layout].spots.puck,c=this.puck,h=this.puckQuat(l),u=Ve+mc*Math.sin(zl)+Zf/2*Math.cos(zl);if(e||!c.visible)c.visible=!0,c.position.set(l.x,u,l.z),c.quaternion.copy(h);else{const d=c.position.clone(),f=c.quaternion.clone();this.anim(c,0,.5,g=>{const _=gn(g);c.position.lerpVectors(d,l,_).setY(u+Math.sin(Math.PI*g)*.05),c.quaternion.slerpQuaternions(f,h,_)})}}const r=t.seats.find(l=>l.isHero);r?.inHand&&r.hole.length===2&&r.hole.forEach((l,c)=>wi(this.heroPivots[c].userData.card,Lr(l)));const o=OM(n.map(l=>l.layout),i?i.layout:0,this.n),a=t.board.length>0||t.seats.some(l=>l.folded||l.tabled||l.allIn);o.forEach((l,c)=>{const h=c<o.length/2?0:1;a?this.placeHole(l,h):this.flyHole(l,h,le.dealWindup+c*le.dealGap)});for(const l of this.slots)l.brain.clear();if(this.dealerBrain.clear(),!a&&o.length){const l=le.dealWindup+(o.length-1)*le.dealGap+le.dealFly;this.dealerBrain.glance({kind:"board"},this.now,0,l,Hn.event);for(const c of new Set(o)){if(c===0)continue;const h=le.dealWindup+o.lastIndexOf(c)*le.dealGap+le.dealFly;this.slots[c].brain.glance({kind:"cards"},this.now,h+.15+_s()*.5,1+_s()*.6,Hn.cards)}}if(a){for(const l of t.seats)l.folded&&this.fold(l.layout,!0),l.allIn&&this.showTent(l.layout,!0),l.tabled&&!l.folded&&this.showCards(l.layout,l.hole,!0);t.board.forEach((l,c)=>this.placeBoard(c,l,!0))}}faceQuat(t,e,n){const i=new E(this.cam.position.x-t.x,0,this.cam.position.z-t.z).normalize(),r=new ge().setFromAxisAngle(new E(0,1,0),e+Math.atan2(i.x,i.z)),o=new E(0,1,0).cross(i).normalize();return new ge().setFromAxisAngle(o,n).multiply(r)}puckQuat(t){return this.faceQuat(t,Math.PI/2,zl)}placeAllIn(t,e,n=1){t.position.set(e.x,Ve+n*(.0577*cn.tentScale*Math.sin(Hl)+gc/2*Math.cos(Hl)),e.z),t.quaternion.copy(this.faceQuat(e,0,Hl))}holeRest(t,e){const n=this.slots[t].spots,i=new E(-n.toC.z,0,n.toC.x),r=n.cards.clone().addScaledVector(i,(e-.5)*cn.cardGap).setY(Ve+.004+e*8e-4),o=Math.atan2(n.toC.x,n.toC.z)+(e?-1:1)*.12;return{pos:r,yaw:o}}placeHole(t,e){if(t===0){const r=this.heroPivots[e];r.visible=!0,this.hero.mode="held";return}const n=this.slots[t].cards[e],i=this.holeRest(t,e);n.visible=!0,n.position.copy(i.pos),n.rotation.set(0,i.yaw,Math.PI),n.scale.setScalar(Gr)}say(t){this.sfx?.play(t)}dealCard(t,e,n,i,r,o,a,l=0){const c=this.dealer?.queueDeal?.(e,this.now+n),h=c?le.dealGrip:0;this.later(n,()=>{c||this.dealer?.start("deal",this.now),this.say("deal")});const u=h+i+l;this.anim(t,n-h,u,d=>{const f=d*u-h,g=kl(f/i);t.visible=!0,f<0&&c?this.dealer.heldDealCard(c,this.now,t.position):(t.position.lerpVectors(c?.from??wd,e,gn(g)),t.position.y+=Math.sin(Math.PI*g)*r),o(g,f)},a)}flyHole(t,e,n){if(t===0){const o=this.heroPivots[e],a=gs[e].ry,l=new E(gs[e].x,Ve+.003,gs[e].z+We/2);l.x+=Math.sin(a)*We/2,l.z+=(Math.cos(a)-1)*We/2,this.dealCard(o,l,n,le.dealFly,.028,c=>{this.hero.mode==="none"&&(this.hero.mode="dealing");const h=a+(1-c)*1.2;o.rotation.set(0,h,0),o.position.x-=Math.sin(h)*We/2,o.position.z-=Math.cos(h)*We/2},()=>{e===1&&this.hero.mode==="dealing"&&(this.hero.mode="held")});return}const i=this.slots[t].cards[e],r=this.holeRest(t,e);this.dealCard(i,r.pos,n,le.dealFly,.028,o=>{i.rotation.set(0,r.yaw+(1-o)*2.4,Math.PI),i.scale.setScalar(Gr)})}seatDiff(t,e,n,i){const r=this.slots[e.layout];if(!t||!r.spots||e.empty)return;const o=r.char;if(o){const c=Pd[e.face]??"normal";o.face!==c&&o.setFace(c),e.act!==t.act&&e.actKind&&e.actKind!=="check"&&e.actKind!=="out"&&o.start(e.actKind==="fold"?"fold":"push",this.now)}e.layout===0&&e.act!==t.act&&e.actKind&&e.actKind!=="check"&&(this.hero.act={kind:e.actKind==="fold"?"fold":"push",t0:this.now}),e.layout!==0&&e.thinkingSince!=null&&t.thinkingSince==null&&r.brain.glance({kind:"cards"},this.now,.15,1+_s()*.6,Hn.cards),e.act!==t.act&&e.bet>t.bet&&!i&&this.glanceAll({kind:"bet",L:e.layout},.1,.25,.9,.4),e.folded&&!t.folded&&this.fold(e.layout,!1);const a=e.act!==t.act?e.actKind:null;a==="check"&&this.later(.12,()=>this.say("check"));const l=t.stack-e.stack;i?(r.paid=l,r.paidSound=a in Yo?Yo[a]:"chips"):(e.bet>t.bet?this.push(e.layout,e.bet-t.bet,e.bet,a in Yo?Yo[a]:"chips"):e.bet!==t.bet&&r.bet.at(r.spots.bet).set(e.bet),e.stack!==t.stack&&!(n.phase==="handEnd"&&e.won>0)&&r.stack.at(r.spots.stack).set(e.stack)),e.allIn&&!t.allIn?this.showTent(e.layout,!1):!e.allIn&&t.allIn&&!e.busted&&(r.tent.visible=!1),e.tabled&&!t.tabled&&e.hole.length===2&&this.showCards(e.layout,e.hole,!1)}push(t,e,n,i="chips"){i&&this.later(t===0?.25:.3,()=>this.say(i));const r=this.slots[t].spots,o=new vs(this.chips,700+t).orient(r.toC).at(r.stack).set(e);this.flying.push(o);const a=r.stack.clone(),l=r.bet.clone(),c=t===0?.25:.3;this.pushUntil=Math.max(this.pushUntil??0,this.now+c+.32),this.anim(null,c,.32,h=>o.at(a.clone().lerp(l,gn(h))),()=>{o.clear(),this.slots[t].bet.at(r.bet).set(n)})}gather(t,e){this.later(.05,()=>this.clearMucked());for(const i of t.seats){const r=this.slots[i.layout];if(!r.spots||i.empty)continue;const o=e.get(i.layout),a=r.paid??0,l=r.paidSound===void 0?"chips":r.paidSound;r.paid=0,r.paidSound=void 0,a>0&&this.push(i.layout,a,(o?.bet??0)+a,l)}const n=Math.max(0,(this.pushUntil??0)-this.now+.03);this.glanceAll({kind:"pot"},n,.25,1,.4),this.later(n,()=>{for(const i of t.seats){const r=this.slots[i.layout];if(!r.spots||r.bet.amount<=0)continue;const o=e.get(i.layout),a=r.bet;r.bet=new vs(this.chips,300+i.layout*17).orient(r.spots.toC),this.flying.push(a);const l=a.center.clone(),c=o?Math.max(0,Math.min(a.amount,i.stack-o.stack)):0;if(c>0){const h=new vs(this.chips,750+i.layout).orient(r.spots.toC).at(l).set(c);this.flying.push(h);const u=r.spots.stack.clone();if(this.anim(null,0,.42,d=>h.at(l.clone().lerp(u,gn(d))),()=>{h.clear(),r.stack.at(r.spots.stack).set(i.stack)}),a.amount-c>0)a.set(a.amount-c);else{a.clear();continue}}this.anim(null,0,.42,h=>a.at(l.clone().lerp(this.potAt,gn(h))),()=>a.clear()),this.later(.3,()=>this.say("chips"))}this.later(.45,()=>{this.pot.at(this.potAt).set(t.pot)})}),this.potReadyAt=this.now+n+.5;for(const i of t.seats){const r=this.slots[i.layout],o=e.get(i.layout);!r.spots||i.empty||o&&i.stack>o.stack||t.phase==="handEnd"&&i.won>0||r.stack.at(r.spots.stack).set(i.stack)}}fold(t,e){if(t===0){if(e){this.hero.mode="none",this.heroPivots.forEach(h=>{h.visible=!1});return}this.later(.25,()=>this.say("fold")),this.hero.mode="mucked",this.heroMucked=!0,this.muckReadyAt=Math.max(this.muckReadyAt??0,this.now+.65);const l=cn.heroFold,c=this.slots[0].spots.fold;VM(l,Math.random).forEach((h,u)=>{const d=this.heroPivots[u],f=d.position.clone(),g=d.rotation.x,_=d.rotation.y,p=d.scale.x,m=new E(c.x+h.dx-Math.sin(h.ry)*l.scale*We/2,Ve+.003+u*.001,c.z+h.dz-Math.cos(h.ry)*l.scale*We/2);this.anim(d,.2+u*.05,.35,y=>{const v=gn(y);d.position.lerpVectors(f,m,v).y+=Math.sin(Math.PI*y)*.03,d.rotation.set(g*(1-v),_+(h.ry-_)*v,0),d.scale.setScalar(p+(l.scale-p)*v)})});return}const n=this.slots[t];if(e){n.cards.forEach(l=>{l.visible=!1});return}this.later(.3,()=>this.say("fold")),n.mucked=!0,this.muckReadyAt=Math.max(this.muckReadyAt??0,this.now+.7);const i=n.spots,r=new E(-i.toC.z,0,i.toC.x),o=Math.atan2(i.toC.x,i.toC.z),a=GM(cn.fold,Math.random);n.cards.forEach((l,c)=>{const h=l.position.clone(),u=l.quaternion.clone(),d=i.fold.clone().addScaledVector(i.toC,a[c].u).addScaledVector(r,a[c].w).setY(Ve+.004+c*8e-4),f=new ge().setFromEuler(new Fn(0,o+a[c].yaw,Math.PI));this.anim(l,.25+c*.05,.35,g=>{const _=gn(g);l.visible=!0,l.position.lerpVectors(h,d,_).y+=Math.sin(Math.PI*g)*.03,l.quaternion.slerpQuaternions(u,f,_)})})}clearMucked(){const t=(this.muckReadyAt??0)-this.now;if(t>.02){this.later(t,()=>this.clearMucked());return}for(const e of this.slots)if(e.mucked){e.mucked=!1;for(const n of e.cards){const i=n.scale.x;this.anim(n,0,.18,r=>{n.scale.setScalar(Math.max(.001,i*(1-r)))},()=>{n.visible=!1,n.scale.setScalar(Gr)})}}this.heroMucked&&(this.heroMucked=!1,this.heroPivots.forEach(e=>{const n=e.scale.x;this.anim(e,0,.18,i=>e.scale.setScalar(Math.max(.001,n*(1-i))),()=>{e.visible=!1,e.scale.setScalar(1),this.hero.mode==="mucked"&&(this.hero.mode="none")})}))}showTent(t,e){const n=this.slots[t],i=n.spots.tent,r=n.tent;if(r.visible=!0,this.placeAllIn(r,i),e){r.scale.setScalar(1);return}this.later(.2,()=>this.say("allin")),this.anim(r,.2,.3,o=>r.scale.setScalar(Math.max(.01,1+Math.sin(Math.PI*o)*.25*(1-o))*(.3+.7*gn(o))))}showCards(t,e,n){if(n||this.later(.15,()=>this.say("flip")),t===0){e.forEach((u,d)=>wi(this.heroPivots[d].userData.card,Lr(u))),this.hero.mode="tabling";const c=this.heroPivots.map(u=>({pos:u.position.clone(),rx:u.rotation.x}));this.anim(this.heroPivots[0],0,n?.01:.55,u=>{const d=gn(u);this.heroPivots.forEach((f,g)=>{f.visible=!0,f.position.set(gs[g].x*1.15,Ve+.004+Math.sin(Math.PI*u)*.06,c[g].pos.z+(cn.heroShowZ-c[g].pos.z)*d),f.rotation.set(c[g].rx+(-Math.PI-c[g].rx)*d,gs[g].ry,0)})},()=>{this.hero.mode="tabled"});const h=cn.hero.showTent;this.slots[0].tent.visible&&h&&this.moveShowTent(this.slots[0].tent,h,n,.16,h.scale);return}const i=this.slots[t],r=i.spots,o=new E().subVectors(this.cam.position,r.show).setY(0).normalize(),a=new E(-o.z,0,o.x).negate();e.forEach((c,h)=>{const u=i.cards[h];wi(u,Lr(c));const d=r.show.clone().addScaledVector(a,(h-.5)*(Ns+.012)).setY(Ve+.006+h*.001),f=new E(0,1,0),g=new E().crossVectors(f,o).normalize(),_=new ge().setFromRotationMatrix(new Kt().makeBasis(g,f,o.clone())),p=u.quaternion.clone(),m=u.position.clone(),y=u.scale.x;u.visible=!0,this.anim(u,n?0:.1+h*.12,n?.01:.5,v=>{const x=gn(v);u.position.lerpVectors(m,d,x).y+=Math.sin(Math.PI*v)*.08,u.quaternion.slerpQuaternions(p,_,x),u.scale.setScalar(y+(1-y)*x)})});const l=i.tent;if(l.visible){const c=r.show.clone().addScaledVector(o,.13).addScaledVector(a,.17);this.moveShowTent(l,c,n)}}moveShowTent(t,e,n,i=.35,r=1){const o=t.position.clone(),a=t.quaternion.clone(),l=t.scale.x,c=new Te;this.placeAllIn(c,e,r),this.anim(t,n?0:i,n?.01:.35,h=>{t.position.lerpVectors(o,c.position,gn(h)),t.quaternion.slerpQuaternions(a,c.quaternion,gn(h)),t.scale.setScalar(l+(r-l)*gn(h))})}dealBoard(t,e){this.clearMucked();const n=e.board.length,i=n<=3?"flop":n===4?"turn":"river",r=e.phase==="playing"&&e.seats.some(h=>h.tabled),o=kf(i,r),a=n-o.cards.length;for(let h=t;h<a;h++)this.placeBoard(h,e.board[h]);const l=this.burns[n<=3?0:n-3],c=(this.dealer?.wrap?this.dealer.wrap.localToWorld(new E(-.27,0,.29)):wd.clone()).setY(Ve+.012);l.scale.setScalar(Gr),this.dealCard(l,c,le.dealWindup,le.burnFly,.014,h=>l.rotation.set(0,.4+h*.3,Math.PI),()=>{l.visible=!1}),o.slow&&(this.zoomUntil=this.now+o.end+.2),this.glanceAll({kind:"board"},le.dealWindup,.3,Math.max(1.4,o.end),.6);for(let h=Math.max(a,t);h<n;h++){const u=this.board[h];wi(u,Lr(e.board[h]));const d=new E(Td(h),Ve+.002,ea),{release:f,flip:g}=o.cards[h-a],{slow:_,flipDuration:p}=o;this.later(g+(_?p*.6:0),()=>this.say("flip")),this.dealCard(u,d,f,le.boardSlide,.019,(m,y)=>{const v=kl((y-(g-f))/p),x=_?v<.6?v*.5:.3+(v-.6)/.4*.7:gn(v);u.position.y+=Math.sin(Math.PI*x)*(_?.09:.06),u.rotation.set(0,0,Math.PI*(1-gn(x)))},void 0,g-f+p-le.boardSlide)}}placeBoard(t,e){const n=this.board[t];wi(n,Lr(e)),n.visible=!0,n.position.set(Td(t),Ve+.002,ea),n.rotation.set(0,0,0)}award(t){this.clearMucked();const e=t.seats.filter(i=>i.won>0),n=Math.max(.7,(this.potReadyAt??0)-this.now+.3);this.glanceAll({kind:"pot"},n-.3,.2,.7,.2);for(const i of e)this.glanceAll(i.layout===0?{kind:"hero"}:{kind:"seat",L:i.layout},n+.5,.3,1.4,.6,i.layout);this.later(n,()=>{this.pot.clear();for(const i of e){const r=this.slots[i.layout];if(!r.spots)continue;const o=new vs(this.chips,800+i.layout).orient(r.spots.toC).at(this.potAt).set(i.won);this.later(.5,()=>this.say("chips")),this.flying.push(o);const a=r.spots.stack.clone();this.anim(null,0,.8,l=>o.at(this.potAt.clone().lerp(a,gn(l))),()=>{o.clear(),r.stack.at(r.spots.stack).set(i.stack)})}})}glanceAll(t,e,n,i,r,o=-1){for(const a of this.slots)a.L===0||a.L===o||!a.char||a.brain.glance(t,this.now,e+_s()*n,i+_s()*r,Hn.event);this.dealerBrain.glance(t,this.now,e+_s()*n,i+_s()*r,Hn.event)}updateLooks(t){const e=this.m;let n=null;if(e){const o=e.seats.find(a=>a.thinkingSince!=null&&!a.empty);n=e.hero?.toAct||o?.layout===0?"hero":o?o.layout:null}let i=this.slots.reduce((o,a)=>o+(a.focus.kind==="hero"?1:0),0)+(this.dealerFocus.kind==="hero"?1:0);const r=(o,a,l)=>{const c=l.kind==="hero"?1:0,h=e?o.pick(t,{self:a,actor:n,heroBusy:i-c>0}):Vr;return i+=(h.kind==="hero"?1:0)-c,h};for(const o of this.slots){const a=o.char;if(!a||o.L===0||!a.wrap.visible){o.focus.kind==="hero"&&i--,o.focus=Vr;continue}o.focus=r(o.brain,o.L,o.focus),a.setLookAt?.(this.focusPoint(o.focus,o.L,Id))}this.dealer&&(this.dealerFocus=r(this.dealerBrain,"dealer",this.dealerFocus),this.dealer.setLookAt?.(this.focusPoint(this.dealerFocus,-1,Id)))}focusPoint(t,e,n){switch(t.kind){case"hero":return n.copy(this.cam.position);case"pot":return n.copy(this.potAt);case"board":return n.set(0,Ve,ea);case"cards":{const i=this.slots[e]?.spots;return i?n.copy(i.cards):null}case"bet":{const i=this.slots[t.L]?.spots;return i?n.copy(i.bet):null}case"seat":{if(t.L===e)return null;if(t.L===0)return n.copy(this.cam.position);const i=this.slots[t.L];return i?.char?.wrap.visible?(i.char.b.head.getWorldPosition(n),n.y+=.08,n):i?.spots?n.set(i.spots.seat.x,bE,i.spots.seat.z):null}default:return null}}update(t,e,n,i=0){this.now=e;const r=this.anims;this.anims=[];for(const o of r){if(e<o.t0){this.anims.push(o);continue}if(o.obj&&o.obj.userData.tok!==o.tok)continue;const a=o.dur>0?kl((e-o.t0)/o.dur):1;o.fn(a),a>=1?o.done?.():this.anims.push(o)}this.updateLooks(e);for(const o of this.slots)o.char?.update(t,e);this.dealer?.update(t,e),this.updateHero(n,i),this.chips.update()}updateHero(t,e=0){const n=this.hero,i=n.mode==="held",r=i?t:0,o=this.cam?.quaternion,a=i?e:0,l=a*a*(3-2*a);if(i||n.mode==="folding"){const u=n.mode==="folding"?n.slide:0;this.heroPivots.forEach((d,f)=>{const g=gs[f];if(Bl.set(g.x*(1-u)+.1*u,Ve+.003+r*.11,g.z-u*.8+r*.2),Ol.setFromEuler(xE.set(-r*1.32,g.ry*(1-r*.6),0)),l>.001&&o){const _=gE[f];Rd.copy(o).multiply(vE.setFromAxisAngle(yE,_.fan)).multiply(_E),Cd.set(_.x+Math.sin(_.fan)*We/2,_.y-Math.cos(_.fan)*We/2,_.z).applyQuaternion(o).add(this.cam.position),d.position.lerpVectors(Bl,Cd,l),d.quaternion.slerpQuaternions(Ol,Rd,l)}else d.position.copy(Bl),d.quaternion.copy(Ol)})}const c=[Ad[0].clone(),Ad[1].clone()],h=Math.max(Math.min(1,r*3),l);if(h>.01&&this.heroPivots.forEach((u,d)=>{u.updateMatrixWorld();const f=u.localToWorld(new E((d===0?-1:1)*(Ns/2+.03),-.02,We*(.75-.45*l)));c[d].lerp(f,h)}),n.act){const u=(this.now-n.act.t0)/1.3,d=Math.sin(Math.PI*Math.min(1,u));n.act.kind==="push"?c[1].lerp(new E(.3,.8,-.62),d):(c[0].lerp(new E(-.12,.79,-.62),d),c[1].lerp(new E(.12,.79,-.62),d)),u>=1&&(n.act=null)}this.arms.forEach((u,d)=>u.userData.update(c[d],mE[d]))}anchor(t,e,n){const i=this.slots[t];if(!i?.spots)return null;if(e==="allin")return n.copy(i.tent.visible?i.tent.position:i.spots.tent);if(e==="head")return!i.char||!i.char.wrap.visible?null:(i.char.b.head.getWorldPosition(n).y+=.33,n);const r=i.spots[e==="bet"?"act":e];return r?(n.copy(r),e==="show"&&(t===0?n.set(0,Ve+.01,cn.heroShowZ-We-.04):n.y+=We*.95),n):null}potAnchor(t){return t.copy(this.potAt).setY(Ve+.09)}}const Nd=[{size:72,name:"lobby.event72",note:"lobby.event72Note"},{size:4100,name:"lobby.event4100",note:"lobby.event4100Note"}],uo=[["新手","#6fd36b","lobby.group.novice"],["業餘","#7cc0ea","lobby.group.amateur"],["職業","#ffa84a","lobby.group.pro"],["高額職業","#a77bff","lobby.group.highPro"],["老闆","#ff5cb8","lobby.group.boss"]],_c=s=>k(uo.find(t=>t[0]===s)[2]),jo={quick:'<svg viewBox="0 0 24 24"><path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="#ffe066" stroke="#1a1423" stroke-width="1.6" stroke-linejoin="round"/></svg>',mtt:'<svg viewBox="0 0 24 24"><path d="M7 3h10v4a5 5 0 0 1-10 0z M7 5H4a3 3 0 0 0 3 4 M17 5h3a3 3 0 0 1-3 4 M12 12v4 M8 21h8l-1-5H9z" fill="#ffd34d" stroke="#1a1423" stroke-width="1.6" stroke-linejoin="round"/></svg>',resume:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fff5dc" stroke="#1a1423" stroke-width="1.6"/><path d="M10 8l6 4-6 4z" fill="#1a1423"/></svg>',hero:'<svg viewBox="0 0 24 24"><ellipse cx="12" cy="15.5" rx="5.2" ry="4.3" fill="#ffa84a" stroke="#1a1423" stroke-width="1.6"/><circle cx="5.6" cy="10" r="2.2" fill="#ffa84a" stroke="#1a1423" stroke-width="1.5"/><circle cx="9.6" cy="6.4" r="2.2" fill="#ffa84a" stroke="#1a1423" stroke-width="1.5"/><circle cx="14.4" cy="6.4" r="2.2" fill="#ffa84a" stroke="#1a1423" stroke-width="1.5"/><circle cx="18.4" cy="10" r="2.2" fill="#ffa84a" stroke="#1a1423" stroke-width="1.5"/></svg>'},Dd={panda:"hero.panda",polar_bear:"hero.polarBear",otter:"hero.otter",leopard:"hero.leopard"};function vc(s){const t=s.reduce((n,[,i])=>n+i,0),e=Object.fromEntries(uo.map(([n])=>[n,0]));for(const[n,i]of s)e[mp[n]]+=i/t;return e}const AE=(()=>{const s=vc(zd("low",4100));return uo.map(([t])=>[t,s[t]]).filter(([,t])=>t>=.05).sort((t,e)=>e[1]-t[1])})(),RE=()=>AE.map(([s,t])=>k("lobby.ftShare",{group:_c(s),n:Math.round(t*10)})).join(k("sep.list"));function CE(s,t){const e={page:"home",size:72,tier:"low",level:1,notice:null};function n(h,u){const d=t.hero.portrait(h,u);if(!d)return"";const f=t.hero.size?.(u),g=`<img class="px" src="${d}" alt=""${f?` style="width:${f.w}px;height:${f.h}px"`:""}>`;return u==="chip"?`<span class="ph"${f?` style="width:${Math.round(f.w*.72)}px;height:${Math.round(f.h*.56)}px"`:""}>${g}</span>`:g}function i(){if(!t.hero)return"";const h=t.hero.get();return`<button class="lb-hero" data-go="hero">${(h?n(h,"chip"):"")||`<i>${jo.hero}</i>`}<span>${h?`<small>${k("hero.yours")}</small><b>${k(Dd[h])}</b>`:`<b>${k("hero.choose")}</b><small>${k("hero.chooseSub")}</small>`}</span></button>`}function r(){const h=t.saveInfo();return`
      <div class="lb-home">
        <div class="lb-logo"><img class="wm" src="./art/logo.webp" alt="POKER FACE"><div class="sub">${k("lobby.subtitle")}</div>${i()}</div>
        <div class="lb-modes">
          <button class="lb-mode quick" data-go="quickPage"><i>${jo.quick}</i><span><b>${k("lobby.quick")}</b><small>${k("lobby.quickSub")}</small></span></button>
          <button class="lb-mode mtt" data-go="mtt"><i>${jo.mtt}</i><span><b>${k("lobby.mtt")}</b><small>${k("lobby.mttSub")}</small></span></button>
          <button class="lb-mode resume" data-go="resume" ${h.live?"":"disabled"}><i>${jo.resume}</i><span><b>${k("lobby.resume")}</b><small>${h.text}</small></span></button>
        </div>
        ${e.notice?`<div class="lb-notice">${e.notice}</div>`:""}
        <div class="lb-foot">${k("lobby.saveAt",{where:t.where(),overwrite:h.live?k("lobby.overwrite"):""})}</div>
      </div>`}function o(){const h=Qc[e.tier],u=Nd.find(_=>_.size===e.size),d=_=>uo.map(([p,m])=>`<i style="flex:${(_[p]??0).toFixed(3)};background:${m}" title="${_c(p)}"></i>`).join(""),f=Object.values(Qc).map(_=>{const p=vc(_.mix),m=vc(zd(_.id,e.size)),y=e.size*_.buyIn*(1e4-_.withholdingBasisPoints)/1e4;return`<button class="lb-card tier ${_.id===e.tier?"sel":""}" data-tier="${_.id}">
          <b class="price">${ei(_.buyIn)}</b><span class="tname">${_.name.replace(/^\$[\d,]+ /,"")}</span>
          <span class="crowd">${_.crowd}</span>
          <span class="bars"><em>${k("lobby.barEntry")}</em><span class="bar">${d(p)}</span><em>${k("lobby.barFt")}</em><span class="bar">${d(m)}</span></span>
          <span class="pool">${k("lobby.pool",{pool:ei(y)})}</span>
        </button>`}).join(""),g=uo.map(([_,p])=>`<span><i style="background:${p}"></i>${_c(_)}</span>`).join("");return`
      <div class="lb-mttp">
        <div class="lb-head"><button class="lb-back" data-go="back">${k("lobby.back")}</button><b>${k("lobby.mttTitle")}</b><span class="lb-ev">${k("lobby.mttEvent")}</span></div>
        <div class="lb-sec">${k("lobby.step1")}</div>
        <div class="lb-row events">${Nd.map(_=>`<button class="lb-card ev ${_.size===e.size?"sel":""}" data-size="${_.size}"><b>${k(_.name)}</b><small>${k(_.note)}</small></button>`).join("")}</div>
        <div class="lb-sec">${k("lobby.step2")} <span class="legend">${g}</span></div>
        <div class="lb-row tiers">${f}</div>
        <div class="lb-bottom">
          <div class="lb-level">${k("lobby.lateReg",{ctl:`<button data-lv="-1">−</button><b>${e.level}</b><button data-lv="1">＋</button>`})}</div>
          <button class="lb-start" data-go="start">${k("lobby.start",{buyIn:ei(h.buyIn),event:k(u.name)})}</button>
        </div>
      </div>`}function a(){return`
      <div class="lb-mttp">
        <div class="lb-head"><button class="lb-back" data-go="back">${k("lobby.back")}</button><b>${k("lobby.quick")}</b><span class="lb-ev">${k("lobby.quickHint")}</span></div>
        <div class="lb-row quick2">
          <button class="lb-card qm" data-go="quick">
            <b class="qt">${k("lobby.sng")}</b>
            <span class="qd">${k("lobby.sngDesc")}</span>
            <span class="qs">${k("lobby.go")}</span>
          </button>
          <button class="lb-card qm ft" data-go="final">
            <b class="qt">${k("lobby.ftMode")} <em>FT</em></b>
            <span class="qd">${k("lobby.ftDesc1")}</span>
            <span class="qd">${k("lobby.ftDesc2")}</span>
            <span class="qd">${k("lobby.ftDesc3",{mix:RE()})}</span>
            <span class="qs">${k("lobby.go")}</span>
          </button>
        </div>
      </div>`}function l(){const h=t.hero.get(),u=jf.map(d=>`<button class="lb-card hero${d===h?" sel":""}" data-hero="${d}">
          <span class="pic">${n(d,"card")}</span>
          <b>${k(Dd[d])}</b>
          <span class="hs">${k(d===h?"hero.inUse":"hero.pick")}</span>
        </button>`).join("");return`
      <div class="lb-mttp">
        <div class="lb-head"><button class="lb-back" data-go="back">${k("lobby.back")}</button><b>${k("hero.choose")}</b><span class="lb-ev">${k("hero.hint")}</span></div>
        <div class="lb-row heroes">${u}</div>
      </div>`}function c(){const h=e.page==="home"?r():e.page==="quick"?a():e.page==="hero"&&t.hero?l():o();s.innerHTML=`<div class="lb-bg"></div><div class="lb-shade"></div>${h}`}return s.addEventListener("click",h=>{const u=h.target.closest("button");if(!(!u||u.disabled))if(h.stopPropagation(),u.dataset.go==="quickPage")e.page="quick",c();else if(u.dataset.go==="quick")t.onQuick();else if(u.dataset.go==="final")t.onFinal();else if(u.dataset.go==="resume")t.onResume();else if(u.dataset.go==="mtt")e.page="mtt",c();else if(u.dataset.go==="back")e.page="home",c();else if(u.dataset.go==="hero")e.page="hero",c();else if(u.dataset.hero){const d=Yc(u.dataset.hero);d&&t.hero&&(t.hero.set(d),c())}else u.dataset.go==="start"?t.onMtt({size:e.size,tier:e.tier,level:e.level}):u.dataset.size?(e.size=Number(u.dataset.size),c()):u.dataset.tier?(e.tier=u.dataset.tier,c()):u.dataset.lv&&(e.level=Math.max(1,Math.min(10,e.level+Number(u.dataset.lv))),c())}),s.addEventListener("pointerdown",h=>h.stopPropagation()),{show(h=null){e.notice=h,e.page="home",c(),s.classList.add("on")},hide(){s.classList.remove("on")},get open(){return s.classList.contains("on")}}}const Dn=xc,Ud="23456789TJQKA",LE=["♠","♥","♦","♣"],PE=s=>`<span class="hc ${(s&3)===1||(s&3)===2?"red":""}">${Ud[s>>2]==="T"?"10":Ud[s>>2]}${LE[s&3]}</span>`,Pa=s=>(s??[]).map(PE).join(""),Rs=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),IE=()=>["","showdown","bigPot","allIn","bubble","finalTable"].map(s=>[s,s?yc[s]:k("review.filterAll")]),Fd=s=>gp(s),va=s=>k("hand.no",{n:s}),Jf=s=>`<span>${k("hist.board",{cards:s.length?Pa(s):"—"})}</span>`,NE=s=>{const t=s.players.find(e=>e.isHero);return t?t.end-t.start:0},Qf=s=>`<span class="delta ${s>0?"up":s<0?"down":""}">${s>0?"+":""}${Dn(s)}</span>`;function tp(s){return`
      <div class="hd-players">${s.players.map(t=>`<span class="${t.isHero?"me":""}">${Rs(t.name)}(${t.position})${t.hole?Pa(t.hole):""} <i>${Dn(t.start)}→${Dn(t.end)}</i></span>`).join("")}</div>
      <div class="hd-steps">${s.steps.map(t=>`<div class="st ${t.kind}">${Rs(t.text)}</div>`).join("")}</div>
      <div class="hd-sum">${Rs(s.summary)}</div>`}function DE(s){const t=s.action==="fold"?k("act.fold"):s.action==="check"?k("act.check"):s.allIn?k("rv.actAllIn",{amount:Dn(s.put)}):s.action==="call"?k("act.call",{amount:Dn(s.put)}):s.action==="bet"?k("act.bet",{amount:Dn(s.to)}):k("act.raiseTo",{amount:Dn(s.to)}),e=s.toCall>0?k("rv.facing",{toCall:Dn(s.toCall),pot:Dn(s.pot),odds:Fd(s.potOdds)}):k("rv.free",{pot:Dn(s.pot)}),n=s.icmNeed!==null?`<div class="rv-icm">${k("rv.icmNeed",{pct:Fd(s.icmNeed)})}</div>`:"";return`<div class="rv-dec"><span class="rv-street">${Zo(s.street)}</span>${k("rv.dec",{stack:Dn(s.stack),bb:(s.stack/s.bigBlind).toFixed(1),facing:e,act:t})}${n}</div>`}function UE(s,t){return`
      <button class="hl-item rv-item ${s.handNo===t?"sel":""}" data-hand="${s.handNo}">
        <b>${va(s.handNo+1)}</b>${s.record.heroHole?Pa(s.record.heroHole):""}
        ${Qf(NE(s.record))}
        <span class="rv-tags">${s.tags.map(e=>`<i class="tg ${e}">${yc[e]}</i>`).join("")}</span>
      </button>`}function FE(s){const t=s.record,e=s.ladder?`<div class="rv-box"><b>${k("rv.stage")}</b> ${Rs(s.ladder.text)}</div>`:`<div class="rv-box muted">${k("rv.noStage")}</div>`,n=s.icm?`<div class="rv-box"><b>${k("rv.icmTitle")}</b> ${k("rv.icmValue",{before:ei(s.icm.before),after:ei(s.icm.after)})}<div class="rv-note">${Rs(s.icm.note)}</div></div>`:s.ladder?`<div class="rv-note">${k("rv.icmOneTable")}</div>`:"",i=s.decisions.length?s.decisions.map(DE).join(""):`<div class="muted">${k("rv.noDecision")}</div>`,r=k(s.revealAll?"rv.cardsAll":"rv.cardsLive");return`
      <div class="hd-top"><b>${va(t.handNo+1)}</b><span>${Rs(t.level)}</span>${Jf(t.board)}</div>
      <div class="rv-tags big">${s.tags.map(o=>`<i class="tg ${o}">${yc[o]}</i>`).join("")}<span class="muted">${k("rv.pot",{pot:Dn(s.pot),potBB:s.potBB.toFixed(1),start:Dn(s.heroStart),heroBB:s.heroBB.toFixed(1)})}</span></div>
      ${e}${n}
      <div class="rv-sec">${k("rv.yourDecisions")}</div>${i}
      <div class="rv-sec">${k("rv.handFlow")} <span class="muted">${r}</span></div>${tp(t)}`}function OE(s,t,e){let n=null,i=[],r="all",o=[],a="";function l(){const h=r==="review"?o.filter(f=>!a||f.tags.includes(a)):i;h.some(f=>f.handNo===n)||(n=h[0]?.handNo??null);let u,d;if(r==="review"){u=`<div class="rv-chips">${IE().map(([_,p])=>{const m=_?o.filter(y=>y.tags.includes(_)).length:o.length;return`<button class="rv-chip ${_===a?"sel":""}" data-filter="${_}" ${m?"":"disabled"}>${p} ${m}</button>`}).join("")}</div>${h.map(_=>UE(_,n)).join("")||`<div class="muted" style="padding:10px">${k("rv.emptyFilter")}</div>`}`;const g=h.find(_=>_.handNo===n);d=g?FE(g):`<div class="muted" style="padding:20px">${k("rv.empty")}</div>`}else{u=i.map(g=>`
      <button class="hl-item ${g.handNo===n?"sel":""}" data-hand="${g.handNo}">
        <b>${va(g.handNo+1)}</b>${g.heroHole?Pa(g.heroHole):`<span class="muted">${k("hist.noCards")}</span>`}
        ${Qf(g.heroDelta)}
      </button>`).join("")||`<div class="muted" style="padding:10px">${k("hist.empty")}</div>`;const f=i.find(g=>g.handNo===n);d=f?`
      <div class="hd-top"><b>${va(f.handNo+1)}</b><span>${Rs(f.level)}</span>${Jf(f.board)}</div>${tp(f)}`:`<div class="muted" style="padding:20px">${k("hist.empty")}</div>`}s.innerHTML=`
      <div class="hist ${r==="review"?"rv":""}">
        <div class="hist-head"><b>${k("hist.title")}</b>
          <span class="rv-tabs"><button data-tab="all" class="${r==="all"?"sel":""}">${k("hist.tabAll")}</button><button data-tab="review" class="${r==="review"?"sel":""}">${k("hist.tabReview")}</button></span>
          <span class="muted">${k("hist.pausedNote")}</span><button data-close="1">${k("hist.close")}</button></div>
        <div class="hist-body"><div class="hist-list">${u}</div><div class="hist-detail">${d}</div></div>
      </div>`}function c(h){r=h,r==="review"?o=t.review?t.review():[]:i=t.list(),n=(r==="review"?o:i)[0]?.handNo??null}return s.addEventListener("click",h=>{const u=h.target.closest("button");if(u){if(h.stopPropagation(),u.dataset.close){s.classList.remove("on"),e();return}if(u.dataset.tab){u.dataset.tab!==r&&(c(u.dataset.tab),a="",l());return}if(u.dataset.filter!==void 0){a=u.dataset.filter,n=null,l(),s.querySelector(".hist-detail").scrollTop=0;return}u.dataset.hand&&(n=Number(u.dataset.hand),l(),s.querySelector(".hist-detail").scrollTop=0)}}),s.addEventListener("pointerdown",h=>h.stopPropagation()),{open(h="all"){a="",c(h),l(),s.classList.add("on")},get isOpen(){return s.classList.contains("on")}}}const Gl={bet:{urls:["sfx/bet.wav"],gain:.55},call:{urls:["sfx/call.wav"],gain:1},check:{urls:["sfx/check.wav"],gain:1},fold:{urls:["sfx/fold.wav"],gain:.7},allin:{urls:["sfx/allin.wav"],gain:.8},deal:{urls:["sfx/deal1.wav","sfx/deal2.wav","sfx/deal3.wav","sfx/deal4.wav"],gain:.8},flip:{urls:["sfx/flip1.wav","sfx/flip2.wav","sfx/flip3.wav"],gain:.9},chips:{urls:["sfx/chips1.wav","sfx/chips2.wav","sfx/chips3.wav"],gain:.8},turn:{urls:["sfx/turn.wav"],gain:.9},win:{urls:["sfx/win.wav"],gain:.8},bubble:{urls:["sfx/bubble.wav"],gain:.8},heart:{urls:["sfx/heart.wav"],gain:.9}};class BE{constructor(t=!0){this.enabled=t,this.ctx=null,this.out=null,this.buffers={},this.loading=Promise.resolve(),this.heart=null}unlock(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume?.().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.out=e.createGain(),this.out.gain.value=.55,this.out.connect(e.destination),this.loading=this.loadSamples()}loadSamples(){const t=this.ctx,e=i=>new Promise((r,o)=>{const a=t.decodeAudioData(i,r,o);a&&a.then&&a.then(r,o)}),n=i=>Promise.resolve().then(()=>fetch(i)).then(r=>r.ok?r.arrayBuffer():Promise.reject(new Error(`${i} ${r.status}`))).then(e).catch(()=>null);return Promise.all(Object.entries(Gl).map(([i,{urls:r}])=>Promise.all(r.map(n)).then(o=>{const a=o.filter(Boolean);a.length&&(this.buffers[i]=a)})))}setEnabled(t){this.enabled=t,t||this.stopHeart()}get ready(){return this.enabled&&this.ctx&&this.ctx.state==="running"}source(t,e,n=!1){const i=this.ctx,r=i.createBufferSource();r.buffer=t,r.loop=n;const o=i.createGain();return o.gain.value=e,r.connect(o),o.connect(this.out),r.start(i.currentTime+.005),r.onended=()=>{r.disconnect?.(),o.disconnect?.()},r}play(t){if(!this.ready)return;const e=this.buffers[t];if(e)try{this.source(e[Math.floor(Math.random()*e.length)],Gl[t].gain)}catch{}}startHeart(){if(!(this.heart||!this.ready||!this.buffers.heart))try{this.heart=this.source(this.buffers.heart[0],Gl.heart.gain,!0)}catch{this.heart=null}}stopHeart(){if(this.heart){try{this.heart.stop()}catch{}this.heart=null}}}function kE(s){return!!s&&!s.hero.seated&&(s.phase!=="handEnd"||!!s.afterBust)}const Ko=s=>String(s??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function zE({confirmQuit:s,m:t,heroGone:e,fmt:n,speedLabel:i}){if(s)return{html:`<h1>${k("pause.quitTitle")}</h1><p>${k("pause.quitBody")}</p><div class="btns"><button data-p="quitNo" class="alt">${k("pause.quitNo")}</button><button data-p="quitYes" style="background:#ff7a6b">${k("pause.quitYes")}</button></div>`,live:[]};if(t?.phase==="over"){const r=(t.results??[]).filter((o,a)=>a<10||o.isHero);return{html:`<h1>${k("pause.overTitle")}</h1><p>${Ko(t.banner)}</p><table>${r.map(o=>`<tr class="${o.isHero?"me":""}"><td>${o.place}</td><td>${Ko(o.name)}</td><td>${o.prize>0?`$${n(o.prize)}`:""}</td></tr>`).join("")}</table>
        ${t.revealedSeed?`<p style="font-size:10px;word-break:break-all">${k("pause.seed",{seed:Ko(t.revealedSeed)})}</p>`:""}<div class="btns"><button data-p="lobby">${k("pause.lobby")}</button></div>`,live:[]}}if(t&&e)return{html:`<h1>${k("pause.goneTitle")}</h1><p data-live="0" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></p><p>${k("pause.goneBody")}</p><div class="btns"><button data-p="lobby" class="alt">${k("pause.lobby")}</button></div>`,live:[t.ticker??""]};if(t?.clock?.onBreak){const r=i?'<button data-p="speed" data-live="1" class="alt"></button>':"";return{html:`<h1>${Ko(t.clock.onBreak.name)}</h1><p data-live="0" style="font-size:30px;font-family:Menlo,monospace;font-weight:900"></p><div class="btns">${r}<button data-p="skip">${k("pause.skipBreak")}</button></div>`,live:i?[k("pause.breakSec",{sec:Math.ceil(t.clock.onBreak.leftMs/1e3)}),i]:[k("pause.breakSec",{sec:Math.ceil(t.clock.onBreak.leftMs/1e3)})]}}return{html:"",live:[]}}function HE(s,{min:t,max:e,unit:n}){if(!(e>t))return e;const i=Math.min(1,Math.max(0,s));if(i>=1-1e-9)return e;const r=t*Math.pow(e/t,i),o=Math.round(r/n)*n;return Math.min(e,Math.max(t,o))}function GE(s,{min:t,max:e}){return!(e>t)||s>=e?1:s<=t?0:Math.log(s/t)/Math.log(e/t)}function VE(s,{pointOf:t,rectOf:e,onPick:n}){const i=s.querySelector(".fill"),r=s.querySelector(".thumb"),o=12;let a=null;const l=h=>{const u=t(h),d=e(),f=1-(u.y-(d.y+o))/Math.max(1,d.h-2*o);n(Math.min(1,Math.max(0,f)))};s.addEventListener("pointerdown",h=>{h.stopPropagation(),h.preventDefault(),a=h.pointerId;try{s.setPointerCapture(h.pointerId)}catch{}s.classList.add("drag"),l(h)}),s.addEventListener("pointermove",h=>{h.pointerId===a&&l(h)});const c=h=>{h.pointerId===a&&(a=null,s.classList.remove("drag"))};return s.addEventListener("pointerup",c),s.addEventListener("pointercancel",c),s.addEventListener("click",h=>h.stopPropagation()),{show(h,u){const d=Math.min(1,Math.max(0,h)),f=s.clientHeight-2*o;i.style.height=`${Math.round(o+d*f)}px`,r.style.bottom=`${Math.round(o+d*f-r.offsetHeight/2)}px`,s.classList.toggle("all",!!u)}}}fe.enabled=!1;let Od=!1;function xa(){if(!Od){Od=!0;try{"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&window.top===window&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}catch{}}}const ia={main:0,models:0,lobby:0},Vl=s=>{ia[s]=performance.now();try{performance.mark(`pf46:${s}`)}catch{}},Zt=s=>document.getElementById(s),Ee=Zt("stage"),Wr=Zt("c"),Vi=Math.PI/180,Qe=xc,WE=_p(vp(location.search));document.documentElement.lang=xp[WE];yp(document);const Bd=/debug/.test(location.search),ya=[["speed.fast",.4],["speed.faster",.15],["speed.real",1]],Zn={get(s){try{return localStorage.getItem(s)}catch{return null}},set(s,t){try{localStorage.setItem(s,t)}catch{}}};let Ts=Number(Zn.get("poker-mtt/speed")??0);ya[Ts]||(Ts=0);const kd=()=>ya[Ts][1],yr=Mp(location.search),Wl=yr??wp,sa=yr?`poker-mtt/3d-preview/${yr}`:"poker-mtt/3d",$E=yr?`?botStrategy=${yr}`:"",Ei=bp({localKey:`${sa}-save`,cloudDoc:yr?null:"3d-save"});function XE(s){s&&Zn.set("poker-mtt/3d-flat-reason",s),xa(),location.replace(`./flat.html${$E}`)}function qE(){if(/[?&]flat/.test(location.search))return!1;try{const s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}}async function YE(){Vl("main");const s=navigator.locks;if(s&&!await new Promise(B=>{try{s.request(sa,{ifAvailable:!0},F=>(B(F!==null),F?new Promise(()=>{}):void 0)).catch(()=>B(!0))}catch{B(!0)}})){ep(k("main.otherTab")),xa();return}if(!qE()){XE(k("main.noWebgl"));return}const e=/webgl1/.test(location.search)?Wr.getContext("webgl",{antialias:!1,alpha:!1}):void 0,n=new _f({canvas:Wr,context:e,antialias:!1,alpha:!1,powerPreference:"high-performance"});n.outputColorSpace=on,n.setPixelRatio(1),n.info.autoReset=!1;const i=n.capabilities.isWebGL2?"WebGL 2":"WebGL 1",r=new pa,o=new Ff(16773858,1.45);r.add(o);const a=new Vc(16774890,1.9);a.position.set(-2,6,3),r.add(a);const l=xb(r),c=CS(l.arms,{toon:De});c.set(NS(Zn));const h=KM(),u=LS;window.__pf46Preload?.go();const[d]=await Promise.all([Promise.all(u.map(R=>bS(R.url,R.key))),h.ready]);Vl("models");const f=Object.fromEntries(u.map((R,B)=>[R.key,d[B]]));if(!n.capabilities.isWebGL2){const R=new Set(d.map(B=>B.root.getObjectByName("body").skeleton.bones.length));if(R.size!==1)throw new Error("WebGL 1 模式:角色骨頭數不一致");aE(QS([...R][0]))}let g=1,_=128;const p=(R,B)=>{let F=B;R.userData.sticker&&B===null&&(F=_,_=_>=254?128:_+1),R.isMesh&&(R.userData.group=F??(g=g>=126?1:g+1));for(const rt of R.children)p(rt,F)};for(const R of r.children)p(R,null);const m=new oE(n),y=m.cam,v=new BE(Zn.get("poker-mtt/3d-sfx")!=="0");for(const R of["pointerdown","touchend"])addEventListener(R,()=>v.unlock(),{capture:!0});const x=new wE(r,{species:f,atlas:h.tex,chips:l.chips,arms:l.arms,cam:y,adopt:R=>p(R,null),sfx:v}),C=Zt("you"),A=Zt("youStack"),w=pE(Zt("allinHud"),Qe),I=fE(Ee,C,Qe),D=C.querySelector(".felt-bet"),M=new Ep,S=new Map;function W(R,B,F=!1){R.classList.add("on");const rt=F?R.getAnimations?.({subtree:!0})??[]:[];for(const wt of rt)wt.pause(),wt.currentTime=0;S.set(R,{start:M.now(),duration:B,animations:rt})}function Q(R){for(const[B,F]of S){const rt=R-F.start;if(rt>=F.duration)S.delete(B),B.classList.remove("on");else for(const wt of F.animations)wt.currentTime=rt}}const N=XS(matchMedia("(pointer: coarse)").matches,navigator.userAgentData?.mobile===!0,navigator.userAgent,navigator.maxTouchPoints),V=/[?&]q=([1-4])/.exec(location.search),H=N&&!V,z=H?$S:Kf;let $=V?Number(V[1])-1:0;const Y={since:0,frames:0,settled:!!V,slowNoted:!1},U={rotate:!1,Ls:0,Ss:0,sceneHeight:0,dpr:1,left:0,top:0,heroShift:0},ct=Zt("decide"),St=Zt("think"),Ht=R=>{let B=0,F=0;for(let rt=R;rt&&rt!==Ee;rt=rt.offsetParent)B+=rt.offsetLeft,F+=rt.offsetTop;return{x:B,y:F,w:R.offsetWidth,h:R.offsetHeight}};function J(){let R=0;if(ct.classList.contains("on")&&C.classList.contains("on")){const B=Ht(St);U.Ls/2+C.offsetWidth/2+5>B.x&&(R=U.sceneHeight-B.y+5)}Ee.style.setProperty("--you-clearance",`${Math.max(0,R)}px`),Ee.classList.toggle("stack-clearance",R>U.sceneHeight*.165)}const X=R=>qS(Math.round(U.Ls*U.dpr),Math.round(U.sceneHeight*U.dpr),z[R],H?n.capabilities.maxTextureSize:1/0),ot=Zt("safe");function at(R=!1){const B=document.documentElement.clientWidth||innerWidth,F=document.documentElement.clientHeight||innerHeight,rt=matchMedia("(pointer: coarse)").matches;U.rotate=rt&&F>B,U.Ls=U.rotate?F:B,U.Ss=U.rotate?B:F,U.dpr=Math.min(devicePixelRatio||1,3),Object.assign(Ee.style,{width:`${U.Ls}px`,height:`${U.Ss}px`,transform:`translate(-50%, -50%)${U.rotate?" rotate(90deg)":""}`});const wt=getComputedStyle(ot),[ut,xt,It,Nt]=["paddingTop","paddingRight","paddingBottom","paddingLeft"].map(as=>parseFloat(wt[as])||0),[zt,de,oe,Oe]=U.rotate?[ut,xt,It,Nt]:[Nt,ut,xt,It];Ee.style.setProperty("--sl",`${zt}px`),Ee.style.setProperty("--st",`${de}px`),Ee.style.setProperty("--sr",`${oe}px`),Ee.style.setProperty("--sb",`${Oe}px`),Ee.style.setProperty("--sh",`${U.Ss}px`);const ve=w.layout(U.Ls,U.Ss,zt,oe,rt);U.sceneHeight=Math.max(90,U.Ss-ve.height),U.safeLeft=zt,U.safeTop=de,U.safeRight=oe,U.safeBottom=Oe,Ee.style.setProperty("--scene-height",`${U.sceneHeight}px`),Ee.style.setProperty("--allin-dock-height",`${U.Ss-U.sceneHeight}px`),Ee.classList.toggle("table-compact",U.Ls-zt-oe<720||U.sceneHeight<355),Ee.classList.toggle("allin-docked",ve.height>0),Ee.classList.toggle("allin-settled",ve.settled),Ee.classList.toggle("felt-blinds",ve.height===0&&U.Ls-zt-oe>=730&&U.sceneHeight>=(ve.felt?575:355)),J();const yn=Math.round(U.Ls*U.dpr),Bn=Math.round(U.sceneHeight*U.dpr),un=X($);(R||!m.grid||un.W!==m.grid.W||un.H!==m.grid.H||un.k!==m.grid.k)&&(m.opts.budget=YS(un.H,H),m.resize(yn,Bn,un));const dn=un.W*un.k,Re=un.H*un.k;U.left=Math.floor((yn-dn)/2)/U.dpr,U.top=Math.floor((Bn-Re)/2)/U.dpr,Object.assign(Wr.style,{width:`${dn/U.dpr}px`,height:`${Re/U.dpr}px`,left:`${U.left}px`,top:`${U.top}px`})}at(),addEventListener("resize",()=>at());let yt="";setInterval(()=>{const R=`${document.documentElement.clientWidth}x${document.documentElement.clientHeight}`;R!==yt&&(yt=R,at())},500);const et={yawOff:0,pitchOff:0,lean:0,leanTarget:0,peek:0,peekTarget:0,drag:null},Gt=-16*Vi;function Lt(R){const B=Ee.getBoundingClientRect(),F=B.left+B.width/2,rt=B.top+B.height/2;let wt=R.clientX-F,ut=R.clientY-rt;return U.rotate&&([wt,ut]=[ut,-wt]),{x:wt+U.Ls/2,y:ut+U.Ss/2}}const P=new CM;function ft(R,B){const F=m.grid,rt=(R-U.left)*U.dpr/F.k,wt=(B-U.top)*U.dpr/F.k,ut=rt-F.W/2,xt=F.H/2-wt,It=Math.hypot(ut,xt)||1e-6,Nt=It/m.f,zt=new E(Math.sin(Nt)*ut/It,Math.sin(Nt)*xt/It,-Math.cos(Nt)).applyQuaternion(y.quaternion);P.set(y.position,zt);const de=[...x.heroPivots,...l.pickTable].filter(ve=>ve.visible),oe=P.intersectObjects(de,!0)[0];if(!oe)return null;const Oe=oe.object;return x.heroPivots.some(ve=>ve===Oe||ve.getObjectById(Oe.id))?{kind:"hero"}:Oe.userData.pick==="felt"?{kind:"felt"}:null}Ee.addEventListener("pointerdown",R=>{if(R.target.closest("button, #board, #boardFull, .ov"))return;const B=Lt(R);if(B.y>=U.sceneHeight)return;const F=ft(B.x,B.y);if(et.drag)return;const rt=F?.kind==="hero"||tE(B.x,B.y,U.Ls,U.sceneHeight);et.drag={id:R.pointerId,x0:B.x,y0:B.y,moved:0,hit:F,yaw0:et.yawOff,pitch0:et.pitchOff,mode:rt?"peek":"look"},rt&&(et.peekTarget=1);try{Ee.setPointerCapture(R.pointerId)}catch{}}),Ee.addEventListener("pointermove",R=>{if(!et.drag||R.pointerId!==et.drag.id)return;const B=Lt(R),F=B.x-et.drag.x0,rt=B.y-et.drag.y0;if(et.drag.moved=Math.max(et.drag.moved,Math.hypot(F,rt)),et.drag.mode==="peek")et.peekTarget=1;else{const wt=70/U.Ss;et.yawOff=Math.max(-40*Vi,Math.min(40*Vi,et.drag.yaw0+F*wt*Vi)),et.pitchOff=Math.max(-30*Vi,Math.min(24*Vi,et.drag.pitch0+rt*wt*Vi))}});const nt=(R,B=!1)=>{const F=et.drag;if(!(!F||R.pointerId!==F.id)&&(et.drag=null,et.peekTarget=0,!(B||F.moved>8))){if(F.mode==="look"){const rt=ss(F.x0,F.y0);if(rt!==null){Fe(rt);return}}F.mode==="look"&&F.hit?.kind==="felt"&&(et.leanTarget=et.leanTarget>.5?0:1)}};Ee.addEventListener("pointerup",nt),Ee.addEventListener("pointercancel",R=>nt(R,!0));const mt=new dE(Zt("board"),Zt("boardFull"),Zt("feltBlinds")),st=Zt("toast");function bt(R,B=2.4,F=!1){st.textContent=R,clearTimeout(bt.t),S.delete(st),F?W(st,B*1e3):(st.classList.add("on"),bt.t=setTimeout(()=>st.classList.remove("on"),B*1e3))}const Tt=Zt("labels"),Ct=R=>{const B=document.createElement("div");return B.className=`lbl ${R}`,Tt.appendChild(B),B},Qt=Array.from({length:10},()=>({act:Ct("act"),head:Ct("act"),hand:Ct("hand")})),L=Array.from({length:10},()=>Ct("plate")),b="A23456789TJQK",tt="23456789TJQKA",it=R=>{const B=b.indexOf(tt[R>>2]),F=R&3,rt=26/148;return`<i class="mc" style="background-size:${(2048*rt).toFixed(1)}px auto;background-position:-${((B*157+4)*rt).toFixed(1)}px -${((F*204+2)*rt).toFixed(1)}px"></i>`},dt={BTN:"btn",SB:"sb",BB:"bb"},lt=Zt("pot"),jt=Zt("banner"),Vt=(R,B,F)=>{if(!B){R.classList.remove("on");return}if(R.textContent!==B&&(R.textContent=B),F!==void 0){const rt=`lbl ${R.dataset.base} ${F} on`;R.className!==rt&&(R.className=rt)}else R.classList.add("on")};Qt.forEach(R=>{R.act.dataset.base="act",R.head.dataset.base="act",R.hand.dataset.base="hand"});const vt=(R,B,F)=>{if(!B){R.classList.remove("on");return}R.dataset.html!==B&&(R.dataset.html=B,R.innerHTML=B);const rt=`lbl plate on ${F}`;R.className!==rt&&(R.className=rt)},ht={raiseTo:0,turnKey:"",open:!1},Xt=Zt("raise"),_t=Zt("presets"),Pe=Zt("thinkFill"),ne=Zt("thinkText");function kt(R){return{legal:R.hero.legal,street:R.hero.street,pot:R.pot,currentBet:0,bigBlind:R.bigBlind,chipUnit:R.hero.chipUnit}}function Ut(R){const B=k("word.allIn"),F=R.hero.options.filter(It=>It.label!==B);let rt;if(R.hero.street==="preflop"){const It=Nt=>parseFloat(Nt.label);rt=[2.5,3,4].map(Nt=>F.reduce((zt,de)=>Math.abs(It(de)-Nt)<Math.abs(It(zt)-Nt)?de:zt,F[0])).filter(Boolean)}else rt=[k("bet.potFrac",{frac:"1/3"}),k("bet.potFrac",{frac:"2/3"}),k("bet.pot")].map(It=>F.find(Nt=>Nt.label===It)).filter(Boolean),rt.length<3&&(rt=[F[0],F[Math.floor(F.length/2)],F[F.length-1]].filter(Boolean));const wt=new Set,ut=rt.filter(It=>It&&!wt.has(It.to)&&wt.add(It.to)),xt=R.hero.options.find(It=>It.label===B);return xt&&ut.push(xt),ut}function Ft(R){const B=!!(R.hero.toAct&&R.hero.legal);if(ct.classList.toggle("on",B),!B){ht.open=!1,Xt.classList.remove("on");return}const F=R.hero.legal,rt=`${R.handNo}:${R.hero.street}:${F.minRaiseTo}:${F.callAmount}`;if(rt!==ht.turnKey){ht.turnKey=rt,ht.open=!1,v.play("turn");const oe=Ut(R);ht.raiseTo=(oe[0]??{to:F.minRaiseTo}).to,_t.innerHTML=oe.map(Oe=>`<button data-to="${Oe.to}" class="${Oe.label===k("word.allIn")?"all":""}">${Oe.label}<br><b>${Qe(Oe.to)}</b></button>`).join("")}const wt=Math.max(0,...R.seats.map(oe=>oe.bet)),ut=F.callAmount>0&&R.seats.some(oe=>oe.allIn&&!oe.isHero&&oe.bet===wt&&oe.bet>0),xt=F.callAmount>0&&F.callAmount===R.hero.stack,It=Zt("callBtn");It.classList.toggle("allin-call",ut||xt);const Nt=k(xt?"btn.callAllIn":ut?"btn.callTopUp":"word.call");It.innerHTML=F.canCheck?k("act.check"):`${Nt}<br><b>${Qe(F.callAmount)}</b>`,Zt("raiseBtn").style.display=F.canRaise?"":"none",Zt("raiseBtn").innerHTML=F.maxRaiseTo<=F.callAmount+(R.seats.find(oe=>oe.isHero)?.bet??0)?`${k("word.allIn")}…`:`${k(R.hero.raiseWord===k("word.bet")?"word.bet":"word.raise")}…`,Xt.classList.toggle("on",ht.open);const zt=ht.raiseTo>=F.maxRaiseTo,de=Zt("goBtn");de.classList.toggle("allin-confirm",zt),de.innerHTML=`${zt?k("btn.confirmAllIn"):R.hero.raiseWord} <b>${Qe(ht.raiseTo)}</b>`,_t.querySelectorAll("button").forEach(oe=>oe.classList.toggle("sel",Number(oe.dataset.to)===ht.raiseTo)),ht.open&&j.show(GE(ht.raiseTo,Et(R)),zt)}function re(R){if(!ue)return;const B=ue.model(),F=B.hero.legal;if(!B.hero.toAct||!F)return;let rt;if(R==="fold")rt={type:"fold"};else if(R==="call")rt=F.canCheck?{type:"check"}:{type:"call"};else{const wt=Math.min(Math.max(ht.raiseTo||F.minRaiseTo,F.minRaiseTo),F.maxRaiseTo),ut=B.hero.chipUnit,xt=wt>=F.maxRaiseTo?F.maxRaiseTo:Math.max(F.minRaiseTo,Math.round(wt/ut)*ut);rt={type:"raise",to:Math.min(xt,F.maxRaiseTo)}}ht.open=!1,ct.classList.remove("on"),ue.humanAct(rt)}const Bt=(R,B)=>Zt(R).addEventListener("click",F=>{F.stopPropagation(),B(F)});Bt("foldBtn",()=>re("fold")),Bt("callBtn",()=>re("call")),Bt("raiseBtn",()=>{ht.open=!ht.open,xn=!0}),Bt("goBtn",()=>re("raise")),_t.addEventListener("click",R=>{const B=R.target.closest("button[data-to]");B&&(R.stopPropagation(),ht.raiseTo=Number(B.dataset.to),xn=!0)});const ye=R=>{if(!ue)return;const B=ue.model();if(!B.hero.legal||!B.hero.street)return;const F=Math.max(B.hero.chipUnit,Math.round(B.bigBlind/2/B.hero.chipUnit)*B.hero.chipUnit);ht.raiseTo=Up(kt(B),(ht.raiseTo||B.hero.legal.minRaiseTo)+R*F),xn=!0};Bt("minusBtn",()=>ye(-1)),Bt("plusBtn",()=>ye(1));const O=Zt("slider"),Et=R=>({min:R.hero.legal.minRaiseTo,max:R.hero.legal.maxRaiseTo,unit:R.hero.chipUnit}),j=VE(O,{pointOf:Lt,rectOf:()=>Ht(O),onPick:R=>{const B=Pt;if(!ue||!B?.hero.toAct||!B.hero.legal)return;const F=HE(R,Et(B));F!==ht.raiseTo&&(ht.raiseTo=F,xn=!0)}}),gt=Zt("menu"),At=()=>k("menu.speed",{speed:k(ya[Ts][0])}),se=()=>{Zt("speedBtn").textContent=At()};se(),Bt("menuBtn",()=>gt.classList.toggle("on"));let pe=0;const He=R=>!gt.contains(R)&&!Zt("menuBtn").contains(R);document.addEventListener("pointerdown",R=>{!gt.classList.contains("on")||!He(R.target)||(gt.classList.remove("on"),pe=performance.now()+600,R.stopPropagation(),R.preventDefault())},!0),document.addEventListener("click",R=>{performance.now()>pe||(pe=0,R.stopPropagation(),R.preventDefault())},!0);function vn(){Ts=(Ts+1)%ya.length,Zn.set("poker-mtt/speed",String(Ts)),se(),xn=!0}Bt("speedBtn",vn);const _e=()=>{Zt("sfxBtn").textContent=k("menu.sfx",{state:k(v.enabled?"menu.on":"menu.off")})};_e(),Bt("sfxBtn",()=>{v.unlock(),v.setEnabled(!v.enabled),Zn.set("poker-mtt/3d-sfx",v.enabled?"1":"0"),_e()});let Be=!1;const Ln=OE(Zt("histOv"),{list:()=>ue?.historyList()??[],review:()=>ue?.reviewList()??[]},()=>{Be=!1,ue?.setPaused(!1)}),wr=R=>{ue&&(gt.classList.remove("on"),ue.setPaused(!0),v.stopHeart(),Be=!0,Ln.open(R))};Bt("histBtn",()=>wr("all")),Bt("reviewBtn",()=>wr("review")),Bt("quitBtn",()=>{gt.classList.remove("on"),es=!0,xn=!0});let es=!1,ue=null,hn=!1,_i=null,xn=!0;const Ar=Zt("pauseOv"),ns=Zt("pauseCard"),Rr=new Map,Cr=new Map;function T(R){const B=(U.Ls-U.safeLeft-U.safeRight-62)/4-22,F=BS(Math.max(60,Math.min(U.Ss-U.safeTop-U.safeBottom-135,B/.9)),U.dpr,m.grid?.k??3);if(R!=="chip")return F;const rt=Math.max(1,Math.round(F.n/2));return{...F,n:rt,cssW:F.w*rt/U.dpr,cssH:F.h*rt/U.dpr}}function G(R,B){const F=T(B),rt=`${R}:${F.w}x${F.h}x${F.n}`;if(!Rr.has(rt)){let wt="";try{if(f[R]){const ut=`${R}:${F.w}x${F.h}`;Cr.has(ut)||Cr.set(ut,VS(n,f[R],$r,F.w,F.h)),wt=kS(Cr.get(ut),F.w,F.h,F.n)}}catch(ut){console.error(ut)}Rr.set(rt,wt)}return Rr.get(rt)}const K=CE(Zt("lobby"),{hero:{get:()=>c.current,set:R=>{DS(Zn,R),c.set(R)},portrait:G,size:R=>{const B=T(R);return{w:B.cssW,h:B.cssH}}},where:()=>Ei.where,saveInfo:()=>{try{const R=Ei.load();if(!R)return{live:!1,text:k(Ei.problem==="corrupt"?"save.corrupt":"save.none")};if(R.finished)return{live:!1,text:k("save.finished")};const B=R.mode==="mtt"?k("save.mtt",{buyIn:ei(Pp(R).buyIn),size:Qe(R.mtt.size)}):k(R.ft?"save.ft":"save.sng"),F=Ei.problem==="fellBack"?k("save.fellBack"):"";return{live:!0,text:k("save.live",{what:B,n:R.actions.length,fell:F})}}catch{return{live:!0,text:k("save.unreadable")}}},onQuick:()=>Rt(Rp(Cp(R=>R in Lp),{levelMinutes:10},void 0,void 0,Wl)),onFinal:()=>Rt(Ap(void 0,void 0,Wl)),onMtt:({size:R,tier:B,level:F})=>Rt(Tp(R,F,void 0,void 0,B,Wl)),onResume:()=>{const R=Ei.load();R&&Rt(R)}});function Z(){gt.classList.remove("on"),v.stopHeart(),is(!1),w.render(null,!1)&&at(),I.render(null),K.show(_i)}ns.addEventListener("click",R=>{const B=R.target.closest("button[data-p]");if(!B)return;R.stopPropagation();const F=B.dataset.p;F==="skip"?ue?.skipBreak():F==="speed"?vn():F==="quitYes"?(es=!1,ue?.stop(),ue=null,Ei.clear(),Z()):F==="quitNo"?es=!1:F==="lobby"&&(ue?.stop(),ue=null,Z()),xn=!0});function q(R){const B=zE({confirmQuit:es,m:R,heroGone:hn,fmt:Qe,speedLabel:At()});B.html!==ns.dataset.html&&(ns.dataset.html=B.html,ns.innerHTML=B.html),B.live.forEach((rt,wt)=>{const ut=ns.querySelector(`[data-live="${wt}"]`);ut&&ut.textContent!==rt&&(ut.textContent=rt)}),Ar.classList.toggle("on",!!B.html);const F=!!B.html&&!es&&!!R&&(R.phase==="over"||hn);Zt("reviewBtn").classList.toggle("on",F),Ar.classList.toggle("rv",F)}function Rt(R){let B;try{B=Ip(R)}catch(wt){B={ok:!1,reason:wt.message}}if(!B.ok){_i=k("notice.loadFailed",{reason:B.reason}),Z();return}ht.turnKey="",ht.open=!1,is(!!R.ft),Pn=!!R.ft,rs(),Ei.write(R),_i=null,K.hide(),ue?.stop();const F={speed:kd,playback:M,now:()=>performance.now(),sleep:wt=>new Promise(ut=>setTimeout(ut,wt))},rt=new Np(B.game,R,Ei,F,()=>{xn=!0},{showMucked:!0,reviewLog:{load:()=>Zn.get(`${sa}-review`),save:wt=>Zn.set(`${sa}-review`,wt)},hold:(wt,ut)=>{if(wt==="end")return ut?2200:400;if(wt!=="deal")return kM(wt,ut);const xt=rt.model();return BM(2*xt.seats.filter(It=>It.inHand).length)}});ue=rt,Pt=null,hn=!1,x.reset(),rt.run().catch(wt=>{ue===rt&&(ue=null,_i=k("notice.crashed",{error:wt.message}),Z())}),Zn.get("poker-mtt/3d-peek-tip")||(Zn.set("poker-mtt/3d-peek-tip","1"),setTimeout(()=>bt(k("tip.peek"),5),2500))}let Pt=null,Ot=null,$t=null;function te(R){const B=Pt;Pt=R,Ot=R,kE(R)&&(hn=!0),hn||x.sync(R),mt.render(R),w.render(R,!hn)&&at(),I.render(hn?null:R),Ft(R),q(R);for(let ut=0;ut<10;ut++){const xt=R.seats.find(Re=>Re.layout===ut),It=Qt[ut];if(hn||!xt||xt.empty||xt.busted&&R.phase!=="handEnd"){for(const Re in It)It[Re].classList.remove("on");L[ut].classList.remove("on");continue}let Nt=null,zt="";const de=xt.allIn&&xt.allInAmount>0&&R.phase!=="over";if(R.phase==="handEnd"&&xt.won>0?(Nt=k("seat.won",{amount:Qe(xt.won)}),zt="win"):xt.busted?(Nt=k("seat.out"),zt="out"):!de&&xt.actKind==="check"?(Nt=xt.act,zt="check"):!de&&!xt.act&&xt.bet>0&&(xt.position==="SB"||xt.position==="BB")&&ut!==0&&(Nt=`${xt.position} ${Qe(xt.bet)}`,zt="betn"),ut===0){Vt(It.act,xt.tabled?null:Nt,zt),Vt(It.hand,xt.tabled&&xt.handName?xt.handName:null,R.phase==="handEnd"&&xt.winner?"win":"");continue}It.act.classList.remove("on"),It.hand.classList.remove("on"),Vt(It.head,xt.say||null,"say");const oe=xt.position??"",Oe=xt.thinkingSince!==null,ve=Oe?`<span class="act think">${k("seat.thinking")}</span>`:Nt?`<span class="act ${zt}">${Nt}</span>`:"",yn=xt.tabled&&xt.hole.length===2?`<div class="pl-cards">${xt.hole.map(it).join("")}${xt.handName?`<span class="hn ${R.phase==="handEnd"&&xt.winner?"win":""}">${xt.handName}</span>`:""}</div>`:"",Bn=Re=>Re>=1e6?`${(Re/1e6).toFixed(Re>=1e8?0:2)}M`:Qe(Re),un=de&&xt.stack===0&&oe?"":xt.allIn&&xt.stack===0?'<b class="ai">ALL IN</b>':`<b>${Bn(xt.stack)}</b>`,dn=`<div class="pl-top">${oe?`<span class="pos ${dt[oe]??""}">${oe}</span>`:""}${un}</div>${ve}${yn}`;vt(L[ut],dn,`${xt.folded?"folded":""} ${Oe?"thinking":""} ${de?"plate-allin":""} ${R.phase==="handEnd"&&xt.winner?"winner":""}`)}const F=R.seats.find(ut=>ut.isHero);if(F&&R.hero.seated){const ut=R.hero.position??"",xt=`${ut?`<span class="pos ${dt[ut]??""}">${ut}</span> `:""}${Qe(F.stack)}`;A.dataset.html!==xt&&(A.dataset.html=xt,A.innerHTML=xt),C.classList.add("on")}else C.classList.remove("on");J();const rt=R.phase==="handEnd"?R.banner:R.tickerBackground?R.ticker:null;if(jt.textContent=rt??"",jt.classList.toggle("on",!!rt),R.phase==="playing"&&R.banner&&R.banner!==$t&&(!B||B.handNo!==R.handNo)&&bt(R.banner,3.5,!0),$t=R.banner,R.burst&&R.burst!==B?.burst&&R.burst===k("burst.youWon")&&(bt(k("burst.youWon"),2,!0),v.play("win")),!hn&&R.phase==="playing"&&R.board.length<5&&R.seats.filter(ut=>ut.tabled).length>=2&&!Be?v.startHeart():v.stopHeart(),Se(B,R),we&&!hn&&Pn&&R.hero.seated){Pn=!1;const ut=R.seats.find(Nt=>Nt.isHero),xt=ut?ut.stack/(R.bigBlind||1):0,It=R.hero.rank;Yt(k("ann.ftTitle"),k("ann.ftBody",{left:R.playersLeft,stack:ut?Qe(ut.stack):"",bb:xt.toFixed(xt<10?1:0),rank:It,prize:ei(R.payouts[0]??0)}),!0)}si!==null&&(B?.handNo!==R.handNo||B?.seats.find(ut=>ut.layout===si)?.id!==R.seats.find(ut=>ut.layout===si)?.id)&&rs()}const qt=Zt("announce");function Yt(R,B,F){qt.innerHTML=`<b>${R}</b>${B?`<span>${B}</span>`:""}`,qt.classList.remove("on"),qt.offsetWidth,W(qt,3600,!0),F&&v.play("bubble"),F&&Ie()}function Ie(){const R=Zt("confetti"),B=["#ff5cb8","#ffe066","#6fd36b","#4fa3ff","#ff7a1a","#a77bff"];R.innerHTML=Array.from({length:46},(F,rt)=>`<i style="left:${rt*37%100}%;background:${B[rt%B.length]};animation-delay:${rt*53%90/100}s;animation-duration:${1.8+rt*29%12/10}s"></i>`).join(""),R.classList.remove("on"),R.offsetWidth,W(R,3800,!0)}let Ge=!1,we=!1,Pn=!1;function be(){o.color.set(we?14080255:Ge?16769736:16773858),o.intensity=we?.62:Ge?1.6:1.45,a.intensity=we?.7:Ge?2.2:1.9}function Jt(R){Ge!==R&&(Ge=R,be())}function is(R){we=R,l.setBroadcast(R);const B=l.arenaGroup;B&&!B.userData.adopted&&(B.userData.adopted=!0,p(B,null)),Zt("live").classList.toggle("on",R),be()}function Se(R,B){const F=B.standing,rt=R?.standing,wt=(B.payouts??[]).length,ut=F.finalTable&&F.tables===1&&F.entries>9;l.setLed(ut?"final":F.handForHand?"hand":null),Jt(ut),ut!==we&&is(ut),!(!R||hn)&&(F.handForHand&&!rt.handForHand&&Yt(k("ann.hfhTitle"),k("ann.hfhBody"),!1),wt&&R.playersLeft>wt&&B.playersLeft<=wt&&Yt(k("ann.bubbleTitle"),k(B.hero.seated?"ann.bubbleYou":"ann.bubbleAll",{left:Qe(B.playersLeft)}),!0),ut&&!(rt.finalTable&&rt.tables===1)&&Yt(k("ann.ftReachedTitle"),k("ann.ftReachedBody",{left:Qe(B.playersLeft),prize:ei(B.payouts[0]??0)}),!0))}const On=Zt("pinfo");let si=null;function ss(R,B){const F=Pt;if(!F)return null;let rt=null,wt=60;for(const ut of F.seats){if(ut.layout===0||ut.empty)continue;const xt=x.anchor(ut.layout,"head",oi);if(!xt)continue;xt.y-=.25;const It=ri(xt),Nt=Math.hypot(It.x-R,It.y-B);Nt<wt&&(wt=Nt,rt=ut.layout)}return rt}function rs(){On.classList.remove("on"),si=null}function Fe(R){const B=Pt,F=B?.seats.find(ut=>ut.layout===R);if(!F)return;const rt=B.bigBlind||1,wt=F.busted?k("info.busted"):F.allIn?k("info.allIn"):F.folded?k("info.folded"):F.inHand?k("info.inHand"):"";On.innerHTML=`<b>${F.name}</b><span>${F.position??""}${wt?` · ${wt}`:""}</span><span>${k("info.stack",{stack:Qe(F.stack),bb:(F.stack/rt).toFixed(F.stack/rt<10?1:0)})}</span>`,On.classList.add("on"),si=R,clearTimeout(Fe.t),Fe.t=setTimeout(rs,4e3)}let Xn=!1;Wr.addEventListener("webglcontextlost",R=>{R.preventDefault(),Xn=!0,Zt("lost").style.display="flex"}),Wr.addEventListener("webglcontextrestored",()=>{Xn=!1,Zt("lost").style.display="none",at(!0)});const Ii=new E;function je(R){Ii.copy(R).project(y);const B=Ii.x*m.Wr/2,F=Ii.y*m.Hr/2;return m.opts.mode==="fish"?ZS(B,F,m.fr,m.f):{x:B,y:F}}function ri(R){const B=je(R),F=m.grid;return{x:(B.x+F.W/2)*F.k/U.dpr+U.left,y:(F.H/2-B.y)*F.k/U.dpr+U.top,behind:Ii.z>1}}const oi=new E,os=(R,B,F=-50,rt=-50)=>{if(!B){R.style.visibility="hidden";return}const wt=ri(B);R.style.visibility=wt.behind?"hidden":"",R.style.transform=`translate(${wt.x.toFixed(1)}px, ${wt.y.toFixed(1)}px) translate(${F}%, ${rt}%)`},np="#labels .lbl.on:not(.plate), #feltBlinds, #pot.on, #board, #banner.on, #pinfo.on, #live.on, #menuBtn, #menu.on, #toast.on, #decide.on > .row, #decide.on #think, #raise.on #slider, #raise.on #raiseL",ip=new E;function jc(R){const B=x.anchor(R,"bet",oi);if(!B)return null;const F=ri(B),rt=x.anchor(R,"plate",oi),wt=rt?ri(rt):F;return{...F,x:(F.x*2+wt.x)/3,y:F.y+U.sceneHeight*.026}}function mo(R){R!==U.heroShift&&(U.heroShift=R,C.style.setProperty("--hero-shift",`${R}px`))}function sp(R,B,F){if(!C.offsetWidth){mo(0);return}if(D.hidden){mo(0),F.push(R(C));return}const rt=R(C),wt=R(D),ut=Math.min(rt.left,wt.left),xt=Math.max(rt.right,wt.right),It=wt.top-U.heroShift,Nt=rt.bottom-U.heroShift,zt={...B,left:ut-.01,right:xt+.01,top:U.safeTop+3},de=ho({x:(ut+xt)/2,y:(It+Nt)/2},xt-ut,Nt-It,zt,F,3),oe=de?Math.round((de.top-It)*10)/10:0;mo(oe),F.push({left:ut,right:xt,top:It+oe,bottom:Nt+oe})}function rp(R,B,F){const rt=[];for(const{layout:wt}of R.seats){const ut=L[wt];if(!ut?.classList.contains("on"))continue;const xt=x.anchor(wt,"plate",oi),It=xt?ri(xt):null,Nt=ut.offsetWidth,zt=ut.offsetHeight;if(!It||It.behind||It.x<-Nt/2||It.x>U.Ls+Nt/2){ut.style.visibility="hidden";continue}rt.push({el:ut,point:It,w:Nt,h:zt})}rt.sort((wt,ut)=>ut.h-wt.h);for(const{el:wt,point:ut,w:xt,h:It}of rt){const Nt={...B,top:Math.max(B.top,ut.y-U.sceneHeight*.16)},zt=_a(ut,xt,It,Nt,B,F,4)??_a(ut,xt,It,Nt,B,F,4,2)??ho(ut,xt,It,B,F,3);wt.style.visibility=zt?"":"hidden",zt&&(wt.style.transform=`translate(${zt.left.toFixed(1)}px,${zt.top.toFixed(1)}px)`,F.push(zt))}}function op(R){const B=Ee.getBoundingClientRect(),F=[],rt=Nt=>{const zt=Nt.getBoundingClientRect();return U.rotate?{left:zt.top-B.top,right:zt.bottom-B.top,top:B.right-zt.right,bottom:B.right-zt.left}:{left:zt.left-B.left,right:zt.right-B.left,top:zt.top-B.top,bottom:zt.bottom-B.top}};for(const Nt of Ee.querySelectorAll(np))Nt.offsetWidth&&Nt.style.visibility!=="hidden"&&F.push(rt(Nt));const wt=[...x.board,...x.heroPivots.filter(Nt=>Nt.visible).map(Nt=>Nt.userData.card)];for(const Nt of R.seats)Nt.tabled&&!Nt.folded&&wt.push(...x.slots[Nt.layout].cards);for(const Nt of wt){if(!Nt.visible)continue;const zt=[];for(const de of[-Ns/2,Ns/2])for(const oe of[-We/2,We/2]){const Oe=ri(ip.set(de,0,oe).applyMatrix4(Nt.matrixWorld));Oe.behind||zt.push(Oe)}zt.length&&F.push({left:Math.min(...zt.map(de=>de.x)),right:Math.max(...zt.map(de=>de.x)),top:Math.min(...zt.map(de=>de.y)),bottom:Math.max(...zt.map(de=>de.y))})}const ut={left:U.safeLeft+6,right:U.Ls-U.safeRight-6,top:U.sceneHeight*.38,bottom:U.sceneHeight-U.safeBottom-6},xt={...ut,top:Math.max(U.safeTop+4,U.sceneHeight*.08)};if(sp(rt,ut,F),rp(R,xt,F),w.place(jc,ut,xt,F)){at();return}I.place(jc,ut,xt,F,Xt.classList.contains("on"))}Bd&&(window.__game={table:x,cam:y,S:et,pipe:m,world:l,board:mt,sfx:v,announce:Yt,showInfo:Fe,history:Ln,get director(){return ue},get model(){return Pt}});const Ia=new mM;Ia.start(),document.addEventListener("visibilitychange",()=>Ia.getDelta());let Na=0,Da=performance.now(),Ua=0,Kc="",Zc=-1,Fa=0;function Jc(){requestAnimationFrame(Jc);const R=Ia.getDelta(),B=Math.min(.1,R);if(Xn)return;const F=Be||document.hidden?0:R/kd(),rt=M.advance(F*1e3),wt=rt/1e3;if(Q(rt),l.update(F),n.info.reset(),xn&&ue?(xn=!1,te(ue.model())):xn&&(xn=!1,q(null)),Fa+=F,ue&&(ue.busyClock||ue.busyThinking)&&Fa>=.1&&(Fa=0,Ot=ue.model(),mt.render(Ot),q(Ot)),!et.drag||et.drag.mode!=="look"){const ve=Math.exp(-B*6);et.yawOff*=ve,et.pitchOff*=ve}const ut=et.peekTarget>0||et.peek>.05?0:Math.max(et.leanTarget,x.zoomUntil>wt?1:0),xt=ut>et.leanTarget&&et.peek<=.05?F:B;et.lean+=(ut-et.lean)*Math.min(1,xt*4),y.position.set(0,1.2-et.lean*.1,-et.lean*.28),y.rotation.set(Gt-et.lean*16*Vi+et.pitchOff,et.yawOff,0);const It=Pt,Nt=Ot?.clock,zt=Nt?Math.max(0,Math.ceil(Nt.onBreak?Nt.onBreak.leftMs/1e3:Nt.levelLeft)):-1,de=Nt?.onBreak?Nt.onBreak.name:It?`LV ${It.level} ${Qe(It.smallBlind)}/${Qe(It.bigBlind)}`:"",oe=`${zt}|${de}`;if(It&&oe!==Kc){Kc=oe;const ve=Math.floor(Math.max(0,zt)/60),yn=Math.max(0,zt)%60;l.clockTex.userData.draw(zt>=0&&Number.isFinite(zt)?`${String(ve).padStart(2,"0")}:${String(yn).padStart(2,"0")}`:`LV ${It.level}`,de)}if(et.peek+=(et.peekTarget-et.peek)*Math.min(1,B*12),x.update(F,wt,0,et.peek),Ee.classList.toggle("peeking",x.hero.mode==="held"&&et.peek>.25),m.render(r),It){for(const dn of It.seats){const Re=Qt[dn.layout];Re&&(Re.head.classList.contains("on")&&os(Re.head,x.anchor(dn.layout,"head",oi),-50,-100),Re.act.classList.contains("on")&&os(Re.act,x.anchor(dn.layout,"bet",oi),-50,25),Re.hand.classList.contains("on")&&os(Re.hand,x.anchor(dn.layout,"show",oi),-50,dn.layout===0?-50:-100))}const ve=hn?0:x.pot.amount,yn=[k("table.preflop"),"","",Zo("flop"),Zo("turn"),Zo("river")][It.board.length]??"",Bn=`${ve}|${yn}`;Bn!==Zc&&(Zc=Bn,lt.innerHTML=`<small>${yn}</small>${k("table.pot",{amount:Qe(ve)})}`,lt.classList.toggle("on",ve>0)),C.classList.toggle("peek",x.hero.mode==="held"&&et.peek>.3),C.classList.toggle("tabled",x.hero.mode==="tabling"||x.hero.mode==="tabled"),si!==null&&os(On,x.anchor(si,"head",oi),-50,-100);const un=Ot?.hero.shotClock;if(ct.classList.contains("on")&&un){const{left:dn,span:Re,label:as,extension:Ni}=Dp(un),_o=dn>10?Ni?"#ffb347":"#6fd36b":dn>5?"#ffe066":"#ff7a6b";Pe.style.width=`${Math.max(0,Math.min(1,dn/Re))*100}%`,Pe.style.background=_o,ne.textContent!==as&&(ne.textContent=as)}!hn&&!Ee.classList.contains("peeking")?op(It):D.hidden&&mo(0)}if(Na++,Ua||(Ua=performance.now()),!Y.settled&&(document.hidden||H&&(!ue||!x.n)))Y.since=0,Y.frames=0;else if(!Y.settled){const ve=performance.now();if(!Y.since)Y.since=ve+1500;else if(ve>Y.since&&(Y.frames++,ve-Y.since>2e3)){const yn=Y.frames/((ve-Y.since)/1e3);if(yn<45&&$<z.length-1){const Bn=m.grid.k;do $++;while(H&&$<z.length-1&&X($).k===Bn);at(),Y.since=ve+1e3,Y.frames=0}else Y.settled=!0,yn<24&&!Y.slowNoted&&(Y.slowNoted=!0,bt(k("tip.lowQuality"),4))}}const Oe=performance.now();if(Bd&&Oe-Da>500){const ve=Na/((Oe-Da)/1e3);Na=0,Da=Oe;const yn=n.info.render,Bn=new E(0,.75,ea),un=je(Bn.clone().add(new E(0,0,We/2))),dn=je(Bn.clone().add(new E(0,0,-We/2))),Re=x.slots.find(Ni=>Ni.char&&Ni.spots?.seat&&Ni.spots.seat.z<-2)?.char;let as=0;if(Re){const Ni=Re.b.head.getWorldPosition(new E).add(new E(0,.12,0)),_o=new E(1,0,0).applyQuaternion(y.quaternion);as=Math.abs(je(Ni.clone().addScaledVector(_o,pd/2)).x-je(Ni.clone().addScaledVector(_o,-pd/2)).x)}Zt("stats").style.display="block",Zt("stats").style.zIndex="10",Zt("stats").innerHTML=[`${ve.toFixed(0)} fps · ${i}`,`算圖 ${m.grid.W}×${m.grid.H} · 每格 ${m.grid.k}×${m.grid.k} · 畫質第 ${$+1} 級 · 取樣 ${Math.round(m.Wr*m.Hr/1e3)}k`,`公牌高 ${Math.abs(un.y-dn.y).toFixed(1)} px · 最遠的頭 ${as.toFixed(0)} px`,`三角面 ${(yn.triangles/1e3).toFixed(1)}k · 繪製 ${yn.calls} 次`,`載入 程式 ${go(ia.main)} · 模型 ${go(ia.models)} · 畫面 ${go(Ua)} · 大廳 ${go(ia.lobby)} 秒(${ap?"離線快取":"網路"};模型檔 ${lp()}/${u.length})`].join("<br>")}}const go=R=>R?(R/1e3).toFixed(2):"…",ap=!!navigator.serviceWorker?.controller,lp=()=>{try{return performance.getEntriesByType("resource").filter(R=>/\.glb(\?|$)/.test(R.name)).length}catch{return 0}};Jc(),await Ei.init(),Z(),Vl("lobby"),Sp(),xa()}function ep(s){const t=document.querySelector("#splash .load");t&&(t.textContent=s)}YE().catch(s=>{ep(k("main.loadFailed",{error:s?.message??s})),console.error(s),xa()});
