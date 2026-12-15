var gm=Object.defineProperty;var _m=(s,t,e)=>t in s?gm(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Pn=(s,t,e)=>_m(s,typeof t!="symbol"?t+"":t,e);import{o as Bf,q as vm,B as xm,t as F,r as Nn,w as ym,u as ja,v as fr,x as lo,y as bm,g as rh,c as oh,z as Mm,A as Bh,E as Sm,F as wm,T as ah,G as Ea,H as Em,I as Tm,J as Am,K as Rm,L as Cm,b as Lm,h as Pm,j as Im,P as Nm,e as Dm,C as Um,M as Fm,n as Om,d as km,l as Bm,N as zm,O as Hm,Q as zh,R as Gm,k as Vm,D as Wm,W as $m,S as Xm,s as qm,i as Ym}from"./splash-0hIt8GMh.js";const lh="162",jm=0,Hh=1,Km=2,zf=1,Zm=2,Ci=3,xi=0,cn=1,ii=2,ns=0,Sr=1,Cc=2,Gh=3,Vh=4,Jm=5,Cs=100,Qm=101,t0=102,Wh=103,$h=104,e0=200,n0=201,i0=202,s0=203,Lc=204,Pc=205,r0=206,o0=207,a0=208,l0=209,c0=210,h0=211,u0=212,d0=213,f0=214,p0=0,m0=1,g0=2,Ia=3,_0=4,v0=5,x0=6,y0=7,Hf=0,b0=1,M0=2,is=0,S0=1,w0=2,E0=3,T0=4,A0=5,R0=6,C0=7,Xh="attached",L0="detached",Gf=300,Ar=301,Rr=302,Ic=303,Nc=304,Ka=306,ks=1e3,jn=1001,Na=1002,Ne=1003,Dc=1004,pr=1005,on=1006,Ta=1007,_i=1008,ss=1009,P0=1010,I0=1011,ch=1012,Vf=1013,ts=1014,si=1015,vo=1016,Wf=1017,$f=1018,Us=1020,N0=1021,Dn=1023,D0=1024,U0=1025,Fs=1026,Cr=1027,Xf=1028,qf=1029,F0=1030,Yf=1031,jf=1033,ml=33776,gl=33777,_l=33778,vl=33779,qh=35840,Yh=35841,jh=35842,Kh=35843,Kf=36196,Zh=37492,Jh=37496,Qh=37808,tu=37809,eu=37810,nu=37811,iu=37812,su=37813,ru=37814,ou=37815,au=37816,lu=37817,cu=37818,hu=37819,uu=37820,du=37821,xl=36492,fu=36494,pu=36495,O0=36283,mu=36284,gu=36285,_u=36286,k0=2200,B0=2201,z0=2202,xo=2300,Lr=2301,yl=2302,mr=2400,gr=2401,Da=2402,hh=2500,H0=2501,G0=0,Zf=1,Uc=2,V0=3200,W0=3201,uh=0,$0=1,Qi="",An="srgb",hn="srgb-linear",dh="display-p3",Za="display-p3-linear",Ua="linear",Re="srgb",Fa="rec709",Oa="p3",$s=7680,vu=519,X0=512,q0=513,Y0=514,Jf=515,j0=516,K0=517,Z0=518,J0=519,Fc=35044,xu="300 es",Oc=1035,Li=2e3,ka=2001;class Hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yu=1234567;const co=Math.PI/180,Pr=180/Math.PI;function Zn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ln(s,t,e){return Math.max(t,Math.min(e,s))}function fh(s,t){return(s%t+t)%t}function Q0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function tg(s,t,e){return s!==t?(e-s)/(t-s):0}function ho(s,t,e){return(1-e)*s+e*t}function eg(s,t,e,n){return ho(s,t,1-Math.exp(-e*n))}function ng(s,t=1){return t-Math.abs(fh(s,t*2)-t)}function ig(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function sg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function rg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function og(s,t){return s+Math.random()*(t-s)}function ag(s){return s*(.5-Math.random())}function lg(s){s!==void 0&&(yu=s);let t=yu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cg(s){return s*co}function hg(s){return s*Pr}function kc(s){return(s&s-1)===0&&s!==0}function ug(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ba(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function dg(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ri(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ye(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const za={DEG2RAD:co,RAD2DEG:Pr,generateUUID:Zn,clamp:ln,euclideanModulo:fh,mapLinear:Q0,inverseLerp:tg,lerp:ho,damp:eg,pingpong:ng,smoothstep:ig,smootherstep:sg,randInt:rg,randFloat:og,randFloatSpread:ag,seededRandom:lg,degToRad:cg,radToDeg:hg,isPowerOfTwo:kc,ceilPowerOfTwo:ug,floorPowerOfTwo:Ba,setQuaternionFromProperEuler:dg,normalize:ye,denormalize:ri};class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,n,i,r,o,a,l,c){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],v=i[4],x=i[7],C=i[2],A=i[5],E=i[8];return r[0]=o*_+a*y+l*C,r[3]=o*p+a*v+l*A,r[6]=o*m+a*x+l*E,r[1]=c*_+h*y+u*C,r[4]=c*p+h*v+u*A,r[7]=c*m+h*x+u*E,r[2]=d*_+f*y+g*C,r[5]=d*p+f*v+g*A,r[8]=d*m+f*x+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bl.makeScale(t,e)),this}rotate(t){return this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const bl=new se;function Qf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function yo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fg(){const s=yo("canvas");return s.style.display="block",s}const bu={};function tp(s){s in bu||(bu[s]=!0,console.warn(s))}const Mu=new se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Su=new se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$o={[hn]:{transfer:Ua,primaries:Fa,toReference:s=>s,fromReference:s=>s},[An]:{transfer:Re,primaries:Fa,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Za]:{transfer:Ua,primaries:Oa,toReference:s=>s.applyMatrix3(Su),fromReference:s=>s.applyMatrix3(Mu)},[dh]:{transfer:Re,primaries:Oa,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Su),fromReference:s=>s.applyMatrix3(Mu).convertLinearToSRGB()}},pg=new Set([hn,Za]),pe={enabled:!0,_workingColorSpace:hn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!pg.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=$o[t].toReference,i=$o[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return $o[s].primaries},getTransfer:function(s){return s===Qi?Ua:$o[s].transfer}};function wr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ml(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Xs;class ep{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xs===void 0&&(Xs=yo("canvas")),Xs.width=t.width,Xs.height=t.height;const n=Xs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=yo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=wr(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wr(e[n]/255)*255):e[n]=wr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mg=0;class ph{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Sl(i[o].image)):r.push(Sl(i[o]))}else r=Sl(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Sl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ep.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gg=0;class je extends Hs{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=jn,i=jn,r=on,o=_i,a=Dn,l=ss,c=je.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Zn(),this.name="",this.source=new ph(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Gf;je.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,i=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,x=(f+1)/2,C=(m+1)/2,A=(h+d)/4,E=(u+_)/4,N=(g+p)/4;return v>x&&v>C?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=A/n,r=E/n):x>C?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=N/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=E/r,i=N/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _g extends Hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);const r=new je(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ph(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends _g{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class np extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vg extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _e{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const C=Math.sqrt(v),A=Math.atan2(C,m*y);p=Math.sin(p*A)/C,a=Math.sin(a*A)/C}const x=a*y;if(l=l*p+d*x,c=c*p+f*x,h=h*p+g*x,u=u*p+_*x,p===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(t=0,e=0,n=0){w.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wl=new w,wu=new _e;class Ii{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),qo.subVectors(this.max,Vr),qs.subVectors(t.a,Vr),Ys.subVectors(t.b,Vr),js.subVectors(t.c,Vr),ki.subVectors(Ys,qs),Bi.subVectors(js,Ys),gs.subVectors(qs,js);let e=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-gs.z,gs.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,gs.z,0,-gs.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-gs.y,gs.x,0];return!El(e,qs,Ys,js,qo)||(e=[1,0,0,0,1,0,0,0,1],!El(e,qs,Ys,js,qo))?!1:(Yo.crossVectors(ki,Bi),e=[Yo.x,Yo.y,Yo.z],El(e,qs,Ys,js,qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Si=[new w,new w,new w,new w,new w,new w,new w,new w],Qn=new w,Xo=new Ii,qs=new w,Ys=new w,js=new w,ki=new w,Bi=new w,gs=new w,Vr=new w,qo=new w,Yo=new w,_s=new w;function El(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){_s.fromArray(s,r);const a=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const xg=new Ii,Wr=new w,Tl=new w;class yi{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);const e=Wr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Wr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Tl)),this.expandByPoint(Wr.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new w,Al=new w,jo=new w,zi=new w,Rl=new w,Ko=new w,Cl=new w;class Po{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Al.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(Al);const r=t.distanceTo(e)*.5,o=-this.direction.dot(jo),a=zi.dot(this.direction),l=-zi.dot(jo),c=zi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Al).addScaledVector(jo,d),f}intersectSphere(t,e){wi.subVectors(t.center,this.origin);const n=wi.dot(this.direction),i=wi.dot(wi)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,i,r){Rl.subVectors(e,t),Ko.subVectors(n,t),Cl.crossVectors(Rl,Ko);let o=this.direction.dot(Cl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);const l=a*this.direction.dot(Ko.crossVectors(zi,Ko));if(l<0)return null;const c=a*this.direction.dot(Rl.cross(zi));if(c<0||l+c>o)return null;const h=-a*zi.dot(Cl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,p){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,p)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yg,t,bg)}lookAt(t,e,n){const i=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Hi.crossVectors(n,kn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Hi.crossVectors(n,kn)),Hi.normalize(),Zo.crossVectors(kn,Hi),i[0]=Hi.x,i[4]=Zo.x,i[8]=kn.x,i[1]=Hi.y,i[5]=Zo.y,i[9]=kn.y,i[2]=Hi.z,i[6]=Zo.z,i[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],v=n[7],x=n[11],C=n[15],A=i[0],E=i[4],N=i[8],k=i[12],b=i[1],S=i[5],$=i[9],et=i[13],D=i[2],H=i[6],V=i[10],z=i[14],X=i[3],it=i[7],ct=i[11],lt=i[15];return r[0]=o*A+a*b+l*D+c*X,r[4]=o*E+a*S+l*H+c*it,r[8]=o*N+a*$+l*V+c*ct,r[12]=o*k+a*et+l*z+c*lt,r[1]=h*A+u*b+d*D+f*X,r[5]=h*E+u*S+d*H+f*it,r[9]=h*N+u*$+d*V+f*ct,r[13]=h*k+u*et+d*z+f*lt,r[2]=g*A+_*b+p*D+m*X,r[6]=g*E+_*S+p*H+m*it,r[10]=g*N+_*$+p*V+m*ct,r[14]=g*k+_*et+p*z+m*lt,r[3]=y*A+v*b+x*D+C*X,r[7]=y*E+v*S+x*H+C*it,r[11]=y*N+v*$+x*V+C*ct,r[15]=y*k+v*et+x*z+C*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+p*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=u*p*c-_*d*c+_*l*f-a*p*f-u*l*m+a*d*m,v=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,x=h*_*c-g*u*c+g*a*f-o*_*f-h*a*m+o*u*m,C=g*u*l-h*_*l-g*a*d+o*_*d+h*a*p-o*u*p,A=e*y+n*v+i*x+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=y*E,t[1]=(_*d*r-u*p*r-_*i*f+n*p*f+u*i*m-n*d*m)*E,t[2]=(a*p*r-_*l*r+_*i*c-n*p*c-a*i*m+n*l*m)*E,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*E,t[4]=v*E,t[5]=(h*p*r-g*d*r+g*i*f-e*p*f-h*i*m+e*d*m)*E,t[6]=(g*l*r-o*p*r-g*i*c+e*p*c+o*i*m-e*l*m)*E,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*E,t[8]=x*E,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*m-e*u*m)*E,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*m+e*a*m)*E,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*E,t[12]=C*E,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*p+e*u*p)*E,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*p-e*a*p)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,y=l*c,v=l*h,x=l*u,C=n.x,A=n.y,E=n.z;return i[0]=(1-(_+m))*C,i[1]=(f+x)*C,i[2]=(g-v)*C,i[3]=0,i[4]=(f-x)*A,i[5]=(1-(d+m))*A,i[6]=(p+y)*A,i[7]=0,i[8]=(g+v)*E,i[9]=(p-y)*E,i[10]=(1-(d+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ks.set(i[0],i[1],i[2]).length();const o=Ks.set(i[4],i[5],i[6]).length(),a=Ks.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ti.copy(this);const c=1/r,h=1/o,u=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,e.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Li){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===Li)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ka)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Li){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,f=(n+i)*h;let g,_;if(a===Li)g=(o+r)*u,_=-2*u;else if(a===ka)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ks=new w,ti=new Jt,yg=new w(0,0,0),bg=new w(1,1,1),Hi=new w,Zo=new w,kn=new w,Eu=new Jt,Tu=new _e;class Vn{constructor(t=0,e=0,n=0,i=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class mh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mg=0;const Au=new w,Zs=new _e,Ei=new Jt,Jo=new w,$r=new w,Sg=new w,wg=new _e,Ru=new w(1,0,0),Cu=new w(0,1,0),Lu=new w(0,0,1),Eg={type:"added"},Tg={type:"removed"},Ll={type:"childadded",child:null},Pl={type:"childremoved",child:null};class Te extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new w,e=new Vn,n=new _e,i=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Jt},normalMatrix:{value:new se}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Cu,t)}rotateZ(t){return this.rotateOnAxis(Lu,t)}translateOnAxis(t,e){return Au.copy(t).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Cu,t)}translateZ(t){return this.translateOnAxis(Lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jo.copy(t):Jo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt($r,Jo,this.up):Ei.lookAt(Jo,$r,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),Zs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Eg),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tg),Pl.child=t,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,Sg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,wg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Te.DEFAULT_UP=new w(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new w,Ti=new w,Il=new w,Ai=new w,Js=new w,Qs=new w,Pu=new w,Nl=new w,Dl=new w,Ul=new w;class gi{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ei.subVectors(t,e),i.cross(ei);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ei.subVectors(i,e),Ti.subVectors(n,e),Il.subVectors(t,e);const o=ei.dot(ei),a=ei.dot(Ti),l=ei.dot(Il),c=Ti.dot(Ti),h=Ti.dot(Il),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static isFrontFacing(t,e,n,i){return ei.subVectors(n,e),Ti.subVectors(t,e),ei.cross(Ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ei.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return gi.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return gi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Js.subVectors(i,n),Qs.subVectors(r,n),Nl.subVectors(t,n);const l=Js.dot(Nl),c=Qs.dot(Nl);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,i);const h=Js.dot(Dl),u=Qs.dot(Dl);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Js,o);Ul.subVectors(t,r);const f=Js.dot(Ul),g=Qs.dot(Ul);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Qs,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Pu.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Pu,a);const m=1/(p+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function Fl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=fh(t,1),e=ln(e,0,1),n=ln(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fl(o,r,t+1/3),this.g=Fl(o,r,t),this.b=Fl(o,r,t-1/3)}return pe.toWorkingColorSpace(this,i),this}setStyle(t,e=An){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){const n=ip[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}copyLinearToSRGB(t){return this.r=Ml(t.r),this.g=Ml(t.g),this.b=Ml(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return pe.fromWorkingColorSpace(xn.copy(this),t),Math.round(ln(xn.r*255,0,255))*65536+Math.round(ln(xn.g*255,0,255))*256+Math.round(ln(xn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(xn.copy(this),e);const n=xn.r,i=xn.g,r=xn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=An){pe.fromWorkingColorSpace(xn.copy(this),t);const e=xn.r,n=xn.g,i=xn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Qo);const n=ho(Gi.h,Qo.h,e),i=ho(Gi.s,Qo.s,e),r=ho(Gi.l,Qo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new Ht;Ht.NAMES=ip;let Ag=0;class oi extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Sr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Pc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lc&&(n.blendSrc=this.blendSrc),this.blendDst!==Pc&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ia&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class an extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new w,ta=new Mt;class ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return tp("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fc&&(t.usage=this.usage),t}}class gh extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class sp extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rg=0;const Xn=new Jt,Ol=new Te,tr=new w,Bn=new Ii,Xr=new Ii,tn=new w;class $e extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qf(t)?sp:gh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new he(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){const n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Bn.min,Xr.min),Bn.expandByPoint(tn),tn.addVectors(Bn.max,Xr.max),Bn.expandByPoint(tn)):(Bn.expandByPoint(Xr.min),Bn.expandByPoint(Xr.max))}Bn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(t,c),tn.add(tr)),i=Math.max(i,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new w,l[N]=new w;const c=new w,h=new w,u=new w,d=new Mt,f=new Mt,g=new Mt,_=new w,p=new w;function m(N,k,b){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,k),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const S=1/(f.x*g.y-g.x*f.y);isFinite(S)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(S),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(S),a[N].add(_),a[k].add(_),a[b].add(_),l[N].add(p),l[k].add(p),l[b].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let N=0,k=y.length;N<k;++N){const b=y[N],S=b.start,$=b.count;for(let et=S,D=S+$;et<D;et+=3)m(t.getX(et+0),t.getX(et+1),t.getX(et+2))}const v=new w,x=new w,C=new w,A=new w;function E(N){C.fromBufferAttribute(i,N),A.copy(C);const k=a[N];v.copy(k),v.sub(C.multiplyScalar(C.dot(k))).normalize(),x.crossVectors(A,k);const S=x.dot(l[N])<0?-1:1;o.setXYZW(N,v.x,v.y,v.z,S)}for(let N=0,k=y.length;N<k;++N){const b=y[N],S=b.start,$=b.count;for(let et=S,D=S+$;et<D;et+=3)E(t.getX(et+0)),E(t.getX(et+1)),E(t.getX(et+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new w,r=new w,o=new w,a=new w,l=new w,c=new w,h=new w,u=new w;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new ke(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new $e,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Iu=new Jt,vs=new Po,ea=new yi,Nu=new w,er=new w,nr=new w,ir=new w,kl=new w,na=new w,ia=new Mt,sa=new Mt,ra=new Mt,Du=new w,Uu=new w,Fu=new w,oa=new w,aa=new w;class Ft extends Te{constructor(t=new $e,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(kl.fromBufferAttribute(u,t),o?na.addScaledVector(kl,h):na.addScaledVector(kl.sub(e),h))}e.add(na)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(ea.containsPoint(vs.origin)===!1&&(vs.intersectSphere(ea,Nu)===null||vs.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Iu.copy(r).invert(),vs.copy(t.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,C=v;x<C;x+=3){const A=a.getX(x),E=a.getX(x+1),N=a.getX(x+2);i=la(this,m,t,n,c,h,u,A,E,N),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);i=la(this,o,t,n,c,h,u,y,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,C=v;x<C;x+=3){const A=x,E=x+1,N=x+2;i=la(this,m,t,n,c,h,u,A,E,N),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=p,v=p+1,x=p+2;i=la(this,o,t,n,c,h,u,y,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Cg(s,t,e,n,i,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===xi,a),l===null)return null;aa.copy(a),aa.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:s}}function la(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,er),s.getVertexPosition(l,nr),s.getVertexPosition(c,ir);const h=Cg(s,t,e,n,er,nr,ir,oa);if(h){i&&(ia.fromBufferAttribute(i,a),sa.fromBufferAttribute(i,l),ra.fromBufferAttribute(i,c),h.uv=gi.getInterpolation(oa,er,nr,ir,ia,sa,ra,new Mt)),r&&(ia.fromBufferAttribute(r,a),sa.fromBufferAttribute(r,l),ra.fromBufferAttribute(r,c),h.uv1=gi.getInterpolation(oa,er,nr,ir,ia,sa,ra,new Mt)),o&&(Du.fromBufferAttribute(o,a),Uu.fromBufferAttribute(o,l),Fu.fromBufferAttribute(o,c),h.normal=gi.getInterpolation(oa,er,nr,ir,Du,Uu,Fu,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new w,materialIndex:0};gi.getNormal(er,nr,ir,u.normal),h.face=u}return h}class Ye extends $e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(_,p,m,y,v,x,C,A,E,N,k){const b=x/E,S=C/N,$=x/2,et=C/2,D=A/2,H=E+1,V=N+1;let z=0,X=0;const it=new w;for(let ct=0;ct<V;ct++){const lt=ct*S-et;for(let W=0;W<H;W++){const kt=W*b-$;it[_]=kt*y,it[p]=lt*v,it[m]=D,c.push(it.x,it.y,it.z),it[_]=0,it[p]=0,it[m]=A>0?1:-1,h.push(it.x,it.y,it.z),u.push(W/E),u.push(1-ct/N),z+=1}}for(let ct=0;ct<N;ct++)for(let lt=0;lt<E;lt++){const W=d+lt+H*ct,kt=d+lt+H*(ct+1),Z=d+(lt+1)+H*(ct+1),Y=d+(lt+1)+H*ct;l.push(W,kt,Y),l.push(kt,Z,Y),X+=6}a.addGroup(f,X,k),f+=X,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ir(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Tn(s){const t={};for(let e=0;e<s.length;e++){const n=Ir(s[e]);for(const i in n)t[i]=n[i]}return t}function Lg(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rp(s){return s.getRenderTarget()===null?s.outputColorSpace:pe.workingColorSpace}const Pg={clone:Ir,merge:Tn};var Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class op extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Li}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vi=new w,Ou=new Mt,ku=new Mt;class Mn extends op{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,ku),e.subVectors(ku,Ou)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const sr=-90,rr=1;class Dg extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Mn(sr,rr,t,e);i.layers=this.layers,this.add(i);const r=new Mn(sr,rr,t,e);r.layers=this.layers,this.add(r);const o=new Mn(sr,rr,t,e);o.layers=this.layers,this.add(o);const a=new Mn(sr,rr,t,e);a.layers=this.layers,this.add(a);const l=new Mn(sr,rr,t,e);l.layers=this.layers,this.add(l);const c=new Mn(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ap extends je{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ar,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ug extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ap(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ye(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ns});r.uniforms.tEquirect.value=e;const o=new Ft(i,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=on),new Dg(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const Bl=new w,Fg=new w,Og=new se;class As{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Bl.subVectors(n,e).cross(Fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Bl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Og.getNormalMatrix(t),i=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xs=new yi,ca=new w;class _h{constructor(t=new As,e=new As,n=new As,i=new As,r=new As,o=new As){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Li){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],p=i[11],m=i[12],y=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-r,d-c,p-f,x-m).normalize(),n[1].setComponents(l+r,d+c,p+f,x+m).normalize(),n[2].setComponents(l+o,d+h,p+g,x+y).normalize(),n[3].setComponents(l-o,d-h,p-g,x-y).normalize(),n[4].setComponents(l-a,d-u,p-_,x-v).normalize(),e===Li)n[5].setComponents(l+a,d+u,p+_,x+v).normalize();else if(e===ka)n[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){return xs.center.set(0,0,0),xs.radius=.7071067811865476,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ca.x=i.normal.x>0?t.max.x:t.min.x,ca.y=i.normal.y>0?t.max.y:t.min.y,ca.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function lp(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function kg(s,t){const e=t.isWebGL2,n=new WeakMap;function i(c,h){const u=c.array,d=c.usage,f=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=s.SHORT;else if(u instanceof Uint32Array)_=s.UNSIGNED_INT;else if(u instanceof Int32Array)_=s.INT;else if(u instanceof Int8Array)_=s.BYTE;else if(u instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){const d=h.array,f=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),f.count===-1&&g.length===0&&s.bufferSubData(u,0,d),g.length!==0){for(let _=0,p=g.length;_<p;_++){const m=g[_];e?s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}class Un extends $e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const y=m*d-o;for(let v=0;v<c;v++){const x=v*u-r;g.push(x,-y,0),_.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const v=y+c*m,x=y+c*(m+1),C=y+1+c*(m+1),A=y+1+c*m;f.push(v,x,A),f.push(x,C,A)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.widthSegments,t.heightSegments)}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,l_=`#define PI 3.141592653589793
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
} // validated`,c_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h_=`vec3 transformedNormal = objectNormal;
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
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m_="gl_FragColor = linearToOutputTexel( gl_FragColor );",g_=`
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
}`,__=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b_=`#ifdef USE_ENVMAP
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
#endif`,M_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T_=`#ifdef USE_GRADIENTMAP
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
}`,A_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,R_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P_=`uniform bool receiveShadow;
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
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,N_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O_=`PhysicalMaterial material;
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
#endif`,k_=`struct PhysicalMaterial {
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
}`,B_=`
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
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
#endif`,H_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,X_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j_=`#if defined( USE_POINTS_UV )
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
#endif`,K_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tv=`#ifdef USE_MORPHNORMALS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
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
#endif`,nv=`#ifdef USE_MORPHTARGETS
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
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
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
#endif`,cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wv=`float getShadowMask() {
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
}`,Ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zv=`uniform sampler2D t2D;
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`#include <common>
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
}`,Xv=`#if DEPTH_PACKING == 3200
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
}`,qv=`#define DISTANCE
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
}`,Yv=`#define DISTANCE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`uniform float scale;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,sx=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,ax=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,dx=`#define TOON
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
}`,fx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,_x=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Bg,alphahash_pars_fragment:zg,alphamap_fragment:Hg,alphamap_pars_fragment:Gg,alphatest_fragment:Vg,alphatest_pars_fragment:Wg,aomap_fragment:$g,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:jg,beginnormal_vertex:Kg,bsdfs:Zg,iridescence_fragment:Jg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:t_,clipping_planes_pars_fragment:e_,clipping_planes_pars_vertex:n_,clipping_planes_vertex:i_,color_fragment:s_,color_pars_fragment:r_,color_pars_vertex:o_,color_vertex:a_,common:l_,cube_uv_reflection_fragment:c_,defaultnormal_vertex:h_,displacementmap_pars_vertex:u_,displacementmap_vertex:d_,emissivemap_fragment:f_,emissivemap_pars_fragment:p_,colorspace_fragment:m_,colorspace_pars_fragment:g_,envmap_fragment:__,envmap_common_pars_fragment:v_,envmap_pars_fragment:x_,envmap_pars_vertex:y_,envmap_physical_pars_fragment:I_,envmap_vertex:b_,fog_vertex:M_,fog_pars_vertex:S_,fog_fragment:w_,fog_pars_fragment:E_,gradientmap_pars_fragment:T_,lightmap_fragment:A_,lightmap_pars_fragment:R_,lights_lambert_fragment:C_,lights_lambert_pars_fragment:L_,lights_pars_begin:P_,lights_toon_fragment:N_,lights_toon_pars_fragment:D_,lights_phong_fragment:U_,lights_phong_pars_fragment:F_,lights_physical_fragment:O_,lights_physical_pars_fragment:k_,lights_fragment_begin:B_,lights_fragment_maps:z_,lights_fragment_end:H_,logdepthbuf_fragment:G_,logdepthbuf_pars_fragment:V_,logdepthbuf_pars_vertex:W_,logdepthbuf_vertex:$_,map_fragment:X_,map_pars_fragment:q_,map_particle_fragment:Y_,map_particle_pars_fragment:j_,metalnessmap_fragment:K_,metalnessmap_pars_fragment:Z_,morphinstance_vertex:J_,morphcolor_vertex:Q_,morphnormal_vertex:tv,morphtarget_pars_vertex:ev,morphtarget_vertex:nv,normal_fragment_begin:iv,normal_fragment_maps:sv,normal_pars_fragment:rv,normal_pars_vertex:ov,normal_vertex:av,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:cv,clearcoat_normal_fragment_maps:hv,clearcoat_pars_fragment:uv,iridescence_pars_fragment:dv,opaque_fragment:fv,packing:pv,premultiplied_alpha_fragment:mv,project_vertex:gv,dithering_fragment:_v,dithering_pars_fragment:vv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:bv,shadowmap_pars_vertex:Mv,shadowmap_vertex:Sv,shadowmask_pars_fragment:wv,skinbase_vertex:Ev,skinning_pars_vertex:Tv,skinning_vertex:Av,skinnormal_vertex:Rv,specularmap_fragment:Cv,specularmap_pars_fragment:Lv,tonemapping_fragment:Pv,tonemapping_pars_fragment:Iv,transmission_fragment:Nv,transmission_pars_fragment:Dv,uv_pars_fragment:Uv,uv_pars_vertex:Fv,uv_vertex:Ov,worldpos_vertex:kv,background_vert:Bv,background_frag:zv,backgroundCube_vert:Hv,backgroundCube_frag:Gv,cube_vert:Vv,cube_frag:Wv,depth_vert:$v,depth_frag:Xv,distanceRGBA_vert:qv,distanceRGBA_frag:Yv,equirect_vert:jv,equirect_frag:Kv,linedashed_vert:Zv,linedashed_frag:Jv,meshbasic_vert:Qv,meshbasic_frag:tx,meshlambert_vert:ex,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ox,meshphong_vert:ax,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:dx,points_vert:fx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:_x,sprite_frag:vx},Lt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},mi={basic:{uniforms:Tn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Tn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Tn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Tn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Tn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Tn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Tn([Lt.points,Lt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Tn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Tn([Lt.common,Lt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Tn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Tn([Lt.sprite,Lt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Tn([Lt.common,Lt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Tn([Lt.lights,Lt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};mi.physical={uniforms:Tn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const ha={r:0,b:0,g:0},ys=new Vn,xx=new Jt;function yx(s,t,e,n,i,r,o){const a=new Ht(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(p,m){let y=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v===null?_(a,l):v&&v.isColor&&(_(v,1),y=!0);const x=s.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Ka)?(h===void 0&&(h=new Ft(new Ye(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Ir(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ys.copy(m.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(ys)),h.material.toneMapped=pe.getTransfer(v.colorSpace)!==Re,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ft(new Un(2,2),new ai({name:"BackgroundMaterial",uniforms:Ir(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=pe.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,m){p.getRGB(ha,rp(s)),n.buffers.color.setClear(ha.r,ha.g,ha.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(a,l)},render:g}}function bx(s,t,e,n){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null);let c=l,h=!1;function u(D,H,V,z,X){let it=!1;if(o){const ct=_(z,V,H);c!==ct&&(c=ct,f(c.object)),it=m(D,z,V,X),it&&y(D,z,V,X)}else{const ct=H.wireframe===!0;(c.geometry!==z.id||c.program!==V.id||c.wireframe!==ct)&&(c.geometry=z.id,c.program=V.id,c.wireframe=ct,it=!0)}X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(it||h)&&(h=!1,N(D,H,V,z),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(D){return n.isWebGL2?s.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?s.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function _(D,H,V){const z=V.wireframe===!0;let X=a[D.id];X===void 0&&(X={},a[D.id]=X);let it=X[H.id];it===void 0&&(it={},X[H.id]=it);let ct=it[z];return ct===void 0&&(ct=p(d()),it[z]=ct),ct}function p(D){const H=[],V=[],z=[];for(let X=0;X<i;X++)H[X]=0,V[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:V,attributeDivisors:z,object:D,attributes:{},index:null}}function m(D,H,V,z){const X=c.attributes,it=H.attributes;let ct=0;const lt=V.getAttributes();for(const W in lt)if(lt[W].location>=0){const Z=X[W];let Y=it[W];if(Y===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Z===void 0||Z.attribute!==Y||Y&&Z.data!==Y.data)return!0;ct++}return c.attributesNum!==ct||c.index!==z}function y(D,H,V,z){const X={},it=H.attributes;let ct=0;const lt=V.getAttributes();for(const W in lt)if(lt[W].location>=0){let Z=it[W];Z===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor));const Y={};Y.attribute=Z,Z&&Z.data&&(Y.data=Z.data),X[W]=Y,ct++}c.attributes=X,c.attributesNum=ct,c.index=z}function v(){const D=c.newAttributes;for(let H=0,V=D.length;H<V;H++)D[H]=0}function x(D){C(D,0)}function C(D,H){const V=c.newAttributes,z=c.enabledAttributes,X=c.attributeDivisors;V[D]=1,z[D]===0&&(s.enableVertexAttribArray(D),z[D]=1),X[D]!==H&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,H),X[D]=H)}function A(){const D=c.newAttributes,H=c.enabledAttributes;for(let V=0,z=H.length;V<z;V++)H[V]!==D[V]&&(s.disableVertexAttribArray(V),H[V]=0)}function E(D,H,V,z,X,it,ct){ct===!0?s.vertexAttribIPointer(D,H,V,X,it):s.vertexAttribPointer(D,H,V,z,X,it)}function N(D,H,V,z){if(n.isWebGL2===!1&&(D.isInstancedMesh||z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();const X=z.attributes,it=V.getAttributes(),ct=H.defaultAttributeValues;for(const lt in it){const W=it[lt];if(W.location>=0){let kt=X[lt];if(kt===void 0&&(lt==="instanceMatrix"&&D.instanceMatrix&&(kt=D.instanceMatrix),lt==="instanceColor"&&D.instanceColor&&(kt=D.instanceColor)),kt!==void 0){const Z=kt.normalized,Y=kt.itemSize,ut=e.get(kt);if(ut===void 0)continue;const _t=ut.buffer,Ct=ut.type,Tt=ut.bytesPerElement,q=n.isWebGL2===!0&&(Ct===s.INT||Ct===s.UNSIGNED_INT||kt.gpuType===Vf);if(kt.isInterleavedBufferAttribute){const I=kt.data,P=I.stride,ot=kt.offset;if(I.isInstancedInterleavedBuffer){for(let J=0;J<W.locationSize;J++)C(W.location+J,I.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let J=0;J<W.locationSize;J++)x(W.location+J);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let J=0;J<W.locationSize;J++)E(W.location+J,Y/W.locationSize,Ct,Z,P*Tt,(ot+Y/W.locationSize*J)*Tt,q)}else{if(kt.isInstancedBufferAttribute){for(let I=0;I<W.locationSize;I++)C(W.location+I,kt.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let I=0;I<W.locationSize;I++)x(W.location+I);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let I=0;I<W.locationSize;I++)E(W.location+I,Y/W.locationSize,Ct,Z,Y*Tt,Y/W.locationSize*I*Tt,q)}}else if(ct!==void 0){const Z=ct[lt];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(W.location,Z);break;case 3:s.vertexAttrib3fv(W.location,Z);break;case 4:s.vertexAttrib4fv(W.location,Z);break;default:s.vertexAttrib1fv(W.location,Z)}}}}A()}function k(){$();for(const D in a){const H=a[D];for(const V in H){const z=H[V];for(const X in z)g(z[X].object),delete z[X];delete H[V]}delete a[D]}}function b(D){if(a[D.id]===void 0)return;const H=a[D.id];for(const V in H){const z=H[V];for(const X in z)g(z[X].object),delete z[X];delete H[V]}delete a[D.id]}function S(D){for(const H in a){const V=a[H];if(V[D.id]===void 0)continue;const z=V[D.id];for(const X in z)g(z[X].object),delete z[X];delete V[D.id]}}function $(){et(),h=!0,c!==l&&(c=l,f(c.object))}function et(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:$,resetDefaultState:et,dispose:k,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:x,disableUnusedAttributes:A}}function Mx(s,t,e,n){const i=n.isWebGL2;let r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Sx(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,x=o||t.has("OES_texture_float"),C=v&&x,A=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:x,floatVertexTextures:C,maxSamples:A}}function wx(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new As,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{const y=r?0:n,v=y*4;let x=m.clippingState||null;l.value=x,x=h(g,d,v,f);for(let C=0;C!==v;++C)x[C]=e[C];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Ex(s){let t=new WeakMap;function e(o,a){return a===Ic?o.mapping=Ar:a===Nc&&(o.mapping=Rr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ic||a===Nc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ug(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ja extends op{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _r=4,Bu=[.125,.215,.35,.446,.526,.582],Ls=20,zl=new Ja,zu=new Ht;let Hl=null,Gl=0,Vl=0;const Rs=(1+Math.sqrt(5))/2,or=1/Rs,Hu=[new w(1,1,1),new w(-1,1,1),new w(1,1,-1),new w(-1,1,-1),new w(0,Rs,or),new w(0,Rs,-or),new w(or,0,Rs),new w(-or,0,Rs),new w(Rs,or,0),new w(-Rs,or,0)];class Gu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hl,Gl,Vl),t.scissorTest=!1,ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ar||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:vo,format:Dn,colorSpace:hn,depthBuffer:!1},i=Vu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tx(r)),this._blurMaterial=Ax(r,t,e)}return i}_compileMaterial(t){const e=new Ft(this._lodPlanes[0],t);this._renderer.compile(e,zl)}_sceneToCubeUV(t,e,n,i){const a=new Mn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(zu),h.toneMapping=is,h.autoClear=!1;const f=new an({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new Ft(new Ye,f);let _=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(zu),_=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const v=this._cubeSize;ua(i,y*v,m>2?v:0,v,v),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ar||t.mapping===Rr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$u()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ua(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,zl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Hu[(i-1)%Hu.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ft(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ls-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Ls;p>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ls}`);const m=[];let y=0;for(let E=0;E<Ls;++E){const N=E/_,k=Math.exp(-N*N/2);m.push(k),E===0?y+=k:E<p&&(y+=2*k)}for(let E=0;E<m.length;E++)m[E]=m[E]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const x=this._sizeLods[i],C=3*x*(i>v-_r?i-v+_r:0),A=4*(this._cubeSize-x);ua(e,C,A,3*x,2*x),l.setRenderTarget(e),l.render(u,zl)}}function Tx(s){const t=[],e=[],n=[];let i=s;const r=s-_r+1+Bu.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-_r?l=Bu[o-s+_r-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*f),v=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let A=0;A<f;A++){const E=A%3*2/3-1,N=A>2?0:-1,k=[E,N,0,E+2/3,N,0,E+2/3,N+1,0,E,N,0,E+2/3,N+1,0,E,N+1,0];y.set(k,_*g*A),v.set(d,p*g*A);const b=[A,A,A,A,A,A];x.set(b,m*g*A)}const C=new $e;C.setAttribute("position",new ke(y,_)),C.setAttribute("uv",new ke(v,p)),C.setAttribute("faceIndex",new ke(x,m)),t.push(C),i>_r&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vu(s,t,e){const n=new Pi(s,t,e);return n.texture.mapping=Ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ua(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ax(s,t,e){const n=new Float32Array(Ls),i=new w(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vh(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Wu(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function $u(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function vh(){return`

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
	`}function Rx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ic||l===Nc,h=l===Ar||l===Rr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Gu(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{const u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Gu(s));const d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Cx(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Lx(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let v=0,x=y.length;v<x;v+=3){const C=y[v+0],A=y[v+1],E=y[v+2];d.push(C,A,A,E,E,C)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const C=v+0,A=v+1,E=v+2;d.push(C,A,A,E,E,C)}}else return;const p=new(Qf(d)?sp:gh)(d,1);p.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Px(s,t,e,n){const i=n.isWebGL2;let r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){s.drawElements(r,g,a,f*l),e.update(g,r,1)}function u(f,g,_){if(_===0)return;let p,m;if(i)p=s,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,f*l,_),e.update(g,r,_)}function d(f,g,_){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(f[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let m=0;for(let y=0;y<_;y++)m+=g[y];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Ix(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Nx(s,t){return s[0]-t[0]}function Dx(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Ux(s,t,e){const n={},i=new Float32Array(8),r=new WeakMap,o=new Ee,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){const d=c.morphTargetInfluences;if(t.isWebGL2===!0){const f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0;let _=r.get(h);if(_===void 0||_.count!==g){let $=function(){b.dispose(),r.delete(h),h.removeEventListener("dispose",$)};_!==void 0&&_.texture.dispose();const p=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],C=h.morphAttributes.color||[];let A=0;p===!0&&(A=1),m===!0&&(A=2),y===!0&&(A=3);let E=h.attributes.position.count*A,N=1;E>t.maxTextureSize&&(N=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const k=new Float32Array(E*N*4*g),b=new np(k,E,N,g);b.type=si,b.needsUpdate=!0;const S=A*4;for(let et=0;et<g;et++){const D=v[et],H=x[et],V=C[et],z=E*N*4*et;for(let X=0;X<D.count;X++){const it=X*S;p===!0&&(o.fromBufferAttribute(D,X),k[z+it+0]=o.x,k[z+it+1]=o.y,k[z+it+2]=o.z,k[z+it+3]=0),m===!0&&(o.fromBufferAttribute(H,X),k[z+it+4]=o.x,k[z+it+5]=o.y,k[z+it+6]=o.z,k[z+it+7]=0),y===!0&&(o.fromBufferAttribute(V,X),k[z+it+8]=o.x,k[z+it+9]=o.y,k[z+it+10]=o.z,k[z+it+11]=V.itemSize===4?o.w:1)}}_={count:g,texture:b,size:new Mt(E,N)},r.set(h,_),h.addEventListener("dispose",$)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",c.morphTexture,e);else{let p=0;for(let y=0;y<d.length;y++)p+=d[y];const m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",m),u.getUniforms().setValue(s,"morphTargetInfluences",d)}u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{const f=d===void 0?0:d.length;let g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<f;v++){const x=g[v];x[0]=v,x[1]=d[v]}g.sort(Dx);for(let v=0;v<8;v++)v<f&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(Nx);const _=h.morphAttributes.position,p=h.morphAttributes.normal;let m=0;for(let v=0;v<8;v++){const x=a[v],C=x[0],A=x[1];C!==Number.MAX_SAFE_INTEGER&&A?(_&&h.getAttribute("morphTarget"+v)!==_[C]&&h.setAttribute("morphTarget"+v,_[C]),p&&h.getAttribute("morphNormal"+v)!==p[C]&&h.setAttribute("morphNormal"+v,p[C]),i[v]=A,m+=A):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}const y=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Fx(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class cp extends je{constructor(t,e,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:Fs,h!==Fs&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fs&&(n=ts),n===void 0&&h===Cr&&(n=Us),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ne,this.minFilter=l!==void 0?l:Ne,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const hp=new je,up=new cp(1,1);up.compareFunction=Jf;const dp=new np,fp=new vg,pp=new ap,Xu=[],qu=[],Yu=new Float32Array(16),ju=new Float32Array(9),Ku=new Float32Array(4);function Fr(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Xu[i];if(r===void 0&&(r=new Float32Array(i),Xu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qa(s,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ox(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function kx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function Bx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function zx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function Hx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Ku.set(n),s.uniformMatrix2fv(this.addr,!1,Ku),Ze(e,n)}}function Gx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;ju.set(n),s.uniformMatrix3fv(this.addr,!1,ju),Ze(e,n)}}function Vx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Yu.set(n),s.uniformMatrix4fv(this.addr,!1,Yu),Ze(e,n)}}function Wx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $x(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function Xx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function qx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function Yx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function jx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function Kx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function Zx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function Jx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);const r=this.type===s.SAMPLER_2D_SHADOW?up:hp;e.setTexture2D(t||r,i)}function Qx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||fp,i)}function ty(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pp,i)}function ey(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||dp,i)}function ny(s){switch(s){case 5126:return Ox;case 35664:return kx;case 35665:return Bx;case 35666:return zx;case 35674:return Hx;case 35675:return Gx;case 35676:return Vx;case 5124:case 35670:return Wx;case 35667:case 35671:return $x;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return jx;case 36295:return Kx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}function iy(s,t){s.uniform1fv(this.addr,t)}function sy(s,t){const e=Fr(t,this.size,2);s.uniform2fv(this.addr,e)}function ry(s,t){const e=Fr(t,this.size,3);s.uniform3fv(this.addr,e)}function oy(s,t){const e=Fr(t,this.size,4);s.uniform4fv(this.addr,e)}function ay(s,t){const e=Fr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ly(s,t){const e=Fr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function cy(s,t){const e=Fr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function hy(s,t){s.uniform1iv(this.addr,t)}function uy(s,t){s.uniform2iv(this.addr,t)}function dy(s,t){s.uniform3iv(this.addr,t)}function fy(s,t){s.uniform4iv(this.addr,t)}function py(s,t){s.uniform1uiv(this.addr,t)}function my(s,t){s.uniform2uiv(this.addr,t)}function gy(s,t){s.uniform3uiv(this.addr,t)}function _y(s,t){s.uniform4uiv(this.addr,t)}function vy(s,t,e){const n=this.cache,i=t.length,r=Qa(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||hp,r[o])}function xy(s,t,e){const n=this.cache,i=t.length,r=Qa(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||fp,r[o])}function yy(s,t,e){const n=this.cache,i=t.length,r=Qa(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||pp,r[o])}function by(s,t,e){const n=this.cache,i=t.length,r=Qa(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||dp,r[o])}function My(s){switch(s){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return oy;case 35674:return ay;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return by}}class Sy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ny(e.type)}}class wy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=My(e.type)}}class Ey{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Wl=/(\w+)(\])?(\[|\.)?/g;function Zu(s,t){s.seq.push(t),s.map[t.id]=t}function Ty(s,t,e){const n=s.name,i=n.length;for(Wl.lastIndex=0;;){const r=Wl.exec(n),o=Wl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Zu(e,c===void 0?new Sy(a,s,t):new wy(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Ey(a),Zu(e,u)),e=u}}}class Aa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Ty(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Ju(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Ay=37297;let Ry=0;function Cy(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Ly(s){const t=pe.getPrimaries(pe.workingColorSpace),e=pe.getPrimaries(s);let n;switch(t===e?n="":t===Oa&&e===Fa?n="LinearDisplayP3ToLinearSRGB":t===Fa&&e===Oa&&(n="LinearSRGBToLinearDisplayP3"),s){case hn:case Za:return[n,"LinearTransferOETF"];case An:case dh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Qu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Cy(s.getShaderSource(t),o)}else return i}function Py(s,t){const e=Ly(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Iy(s,t){let e;switch(t){case S0:e="Linear";break;case w0:e="Reinhard";break;case E0:e="OptimizedCineon";break;case T0:e="ACESFilmic";break;case R0:e="AgX";break;case C0:e="Neutral";break;case A0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ny(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vr).join(`
`)}function Dy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function Uy(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fy(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function vr(s){return s!==""}function td(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ed(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(s){return s.replace(Oy,By)}const ky=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function By(s,t){let e=ie[t];if(e===void 0){const n=ky.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bc(e)}const zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(s){return s.replace(zy,Hy)}function Hy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function id(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Gy(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===zf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Zm?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function Vy(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ar:case Rr:t="ENVMAP_TYPE_CUBE";break;case Ka:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wy(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Rr&&(t="ENVMAP_MODE_REFRACTION"),t}function $y(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Hf:t="ENVMAP_BLENDING_MULTIPLY";break;case b0:t="ENVMAP_BLENDING_MIX";break;case M0:t="ENVMAP_BLENDING_ADD";break}return t}function Xy(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qy(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Gy(e),c=Vy(e),h=Wy(e),u=$y(e),d=Xy(e),f=e.isWebGL2?"":Ny(e),g=Dy(e),_=Uy(r),p=i.createProgram();let m,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(vr).join(`
`),m.length>0&&(m+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(vr).join(`
`),y.length>0&&(y+=`
`)):(m=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),y=[f,id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?ie.tonemapping_pars_fragment:"",e.toneMapping!==is?Iy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Py("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),o=Bc(o),o=td(o,e),o=ed(o,e),a=Bc(a),a=td(a,e),a=ed(a,e),o=nd(o),a=nd(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const x=v+m+o,C=v+y+a,A=Ju(i,i.VERTEX_SHADER,x),E=Ju(i,i.FRAGMENT_SHADER,C);i.attachShader(p,A),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function N($){if(s.debug.checkShaderErrors){const et=i.getProgramInfoLog(p).trim(),D=i.getShaderInfoLog(A).trim(),H=i.getShaderInfoLog(E).trim();let V=!0,z=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,A,E);else{const X=Qu(i,A,"vertex"),it=Qu(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+$.name+`
Material Type: `+$.type+`

Program Info Log: `+et+`
`+X+`
`+it)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(D===""||H==="")&&(z=!1);z&&($.diagnostics={runnable:V,programLog:et,vertexShader:{log:D,prefix:m},fragmentShader:{log:H,prefix:y}})}i.deleteShader(A),i.deleteShader(E),k=new Aa(i,p),b=Fy(i,p)}let k;this.getUniforms=function(){return k===void 0&&N(this),k};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(p,Ay)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ry++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=E,this}let Yy=0;class jy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ky(t),e.set(t,n)),n}}class Ky{constructor(t){this.id=Yy++,this.code=t,this.usedTimes=0}}function Zy(s,t,e,n,i,r,o){const a=new mh,l=new jy,c=new Set,h=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures;let g=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,$,et,D){const H=et.fog,V=D.geometry,z=b.isMeshStandardMaterial?et.environment:null,X=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),it=X&&X.mapping===Ka?X.image.height:null,ct=_[b.type];b.precision!==null&&(g=i.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const lt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,W=lt!==void 0?lt.length:0;let kt=0;V.morphAttributes.position!==void 0&&(kt=1),V.morphAttributes.normal!==void 0&&(kt=2),V.morphAttributes.color!==void 0&&(kt=3);let Z,Y,ut,_t;if(ct){const ve=mi[ct];Z=ve.vertexShader,Y=ve.fragmentShader}else Z=b.vertexShader,Y=b.fragmentShader,l.update(b),ut=l.getVertexShaderID(b),_t=l.getFragmentShaderID(b);const Ct=s.getRenderTarget(),Tt=D.isInstancedMesh===!0,q=D.isBatchedMesh===!0,I=!!b.map,P=!!b.matcap,ot=!!X,J=!!b.aoMap,xt=!!b.lightMap,st=!!b.bumpMap,wt=!!b.normalMap,mt=!!b.displacementMap,bt=!!b.emissiveMap,Xt=!!b.metalnessMap,L=!!b.roughnessMap,M=b.anisotropy>0,tt=b.clearcoat>0,rt=b.iridescence>0,vt=b.sheen>0,dt=b.transmission>0,St=M&&!!b.anisotropyMap,Nt=tt&&!!b.clearcoatMap,gt=tt&&!!b.clearcoatNormalMap,yt=tt&&!!b.clearcoatRoughnessMap,Yt=rt&&!!b.iridescenceMap,ft=rt&&!!b.iridescenceThicknessMap,Le=vt&&!!b.sheenColorMap,ne=vt&&!!b.sheenRoughnessMap,Wt=!!b.specularMap,Bt=!!b.specularColorMap,Gt=!!b.specularIntensityMap,oe=dt&&!!b.transmissionMap,Qt=dt&&!!b.thicknessMap,be=!!b.gradientMap,B=!!b.alphaMap,Pt=b.alphaTest>0,K=!!b.alphaHash,Rt=!!b.extensions;let Ut=is;b.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(Ut=s.toneMapping);const jt={isWebGL2:u,shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:Z,fragmentShader:Y,defines:b.defines,customVertexShaderID:ut,customFragmentShaderID:_t,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:q,instancing:Tt,instancingColor:Tt&&D.instanceColor!==null,instancingMorph:Tt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ct===null?s.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:hn,alphaToCoverage:!!b.alphaToCoverage,map:I,matcap:P,envMap:ot,envMapMode:ot&&X.mapping,envMapCubeUVHeight:it,aoMap:J,lightMap:xt,bumpMap:st,normalMap:wt,displacementMap:f&&mt,emissiveMap:bt,normalMapObjectSpace:wt&&b.normalMapType===$0,normalMapTangentSpace:wt&&b.normalMapType===uh,metalnessMap:Xt,roughnessMap:L,anisotropy:M,anisotropyMap:St,clearcoat:tt,clearcoatMap:Nt,clearcoatNormalMap:gt,clearcoatRoughnessMap:yt,iridescence:rt,iridescenceMap:Yt,iridescenceThicknessMap:ft,sheen:vt,sheenColorMap:Le,sheenRoughnessMap:ne,specularMap:Wt,specularColorMap:Bt,specularIntensityMap:Gt,transmission:dt,transmissionMap:oe,thicknessMap:Qt,gradientMap:be,opaque:b.transparent===!1&&b.blending===Sr&&b.alphaToCoverage===!1,alphaMap:B,alphaTest:Pt,alphaHash:K,combine:b.combine,mapUv:I&&p(b.map.channel),aoMapUv:J&&p(b.aoMap.channel),lightMapUv:xt&&p(b.lightMap.channel),bumpMapUv:st&&p(b.bumpMap.channel),normalMapUv:wt&&p(b.normalMap.channel),displacementMapUv:mt&&p(b.displacementMap.channel),emissiveMapUv:bt&&p(b.emissiveMap.channel),metalnessMapUv:Xt&&p(b.metalnessMap.channel),roughnessMapUv:L&&p(b.roughnessMap.channel),anisotropyMapUv:St&&p(b.anisotropyMap.channel),clearcoatMapUv:Nt&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:gt&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&p(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(b.sheenRoughnessMap.channel),specularMapUv:Wt&&p(b.specularMap.channel),specularColorMapUv:Bt&&p(b.specularColorMap.channel),specularIntensityMapUv:Gt&&p(b.specularIntensityMap.channel),transmissionMapUv:oe&&p(b.transmissionMap.channel),thicknessMapUv:Qt&&p(b.thicknessMap.channel),alphaMapUv:B&&p(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(wt||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(I||B),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:kt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&$.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ut,useLegacyLights:s._useLegacyLights,decodeVideoTexture:I&&b.map.isVideoTexture===!0&&pe.getTransfer(b.map.colorSpace)===Re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ii,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:Rt&&b.extensions.derivatives===!0,extensionFragDepth:Rt&&b.extensions.fragDepth===!0,extensionDrawBuffers:Rt&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:Rt&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Rt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Rt&&b.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function y(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const $ in b.defines)S.push($),S.push(b.defines[$]);return b.isRawShaderMaterial===!1&&(v(S,b),x(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.instancingMorph&&a.enable(4),S.matcap&&a.enable(5),S.envMap&&a.enable(6),S.normalMapObjectSpace&&a.enable(7),S.normalMapTangentSpace&&a.enable(8),S.clearcoat&&a.enable(9),S.iridescence&&a.enable(10),S.alphaTest&&a.enable(11),S.vertexColors&&a.enable(12),S.vertexAlphas&&a.enable(13),S.vertexUv1s&&a.enable(14),S.vertexUv2s&&a.enable(15),S.vertexUv3s&&a.enable(16),S.vertexTangents&&a.enable(17),S.anisotropy&&a.enable(18),S.alphaHash&&a.enable(19),S.batching&&a.enable(20),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),b.push(a.mask)}function C(b){const S=_[b.type];let $;if(S){const et=mi[S];$=Pg.clone(et.uniforms)}else $=b.uniforms;return $}function A(b,S){let $;for(let et=0,D=h.length;et<D;et++){const H=h[et];if(H.cacheKey===S){$=H,++$.usedTimes;break}}return $===void 0&&($=new qy(s,S,b,r),h.push($)),$}function E(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function N(b){l.remove(b)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:C,acquireProgram:A,releaseProgram:E,releaseShaderCache:N,programs:h,dispose:k}}function Jy(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Qy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function sd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function rd(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||Qy),n.length>1&&n.sort(d||sd),i.length>1&&i.sort(d||sd)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function tb(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new rd,s.set(n,[o])):i>=r.length?(o=new rd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function eb(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new Ht};break;case"SpotLight":e={position:new w,direction:new w,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new w,halfWidth:new w,halfHeight:new w};break}return s[t.id]=e,e}}}function nb(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let ib=0;function sb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function rb(s,t){const e=new eb,n=nb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new w);const r=new w,o=new Jt,a=new Jt;function l(h,u){let d=0,f=0,g=0;for(let $=0;$<9;$++)i.probe[$].set(0,0,0);let _=0,p=0,m=0,y=0,v=0,x=0,C=0,A=0,E=0,N=0,k=0;h.sort(sb);const b=u===!0?Math.PI:1;for(let $=0,et=h.length;$<et;$++){const D=h[$],H=D.color,V=D.intensity,z=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=H.r*V*b,f+=H.g*V*b,g+=H.b*V*b;else if(D.isLightProbe){for(let it=0;it<9;it++)i.probe[it].addScaledVector(D.sh.coefficients[it],V);k++}else if(D.isDirectionalLight){const it=e.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity*b),D.castShadow){const ct=D.shadow,lt=n.get(D);lt.shadowBias=ct.bias,lt.shadowNormalBias=ct.normalBias,lt.shadowRadius=ct.radius,lt.shadowMapSize=ct.mapSize,i.directionalShadow[_]=lt,i.directionalShadowMap[_]=X,i.directionalShadowMatrix[_]=D.shadow.matrix,x++}i.directional[_]=it,_++}else if(D.isSpotLight){const it=e.get(D);it.position.setFromMatrixPosition(D.matrixWorld),it.color.copy(H).multiplyScalar(V*b),it.distance=z,it.coneCos=Math.cos(D.angle),it.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),it.decay=D.decay,i.spot[m]=it;const ct=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,ct.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[m]=ct.matrix,D.castShadow){const lt=n.get(D);lt.shadowBias=ct.bias,lt.shadowNormalBias=ct.normalBias,lt.shadowRadius=ct.radius,lt.shadowMapSize=ct.mapSize,i.spotShadow[m]=lt,i.spotShadowMap[m]=X,A++}m++}else if(D.isRectAreaLight){const it=e.get(D);it.color.copy(H).multiplyScalar(V),it.halfWidth.set(D.width*.5,0,0),it.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=it,y++}else if(D.isPointLight){const it=e.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity*b),it.distance=D.distance,it.decay=D.decay,D.castShadow){const ct=D.shadow,lt=n.get(D);lt.shadowBias=ct.bias,lt.shadowNormalBias=ct.normalBias,lt.shadowRadius=ct.radius,lt.shadowMapSize=ct.mapSize,lt.shadowCameraNear=ct.camera.near,lt.shadowCameraFar=ct.camera.far,i.pointShadow[p]=lt,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=D.shadow.matrix,C++}i.point[p]=it,p++}else if(D.isHemisphereLight){const it=e.get(D);it.skyColor.copy(D.color).multiplyScalar(V*b),it.groundColor.copy(D.groundColor).multiplyScalar(V*b),i.hemi[v]=it,v++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;const S=i.hash;(S.directionalLength!==_||S.pointLength!==p||S.spotLength!==m||S.rectAreaLength!==y||S.hemiLength!==v||S.numDirectionalShadows!==x||S.numPointShadows!==C||S.numSpotShadows!==A||S.numSpotMaps!==E||S.numLightProbes!==k)&&(i.directional.length=_,i.spot.length=m,i.rectArea.length=y,i.point.length=p,i.hemi.length=v,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=A+E-N,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=k,S.directionalLength=_,S.pointLength=p,S.spotLength=m,S.rectAreaLength=y,S.hemiLength=v,S.numDirectionalShadows=x,S.numPointShadows=C,S.numSpotShadows=A,S.numSpotMaps=E,S.numLightProbes=k,i.version=ib++)}function c(h,u){let d=0,f=0,g=0,_=0,p=0;const m=u.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){const x=h[y];if(x.isDirectionalLight){const C=i.directional[d];C.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),d++}else if(x.isSpotLight){const C=i.spot[g];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),g++}else if(x.isRectAreaLight){const C=i.rectArea[_];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(m),a.identity(),o.copy(x.matrixWorld),o.premultiply(m),a.extractRotation(o),C.halfWidth.set(x.width*.5,0,0),C.halfHeight.set(0,x.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){const C=i.point[f];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const C=i.hemi[p];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:i}}function od(s,t){const e=new rb(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ob(s,t){let e=new WeakMap;function n(r,o=0){const a=e.get(r);let l;return a===void 0?(l=new od(s,t),e.set(r,[l])):o>=a.length?(l=new od(s,t),a.push(l)):l=a[o],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class ab extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lb extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hb=`uniform sampler2D shadow_pass;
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
}`;function ub(s,t,e){let n=new _h;const i=new Mt,r=new Mt,o=new Ee,a=new ab({depthPacking:W0}),l=new lb,c={},h=e.maxTextureSize,u={[xi]:cn,[cn]:xi,[ii]:ii},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:cb,fragmentShader:hb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new $e;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ft(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zf;let m=this.type;this.render=function(A,E,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const k=s.getRenderTarget(),b=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),$=s.state;$.setBlending(ns),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const et=m!==Ci&&this.type===Ci,D=m===Ci&&this.type!==Ci;for(let H=0,V=A.length;H<V;H++){const z=A[H],X=z.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const it=X.getFrameExtents();if(i.multiply(it),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/it.x),i.x=r.x*it.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/it.y),i.y=r.y*it.y,X.mapSize.y=r.y)),X.map===null||et===!0||D===!0){const lt=this.type!==Ci?{minFilter:Ne,magFilter:Ne}:{};X.map!==null&&X.map.dispose(),X.map=new Pi(i.x,i.y,lt),X.map.texture.name=z.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const ct=X.getViewportCount();for(let lt=0;lt<ct;lt++){const W=X.getViewport(lt);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),$.viewport(o),X.updateMatrices(z,lt),n=X.getFrustum(),x(E,N,X.camera,z,this.type)}X.isPointLightShadow!==!0&&this.type===Ci&&y(X,N),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(k,b,S)};function y(A,E){const N=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Pi(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(E,null,N,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(E,null,N,f,_,null)}function v(A,E,N,k){let b=null;const S=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)b=S;else if(b=N.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const $=b.uuid,et=E.uuid;let D=c[$];D===void 0&&(D={},c[$]=D);let H=D[et];H===void 0&&(H=b.clone(),D[et]=H,E.addEventListener("dispose",C)),b=H}if(b.visible=E.visible,b.wireframe=E.wireframe,k===Ci?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const $=s.properties.get(b);$.light=N}return b}function x(A,E,N,k,b){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Ci)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);const et=t.update(A),D=A.material;if(Array.isArray(D)){const H=et.groups;for(let V=0,z=H.length;V<z;V++){const X=H[V],it=D[X.materialIndex];if(it&&it.visible){const ct=v(A,it,k,b);A.onBeforeShadow(s,A,E,N,et,ct,X),s.renderBufferDirect(N,null,et,ct,A,X),A.onAfterShadow(s,A,E,N,et,ct,X)}}}else if(D.visible){const H=v(A,D,k,b);A.onBeforeShadow(s,A,E,N,et,H,null),s.renderBufferDirect(N,null,et,H,A,null),A.onAfterShadow(s,A,E,N,et,H,null)}}const $=A.children;for(let et=0,D=$.length;et<D;et++)x($[et],E,N,k,b)}function C(A){A.target.removeEventListener("dispose",C);for(const N in c){const k=c[N],b=A.target.uuid;b in k&&(k[b].dispose(),delete k[b])}}}function db(s,t,e){const n=e.isWebGL2;function i(){let B=!1;const Pt=new Ee;let K=null;const Rt=new Ee(0,0,0,0);return{setMask:function(Ut){K!==Ut&&!B&&(s.colorMask(Ut,Ut,Ut,Ut),K=Ut)},setLocked:function(Ut){B=Ut},setClear:function(Ut,jt,ve,ze,pn){pn===!0&&(Ut*=ze,jt*=ze,ve*=ze),Pt.set(Ut,jt,ve,ze),Rt.equals(Pt)===!1&&(s.clearColor(Ut,jt,ve,ze),Rt.copy(Pt))},reset:function(){B=!1,K=null,Rt.set(-1,0,0,0)}}}function r(){let B=!1,Pt=null,K=null,Rt=null;return{setTest:function(Ut){Ut?Tt(s.DEPTH_TEST):q(s.DEPTH_TEST)},setMask:function(Ut){Pt!==Ut&&!B&&(s.depthMask(Ut),Pt=Ut)},setFunc:function(Ut){if(K!==Ut){switch(Ut){case p0:s.depthFunc(s.NEVER);break;case m0:s.depthFunc(s.ALWAYS);break;case g0:s.depthFunc(s.LESS);break;case Ia:s.depthFunc(s.LEQUAL);break;case _0:s.depthFunc(s.EQUAL);break;case v0:s.depthFunc(s.GEQUAL);break;case x0:s.depthFunc(s.GREATER);break;case y0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=Ut}},setLocked:function(Ut){B=Ut},setClear:function(Ut){Rt!==Ut&&(s.clearDepth(Ut),Rt=Ut)},reset:function(){B=!1,Pt=null,K=null,Rt=null}}}function o(){let B=!1,Pt=null,K=null,Rt=null,Ut=null,jt=null,ve=null,ze=null,pn=null;return{setTest:function(Me){B||(Me?Tt(s.STENCIL_TEST):q(s.STENCIL_TEST))},setMask:function(Me){Pt!==Me&&!B&&(s.stencilMask(Me),Pt=Me)},setFunc:function(Me,Je,On){(K!==Me||Rt!==Je||Ut!==On)&&(s.stencilFunc(Me,Je,On),K=Me,Rt=Je,Ut=On)},setOp:function(Me,Je,On){(jt!==Me||ve!==Je||ze!==On)&&(s.stencilOp(Me,Je,On),jt=Me,ve=Je,ze=On)},setLocked:function(Me){B=Me},setClear:function(Me){pn!==Me&&(s.clearStencil(Me),pn=Me)},reset:function(){B=!1,Pt=null,K=null,Rt=null,Ut=null,jt=null,ve=null,ze=null,pn=null}}}const a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap;let d={},f={},g=new WeakMap,_=[],p=null,m=!1,y=null,v=null,x=null,C=null,A=null,E=null,N=null,k=new Ht(0,0,0),b=0,S=!1,$=null,et=null,D=null,H=null,V=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,it=0;const ct=s.getParameter(s.VERSION);ct.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(ct)[1]),X=it>=1):ct.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),X=it>=2);let lt=null,W={};const kt=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),Y=new Ee().fromArray(kt),ut=new Ee().fromArray(Z);function _t(B,Pt,K,Rt){const Ut=new Uint8Array(4),jt=s.createTexture();s.bindTexture(B,jt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ve=0;ve<K;ve++)n&&(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)?s.texImage3D(Pt,0,s.RGBA,1,1,Rt,0,s.RGBA,s.UNSIGNED_BYTE,Ut):s.texImage2D(Pt+ve,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ut);return jt}const Ct={};Ct[s.TEXTURE_2D]=_t(s.TEXTURE_2D,s.TEXTURE_2D,1),Ct[s.TEXTURE_CUBE_MAP]=_t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ct[s.TEXTURE_2D_ARRAY]=_t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ct[s.TEXTURE_3D]=_t(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Tt(s.DEPTH_TEST),l.setFunc(Ia),mt(!1),bt(Hh),Tt(s.CULL_FACE),st(ns);function Tt(B){d[B]!==!0&&(s.enable(B),d[B]=!0)}function q(B){d[B]!==!1&&(s.disable(B),d[B]=!1)}function I(B,Pt){return f[B]!==Pt?(s.bindFramebuffer(B,Pt),f[B]=Pt,n&&(B===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Pt),B===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Pt)),!0):!1}function P(B,Pt){let K=_,Rt=!1;if(B){K=g.get(Pt),K===void 0&&(K=[],g.set(Pt,K));const Ut=B.textures;if(K.length!==Ut.length||K[0]!==s.COLOR_ATTACHMENT0){for(let jt=0,ve=Ut.length;jt<ve;jt++)K[jt]=s.COLOR_ATTACHMENT0+jt;K.length=Ut.length,Rt=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,Rt=!0);if(Rt)if(e.isWebGL2)s.drawBuffers(K);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(K);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ot(B){return p!==B?(s.useProgram(B),p=B,!0):!1}const J={[Cs]:s.FUNC_ADD,[Qm]:s.FUNC_SUBTRACT,[t0]:s.FUNC_REVERSE_SUBTRACT};if(n)J[Wh]=s.MIN,J[$h]=s.MAX;else{const B=t.get("EXT_blend_minmax");B!==null&&(J[Wh]=B.MIN_EXT,J[$h]=B.MAX_EXT)}const xt={[e0]:s.ZERO,[n0]:s.ONE,[i0]:s.SRC_COLOR,[Lc]:s.SRC_ALPHA,[c0]:s.SRC_ALPHA_SATURATE,[a0]:s.DST_COLOR,[r0]:s.DST_ALPHA,[s0]:s.ONE_MINUS_SRC_COLOR,[Pc]:s.ONE_MINUS_SRC_ALPHA,[l0]:s.ONE_MINUS_DST_COLOR,[o0]:s.ONE_MINUS_DST_ALPHA,[h0]:s.CONSTANT_COLOR,[u0]:s.ONE_MINUS_CONSTANT_COLOR,[d0]:s.CONSTANT_ALPHA,[f0]:s.ONE_MINUS_CONSTANT_ALPHA};function st(B,Pt,K,Rt,Ut,jt,ve,ze,pn,Me){if(B===ns){m===!0&&(q(s.BLEND),m=!1);return}if(m===!1&&(Tt(s.BLEND),m=!0),B!==Jm){if(B!==y||Me!==S){if((v!==Cs||A!==Cs)&&(s.blendEquation(s.FUNC_ADD),v=Cs,A=Cs),Me)switch(B){case Sr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cc:s.blendFunc(s.ONE,s.ONE);break;case Gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Sr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,C=null,E=null,N=null,k.set(0,0,0),b=0,y=B,S=Me}return}Ut=Ut||Pt,jt=jt||K,ve=ve||Rt,(Pt!==v||Ut!==A)&&(s.blendEquationSeparate(J[Pt],J[Ut]),v=Pt,A=Ut),(K!==x||Rt!==C||jt!==E||ve!==N)&&(s.blendFuncSeparate(xt[K],xt[Rt],xt[jt],xt[ve]),x=K,C=Rt,E=jt,N=ve),(ze.equals(k)===!1||pn!==b)&&(s.blendColor(ze.r,ze.g,ze.b,pn),k.copy(ze),b=pn),y=B,S=!1}function wt(B,Pt){B.side===ii?q(s.CULL_FACE):Tt(s.CULL_FACE);let K=B.side===cn;Pt&&(K=!K),mt(K),B.blending===Sr&&B.transparent===!1?st(ns):st(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),a.setMask(B.colorWrite);const Rt=B.stencilWrite;c.setTest(Rt),Rt&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),L(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Tt(s.SAMPLE_ALPHA_TO_COVERAGE):q(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(B){$!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),$=B)}function bt(B){B!==jm?(Tt(s.CULL_FACE),B!==et&&(B===Hh?s.cullFace(s.BACK):B===Km?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):q(s.CULL_FACE),et=B}function Xt(B){B!==D&&(X&&s.lineWidth(B),D=B)}function L(B,Pt,K){B?(Tt(s.POLYGON_OFFSET_FILL),(H!==Pt||V!==K)&&(s.polygonOffset(Pt,K),H=Pt,V=K)):q(s.POLYGON_OFFSET_FILL)}function M(B){B?Tt(s.SCISSOR_TEST):q(s.SCISSOR_TEST)}function tt(B){B===void 0&&(B=s.TEXTURE0+z-1),lt!==B&&(s.activeTexture(B),lt=B)}function rt(B,Pt,K){K===void 0&&(lt===null?K=s.TEXTURE0+z-1:K=lt);let Rt=W[K];Rt===void 0&&(Rt={type:void 0,texture:void 0},W[K]=Rt),(Rt.type!==B||Rt.texture!==Pt)&&(lt!==K&&(s.activeTexture(K),lt=K),s.bindTexture(B,Pt||Ct[B]),Rt.type=B,Rt.texture=Pt)}function vt(){const B=W[lt];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function dt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Wt(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Bt(B){Y.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Y.copy(B))}function Gt(B){ut.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),ut.copy(B))}function oe(B,Pt){let K=u.get(Pt);K===void 0&&(K=new WeakMap,u.set(Pt,K));let Rt=K.get(B);Rt===void 0&&(Rt=s.getUniformBlockIndex(Pt,B.name),K.set(B,Rt))}function Qt(B,Pt){const Rt=u.get(Pt).get(B);h.get(Pt)!==Rt&&(s.uniformBlockBinding(Pt,Rt,B.__bindingPointIndex),h.set(Pt,Rt))}function be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},lt=null,W={},f={},g=new WeakMap,_=[],p=null,m=!1,y=null,v=null,x=null,C=null,A=null,E=null,N=null,k=new Ht(0,0,0),b=0,S=!1,$=null,et=null,D=null,H=null,V=null,Y.set(0,0,s.canvas.width,s.canvas.height),ut.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Tt,disable:q,bindFramebuffer:I,drawBuffers:P,useProgram:ot,setBlending:st,setMaterial:wt,setFlipSided:mt,setCullFace:bt,setLineWidth:Xt,setPolygonOffset:L,setScissorTest:M,activeTexture:tt,bindTexture:rt,unbindTexture:vt,compressedTexImage2D:dt,compressedTexImage3D:St,texImage2D:ne,texImage3D:Wt,updateUBOMapping:oe,uniformBlockBinding:Qt,texStorage2D:ft,texStorage3D:Le,texSubImage2D:Nt,texSubImage3D:gt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Yt,scissor:Bt,viewport:Gt,reset:be}}function fb(s,t,e,n,i,r,o){const a=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Mt,u=new WeakMap;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,M){return g?new OffscreenCanvas(L,M):yo("canvas")}function p(L,M,tt,rt){let vt=1;const dt=Xt(L);if((dt.width>rt||dt.height>rt)&&(vt=rt/Math.max(dt.width,dt.height)),vt<1||M===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const St=M?Ba:Math.floor,Nt=St(vt*dt.width),gt=St(vt*dt.height);d===void 0&&(d=_(Nt,gt));const yt=tt?_(Nt,gt):d;return yt.width=Nt,yt.height=gt,yt.getContext("2d").drawImage(L,0,0,Nt,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Nt+"x"+gt+")."),yt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),L;return L}function m(L){const M=Xt(L);return kc(M.width)&&kc(M.height)}function y(L){return a?!1:L.wrapS!==jn||L.wrapT!==jn||L.minFilter!==Ne&&L.minFilter!==on}function v(L,M){return L.generateMipmaps&&M&&L.minFilter!==Ne&&L.minFilter!==on}function x(L){s.generateMipmap(L)}function C(L,M,tt,rt,vt=!1){if(a===!1)return M;if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let dt=M;if(M===s.RED&&(tt===s.FLOAT&&(dt=s.R32F),tt===s.HALF_FLOAT&&(dt=s.R16F),tt===s.UNSIGNED_BYTE&&(dt=s.R8)),M===s.RED_INTEGER&&(tt===s.UNSIGNED_BYTE&&(dt=s.R8UI),tt===s.UNSIGNED_SHORT&&(dt=s.R16UI),tt===s.UNSIGNED_INT&&(dt=s.R32UI),tt===s.BYTE&&(dt=s.R8I),tt===s.SHORT&&(dt=s.R16I),tt===s.INT&&(dt=s.R32I)),M===s.RG&&(tt===s.FLOAT&&(dt=s.RG32F),tt===s.HALF_FLOAT&&(dt=s.RG16F),tt===s.UNSIGNED_BYTE&&(dt=s.RG8)),M===s.RG_INTEGER&&(tt===s.UNSIGNED_BYTE&&(dt=s.RG8UI),tt===s.UNSIGNED_SHORT&&(dt=s.RG16UI),tt===s.UNSIGNED_INT&&(dt=s.RG32UI),tt===s.BYTE&&(dt=s.RG8I),tt===s.SHORT&&(dt=s.RG16I),tt===s.INT&&(dt=s.RG32I)),M===s.RGBA){const St=vt?Ua:pe.getTransfer(rt);tt===s.FLOAT&&(dt=s.RGBA32F),tt===s.HALF_FLOAT&&(dt=s.RGBA16F),tt===s.UNSIGNED_BYTE&&(dt=St===Re?s.SRGB8_ALPHA8:s.RGBA8),tt===s.UNSIGNED_SHORT_4_4_4_4&&(dt=s.RGBA4),tt===s.UNSIGNED_SHORT_5_5_5_1&&(dt=s.RGB5_A1)}return(dt===s.R16F||dt===s.R32F||dt===s.RG16F||dt===s.RG32F||dt===s.RGBA16F||dt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function A(L,M,tt){return v(L,tt)===!0||L.isFramebufferTexture&&L.minFilter!==Ne&&L.minFilter!==on?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function E(L){return L===Ne||L===Dc||L===pr?s.NEAREST:s.LINEAR}function N(L){const M=L.target;M.removeEventListener("dispose",N),b(M),M.isVideoTexture&&u.delete(M)}function k(L){const M=L.target;M.removeEventListener("dispose",k),$(M)}function b(L){const M=n.get(L);if(M.__webglInit===void 0)return;const tt=L.source,rt=f.get(tt);if(rt){const vt=rt[M.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&S(L),Object.keys(rt).length===0&&f.delete(tt)}n.remove(L)}function S(L){const M=n.get(L);s.deleteTexture(M.__webglTexture);const tt=L.source,rt=f.get(tt);delete rt[M.__cacheKey],o.memory.textures--}function $(L){const M=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(M.__webglFramebuffer[rt]))for(let vt=0;vt<M.__webglFramebuffer[rt].length;vt++)s.deleteFramebuffer(M.__webglFramebuffer[rt][vt]);else s.deleteFramebuffer(M.__webglFramebuffer[rt]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[rt])}else{if(Array.isArray(M.__webglFramebuffer))for(let rt=0;rt<M.__webglFramebuffer.length;rt++)s.deleteFramebuffer(M.__webglFramebuffer[rt]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let rt=0;rt<M.__webglColorRenderbuffer.length;rt++)M.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[rt]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const tt=L.textures;for(let rt=0,vt=tt.length;rt<vt;rt++){const dt=n.get(tt[rt]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(tt[rt])}n.remove(L)}let et=0;function D(){et=0}function H(){const L=et;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),et+=1,L}function V(L){const M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function z(L,M){const tt=n.get(L);if(L.isVideoTexture&&mt(L),L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){const rt=L.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(tt,L,M);return}}e.bindTexture(s.TEXTURE_2D,tt.__webglTexture,s.TEXTURE0+M)}function X(L,M){const tt=n.get(L);if(L.version>0&&tt.__version!==L.version){ut(tt,L,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,tt.__webglTexture,s.TEXTURE0+M)}function it(L,M){const tt=n.get(L);if(L.version>0&&tt.__version!==L.version){ut(tt,L,M);return}e.bindTexture(s.TEXTURE_3D,tt.__webglTexture,s.TEXTURE0+M)}function ct(L,M){const tt=n.get(L);if(L.version>0&&tt.__version!==L.version){_t(tt,L,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture,s.TEXTURE0+M)}const lt={[ks]:s.REPEAT,[jn]:s.CLAMP_TO_EDGE,[Na]:s.MIRRORED_REPEAT},W={[Ne]:s.NEAREST,[Dc]:s.NEAREST_MIPMAP_NEAREST,[pr]:s.NEAREST_MIPMAP_LINEAR,[on]:s.LINEAR,[Ta]:s.LINEAR_MIPMAP_NEAREST,[_i]:s.LINEAR_MIPMAP_LINEAR},kt={[X0]:s.NEVER,[J0]:s.ALWAYS,[q0]:s.LESS,[Jf]:s.LEQUAL,[Y0]:s.EQUAL,[Z0]:s.GEQUAL,[j0]:s.GREATER,[K0]:s.NOTEQUAL};function Z(L,M,tt){if(M.type===si&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===on||M.magFilter===Ta||M.magFilter===pr||M.magFilter===_i||M.minFilter===on||M.minFilter===Ta||M.minFilter===pr||M.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),tt?(s.texParameteri(L,s.TEXTURE_WRAP_S,lt[M.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,lt[M.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,lt[M.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,W[M.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,W[M.minFilter])):(s.texParameteri(L,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(L,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(M.wrapS!==jn||M.wrapT!==jn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(L,s.TEXTURE_MAG_FILTER,E(M.magFilter)),s.texParameteri(L,s.TEXTURE_MIN_FILTER,E(M.minFilter)),M.minFilter!==Ne&&M.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,kt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ne||M.minFilter!==pr&&M.minFilter!==_i||M.type===si&&t.has("OES_texture_float_linear")===!1||a===!1&&M.type===vo&&t.has("OES_texture_half_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const rt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Y(L,M){let tt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",N));const rt=M.source;let vt=f.get(rt);vt===void 0&&(vt={},f.set(rt,vt));const dt=V(M);if(dt!==L.__cacheKey){vt[dt]===void 0&&(vt[dt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),vt[dt].usedTimes++;const St=vt[L.__cacheKey];St!==void 0&&(vt[L.__cacheKey].usedTimes--,St.usedTimes===0&&S(M)),L.__cacheKey=dt,L.__webglTexture=vt[dt].texture}return tt}function ut(L,M,tt){let rt=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(rt=s.TEXTURE_3D);const vt=Y(L,M),dt=M.source;e.bindTexture(rt,L.__webglTexture,s.TEXTURE0+tt);const St=n.get(dt);if(dt.version!==St.__version||vt===!0){e.activeTexture(s.TEXTURE0+tt);const Nt=pe.getPrimaries(pe.workingColorSpace),gt=M.colorSpace===Qi?null:pe.getPrimaries(M.colorSpace),yt=M.colorSpace===Qi||Nt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Yt=y(M)&&m(M.image)===!1;let ft=p(M.image,Yt,!1,i.maxTextureSize);ft=bt(M,ft);const Le=m(ft)||a,ne=r.convert(M.format,M.colorSpace);let Wt=r.convert(M.type),Bt=C(M.internalFormat,ne,Wt,M.colorSpace,M.isVideoTexture);Z(rt,M,Le);let Gt;const oe=M.mipmaps,Qt=a&&M.isVideoTexture!==!0&&Bt!==Kf,be=St.__version===void 0||vt===!0,B=dt.dataReady,Pt=A(M,ft,Le);if(M.isDepthTexture)Bt=s.DEPTH_COMPONENT,a?M.type===si?Bt=s.DEPTH_COMPONENT32F:M.type===ts?Bt=s.DEPTH_COMPONENT24:M.type===Us?Bt=s.DEPTH24_STENCIL8:Bt=s.DEPTH_COMPONENT16:M.type===si&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Fs&&Bt===s.DEPTH_COMPONENT&&M.type!==ch&&M.type!==ts&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=ts,Wt=r.convert(M.type)),M.format===Cr&&Bt===s.DEPTH_COMPONENT&&(Bt=s.DEPTH_STENCIL,M.type!==Us&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Us,Wt=r.convert(M.type))),be&&(Qt?e.texStorage2D(s.TEXTURE_2D,1,Bt,ft.width,ft.height):e.texImage2D(s.TEXTURE_2D,0,Bt,ft.width,ft.height,0,ne,Wt,null));else if(M.isDataTexture)if(oe.length>0&&Le){Qt&&be&&e.texStorage2D(s.TEXTURE_2D,Pt,Bt,oe[0].width,oe[0].height);for(let K=0,Rt=oe.length;K<Rt;K++)Gt=oe[K],Qt?B&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Gt.width,Gt.height,ne,Wt,Gt.data):e.texImage2D(s.TEXTURE_2D,K,Bt,Gt.width,Gt.height,0,ne,Wt,Gt.data);M.generateMipmaps=!1}else Qt?(be&&e.texStorage2D(s.TEXTURE_2D,Pt,Bt,ft.width,ft.height),B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft.width,ft.height,ne,Wt,ft.data)):e.texImage2D(s.TEXTURE_2D,0,Bt,ft.width,ft.height,0,ne,Wt,ft.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Qt&&be&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,Bt,oe[0].width,oe[0].height,ft.depth);for(let K=0,Rt=oe.length;K<Rt;K++)Gt=oe[K],M.format!==Dn?ne!==null?Qt?B&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Gt.width,Gt.height,ft.depth,ne,Gt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Bt,Gt.width,Gt.height,ft.depth,0,Gt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Gt.width,Gt.height,ft.depth,ne,Wt,Gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Bt,Gt.width,Gt.height,ft.depth,0,ne,Wt,Gt.data)}else{Qt&&be&&e.texStorage2D(s.TEXTURE_2D,Pt,Bt,oe[0].width,oe[0].height);for(let K=0,Rt=oe.length;K<Rt;K++)Gt=oe[K],M.format!==Dn?ne!==null?Qt?B&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Gt.width,Gt.height,ne,Gt.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Bt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?B&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Gt.width,Gt.height,ne,Wt,Gt.data):e.texImage2D(s.TEXTURE_2D,K,Bt,Gt.width,Gt.height,0,ne,Wt,Gt.data)}else if(M.isDataArrayTexture)Qt?(be&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,Bt,ft.width,ft.height,ft.depth),B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,ne,Wt,ft.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,ft.width,ft.height,ft.depth,0,ne,Wt,ft.data);else if(M.isData3DTexture)Qt?(be&&e.texStorage3D(s.TEXTURE_3D,Pt,Bt,ft.width,ft.height,ft.depth),B&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,ne,Wt,ft.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,ft.width,ft.height,ft.depth,0,ne,Wt,ft.data);else if(M.isFramebufferTexture){if(be)if(Qt)e.texStorage2D(s.TEXTURE_2D,Pt,Bt,ft.width,ft.height);else{let K=ft.width,Rt=ft.height;for(let Ut=0;Ut<Pt;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,Bt,K,Rt,0,ne,Wt,null),K>>=1,Rt>>=1}}else if(oe.length>0&&Le){if(Qt&&be){const K=Xt(oe[0]);e.texStorage2D(s.TEXTURE_2D,Pt,Bt,K.width,K.height)}for(let K=0,Rt=oe.length;K<Rt;K++)Gt=oe[K],Qt?B&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,ne,Wt,Gt):e.texImage2D(s.TEXTURE_2D,K,Bt,ne,Wt,Gt);M.generateMipmaps=!1}else if(Qt){if(be){const K=Xt(ft);e.texStorage2D(s.TEXTURE_2D,Pt,Bt,K.width,K.height)}B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ne,Wt,ft)}else e.texImage2D(s.TEXTURE_2D,0,Bt,ne,Wt,ft);v(M,Le)&&x(rt),St.__version=dt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function _t(L,M,tt){if(M.image.length!==6)return;const rt=Y(L,M),vt=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+tt);const dt=n.get(vt);if(vt.version!==dt.__version||rt===!0){e.activeTexture(s.TEXTURE0+tt);const St=pe.getPrimaries(pe.workingColorSpace),Nt=M.colorSpace===Qi?null:pe.getPrimaries(M.colorSpace),gt=M.colorSpace===Qi||St===Nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const yt=M.isCompressedTexture||M.image[0].isCompressedTexture,Yt=M.image[0]&&M.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!yt&&!Yt?ft[K]=p(M.image[K],!1,!0,i.maxCubemapSize):ft[K]=Yt?M.image[K].image:M.image[K],ft[K]=bt(M,ft[K]);const Le=ft[0],ne=m(Le)||a,Wt=r.convert(M.format,M.colorSpace),Bt=r.convert(M.type),Gt=C(M.internalFormat,Wt,Bt,M.colorSpace),oe=a&&M.isVideoTexture!==!0,Qt=dt.__version===void 0||rt===!0,be=vt.dataReady;let B=A(M,Le,ne);Z(s.TEXTURE_CUBE_MAP,M,ne);let Pt;if(yt){oe&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,B,Gt,Le.width,Le.height);for(let K=0;K<6;K++){Pt=ft[K].mipmaps;for(let Rt=0;Rt<Pt.length;Rt++){const Ut=Pt[Rt];M.format!==Dn?Wt!==null?oe?be&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt,0,0,Ut.width,Ut.height,Wt,Ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt,Gt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?be&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt,0,0,Ut.width,Ut.height,Wt,Bt,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt,Gt,Ut.width,Ut.height,0,Wt,Bt,Ut.data)}}}else{if(Pt=M.mipmaps,oe&&Qt){Pt.length>0&&B++;const K=Xt(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,B,Gt,K.width,K.height)}for(let K=0;K<6;K++)if(Yt){oe?be&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,Wt,Bt,ft[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,ft[K].width,ft[K].height,0,Wt,Bt,ft[K].data);for(let Rt=0;Rt<Pt.length;Rt++){const jt=Pt[Rt].image[K].image;oe?be&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt+1,0,0,jt.width,jt.height,Wt,Bt,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt+1,Gt,jt.width,jt.height,0,Wt,Bt,jt.data)}}else{oe?be&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Wt,Bt,ft[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,Wt,Bt,ft[K]);for(let Rt=0;Rt<Pt.length;Rt++){const Ut=Pt[Rt];oe?be&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt+1,0,0,Wt,Bt,Ut.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt+1,Gt,Wt,Bt,Ut.image[K])}}}v(M,ne)&&x(s.TEXTURE_CUBE_MAP),dt.__version=vt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Ct(L,M,tt,rt,vt,dt){const St=r.convert(tt.format,tt.colorSpace),Nt=r.convert(tt.type),gt=C(tt.internalFormat,St,Nt,tt.colorSpace);if(!n.get(M).__hasExternalTextures){const Yt=Math.max(1,M.width>>dt),ft=Math.max(1,M.height>>dt);vt===s.TEXTURE_3D||vt===s.TEXTURE_2D_ARRAY?e.texImage3D(vt,dt,gt,Yt,ft,M.depth,0,St,Nt,null):e.texImage2D(vt,dt,gt,Yt,ft,0,St,Nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),wt(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,vt,n.get(tt).__webglTexture,0,st(M)):(vt===s.TEXTURE_2D||vt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,vt,n.get(tt).__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Tt(L,M,tt){if(s.bindRenderbuffer(s.RENDERBUFFER,L),M.depthBuffer&&!M.stencilBuffer){let rt=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(tt||wt(M)){const vt=M.depthTexture;vt&&vt.isDepthTexture&&(vt.type===si?rt=s.DEPTH_COMPONENT32F:vt.type===ts&&(rt=s.DEPTH_COMPONENT24));const dt=st(M);wt(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,rt,M.width,M.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,rt,M.width,M.height)}else s.renderbufferStorage(s.RENDERBUFFER,rt,M.width,M.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,L)}else if(M.depthBuffer&&M.stencilBuffer){const rt=st(M);tt&&wt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,s.DEPTH24_STENCIL8,M.width,M.height):wt(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,s.DEPTH24_STENCIL8,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,L)}else{const rt=M.textures;for(let vt=0;vt<rt.length;vt++){const dt=rt[vt],St=r.convert(dt.format,dt.colorSpace),Nt=r.convert(dt.type),gt=C(dt.internalFormat,St,Nt,dt.colorSpace),yt=st(M);tt&&wt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,gt,M.width,M.height):wt(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,gt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,gt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function q(L,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);const rt=n.get(M.depthTexture).__webglTexture,vt=st(M);if(M.depthTexture.format===Fs)wt(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,vt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(M.depthTexture.format===Cr)wt(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,vt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function I(L){const M=n.get(L),tt=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");q(M.__webglFramebuffer,L)}else if(tt){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]=s.createRenderbuffer(),Tt(M.__webglDepthbuffer[rt],L,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=s.createRenderbuffer(),Tt(M.__webglDepthbuffer,L,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function P(L,M,tt){const rt=n.get(L);M!==void 0&&Ct(rt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),tt!==void 0&&I(L)}function ot(L){const M=L.texture,tt=n.get(L),rt=n.get(M);L.addEventListener("dispose",k);const vt=L.textures,dt=L.isWebGLCubeRenderTarget===!0,St=vt.length>1,Nt=m(L)||a;if(St||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=M.version,o.memory.textures++),dt){tt.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(a&&M.mipmaps&&M.mipmaps.length>0){tt.__webglFramebuffer[gt]=[];for(let yt=0;yt<M.mipmaps.length;yt++)tt.__webglFramebuffer[gt][yt]=s.createFramebuffer()}else tt.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){tt.__webglFramebuffer=[];for(let gt=0;gt<M.mipmaps.length;gt++)tt.__webglFramebuffer[gt]=s.createFramebuffer()}else tt.__webglFramebuffer=s.createFramebuffer();if(St)if(i.drawBuffers)for(let gt=0,yt=vt.length;gt<yt;gt++){const Yt=n.get(vt[gt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&wt(L)===!1){tt.__webglMultisampledFramebuffer=s.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let gt=0;gt<vt.length;gt++){const yt=vt[gt];tt.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,tt.__webglColorRenderbuffer[gt]);const Yt=r.convert(yt.format,yt.colorSpace),ft=r.convert(yt.type),Le=C(yt.internalFormat,Yt,ft,yt.colorSpace,L.isXRRenderTarget===!0),ne=st(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,Le,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,tt.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(tt.__webglDepthRenderbuffer=s.createRenderbuffer(),Tt(tt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),Z(s.TEXTURE_CUBE_MAP,M,Nt);for(let gt=0;gt<6;gt++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let yt=0;yt<M.mipmaps.length;yt++)Ct(tt.__webglFramebuffer[gt][yt],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt);else Ct(tt.__webglFramebuffer[gt],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);v(M,Nt)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let gt=0,yt=vt.length;gt<yt;gt++){const Yt=vt[gt],ft=n.get(Yt);e.bindTexture(s.TEXTURE_2D,ft.__webglTexture),Z(s.TEXTURE_2D,Yt,Nt),Ct(tt.__webglFramebuffer,L,Yt,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),v(Yt,Nt)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?gt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(gt,rt.__webglTexture),Z(gt,M,Nt),a&&M.mipmaps&&M.mipmaps.length>0)for(let yt=0;yt<M.mipmaps.length;yt++)Ct(tt.__webglFramebuffer[yt],L,M,s.COLOR_ATTACHMENT0,gt,yt);else Ct(tt.__webglFramebuffer,L,M,s.COLOR_ATTACHMENT0,gt,0);v(M,Nt)&&x(gt),e.unbindTexture()}L.depthBuffer&&I(L)}function J(L){const M=m(L)||a,tt=L.textures;for(let rt=0,vt=tt.length;rt<vt;rt++){const dt=tt[rt];if(v(dt,M)){const St=L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Nt=n.get(dt).__webglTexture;e.bindTexture(St,Nt),x(St),e.unbindTexture()}}}function xt(L){if(a&&L.samples>0&&wt(L)===!1){const M=L.textures,tt=L.width,rt=L.height;let vt=s.COLOR_BUFFER_BIT;const dt=[],St=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Nt=n.get(L),gt=M.length>1;if(gt)for(let yt=0;yt<M.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let yt=0;yt<M.length;yt++){dt.push(s.COLOR_ATTACHMENT0+yt),L.depthBuffer&&dt.push(St);const Yt=Nt.__ignoreDepthValues!==void 0?Nt.__ignoreDepthValues:!1;if(Yt===!1&&(L.depthBuffer&&(vt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&(vt|=s.STENCIL_BUFFER_BIT)),gt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[yt]),Yt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[St]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[St])),gt){const ft=n.get(M[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ft,0)}s.blitFramebuffer(0,0,tt,rt,0,0,tt,rt,vt,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let yt=0;yt<M.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[yt]);const Yt=n.get(M[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}}function st(L){return Math.min(i.maxSamples,L.samples)}function wt(L){const M=n.get(L);return a&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function mt(L){const M=o.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function bt(L,M){const tt=L.colorSpace,rt=L.format,vt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Oc||tt!==hn&&tt!==Qi&&(pe.getTransfer(tt)===Re?a===!1?t.has("EXT_sRGB")===!0&&rt===Dn?(L.format=Oc,L.minFilter=on,L.generateMipmaps=!1):M=ep.sRGBToLinear(M):(rt!==Dn||vt!==ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),M}function Xt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=H,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=X,this.setTexture3D=it,this.setTextureCube=ct,this.rebindTextures=P,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=I,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=wt}function pb(s,t,e){const n=e.isWebGL2;function i(r,o=Qi){let a;const l=pe.getTransfer(o);if(r===ss)return s.UNSIGNED_BYTE;if(r===Wf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===$f)return s.UNSIGNED_SHORT_5_5_5_1;if(r===P0)return s.BYTE;if(r===I0)return s.SHORT;if(r===ch)return s.UNSIGNED_SHORT;if(r===Vf)return s.INT;if(r===ts)return s.UNSIGNED_INT;if(r===si)return s.FLOAT;if(r===vo)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===N0)return s.ALPHA;if(r===Dn)return s.RGBA;if(r===D0)return s.LUMINANCE;if(r===U0)return s.LUMINANCE_ALPHA;if(r===Fs)return s.DEPTH_COMPONENT;if(r===Cr)return s.DEPTH_STENCIL;if(r===Oc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Xf)return s.RED;if(r===qf)return s.RED_INTEGER;if(r===F0)return s.RG;if(r===Yf)return s.RG_INTEGER;if(r===jf)return s.RGBA_INTEGER;if(r===ml||r===gl||r===_l||r===vl)if(l===Re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ml)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===gl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===_l)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ml)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===gl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===_l)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===qh||r===Yh||r===jh||r===Kh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===qh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Yh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===jh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Kh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Kf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Zh||r===Jh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Zh)return l===Re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Jh)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Qh||r===tu||r===eu||r===nu||r===iu||r===su||r===ru||r===ou||r===au||r===lu||r===cu||r===hu||r===uu||r===du)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Qh)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===tu)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===eu)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===nu)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===iu)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===su)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ru)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ou)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===au)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===lu)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===cu)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===hu)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===uu)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===du)return l===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===xl||r===fu||r===pu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===xl)return l===Re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===fu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===pu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===O0||r===mu||r===gu||r===_u)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===xl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===mu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===gu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===_u)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Us?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class mb extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Oe extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gb={type:"move"};class $l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gb)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vb=`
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

}`;class xb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new je,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){const n=e.cameras[0].viewport,i=new ai({extensions:{fragDepth:!0},vertexShader:_b,fragmentShader:vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ft(new Un(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}}class yb extends Hs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new xb,p=e.getContextAttributes();let m=null,y=null;const v=[],x=[],C=new Mt;let A=null;const E=new Mn;E.layers.enable(1),E.viewport=new Ee;const N=new Mn;N.layers.enable(2),N.viewport=new Ee;const k=[E,N],b=new mb;b.layers.enable(1),b.layers.enable(2);let S=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Y=v[Z];return Y===void 0&&(Y=new $l,v[Z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(Z){let Y=v[Z];return Y===void 0&&(Y=new $l,v[Z]=Y),Y.getGripSpace()},this.getHand=function(Z){let Y=v[Z];return Y===void 0&&(Y=new $l,v[Z]=Y),Y.getHandSpace()};function et(Z){const Y=x.indexOf(Z.inputSource);if(Y===-1)return;const ut=v[Y];ut!==void 0&&(ut.update(Z.inputSource,Z.frame,c||o),ut.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){i.removeEventListener("select",et),i.removeEventListener("selectstart",et),i.removeEventListener("selectend",et),i.removeEventListener("squeeze",et),i.removeEventListener("squeezestart",et),i.removeEventListener("squeezeend",et),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",H);for(let Z=0;Z<v.length;Z++){const Y=x[Z];Y!==null&&(x[Z]=null,v[Z].disconnect(Y))}S=null,$=null,_.reset(),t.setRenderTarget(m),f=null,d=null,u=null,i=null,y=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",et),i.addEventListener("selectstart",et),i.addEventListener("selectend",et),i.addEventListener("squeeze",et),i.addEventListener("squeezestart",et),i.addEventListener("squeezeend",et),i.addEventListener("end",D),i.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const Y={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Y),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Pi(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:ss,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Y=null,ut=null,_t=null;p.depth&&(_t=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=p.stencil?Cr:Fs,ut=p.stencil?Us:ts);const Ct={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Ct),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Pi(d.textureWidth,d.textureHeight,{format:Dn,type:ss,depthTexture:new cp(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});const Tt=t.properties.get(y);Tt.__ignoreDepthValues=d.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function H(Z){for(let Y=0;Y<Z.removed.length;Y++){const ut=Z.removed[Y],_t=x.indexOf(ut);_t>=0&&(x[_t]=null,v[_t].disconnect(ut))}for(let Y=0;Y<Z.added.length;Y++){const ut=Z.added[Y];let _t=x.indexOf(ut);if(_t===-1){for(let Tt=0;Tt<v.length;Tt++)if(Tt>=x.length){x.push(ut),_t=Tt;break}else if(x[Tt]===null){x[Tt]=ut,_t=Tt;break}if(_t===-1)break}const Ct=v[_t];Ct&&Ct.connect(ut)}}const V=new w,z=new w;function X(Z,Y,ut){V.setFromMatrixPosition(Y.matrixWorld),z.setFromMatrixPosition(ut.matrixWorld);const _t=V.distanceTo(z),Ct=Y.projectionMatrix.elements,Tt=ut.projectionMatrix.elements,q=Ct[14]/(Ct[10]-1),I=Ct[14]/(Ct[10]+1),P=(Ct[9]+1)/Ct[5],ot=(Ct[9]-1)/Ct[5],J=(Ct[8]-1)/Ct[0],xt=(Tt[8]+1)/Tt[0],st=q*J,wt=q*xt,mt=_t/(-J+xt),bt=mt*-J;Y.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(bt),Z.translateZ(mt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();const Xt=q+mt,L=I+mt,M=st-bt,tt=wt+(_t-bt),rt=P*I/L*Xt,vt=ot*I/L*Xt;Z.projectionMatrix.makePerspective(M,tt,rt,vt,Xt,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function it(Z,Y){Y===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Y.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;_.texture!==null&&(Z.near=_.depthNear,Z.far=_.depthFar),b.near=N.near=E.near=Z.near,b.far=N.far=E.far=Z.far,(S!==b.near||$!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),S=b.near,$=b.far,E.near=S,E.far=$,N.near=S,N.far=$,E.updateProjectionMatrix(),N.updateProjectionMatrix(),Z.updateProjectionMatrix());const Y=Z.parent,ut=b.cameras;it(b,Y);for(let _t=0;_t<ut.length;_t++)it(ut[_t],Y);ut.length===2?X(b,E,N):b.projectionMatrix.copy(E.projectionMatrix),ct(Z,b,Y)};function ct(Z,Y,ut){ut===null?Z.matrix.copy(Y.matrixWorld):(Z.matrix.copy(ut.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Y.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Pr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null};let lt=null;function W(Z,Y){if(h=Y.getViewerPose(c||o),g=Y,h!==null){const ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let _t=!1;ut.length!==b.cameras.length&&(b.cameras.length=0,_t=!0);for(let Tt=0;Tt<ut.length;Tt++){const q=ut[Tt];let I=null;if(f!==null)I=f.getViewport(q);else{const ot=u.getViewSubImage(d,q);I=ot.viewport,Tt===0&&(t.setRenderTargetTextures(y,ot.colorTexture,d.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(y))}let P=k[Tt];P===void 0&&(P=new Mn,P.layers.enable(Tt),P.viewport=new Ee,k[Tt]=P),P.matrix.fromArray(q.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(q.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(I.x,I.y,I.width,I.height),Tt===0&&(b.matrix.copy(P.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),_t===!0&&b.cameras.push(P)}const Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Tt=u.getDepthInformation(ut[0]);Tt&&Tt.isValid&&Tt.texture&&_.init(t,Tt,i.renderState)}}for(let ut=0;ut<v.length;ut++){const _t=x[ut],Ct=v[ut];_t!==null&&Ct!==void 0&&Ct.update(_t,Y,c||o)}_.render(t,b),lt&&lt(Z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const kt=new lp;kt.setAnimationLoop(W),this.setAnimationLoop=function(Z){lt=Z},this.dispose=function(){}}}const bs=new Vn,bb=new Jt;function Mb(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,rp(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),v=y.envMap,x=y.envMapRotation;if(v&&(p.envMap.value=v,bs.copy(x),bs.x*=-1,bs.y*=-1,bs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),p.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(bs)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;const C=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*C,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sb(s,t,e,n){let i={},r={},o=[];const a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){const x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=i[y.id];x===void 0&&(g(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",p));const C=v.program;n.updateUBOMapping(y,C);const A=t.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){const v=u();y.__bindingPointIndex=v;const x=s.createBuffer(),C=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,C,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const v=i[y.id],x=y.uniforms,C=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,E=x.length;A<E;A++){const N=Array.isArray(x[A])?x[A]:[x[A]];for(let k=0,b=N.length;k<b;k++){const S=N[k];if(f(S,A,k,C)===!0){const $=S.__offset,et=Array.isArray(S.value)?S.value:[S.value];let D=0;for(let H=0;H<et.length;H++){const V=et[H],z=_(V);typeof V=="number"||typeof V=="boolean"?(S.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,$+D,S.__data)):V.isMatrix3?(S.__data[0]=V.elements[0],S.__data[1]=V.elements[1],S.__data[2]=V.elements[2],S.__data[3]=0,S.__data[4]=V.elements[3],S.__data[5]=V.elements[4],S.__data[6]=V.elements[5],S.__data[7]=0,S.__data[8]=V.elements[6],S.__data[9]=V.elements[7],S.__data[10]=V.elements[8],S.__data[11]=0):(V.toArray(S.__data,D),D+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,$,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,x,C){const A=y.value,E=v+"_"+x;if(C[E]===void 0)return typeof A=="number"||typeof A=="boolean"?C[E]=A:C[E]=A.clone(),!0;{const N=C[E];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return C[E]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function g(y){const v=y.uniforms;let x=0;const C=16;for(let E=0,N=v.length;E<N;E++){const k=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,S=k.length;b<S;b++){const $=k[b],et=Array.isArray($.value)?$.value:[$.value];for(let D=0,H=et.length;D<H;D++){const V=et[D],z=_(V),X=x%C;X!==0&&C-X<z.boundary&&(x+=C-X),$.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=x,x+=z.storage}}}const A=x%C;return A>0&&(x+=C-A),y.__size=x,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){const v=y.target;v.removeEventListener("dispose",p);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class mp{constructor(t={}){const{canvas:e=fg(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this._useLegacyLights=!1,this.toneMapping=is,this.toneMappingExposure=1;const v=this;let x=!1,C=0,A=0,E=null,N=-1,k=null;const b=new Ee,S=new Ee;let $=null;const et=new Ht(0);let D=0,H=e.width,V=e.height,z=1,X=null,it=null;const ct=new Ee(0,0,H,V),lt=new Ee(0,0,H,V);let W=!1;const kt=new _h;let Z=!1,Y=!1,ut=null;const _t=new Jt,Ct=new Mt,Tt=new w,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function I(){return E===null?z:1}let P=n;function ot(R,G){for(let Q=0;Q<R.length;Q++){const nt=R[Q],j=e.getContext(nt,G);if(j!==null)return j}return null}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lh}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",B,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),P===null){const G=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&G.shift(),P=ot(G,R),P===null)throw ot(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let J,xt,st,wt,mt,bt,Xt,L,M,tt,rt,vt,dt,St,Nt,gt,yt,Yt,ft,Le,ne,Wt,Bt,Gt;function oe(){J=new Cx(P),xt=new Sx(P,J,t),J.init(xt),Wt=new pb(P,J,xt),st=new db(P,J,xt),wt=new Ix(P),mt=new Jy,bt=new fb(P,J,st,mt,xt,Wt,wt),Xt=new Ex(v),L=new Rx(v),M=new kg(P,xt),Bt=new bx(P,J,M,xt),tt=new Lx(P,M,wt,Bt),rt=new Fx(P,tt,M,wt),ft=new Ux(P,xt,bt),gt=new wx(mt),vt=new Zy(v,Xt,L,J,xt,Bt,gt),dt=new Mb(v,mt),St=new tb,Nt=new ob(J,xt),Yt=new yx(v,Xt,L,st,rt,d,l),yt=new ub(v,rt,xt),Gt=new Sb(P,wt,xt,st),Le=new Mx(P,J,wt,xt),ne=new Px(P,J,wt,xt),wt.programs=vt.programs,v.capabilities=xt,v.extensions=J,v.properties=mt,v.renderLists=St,v.shadowMap=yt,v.state=st,v.info=wt}oe();const Qt=new yb(v,P);this.xr=Qt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const R=J.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=J.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(H,V,!1))},this.getSize=function(R){return R.set(H,V)},this.setSize=function(R,G,Q=!0){if(Qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,V=G,e.width=Math.floor(R*z),e.height=Math.floor(G*z),Q===!0&&(e.style.width=R+"px",e.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(H*z,V*z).floor()},this.setDrawingBufferSize=function(R,G,Q){H=R,V=G,z=Q,e.width=Math.floor(R*Q),e.height=Math.floor(G*Q),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(ct)},this.setViewport=function(R,G,Q,nt){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,G,Q,nt),st.viewport(b.copy(ct).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(lt)},this.setScissor=function(R,G,Q,nt){R.isVector4?lt.set(R.x,R.y,R.z,R.w):lt.set(R,G,Q,nt),st.scissor(S.copy(lt).multiplyScalar(z).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(R){st.setScissorTest(W=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){it=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,G=!0,Q=!0){let nt=0;if(R){let j=!1;if(E!==null){const Dt=E.texture.format;j=Dt===jf||Dt===Yf||Dt===qf}if(j){const Dt=E.texture.type,Ot=Dt===ss||Dt===ts||Dt===ch||Dt===Us||Dt===Wf||Dt===$f,$t=Yt.getClearColor(),Vt=Yt.getClearAlpha(),qt=$t.r,Kt=$t.g,te=$t.b;Ot?(f[0]=qt,f[1]=Kt,f[2]=te,f[3]=Vt,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=qt,g[1]=Kt,g[2]=te,g[3]=Vt,P.clearBufferiv(P.COLOR,0,g))}else nt|=P.COLOR_BUFFER_BIT}G&&(nt|=P.DEPTH_BUFFER_BIT),Q&&(nt|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",B,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),St.dispose(),Nt.dispose(),mt.dispose(),Xt.dispose(),L.dispose(),rt.dispose(),Bt.dispose(),Gt.dispose(),vt.dispose(),Qt.dispose(),Qt.removeEventListener("sessionstart",pn),Qt.removeEventListener("sessionend",Me),ut&&(ut.dispose(),ut=null),Je.stop()};function be(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const R=wt.autoReset,G=yt.enabled,Q=yt.autoUpdate,nt=yt.needsUpdate,j=yt.type;oe(),wt.autoReset=R,yt.enabled=G,yt.autoUpdate=Q,yt.needsUpdate=nt,yt.type=j}function Pt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function K(R){const G=R.target;G.removeEventListener("dispose",K),Rt(G)}function Rt(R){Ut(R),mt.remove(R)}function Ut(R){const G=mt.get(R).programs;G!==void 0&&(G.forEach(function(Q){vt.releaseProgram(Q)}),R.isShaderMaterial&&vt.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,Q,nt,j,Dt){G===null&&(G=q);const Ot=j.isMesh&&j.matrixWorld.determinant()<0,$t=mn(R,G,Q,nt,j);st.setMaterial(nt,Ot);let Vt=Q.index,qt=1;if(nt.wireframe===!0){if(Vt=tt.getWireframeAttribute(Q),Vt===void 0)return;qt=2}const Kt=Q.drawRange,te=Q.attributes.position;let Ae=Kt.start*qt,Xe=(Kt.start+Kt.count)*qt;Dt!==null&&(Ae=Math.max(Ae,Dt.start*qt),Xe=Math.min(Xe,(Dt.start+Dt.count)*qt)),Vt!==null?(Ae=Math.max(Ae,0),Xe=Math.min(Xe,Vt.count)):te!=null&&(Ae=Math.max(Ae,0),Xe=Math.min(Xe,te.count));const He=Xe-Ae;if(He<0||He===1/0)return;Bt.setup(j,nt,$t,Q,Vt);let Sn,me=Le;if(Vt!==null&&(Sn=M.get(Vt),me=ne,me.setIndex(Sn)),j.isMesh)nt.wireframe===!0?(st.setLineWidth(nt.wireframeLinewidth*I()),me.setMode(P.LINES)):me.setMode(P.TRIANGLES);else if(j.isLine){let Zt=nt.linewidth;Zt===void 0&&(Zt=1),st.setLineWidth(Zt*I()),j.isLineSegments?me.setMode(P.LINES):j.isLineLoop?me.setMode(P.LINE_LOOP):me.setMode(P.LINE_STRIP)}else j.isPoints?me.setMode(P.POINTS):j.isSprite&&me.setMode(P.TRIANGLES);if(j.isBatchedMesh)me.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)me.renderInstances(Ae,He,j.count);else if(Q.isInstancedBufferGeometry){const Zt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Gs=Math.min(Q.instanceCount,Zt);me.renderInstances(Ae,He,Gs)}else me.render(Ae,He)};function jt(R,G,Q){R.transparent===!0&&R.side===ii&&R.forceSinglePass===!1?(R.side=cn,R.needsUpdate=!0,ue(R,G,Q),R.side=xi,R.needsUpdate=!0,ue(R,G,Q),R.side=ii):ue(R,G,Q)}this.compile=function(R,G,Q=null){Q===null&&(Q=R),p=Nt.get(Q),p.init(),y.push(p),Q.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),R!==Q&&R.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights(v._useLegacyLights);const nt=new Set;return R.traverse(function(j){const Dt=j.material;if(Dt)if(Array.isArray(Dt))for(let Ot=0;Ot<Dt.length;Ot++){const $t=Dt[Ot];jt($t,Q,j),nt.add($t)}else jt(Dt,Q,j),nt.add(Dt)}),y.pop(),p=null,nt},this.compileAsync=function(R,G,Q=null){const nt=this.compile(R,G,Q);return new Promise(j=>{function Dt(){if(nt.forEach(function(Ot){mt.get(Ot).currentProgram.isReady()&&nt.delete(Ot)}),nt.size===0){j(R);return}setTimeout(Dt,10)}J.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ve=null;function ze(R){ve&&ve(R)}function pn(){Je.stop()}function Me(){Je.start()}const Je=new lp;Je.setAnimationLoop(ze),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(R){ve=R,Qt.setAnimationLoop(R),R===null?Je.stop():Je.start()},Qt.addEventListener("sessionstart",pn),Qt.addEventListener("sessionend",Me),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Qt.enabled===!0&&Qt.isPresenting===!0&&(Qt.cameraAutoUpdate===!0&&Qt.updateCamera(G),G=Qt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,G,E),p=Nt.get(R,y.length),p.init(),y.push(p),_t.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),kt.setFromProjectionMatrix(_t),Y=this.localClippingEnabled,Z=gt.init(this.clippingPlanes,Y),_=St.get(R,m.length),_.init(),m.push(_),On(R,G,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(X,it),this.info.render.frame++,Z===!0&&gt.beginShadows();const Q=p.state.shadowsArray;if(yt.render(Q,R,G),Z===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Qt.enabled===!1||Qt.isPresenting===!1||Qt.hasDepthSensing()===!1)&&Yt.render(_,R),p.setupLights(v._useLegacyLights),G.isArrayCamera){const nt=G.cameras;for(let j=0,Dt=nt.length;j<Dt;j++){const Ot=nt[j];hs(_,R,Ot,Ot.viewport)}}else hs(_,R,G);E!==null&&(bt.updateMultisampleRenderTarget(E),bt.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(v,R,G),Bt.resetDefaultState(),N=-1,k=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function On(R,G,Q,nt){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||kt.intersectsSprite(R)){nt&&Tt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_t);const Ot=rt.update(R),$t=R.material;$t.visible&&_.push(R,Ot,$t,Q,Tt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||kt.intersectsObject(R))){const Ot=rt.update(R),$t=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Tt.copy(R.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Tt.copy(Ot.boundingSphere.center)),Tt.applyMatrix4(R.matrixWorld).applyMatrix4(_t)),Array.isArray($t)){const Vt=Ot.groups;for(let qt=0,Kt=Vt.length;qt<Kt;qt++){const te=Vt[qt],Ae=$t[te.materialIndex];Ae&&Ae.visible&&_.push(R,Ot,Ae,Q,Tt.z,te)}}else $t.visible&&_.push(R,Ot,$t,Q,Tt.z,null)}}const Dt=R.children;for(let Ot=0,$t=Dt.length;Ot<$t;Ot++)On(Dt[Ot],G,Q,nt)}function hs(R,G,Q,nt){const j=R.opaque,Dt=R.transmissive,Ot=R.transparent;p.setupLightsView(Q),Z===!0&&gt.setGlobalState(v.clippingPlanes,Q),Dt.length>0&&Do(j,Dt,G,Q),nt&&st.viewport(b.copy(nt)),j.length>0&&us(j,G,Q),Dt.length>0&&us(Dt,G,Q),Ot.length>0&&us(Ot,G,Q),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Do(R,G,Q,nt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;const Dt=xt.isWebGL2;ut===null&&(ut=new Pi(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")?vo:ss,minFilter:_i,samples:Dt?4:0})),v.getDrawingBufferSize(Ct),Dt?ut.setSize(Ct.x,Ct.y):ut.setSize(Ba(Ct.x),Ba(Ct.y));const Ot=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(et),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();const $t=v.toneMapping;v.toneMapping=is,us(R,Q,nt),bt.updateMultisampleRenderTarget(ut),bt.updateRenderTargetMipmap(ut);let Vt=!1;for(let qt=0,Kt=G.length;qt<Kt;qt++){const te=G[qt],Ae=te.object,Xe=te.geometry,He=te.material,Sn=te.group;if(He.side===ii&&Ae.layers.test(nt.layers)){const me=He.side;He.side=cn,He.needsUpdate=!0,Di(Ae,Q,nt,Xe,He,Sn),He.side=me,He.needsUpdate=!0,Vt=!0}}Vt===!0&&(bt.updateMultisampleRenderTarget(ut),bt.updateRenderTargetMipmap(ut)),v.setRenderTarget(Ot),v.setClearColor(et,D),v.toneMapping=$t}function us(R,G,Q){const nt=G.isScene===!0?G.overrideMaterial:null;for(let j=0,Dt=R.length;j<Dt;j++){const Ot=R[j],$t=Ot.object,Vt=Ot.geometry,qt=nt===null?Ot.material:nt,Kt=Ot.group;$t.layers.test(Q.layers)&&Di($t,G,Q,Vt,qt,Kt)}}function Di(R,G,Q,nt,j,Dt){R.onBeforeRender(v,G,Q,nt,j,Dt),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(v,G,Q,nt,R,Dt),j.transparent===!0&&j.side===ii&&j.forceSinglePass===!1?(j.side=cn,j.needsUpdate=!0,v.renderBufferDirect(Q,G,nt,j,R,Dt),j.side=xi,j.needsUpdate=!0,v.renderBufferDirect(Q,G,nt,j,R,Dt),j.side=ii):v.renderBufferDirect(Q,G,nt,j,R,Dt),R.onAfterRender(v,G,Q,nt,j,Dt)}function ue(R,G,Q){G.isScene!==!0&&(G=q);const nt=mt.get(R),j=p.state.lights,Dt=p.state.shadowsArray,Ot=j.state.version,$t=vt.getParameters(R,j.state,Dt,G,Q),Vt=vt.getProgramCacheKey($t);let qt=nt.programs;nt.environment=R.isMeshStandardMaterial?G.environment:null,nt.fog=G.fog,nt.envMap=(R.isMeshStandardMaterial?L:Xt).get(R.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",K),qt=new Map,nt.programs=qt);let Kt=qt.get(Vt);if(Kt!==void 0){if(nt.currentProgram===Kt&&nt.lightsStateVersion===Ot)return Ui(R,$t),Kt}else $t.uniforms=vt.getUniforms(R),R.onBuild(Q,$t,v),R.onBeforeCompile($t,v),Kt=vt.acquireProgram($t,Vt),qt.set(Vt,Kt),nt.uniforms=$t.uniforms;const te=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(te.clippingPlanes=gt.uniform),Ui(R,$t),nt.needsLights=ds(R),nt.lightsStateVersion=Ot,nt.needsLights&&(te.ambientLightColor.value=j.state.ambient,te.lightProbe.value=j.state.probe,te.directionalLights.value=j.state.directional,te.directionalLightShadows.value=j.state.directionalShadow,te.spotLights.value=j.state.spot,te.spotLightShadows.value=j.state.spotShadow,te.rectAreaLights.value=j.state.rectArea,te.ltc_1.value=j.state.rectAreaLTC1,te.ltc_2.value=j.state.rectAreaLTC2,te.pointLights.value=j.state.point,te.pointLightShadows.value=j.state.pointShadow,te.hemisphereLights.value=j.state.hemi,te.directionalShadowMap.value=j.state.directionalShadowMap,te.directionalShadowMatrix.value=j.state.directionalShadowMatrix,te.spotShadowMap.value=j.state.spotShadowMap,te.spotLightMatrix.value=j.state.spotLightMatrix,te.spotLightMap.value=j.state.spotLightMap,te.pointShadowMap.value=j.state.pointShadowMap,te.pointShadowMatrix.value=j.state.pointShadowMatrix),nt.currentProgram=Kt,nt.uniformsList=null,Kt}function Qe(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=Aa.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Ui(R,G){const Q=mt.get(R);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function mn(R,G,Q,nt,j){G.isScene!==!0&&(G=q),bt.resetTextureUnits();const Dt=G.fog,Ot=nt.isMeshStandardMaterial?G.environment:null,$t=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:hn,Vt=(nt.isMeshStandardMaterial?L:Xt).get(nt.envMap||Ot),qt=nt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Kt=!!Q.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),te=!!Q.morphAttributes.position,Ae=!!Q.morphAttributes.normal,Xe=!!Q.morphAttributes.color;let He=is;nt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(He=v.toneMapping);const Sn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,me=Sn!==void 0?Sn.length:0,Zt=mt.get(nt),Gs=p.state.lights;if(Z===!0&&(Y===!0||R!==k)){const Ln=R===k&&nt.id===N;gt.setState(nt,R,Ln)}let Se=!1;nt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Gs.state.version||Zt.outputColorSpace!==$t||j.isBatchedMesh&&Zt.batching===!1||!j.isBatchedMesh&&Zt.batching===!0||j.isInstancedMesh&&Zt.instancing===!1||!j.isInstancedMesh&&Zt.instancing===!0||j.isSkinnedMesh&&Zt.skinning===!1||!j.isSkinnedMesh&&Zt.skinning===!0||j.isInstancedMesh&&Zt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Zt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Zt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Zt.instancingMorph===!1&&j.morphTexture!==null||Zt.envMap!==Vt||nt.fog===!0&&Zt.fog!==Dt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==gt.numPlanes||Zt.numIntersection!==gt.numIntersection)||Zt.vertexAlphas!==qt||Zt.vertexTangents!==Kt||Zt.morphTargets!==te||Zt.morphNormals!==Ae||Zt.morphColors!==Xe||Zt.toneMapping!==He||xt.isWebGL2===!0&&Zt.morphTargetsCount!==me)&&(Se=!0):(Se=!0,Zt.__version=nt.version);let Wn=Zt.currentProgram;Se===!0&&(Wn=ue(nt,G,j));let Vs=!1,li=!1,Mi=!1;const Ue=Wn.getUniforms(),ci=Zt.uniforms;if(st.useProgram(Wn.program)&&(Vs=!0,li=!0,Mi=!0),nt.id!==N&&(N=nt.id,li=!0),Vs||k!==R){Ue.setValue(P,"projectionMatrix",R.projectionMatrix),Ue.setValue(P,"viewMatrix",R.matrixWorldInverse);const Ln=Ue.map.cameraPosition;Ln!==void 0&&Ln.setValue(P,Tt.setFromMatrixPosition(R.matrixWorld)),xt.logarithmicDepthBuffer&&Ue.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ue.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,li=!0,Mi=!0)}if(j.isSkinnedMesh){Ue.setOptional(P,j,"bindMatrix"),Ue.setOptional(P,j,"bindMatrixInverse");const Ln=j.skeleton;Ln&&(xt.floatVertexTextures?(Ln.boneTexture===null&&Ln.computeBoneTexture(),Ue.setValue(P,"boneTexture",Ln.boneTexture,bt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(Ue.setOptional(P,j,"batchingTexture"),Ue.setValue(P,"batchingTexture",j._matricesTexture,bt));const Ws=Q.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0&&xt.isWebGL2===!0)&&ft.update(j,Q,Wn),(li||Zt.receiveShadow!==j.receiveShadow)&&(Zt.receiveShadow=j.receiveShadow,Ue.setValue(P,"receiveShadow",j.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(ci.envMap.value=Vt,ci.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),li&&(Ue.setValue(P,"toneMappingExposure",v.toneMappingExposure),Zt.needsLights&&Uo(ci,Mi),Dt&&nt.fog===!0&&dt.refreshFogUniforms(ci,Dt),dt.refreshMaterialUniforms(ci,nt,z,V,ut),Aa.upload(P,Qe(Zt),ci,bt)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Aa.upload(P,Qe(Zt),ci,bt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ue.setValue(P,"center",j.center),Ue.setValue(P,"modelViewMatrix",j.modelViewMatrix),Ue.setValue(P,"normalMatrix",j.normalMatrix),Ue.setValue(P,"modelMatrix",j.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const Ln=nt.uniformsGroups;for(let Hr=0,ll=Ln.length;Hr<ll;Hr++)if(xt.isWebGL2){const Fo=Ln[Hr];Gt.update(Fo,Wn),Gt.bind(Fo,Wn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wn}function Uo(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function ds(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,G,Q){mt.get(R.texture).__webglTexture=G,mt.get(R.depthTexture).__webglTexture=Q;const nt=mt.get(R);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=Q===void 0,nt.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){const Q=mt.get(R);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,Q=0){E=R,C=G,A=Q;let nt=!0,j=null,Dt=!1,Ot=!1;if(R){const Vt=mt.get(R);Vt.__useDefaultFramebuffer!==void 0?(st.bindFramebuffer(P.FRAMEBUFFER,null),nt=!1):Vt.__webglFramebuffer===void 0?bt.setupRenderTarget(R):Vt.__hasExternalTextures&&bt.rebindTextures(R,mt.get(R.texture).__webglTexture,mt.get(R.depthTexture).__webglTexture);const qt=R.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ot=!0);const Kt=mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[G])?j=Kt[G][Q]:j=Kt[G],Dt=!0):xt.isWebGL2&&R.samples>0&&bt.useMultisampledRTT(R)===!1?j=mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?j=Kt[Q]:j=Kt,b.copy(R.viewport),S.copy(R.scissor),$=R.scissorTest}else b.copy(ct).multiplyScalar(z).floor(),S.copy(lt).multiplyScalar(z).floor(),$=W;if(st.bindFramebuffer(P.FRAMEBUFFER,j)&&xt.drawBuffers&&nt&&st.drawBuffers(R,j),st.viewport(b),st.scissor(S),st.setScissorTest($),Dt){const Vt=mt.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Vt.__webglTexture,Q)}else if(Ot){const Vt=mt.get(R.texture),qt=G||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.__webglTexture,Q||0,qt)}N=-1},this.readRenderTargetPixels=function(R,G,Q,nt,j,Dt,Ot){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&($t=$t[Ot]),$t){st.bindFramebuffer(P.FRAMEBUFFER,$t);try{const Vt=R.texture,qt=Vt.format,Kt=Vt.type;if(qt!==Dn&&Wt.convert(qt)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const te=Kt===vo&&(J.has("EXT_color_buffer_half_float")||xt.isWebGL2&&J.has("EXT_color_buffer_float"));if(Kt!==ss&&Wt.convert(Kt)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Kt===si&&(xt.isWebGL2||J.has("OES_texture_float")||J.has("WEBGL_color_buffer_float")))&&!te){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-nt&&Q>=0&&Q<=R.height-j&&P.readPixels(G,Q,nt,j,Wt.convert(qt),Wt.convert(Kt),Dt)}finally{const Vt=E!==null?mt.get(E).__webglFramebuffer:null;st.bindFramebuffer(P.FRAMEBUFFER,Vt)}}},this.copyFramebufferToTexture=function(R,G,Q=0){const nt=Math.pow(2,-Q),j=Math.floor(G.image.width*nt),Dt=Math.floor(G.image.height*nt);bt.setTexture2D(G,0),P.copyTexSubImage2D(P.TEXTURE_2D,Q,0,0,R.x,R.y,j,Dt),st.unbindTexture()},this.copyTextureToTexture=function(R,G,Q,nt=0){const j=G.image.width,Dt=G.image.height,Ot=Wt.convert(Q.format),$t=Wt.convert(Q.type);bt.setTexture2D(Q,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Q.unpackAlignment),G.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,nt,R.x,R.y,j,Dt,Ot,$t,G.image.data):G.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,nt,R.x,R.y,G.mipmaps[0].width,G.mipmaps[0].height,Ot,G.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,nt,R.x,R.y,Ot,$t,G.image),nt===0&&Q.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),st.unbindTexture()},this.copyTextureToTexture3D=function(R,G,Q,nt,j=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Dt=Math.round(R.max.x-R.min.x),Ot=Math.round(R.max.y-R.min.y),$t=R.max.z-R.min.z+1,Vt=Wt.convert(nt.format),qt=Wt.convert(nt.type);let Kt;if(nt.isData3DTexture)bt.setTexture3D(nt,0),Kt=P.TEXTURE_3D;else if(nt.isDataArrayTexture||nt.isCompressedArrayTexture)bt.setTexture2DArray(nt,0),Kt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,nt.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,nt.unpackAlignment);const te=P.getParameter(P.UNPACK_ROW_LENGTH),Ae=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Xe=P.getParameter(P.UNPACK_SKIP_PIXELS),He=P.getParameter(P.UNPACK_SKIP_ROWS),Sn=P.getParameter(P.UNPACK_SKIP_IMAGES),me=Q.isCompressedTexture?Q.mipmaps[j]:Q.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,me.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,me.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,R.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,R.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,R.min.z),Q.isDataTexture||Q.isData3DTexture?P.texSubImage3D(Kt,j,G.x,G.y,G.z,Dt,Ot,$t,Vt,qt,me.data):nt.isCompressedArrayTexture?P.compressedTexSubImage3D(Kt,j,G.x,G.y,G.z,Dt,Ot,$t,Vt,me.data):P.texSubImage3D(Kt,j,G.x,G.y,G.z,Dt,Ot,$t,Vt,qt,me),P.pixelStorei(P.UNPACK_ROW_LENGTH,te),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ae),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xe),P.pixelStorei(P.UNPACK_SKIP_ROWS,He),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Sn),j===0&&nt.generateMipmaps&&P.generateMipmap(Kt),st.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?bt.setTextureCube(R,0):R.isData3DTexture?bt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?bt.setTexture2DArray(R,0):bt.setTexture2D(R,0),st.unbindTexture()},this.resetState=function(){C=0,A=0,E=null,st.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===dh?"display-p3":"srgb",e.unpackColorSpace=pe.workingColorSpace===Za?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class wb extends mp{}wb.prototype.isWebGL1Renderer=!0;class Ha extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Eb{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return tp("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new w;class xh{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xh(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ad=new w,ld=new Ee,cd=new Ee,Tb=new w,hd=new Jt,da=new w,Xl=new yi,ud=new Jt,ql=new Po;class gp extends Ft{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xh,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ii),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingBox.expandByPoint(da)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingSphere.expandByPoint(da)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xl.copy(this.boundingSphere),Xl.applyMatrix4(i),t.ray.intersectsSphere(Xl)!==!1&&(ud.copy(i).invert(),ql.copy(t.ray).applyMatrix4(ud),!(this.boundingBox!==null&&ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ql)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ee,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===L0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;ld.fromBufferAttribute(i.attributes.skinIndex,t),cd.fromBufferAttribute(i.attributes.skinWeight,t),ad.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=cd.getComponent(r);if(o!==0){const a=ld.getComponent(r);hd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Tb.copy(ad).applyMatrix4(hd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class _p extends Te{constructor(){super(),this.isBone=!0,this.type="Bone"}}class tl extends je{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ne,h=Ne,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const dd=new Jt,Ab=new Jt;class yh{constructor(t=[],e=[]){this.uuid=Zn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:Ab;dd.multiplyMatrices(a,e[r]),dd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new yh(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new tl(e,t,t,Dn,si);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new _p),this.bones.push(o),this.boneInverses.push(new Jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Is extends ke{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ar=new Jt,fd=new Jt,fa=[],pd=new Ii,Rb=new Jt,qr=new Ft,Yr=new yi;class vp extends Ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rb)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),pd.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(pd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Yr.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ar),fd.multiplyMatrices(n,ar),qr.matrixWorld=fd,qr.raycast(t,fa);for(let o=0,a=fa.length;o<a;o++){const l=fa[o];l.instanceId=r,l.object=this,e.push(l)}fa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tl(new Float32Array(i*this.count),i,this.count,Xf,si));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class xp extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const md=new w,gd=new w,_d=new Jt,Yl=new Po,pa=new yi;class bh extends Te{constructor(t=new $e,e=new xp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)md.fromBufferAttribute(e,i-1),gd.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=md.distanceTo(gd);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(i),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;_d.copy(i).invert(),Yl.copy(t.ray).applyMatrix4(_d);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new w,h=new w,u=new w,d=new w,f=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){const m=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let v=m,x=y-1;v<x;v+=f){const C=g.getX(v),A=g.getX(v+1);if(c.fromBufferAttribute(p,C),h.fromBufferAttribute(p,A),Yl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const N=t.ray.origin.distanceTo(d);N<t.near||N>t.far||e.push({distance:N,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{const m=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let v=m,x=y-1;v<x;v+=f){if(c.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),Yl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const A=t.ray.origin.distanceTo(d);A<t.near||A>t.far||e.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const vd=new w,xd=new w;class Cb extends bh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)vd.fromBufferAttribute(e,i),xd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+vd.distanceTo(xd);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lb extends bh{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class yp extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yd=new Jt,zc=new Po,ma=new yi,ga=new w;class Pb extends Te{constructor(t=new $e,e=new yp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(i),ma.radius+=r,t.ray.intersectsSphere(ma)===!1)return;yd.copy(i).invert(),zc.copy(t.ray).applyMatrix4(yd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const p=c.getX(g);ga.fromBufferAttribute(u,p),bd(ga,p,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)ga.fromBufferAttribute(u,g),bd(ga,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function bd(s,t,e,n,i,r,o){const a=zc.distanceSqToPoint(s);if(a<e){const l=new w;zc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}class Ib extends je{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Mt:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new w,i=[],r=[],o=[],a=new w,l=new Jt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new w)}r[0]=new w,o[0]=new w;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ln(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ln(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Mh extends Jn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Nb extends Mh{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const _a=new w,jl=new Sh,Kl=new Sh,Zl=new Sh;class Db extends Jn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new w){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(_a.subVectors(i[0],i[1]).add(i[0]),c=_a);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(_a.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=_a),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),jl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,p),Kl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,p),Zl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Kl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Zl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(jl.calc(l),Kl.calc(l),Zl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new w().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Md(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Ub(s,t){const e=1-s;return e*e*t}function Fb(s,t){return 2*(1-s)*s*t}function Ob(s,t){return s*s*t}function uo(s,t,e,n){return Ub(s,t)+Fb(s,e)+Ob(s,n)}function kb(s,t){const e=1-s;return e*e*e*t}function Bb(s,t){const e=1-s;return 3*e*e*s*t}function zb(s,t){return 3*(1-s)*s*s*t}function Hb(s,t){return s*s*s*t}function fo(s,t,e,n,i){return kb(s,t)+Bb(s,e)+zb(s,n)+Hb(s,i)}class bp extends Jn{constructor(t=new Mt,e=new Mt,n=new Mt,i=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Mt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,i.x,r.x,o.x,a.x),fo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gb extends Jn{constructor(t=new w,e=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new w){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,i.x,r.x,o.x,a.x),fo(t,i.y,r.y,o.y,a.y),fo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mp extends Jn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vb extends Jn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sp extends Jn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(uo(t,i.x,r.x,o.x),uo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wp extends Jn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(uo(t,i.x,r.x,o.x),uo(t,i.y,r.y,o.y),uo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ep extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Md(a,l.x,c.x,h.x,u.x),Md(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Mt().fromArray(i))}return this}}var Ga=Object.freeze({__proto__:null,ArcCurve:Nb,CatmullRomCurve3:Db,CubicBezierCurve:bp,CubicBezierCurve3:Gb,EllipseCurve:Mh,LineCurve:Mp,LineCurve3:Vb,QuadraticBezierCurve:Sp,QuadraticBezierCurve3:wp,SplineCurve:Ep});class Wb extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ga[i.type]().fromJSON(i))}return this}}class Sd extends Wb{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Mp(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Sp(this.currentPoint.clone(),new Mt(t,e),new Mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new bp(this.currentPoint.clone(),new Mt(t,e),new Mt(n,i),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ep(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Mh(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Er extends $e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new w,h=new Mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Er(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fe extends $e{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],p=n/2;let m=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function y(){const x=new w,C=new w;let A=0;const E=(e-t)/n;for(let N=0;N<=r;N++){const k=[],b=N/r,S=b*(e-t)+t;for(let $=0;$<=i;$++){const et=$/i,D=et*l+a,H=Math.sin(D),V=Math.cos(D);C.x=S*H,C.y=-b*n+p,C.z=S*V,u.push(C.x,C.y,C.z),x.set(H,E,V).normalize(),d.push(x.x,x.y,x.z),f.push(et,1-b),k.push(g++)}_.push(k)}for(let N=0;N<i;N++)for(let k=0;k<r;k++){const b=_[k][N],S=_[k+1][N],$=_[k+1][N+1],et=_[k][N+1];h.push(b,S,et),h.push(S,$,et),A+=6}c.addGroup(m,A,0),m+=A}function v(x){const C=g,A=new Mt,E=new w;let N=0;const k=x===!0?t:e,b=x===!0?1:-1;for(let $=1;$<=i;$++)u.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),g++;const S=g;for(let $=0;$<=i;$++){const D=$/i*l+a,H=Math.cos(D),V=Math.sin(D);E.x=k*V,E.y=p*b,E.z=k*H,u.push(E.x,E.y,E.z),d.push(0,b,0),A.x=H*.5+.5,A.y=V*.5*b+.5,f.push(A.x,A.y),g++}for(let $=0;$<i;$++){const et=C+$,D=S+$;x===!0?h.push(D,D+1,et):h.push(D+1,D,et),N+=3}c.addGroup(m,N,x===!0?1:2),m+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wh extends $e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new w,x=new w,C=new w;for(let A=0;A<e.length;A+=3)f(e[A+0],v),f(e[A+1],x),f(e[A+2],C),l(v,x,C,y)}function l(y,v,x,C){const A=C+1,E=[];for(let N=0;N<=A;N++){E[N]=[];const k=y.clone().lerp(x,N/A),b=v.clone().lerp(x,N/A),S=A-N;for(let $=0;$<=S;$++)$===0&&N===A?E[N][$]=k:E[N][$]=k.clone().lerp(b,$/S)}for(let N=0;N<A;N++)for(let k=0;k<2*(A-N)-1;k++){const b=Math.floor(k/2);k%2===0?(d(E[N][b+1]),d(E[N+1][b]),d(E[N][b])):(d(E[N][b+1]),d(E[N+1][b+1]),d(E[N+1][b]))}}function c(y){const v=new w;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){const y=new w;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];const x=p(y)/2/Math.PI+.5,C=m(y)/Math.PI+.5;o.push(x,1-C)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const v=o[y+0],x=o[y+2],C=o[y+4],A=Math.max(v,x,C),E=Math.min(v,x,C);A>.9&&E<.1&&(v<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){const x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const y=new w,v=new w,x=new w,C=new w,A=new Mt,E=new Mt,N=new Mt;for(let k=0,b=0;k<r.length;k+=9,b+=6){y.set(r[k+0],r[k+1],r[k+2]),v.set(r[k+3],r[k+4],r[k+5]),x.set(r[k+6],r[k+7],r[k+8]),A.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),N.set(o[b+4],o[b+5]),C.copy(y).add(v).add(x).divideScalar(3);const S=p(C);_(A,b+0,y,S),_(E,b+2,v,S),_(N,b+4,x,S)}}function _(y,v,x,C){C<0&&y.x===1&&(o[v]=y.x-1),x.x===0&&x.z===0&&(o[v]=C/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wh(t.vertices,t.indices,t.radius,t.details)}}class el extends Sd{constructor(t){super(t),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Sd().fromJSON(i))}return this}}const $b={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Tp(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=Kb(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return bo(r,o,e,a,l,f,0),o}};function Tp(s,t,e,n,i){let r,o;if(i===aM(s,t,e,n)>0)for(r=t;r<e;r+=n)o=wd(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=wd(r,s[r],s[r+1],o);return o&&nl(o,o.next)&&(So(o),o=o.next),o}function Bs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(nl(e,e.next)||De(e.prev,e,e.next)===0)){if(So(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&eM(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?qb(s,n,i,r):Xb(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),So(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Yb(Bs(s),t,e),bo(s,t,e,n,i,r,2)):o===2&&jb(s,t,e,n,i,r):bo(Bs(s),t,e,n,i,r,1);break}}}function Xb(s){const t=s.prev,e=s,n=s.next;if(De(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&xr(i,a,r,l,o,c,g.x,g.y)&&De(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qb(s,t,e,n){const i=s.prev,r=s,o=s.next;if(De(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,m=Hc(f,g,t,e,n),y=Hc(_,p,t,e,n);let v=s.prevZ,x=s.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&xr(a,h,l,u,c,d,v.x,v.y)&&De(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&xr(a,h,l,u,c,d,x.x,x.y)&&De(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&xr(a,h,l,u,c,d,v.x,v.y)&&De(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&xr(a,h,l,u,c,d,x.x,x.y)&&De(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Yb(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!nl(i,r)&&Ap(i,n,n.next,r)&&Mo(i,r)&&Mo(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),So(n),So(n.next),n=s=r),n=n.next}while(n!==s);return Bs(n)}function jb(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sM(o,a)){let l=Rp(o,a);o=Bs(o,o.next),l=Bs(l,l.next),bo(o,t,e,n,i,r,0),bo(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Kb(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Tp(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(iM(c));for(i.sort(Zb),r=0;r<i.length;r++)e=Jb(i[r],e);return e}function Zb(s,t){return s.x-t.x}function Jb(s,t){const e=Qb(s,t);if(!e)return t;const n=Rp(e,s);return Bs(n,n.next),Bs(e,e.next)}function Qb(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&xr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Mo(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&tM(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function tM(s,t){return De(s.prev,s,t.prev)<0&&De(t.next,s,s.next)<0}function eM(s,t,e,n){let i=s;do i.z===0&&(i.z=Hc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,nM(i)}function nM(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Hc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function iM(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function xr(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function sM(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!rM(s,t)&&(Mo(s,t)&&Mo(t,s)&&oM(s,t)&&(De(s.prev,s,t.prev)||De(s,t.prev,t))||nl(s,t)&&De(s.prev,s,s.next)>0&&De(t.prev,t,t.next)>0)}function De(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function nl(s,t){return s.x===t.x&&s.y===t.y}function Ap(s,t,e,n){const i=xa(De(s,t,e)),r=xa(De(s,t,n)),o=xa(De(e,n,s)),a=xa(De(e,n,t));return!!(i!==r&&o!==a||i===0&&va(s,e,t)||r===0&&va(s,n,t)||o===0&&va(e,s,n)||a===0&&va(e,t,n))}function va(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function xa(s){return s>0?1:s<0?-1:0}function rM(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ap(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Mo(s,t){return De(s.prev,s,s.next)<0?De(s,t,s.next)>=0&&De(s,s.prev,t)>=0:De(s,t,s.prev)<0||De(s,s.next,t)<0}function oM(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Rp(s,t){const e=new Gc(s.i,s.x,s.y),n=new Gc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wd(s,t,e,n){const i=new Gc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function So(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Gc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function aM(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class rs{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return rs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Ed(t),Td(n,t);let o=t.length;e.forEach(Ed);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Td(n,e[l]);const a=$b.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Ed(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Td(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Eh extends $e{constructor(t=new el([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new he(i,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:lM;let v,x=!1,C,A,E,N;m&&(v=m.getSpacedPoints(h),x=!0,d=!1,C=m.computeFrenetFrames(h,!1),A=new w,E=new w,N=new w),d||(p=0,f=0,g=0,_=0);const k=a.extractPoints(c);let b=k.shape;const S=k.holes;if(!rs.isClockWise(b)){b=b.reverse();for(let P=0,ot=S.length;P<ot;P++){const J=S[P];rs.isClockWise(J)&&(S[P]=J.reverse())}}const et=rs.triangulateShape(b,S),D=b;for(let P=0,ot=S.length;P<ot;P++){const J=S[P];b=b.concat(J)}function H(P,ot,J){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(ot,J)}const V=b.length,z=et.length;function X(P,ot,J){let xt,st,wt;const mt=P.x-ot.x,bt=P.y-ot.y,Xt=J.x-P.x,L=J.y-P.y,M=mt*mt+bt*bt,tt=mt*L-bt*Xt;if(Math.abs(tt)>Number.EPSILON){const rt=Math.sqrt(M),vt=Math.sqrt(Xt*Xt+L*L),dt=ot.x-bt/rt,St=ot.y+mt/rt,Nt=J.x-L/vt,gt=J.y+Xt/vt,yt=((Nt-dt)*L-(gt-St)*Xt)/(mt*L-bt*Xt);xt=dt+mt*yt-P.x,st=St+bt*yt-P.y;const Yt=xt*xt+st*st;if(Yt<=2)return new Mt(xt,st);wt=Math.sqrt(Yt/2)}else{let rt=!1;mt>Number.EPSILON?Xt>Number.EPSILON&&(rt=!0):mt<-Number.EPSILON?Xt<-Number.EPSILON&&(rt=!0):Math.sign(bt)===Math.sign(L)&&(rt=!0),rt?(xt=-bt,st=mt,wt=Math.sqrt(M)):(xt=mt,st=bt,wt=Math.sqrt(M/2))}return new Mt(xt/wt,st/wt)}const it=[];for(let P=0,ot=D.length,J=ot-1,xt=P+1;P<ot;P++,J++,xt++)J===ot&&(J=0),xt===ot&&(xt=0),it[P]=X(D[P],D[J],D[xt]);const ct=[];let lt,W=it.concat();for(let P=0,ot=S.length;P<ot;P++){const J=S[P];lt=[];for(let xt=0,st=J.length,wt=st-1,mt=xt+1;xt<st;xt++,wt++,mt++)wt===st&&(wt=0),mt===st&&(mt=0),lt[xt]=X(J[xt],J[wt],J[mt]);ct.push(lt),W=W.concat(lt)}for(let P=0;P<p;P++){const ot=P/p,J=f*Math.cos(ot*Math.PI/2),xt=g*Math.sin(ot*Math.PI/2)+_;for(let st=0,wt=D.length;st<wt;st++){const mt=H(D[st],it[st],xt);_t(mt.x,mt.y,-J)}for(let st=0,wt=S.length;st<wt;st++){const mt=S[st];lt=ct[st];for(let bt=0,Xt=mt.length;bt<Xt;bt++){const L=H(mt[bt],lt[bt],xt);_t(L.x,L.y,-J)}}}const kt=g+_;for(let P=0;P<V;P++){const ot=d?H(b[P],W[P],kt):b[P];x?(E.copy(C.normals[0]).multiplyScalar(ot.x),A.copy(C.binormals[0]).multiplyScalar(ot.y),N.copy(v[0]).add(E).add(A),_t(N.x,N.y,N.z)):_t(ot.x,ot.y,0)}for(let P=1;P<=h;P++)for(let ot=0;ot<V;ot++){const J=d?H(b[ot],W[ot],kt):b[ot];x?(E.copy(C.normals[P]).multiplyScalar(J.x),A.copy(C.binormals[P]).multiplyScalar(J.y),N.copy(v[P]).add(E).add(A),_t(N.x,N.y,N.z)):_t(J.x,J.y,u/h*P)}for(let P=p-1;P>=0;P--){const ot=P/p,J=f*Math.cos(ot*Math.PI/2),xt=g*Math.sin(ot*Math.PI/2)+_;for(let st=0,wt=D.length;st<wt;st++){const mt=H(D[st],it[st],xt);_t(mt.x,mt.y,u+J)}for(let st=0,wt=S.length;st<wt;st++){const mt=S[st];lt=ct[st];for(let bt=0,Xt=mt.length;bt<Xt;bt++){const L=H(mt[bt],lt[bt],xt);x?_t(L.x,L.y+v[h-1].y,v[h-1].x+J):_t(L.x,L.y,u+J)}}}Z(),Y();function Z(){const P=i.length/3;if(d){let ot=0,J=V*ot;for(let xt=0;xt<z;xt++){const st=et[xt];Ct(st[2]+J,st[1]+J,st[0]+J)}ot=h+p*2,J=V*ot;for(let xt=0;xt<z;xt++){const st=et[xt];Ct(st[0]+J,st[1]+J,st[2]+J)}}else{for(let ot=0;ot<z;ot++){const J=et[ot];Ct(J[2],J[1],J[0])}for(let ot=0;ot<z;ot++){const J=et[ot];Ct(J[0]+V*h,J[1]+V*h,J[2]+V*h)}}n.addGroup(P,i.length/3-P,0)}function Y(){const P=i.length/3;let ot=0;ut(D,ot),ot+=D.length;for(let J=0,xt=S.length;J<xt;J++){const st=S[J];ut(st,ot),ot+=st.length}n.addGroup(P,i.length/3-P,1)}function ut(P,ot){let J=P.length;for(;--J>=0;){const xt=J;let st=J-1;st<0&&(st=P.length-1);for(let wt=0,mt=h+p*2;wt<mt;wt++){const bt=V*wt,Xt=V*(wt+1),L=ot+xt+bt,M=ot+st+bt,tt=ot+st+Xt,rt=ot+xt+Xt;Tt(L,M,tt,rt)}}}function _t(P,ot,J){l.push(P),l.push(ot),l.push(J)}function Ct(P,ot,J){q(P),q(ot),q(J);const xt=i.length/3,st=y.generateTopUV(n,i,xt-3,xt-2,xt-1);I(st[0]),I(st[1]),I(st[2])}function Tt(P,ot,J,xt){q(P),q(ot),q(xt),q(ot),q(J),q(xt);const st=i.length/3,wt=y.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);I(wt[0]),I(wt[1]),I(wt[3]),I(wt[1]),I(wt[2]),I(wt[3])}function q(P){i.push(l[P*3+0]),i.push(l[P*3+1]),i.push(l[P*3+2])}function I(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cM(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ga[i.type]().fromJSON(i)),new Eh(n,t.options)}}const lM={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Mt(r,o),new Mt(a,l),new Mt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-u),new Mt(d,1-g),new Mt(_,1-m)]:[new Mt(a,1-l),new Mt(h,1-u),new Mt(f,1-g),new Mt(p,1-m)]}};function cM(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Th extends wh{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Th(t.radius,t.detail)}}class yr extends $e{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new w,g=new Mt;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const p=_*(n+1);for(let m=0;m<n;m++){const y=m+p,v=y,x=y+n+1,C=y+n+2,A=y+1;a.push(v,x,A),a.push(x,C,A)}}this.setIndex(a),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Va extends $e{constructor(t=new el([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new he(i,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;rs.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const y=g[p];rs.isClockWise(y)===!0&&(g[p]=y.reverse())}const _=rs.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const y=g[p];f=f.concat(y)}for(let p=0,m=f.length;p<m;p++){const y=f[p];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=_.length;p<m;p++){const y=_[p],v=y[0]+u,x=y[1]+u,C=y[2]+u;n.push(v,x,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return hM(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Va(n,t.curveSegments)}}function hM(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class vi extends $e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new w,d=new w,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const y=[],v=m/n;let x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const A=C/e;u.x=-t*Math.cos(i+A*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+A*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(A+x,1-v),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const v=h[m][y+1],x=h[m][y],C=h[m+1][y],A=h[m+1][y+1];(m!==0||o>0)&&f.push(v,x,A),(m!==n-1||l<Math.PI)&&f.push(x,C,A)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class il extends $e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new w,u=new w,d=new w;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(_,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class sl extends $e{constructor(t=new wp(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new w,l=new w,c=new Mt;let h=new w;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function _(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),y(),m()}function p(v){h=t.getPointAt(v/e,h);const x=o.normals[v],C=o.binormals[v];for(let A=0;A<=i;A++){const E=A/i*Math.PI*2,N=Math.sin(E),k=-Math.cos(E);l.x=k*x.x+N*C.x,l.y=k*x.y+N*C.y,l.z=k*x.z+N*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let x=1;x<=i;x++){const C=(i+1)*(v-1)+(x-1),A=(i+1)*v+(x-1),E=(i+1)*v+x,N=(i+1)*(v-1)+x;g.push(C,A,N),g.push(A,E,N)}}function y(){for(let v=0;v<=e;v++)for(let x=0;x<=i;x++)c.x=v/e,c.y=x/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new sl(new Ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ah extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ni extends Ah{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class rl extends oi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ht(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}function ya(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function uM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function dM(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Ad(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Cp(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class Io{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class fM extends Io{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mr,endingEnd:mr}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case gr:r=t,a=2*e-n;break;case Da:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gr:o=t,l=2*n-e;break;case Da:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*p+(1.5+f)*_+.5*g,x=f*p-f*_;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+y*o[c+C]+v*o[l+C]+x*o[u+C];return r}}class Lp extends Io{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class pM extends Io{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class bi{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ya(e,this.TimeBufferType),this.values=ya(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ya(t.times,Array),values:ya(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pM(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fM(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xo:e=this.InterpolantFactoryMethodDiscrete;break;case Lr:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&uM(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yl,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Lr;class Or extends bi{}Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=xo;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;class Pp extends bi{}Pp.prototype.ValueTypeName="color";class Nr extends bi{}Nr.prototype.ValueTypeName="number";class mM extends Io{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)_e.slerpFlat(r,0,o,c-a,o,c,l);return r}}class zs extends bi{InterpolantFactoryMethodLinear(t){return new mM(this.times,this.values,this.getValueSize(),t)}}zs.prototype.ValueTypeName="quaternion";zs.prototype.DefaultInterpolation=Lr;zs.prototype.InterpolantFactoryMethodSmooth=void 0;class kr extends bi{}kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=xo;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;class Dr extends bi{}Dr.prototype.ValueTypeName="vector";class Vc{constructor(t,e=-1,n,i=hh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Zn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(_M(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(bi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=dM(l);l=Ad(l,1,h),c=Ad(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Nr(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const p=[],m=[];Cp(f,p,m,g),p.length!==0&&_.push(new u(d,p,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const p=[],m=[];for(let y=0;y!==d[g].morphTargets.length;++y){const v=d[g];p.push(v.time),m.push(v.morphTarget===_?1:0)}i.push(new Nr(".morphTargetInfluence["+_+"]",p,m))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(Dr,f+".position",d,"pos",i),n(zs,f+".quaternion",d,"rot",i),n(Dr,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function gM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Nr;case"vector":case"vector2":case"vector3":case"vector4":return Dr;case"color":return Pp;case"quaternion":return zs;case"bool":case"boolean":return Or;case"string":return kr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function _M(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=gM(s.type);if(s.times===void 0){const e=[],n=[];Cp(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const es={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class vM{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const xM=new vM;class Br{constructor(t){this.manager=t!==void 0?t:xM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Br.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ri={};class yM extends Error{constructor(t,e){super(t),this.response=e}}class Ip extends Br{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=es.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Ri[t]!==void 0){Ri[t].push({onLoad:e,onProgress:n,onError:i});return}Ri[t]=[],Ri[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ri[t],u=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0;let _=0;const p=new ReadableStream({start(m){y();function y(){u.read().then(({done:v,value:x})=>{if(v)m.close();else{_+=x.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let A=0,E=h.length;A<E;A++){const N=h[A];N.onProgress&&N.onProgress(C)}m.enqueue(x),y()}})}}});return new Response(p)}else throw new yM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{es.add(t,c);const h=Ri[t];delete Ri[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Ri[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ri[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class bM extends Br{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=es.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=yo("img");function l(){h(),es.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class MM extends Br{constructor(t){super(t)}load(t,e,n,i){const r=new je,o=new bM(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class ol extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}const Jl=new Jt,Rd=new w,Cd=new w;class Rh{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _h,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rd),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class SM extends Rh{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Pr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Np extends ol{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new SM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ld=new Jt,jr=new w,Ql=new w;class wM extends Rh{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),jr.setFromMatrixPosition(t.matrixWorld),n.position.copy(jr),Ql.copy(n.position),Ql.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ql),n.updateMatrixWorld(),i.makeTranslation(-jr.x,-jr.y,-jr.z),Ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld)}}class EM extends ol{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new wM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class TM extends Rh{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ch extends ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new TM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Dp extends ol{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class po{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class AM extends Br{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=es.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return es.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),es.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});es.add(t,l),r.manager.itemStart(t)}}class RM{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Pd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Pd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Pd(){return(typeof performance>"u"?Date:performance).now()}class CM{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){_e.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const o=this._workIndex*r;_e.multiplyQuaternionsFlat(t,o,t,e,t,n),_e.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){const a=e+o;t[a]=t[a]+t[n+o]*i}}}const Lh="\\[\\]\\.:\\/",LM=new RegExp("["+Lh+"]","g"),Ph="[^"+Lh+"]",PM="[^"+Lh.replace("\\.","")+"]",IM=/((?:WC+[\/:])*)/.source.replace("WC",Ph),NM=/(WCOD+)?/.source.replace("WCOD",PM),DM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),UM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),FM=new RegExp("^"+IM+NM+DM+UM+"$"),OM=["material","materials","bones","map"];class kM{constructor(t,e,n){const i=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ge{constructor(t,e,n){this.path=e,this.parsedPath=n||ge.parseTrackName(e),this.node=ge.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ge.Composite(t,e,n):new ge(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(LM,"")}static parseTrackName(t){const e=FM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);OM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=ge.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ge.Composite=kM;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class BM{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,o=r.length,a=new Array(o),l={endingStart:mr,endingEnd:mr};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=B0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case H0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case hh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const o=n===z0;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===k0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=gr,i.endingEnd=gr):(t?i.endingStart=this.zeroSlopeAtStart?gr:mr:i.endingStart=Da,e?i.endingEnd=this.zeroSlopeAtEnd?gr:mr:i.endingEnd=Da)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}}const zM=new Float32Array(1);class HM extends Hs{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const d=i[u],f=d.name;let g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const _=e&&e._propertyBindings[u].binding.parsedPath;g=new CM(ge.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Lp(new Float32Array(2),new Float32Array(2),1,zM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let o=typeof t=="string"?Vc.findByName(i,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=hh),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new BM(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){const n=e||this._root,i=n.uuid,r=typeof t=="string"?Vc.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Id=new Jt;class GM{constructor(t,e,n=0,i=1/0){this.ray=new Po(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new mh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Id.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Id),this}intersectObject(t,e=!0,n=[]){return Wc(t,this,n,e),n.sort(Nd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Wc(t[i],this,n,e);return n.sort(Nd),n}}function Nd(s,t){return s.distance-t.distance}function Wc(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)Wc(i[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lh);function as(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new $e;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Dd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const g=Dd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Dd(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ke(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Ud(s,t){if(t===G0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Uc||t===Zf){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Uc)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}const Cn=-1.1,Up=.88,Fp=.92,wo=Up,Eo=Fp,VM=1.33,WM=[{x:-.893,z:-.325},{x:-1.182,z:-.923},{x:-1.046,z:-1.61},{x:-.588,z:-2.193},{x:.588,z:-2.193},{x:1.046,z:-1.61},{x:1.182,z:-.923},{x:.893,z:-.325}];function Ih(s){if(s===9)return{seats:WM.map(a=>({...a})),dealer:{x:0,z:-2.3}};const t=Math.max(1,s-1),e=Math.ceil(t/2),n=270/t,i=(a,l)=>{const c=a*Math.PI/180;return{x:Math.cos(c)*wo*l,z:Cn+Math.sin(c)*Eo*l}},r=[];let o={x:0,z:-2.3};for(let a=0;a<=t;a++){const l=135+a*n;a===e?o=i(l,1.3):r.push(i(l,VM))}return{seats:r,dealer:o}}function $M(s){const t=-s.x,e=Cn-s.z,n=Math.hypot(t,e)||1,i={x:t/n,z:e/n};return{toC:i,side:{x:-i.z,z:i.x}}}const XM=[100,500,1e3,5e3,25e3,1e5,5e5,25e5],qM=20;function YM(s,t=100){const e=s.filter(a=>a>0);if(!e.length)return t;const n=e.reduce((a,l)=>a+l,0)/e.length,i=Math.max(t,n/qM),r=10**Math.floor(Math.log10(i)),o=i/r;return(o<1.5?1:o<3.5?2:o<7.5?5:10)*r}function jM(s,t,e=0,n=10,i=120){if(!(s>0)||!(t>0))return[];const r=Math.min(i,Math.max(1,Math.round(s/t))),o=[];for(let a=r,l=0;a>0;l++){const c=Math.min(n,a);o.push({denom:(e*3+l*5)%XM.length,count:c}),a-=c}return o}function KM(s,t,e){const n=new Set(s),i=[];for(let r=1;r<=e;r++){const o=(t+r)%e;n.has(o)&&i.push(o)}return[...i,...i]}const le={dealGap:.15,dealWindup:.105,dealGrip:.067,dealReturn:.045,dealFly:.28,burnFly:.18,boardFirst:.33,boardGap:.16,boardSlide:.3,flipGap:.14,flip:.22,riverSlowWait:.7,riverSlowFlip:1.1};function ZM(s){return s>0?Math.round((le.dealWindup+(s-1)*le.dealGap+le.dealFly+.12)*1e3):0}function Op(s,t){const e=s==="flop"?3:1,n=s==="river"&&t,i=n?le.riverSlowFlip:le.flip,r=le.boardFirst+(e-1)*le.boardGap+le.boardSlide+(n?le.riverSlowWait:0),o=Array.from({length:e},(a,l)=>({release:le.boardFirst+l*le.boardGap,flip:r+l*le.flipGap}));return{slow:n,flipDuration:i,cards:o,end:r+(e-1)*le.flipGap+i+(n?.5:.12)}}function JM(s,t){return Math.round(Op(s,t).end*1e3)}const fn={line:.632,oppCard:.62,cardGap:0,puckR:.1,tentScale:1,boardZ:-.948,pot:[-.16,.749],normal:{pull:.236,cards:[-10.366,.754],stack:[4.788,.742],bet:[12.883,.366],puck:[9.823,.209],tent:[-2.754,.513],fold:[-2.754,.513],show:[7,.6]},near:{pull:.555,cards:[-9.752,.751],stack:[3.306,.741],bet:[26.002,.563],puck:[4.928,.749],tent:[6.414,.513],fold:[6.414,.513],show:[0,.86]},hero:{stack:{x:.36,z:-.3},bet:{x:-.074,z:-.756},puck:{x:-.333,z:-.404},tent:{x:.006,z:-.614},fold:{x:.006,z:-.614},showTent:{x:0,z:-.468,scale:.52}},hole:[{x:-.108,z:-.52,ry:.06},{x:.108,z:-.52,ry:-.06}],heroShowZ:-.5,fold:{push:[0,0],across:.008,jitter:.004,spread:[.01,.025],yaw:.18,twist:[.03,.1]},heroFold:{scale:.62,across:.01,jitter:.005,spread:[.015,.035],yaw:.18,twist:[.03,.1]}},Fd=fn.line,Od=.104;function QM(s){const t=s<=4?2:3,e=Math.ceil(s/t);return Array.from({length:s},(n,i)=>{const r=i/t|0,o=Math.min(t,s-r*t);return{a:(i%t-(o-1)/2)*Od,b:(r-(e-1)/2)*Od}})}function kd(s,t=fn){const e=Ih(s).dealer,n=Math.atan2((e.z-Cn)/Eo,e.x/wo)+t.pot[0]*Math.PI/180;return{x:Math.cos(n)*wo*t.pot[1],z:Cn+Math.sin(n)*Eo*t.pot[1]}}function tS(s,t=fn){const e=Ih(s),n=[],i=t.hero;n.push({L:0,seat:{x:0,z:0},sign:0,toC:{x:0,z:-1},side:{x:1,z:0},near:!1,cards:{x:0,z:-.5},stack:i.stack,bet:i.bet,puck:i.puck,tent:i.tent,fold:i.fold,show:{x:0,z:-.53}});for(let r=1;r<s;r++){const o=e.seats[r-1],a=r===1||r===s-1,l=o.x<0?1:-1,c=Math.atan2((o.z-Cn)/Eo,o.x/wo)*180/Math.PI,h=a?t.near:t.normal,u=a?90:-90,d=(c-u+540)%360-180,f=u+d*(1-h.pull),g=(m,[y,v])=>{const x=(m+l*y)*Math.PI/180;return{x:Math.cos(x)*wo*v,z:Cn+Math.sin(x)*Eo*v}},{toC:_,side:p}=$M(o);n.push({L:r,seat:o,sign:l,toC:_,side:p,near:a,cards:g(c,h.cards),stack:g(c,h.stack),bet:g(f,h.bet),puck:g(f,h.puck),tent:g(f,h.tent),fold:g(f,h.fold),show:g(c,h.show)})}return n}function eS(s,t){const e=(o,a)=>o+t()*(a-o),n=e(s.push[0],s.push[1]),i=e(-s.across,s.across),r=e(-s.yaw,s.yaw);return[0,1].map(o=>{const a=n+e(-s.jitter,s.jitter),l=i+(o-.5)*e(s.spread[0],s.spread[1]);return{u:a,w:l,yaw:r+(o?1:-1)*e(s.twist[0],s.twist[1])}})}function nS(s,t){const e=(r,o)=>r+t()*(o-r),n=e(-s.across,s.across),i=e(-s.yaw,s.yaw);return[0,1].map(r=>{const o=e(-s.jitter,s.jitter);return{dx:n+(r-.5)*e(s.spread[0],s.spread[1]),dz:o,ry:i+(r?1:-1)*e(s.twist[0],s.twist[1])}})}const iS=""+new URL("bracelet-event-DPGtY2_l.glb",import.meta.url).href,sS=""+new URL("prize-wall-DEzAyfVP.glb",import.meta.url).href,rS=vm,Ce=Bf(rS);let Kr=null;function oS(){if(Kr)return Kr;try{Kr=Object.assign({"../../packs/wcop-2026-e25/look/awards/bracelet-event.glb":iS,"../../packs/wcop-2026-e25/look/awards/prize-wall.glb":sS})}catch{Kr={}}return Kr}function No(s){return typeof s!="string"?null:s.startsWith("game:")?`./${s.slice(5)}`:s.startsWith("pack:")?oS()[`../../packs/${s.slice(5)}`]??null:null}const ae={ink:"#1a1423",black:"#120d1c",cream:"#fff5dc",white:"#ffffff",wine:"#a3172f",plumDark:"#2a2238",amberDark:"#f5c02e",wood:"#b07a4f",red:"#e83b3b",navy:"#1a2f6e",teal:"#2ec4a8",grey:"#7d7396",olive:"#2e9a4f",brown:"#7a4a2c",skin:"#ffd9b8",blue:"#2a5bd7",orange:"#f07f1f",sky:"#4fa3ff",beigeDark:"#cdb48a"},Kn='"Avenir Next", "Arial Black", "Helvetica Neue", Arial, sans-serif';function Fn(s,t,e,{repeat:n=!1,mip:i=!0}={}){const r=document.createElement("canvas");r.width=s,r.height=t;const o=r.getContext("2d");e(o,s,t);const a=new Ib(r);return a.magFilter=on,a.minFilter=i?_i:on,a.generateMipmaps=i,a.anisotropy=4,n&&(a.wrapS=a.wrapT=ks),a.userData.base=r,a.userData.refresh=()=>{a.needsUpdate=!0},a}function zr(s,t,e=null){if(!t)return Promise.resolve(!1);const n=No(t);return n?Ra(n).then(i=>{const r=s.userData.base,[o,a,l,c]=e??[0,0,r.width,r.height],h=r.getContext("2d");return h.clearRect(o,a,l,c),h.drawImage(i,o,a,l,c),s.userData.refresh(),!0},()=>(console.warn(`[look] image failed to load: ${t}`),!1)):(console.warn(`[look] asset not found: ${t}`),Promise.resolve(!1))}function os(s,t,e,n,i){s.measureText(t).width>i?s.fillText(t,e,n,i):s.fillText(t,e,n)}function mo(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}function ls(s,t,e,n,i,r){s.fillStyle=r;const o=i*.27;if(t==="h")s.beginPath(),s.moveTo(e,n+i*.48),s.bezierCurveTo(e-i*.62,n+i*.05,e-i*.45,n-i*.55,e,n-i*.22),s.bezierCurveTo(e+i*.45,n-i*.55,e+i*.62,n+i*.05,e,n+i*.48),s.fill();else if(t==="d")s.beginPath(),s.moveTo(e,n-i*.52),s.quadraticCurveTo(e+i*.16,n-i*.16,e+i*.4,n),s.quadraticCurveTo(e+i*.16,n+i*.16,e,n+i*.52),s.quadraticCurveTo(e-i*.16,n+i*.16,e-i*.4,n),s.quadraticCurveTo(e-i*.16,n-i*.16,e,n-i*.52),s.fill();else if(t==="s")s.beginPath(),s.moveTo(e,n-i*.5),s.bezierCurveTo(e+i*.62,n-i*.02,e+i*.45,n+i*.5,e+i*.04,n+i*.18),s.lineTo(e-i*.04,n+i*.18),s.bezierCurveTo(e-i*.45,n+i*.5,e-i*.62,n-i*.02,e,n-i*.5),s.fill(),s.beginPath(),s.moveTo(e-i*.05,n+i*.1),s.lineTo(e+i*.05,n+i*.1),s.lineTo(e+i*.17,n+i*.5),s.lineTo(e-i*.17,n+i*.5),s.closePath(),s.fill();else{s.beginPath();for(const[a,l]of[[0,-.22],[-.23,.08],[.23,.08]])s.moveTo(e+a*i+o,n+l*i),s.arc(e+a*i,n+l*i,o,0,Math.PI*2);s.fill(),s.beginPath(),s.moveTo(e-i*.05,n),s.lineTo(e+i*.05,n),s.lineTo(e+i*.17,n+i*.5),s.lineTo(e-i*.17,n+i*.5),s.closePath(),s.fill()}}const go=128,di=178;function aS(s){mo(s,2,2,go-4,di-4,11)}const tc=new Map;function Ra(s){return tc.has(s)||tc.set(s,new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=s})),tc.get(s)}function lS(s,t){const{paper:e,border:n,ink:i}=t.cards.back;aS(s),s.fillStyle=e,s.fill(),s.lineWidth=2.5,s.strokeStyle=n,s.stroke(),mo(s,10,10,go-20,di-20,4),s.fillStyle=e,s.fill(),s.save(),s.clip(),s.strokeStyle=i,s.lineWidth=3.2;for(let r=-di;r<go+di;r+=9)s.beginPath(),s.moveTo(r,0),s.lineTo(r+di,di),s.stroke(),s.beginPath(),s.moveTo(r,di),s.lineTo(r+di,0),s.stroke();s.restore();for(const[r,o,a]of[[24,30,!1],[go-24-70,di-30-26,!0]]){s.save(),s.translate(r+35,o+13),a&&s.rotate(Math.PI),s.fillStyle=e,s.fillRect(-35,-13,70,26),s.strokeStyle=i,s.lineWidth=2,s.strokeRect(-35,-13,70,26),ls(s,t.logo.symbol,-22,0,16,i),s.fillStyle=i,s.font=`800 10px ${Kn}`,s.textAlign="left",s.textBaseline="middle";const[l,c]=t.logo.words;c===void 0?os(s,l,-12,.5,45):(os(s,l,-12,-5,45),os(s,c,-12,6,45)),s.restore()}}const Ie={W:2048,H:1024,cw:157,ch:204,fx:4,fy:2,fw:148,fh:199},cS="A23456789TJQK",hS="shdc";function $c(s,t){const e=s?cS.indexOf(s):0,n=s?hS.indexOf(t):4;if(e<0||n<0)throw new Error(`沒有這張牌:${s}${t}`);const i=e*Ie.cw+Ie.fx,r=n*Ie.ch+Ie.fy;return[i/Ie.W,1-(r+Ie.fh)/Ie.H,(i+Ie.fw)/Ie.W,1-r/Ie.H]}function uS(s=Ce){const t=Fn(Ie.W,Ie.H,o=>{o.save(),o.translate(Ie.fx,4*Ie.ch+Ie.fy),o.scale(Ie.fw/go,Ie.fh/di),lS(o,s),o.restore()}),e="./cards/atlas.webp";let n=No(s.cards.face);n||(console.warn(`[look] asset not found: ${s.cards.face}`),n=e);const r=(n===e?Ra(n):Ra(n).catch(()=>(console.warn(`[look] image failed to load: ${s.cards.face}`),Ra(e)))).then(o=>{t.userData.base.getContext("2d").drawImage(o,0,0,Ie.W,Ie.H),t.userData.refresh()}).then(()=>zr(t,s.cards.back.image,[Ie.fx,4*Ie.ch+Ie.fy,Ie.fw,Ie.fh]));return{tex:t,ready:r}}function dS(s=Ce){return Fn(128,128,t=>{const e="rgb(0,255,0)",n="rgb(0,0,255)",i="rgb(255,0,0)",r="rgb(255,255,255)";t.fillStyle="rgb(0,0,0)",t.fillRect(0,0,128,128);for(let l=0;l<8;l++)t.fillStyle=l%2?n:e,t.fillRect(l*8+2,112,4,16);const o=96,a=32;for(let l=0;l<8;l++){const c=l/8*Math.PI*2-.16,h=c+.32;t.fillStyle=l%2?n:e,t.beginPath(),t.arc(o,a,31,c,h),t.arc(o,a,24,h,c,!0),t.closePath(),t.fill()}t.fillStyle=i,t.beginPath(),t.arc(o,a,19,0,Math.PI*2),t.fill(),t.strokeStyle=r,t.lineWidth=1.6,t.beginPath(),t.arc(o,a,16,0,Math.PI*2),t.stroke(),ls(t,s.logo.symbol,o,a,16,r)})}function fS(){return Fn(256,128,s=>{s.fillStyle=ae.white,s.fillRect(0,0,256,128),s.strokeStyle="#c9c2d8",s.lineWidth=3,s.beginPath(),s.arc(64,64,56,0,Math.PI*2),s.stroke(),s.fillStyle=ae.ink,s.font=`900 23px ${Kn}`,s.textAlign="center",s.textBaseline="middle",s.fillText("DEALER",64,65),s.fillStyle=ae.ink,s.fillRect(128,0,128,10),s.fillRect(128,118,128,10)})}const To={side:.2,round:.022,box:.2,minX:-.1,minY:-.0577};function kp(s=1){const t=To.side*Math.sqrt(3)/2*s,e=To.side*s;return[[0,2*t/3],[-e/2,-t/3],[e/2,-t/3]]}function pS(){const s=To,t=([n,i])=>[128*(n-s.minX)/s.box,128*(1-(i-s.minY)/s.box)],e=(n,i,r)=>{const o=kp(i).map(t);n.beginPath();for(let a=0;a<3;a++){const l=o[a],c=o[(a+1)%3],h=o[(a+2)%3],u=[(l[0]+c[0])/2,(l[1]+c[1])/2];a===0&&n.moveTo(u[0],u[1]),n.arcTo(c[0],c[1],h[0],h[1],r),n.lineTo((c[0]+h[0])/2,(c[1]+h[1])/2)}n.closePath()};return Fn(256,128,n=>{n.fillStyle="#d3202f",n.fillRect(0,0,256,128),n.fillStyle="#a3172f",n.fillRect(128,0,128,128),n.strokeStyle=ae.white,n.lineWidth=4.5,e(n,.8,8),n.stroke(),n.fillStyle=ae.white,n.font=`900 21px ${Kn}`,n.textAlign="center",n.textBaseline="middle";const[i,r]=t([0,0]);n.fillText("ALL IN",i,r+6)})}function mS(s=Ce){const t=s.table.felt,e=Fn(512,512,(n,i,r)=>{n.fillStyle=t.color,n.fillRect(0,0,i,r),n.strokeStyle=t.line,n.lineWidth=5,n.beginPath(),n.ellipse(i/2,r/2,i/2*Fd,r/2*Fd,0,0,Math.PI*2),n.stroke(),ls(n,s.logo.symbol,i/2,66,44,t.mark)});return zr(e,t.image),e}function gS(s=Ce){const t=s.venue.hall.carpet,e=Fn(128,128,n=>{n.fillStyle=t.base,n.fillRect(0,0,128,128);for(const[i,r]of[[32,32],[96,96]]){n.strokeStyle=t.ring,n.lineWidth=4,n.beginPath(),n.arc(i,r,18,0,Math.PI*2),n.stroke(),n.strokeStyle=t.innerRing,n.lineWidth=3,n.beginPath(),n.arc(i,r,9,0,Math.PI*2),n.stroke(),n.fillStyle=t.dots;for(let o=0;o<8;o++){const a=o/8*Math.PI*2;n.beginPath(),n.arc(i+Math.cos(a)*25,r+Math.sin(a)*25,3.5,0,Math.PI*2),n.fill()}n.fillStyle=t.center,n.beginPath(),n.arc(i,r,4,0,Math.PI*2),n.fill()}for(const[i,r]of[[96,32],[32,96]])n.fillStyle=t.diamond,n.beginPath(),n.moveTo(i,r-16),n.lineTo(i+16,r),n.lineTo(i,r+16),n.lineTo(i-16,r),n.closePath(),n.fill(),n.strokeStyle=t.diamondEdge,n.lineWidth=3,n.stroke(),n.fillStyle=t.diamondDot,n.beginPath(),n.arc(i,r,3,0,Math.PI*2),n.fill()},{repeat:!0});return zr(e,t.image),e}function _S(s=Ce){const t=s.venue.hall.wall,e=Fn(128,128,n=>{n.fillStyle=t.base,n.fillRect(0,0,128,128),n.strokeStyle=t.panel,n.lineWidth=3,n.strokeRect(14,14,100,66),n.fillStyle=t.panel,n.fillRect(0,0,5,128),n.fillStyle=t.trim,n.fillRect(0,4,128,4),n.fillStyle=t.wainscot,n.fillRect(0,92,128,36),n.fillStyle=t.wainscotTop,n.fillRect(0,92,128,4)},{repeat:!0});return zr(e,t.image),e}function br(s,t=Ce){const e=t.venue.hall.screens,n=Fn(256,128,i=>{const r=i.createLinearGradient(0,0,0,128);if(r.addColorStop(0,e.top),r.addColorStop(1,e.bottom),i.fillStyle=r,i.fillRect(0,0,256,128),i.strokeStyle=e.frame,i.lineWidth=4,i.strokeRect(2,2,252,124),i.textBaseline="middle",s===2||s===3){i.fillStyle=s===2?e.finalBackground:e.handBackground,i.fillRect(4,4,248,120),i.strokeStyle=e.highlight,i.lineWidth=4,i.strokeRect(8,8,240,112),i.textAlign="center",i.font=`900 ${s===2?38:32}px ${Kn}`,i.fillStyle=e.highlight,i.fillText(s===2?"FINAL":"HAND FOR",128,46),i.fillStyle=e.text,i.fillText(s===2?"TABLE":"HAND",128,88);return}if(s===1){i.font=`900 26px ${Kn}`,i.fillStyle=e.highlight,i.fillText("LEVEL 7",16,26),i.font=`700 20px ${Kn}`;for(let l=0;l<3;l++)i.fillStyle=e.text,i.fillText(`${l+1}`,16,60+l*24),i.fillStyle=e.accent,i.fillRect(40,52+l*24,150-l*30,14);return}ls(i,t.logo.symbol,46,64,56,e.text),i.font=`900 40px ${Kn}`;const[o,a]=t.logo.words;if(a===void 0){i.fillStyle=e.text,os(i,o,86,67,162);return}i.fillStyle=e.text,os(i,o,86,46,162),i.fillStyle=e.accent,os(i,a,92,88,156)});return s===0&&zr(n,e.image),n}function vS(s=Ce){const t=s.venue.hall.ceiling,e=Fn(64,64,n=>{n.fillStyle=t.base,n.fillRect(0,0,64,64),n.fillStyle=t.grid,n.fillRect(0,0,64,4),n.fillRect(0,0,4,64),n.fillStyle=t.light,n.beginPath(),n.arc(34,34,5,0,Math.PI*2),n.fill()},{repeat:!0});return zr(e,t.image),e}const rn={cols:16,rows:4,dealer:12,FRONT:0,BACK:1,LEFT:2,RIGHT:3};function xS(s=Ce){const t=s.dealer.far,e=[ae.plumDark,ae.grey,ae.red,ae.blue,ae.cream,ae.olive,ae.orange,ae.black,ae.sky,ae.wine,ae.beigeDark,ae.teal],n=[ae.brown,ae.grey,ae.cream,ae.wood,ae.white,ae.black,ae.amberDark,"#b4accb"],i=(o,a,l,c,h)=>{o.beginPath(),o.ellipse(a,l,c,h,0,0,Math.PI*2),o.fill()},r=(o,a,l,c)=>{const h=l?t.jacket:e[a%e.length],u=n[(a*5+1)%n.length],d=!l&&a%3===0?e[(a+3)%e.length]:null,f=a%2===0;if(c===rn.FRONT||c===rn.BACK){o.fillStyle=h,mo(o,6,62,52,62,16),o.fill(),l&&c===rn.FRONT&&(o.fillStyle=t.shirt,o.fillRect(27,64,10,60),o.fillStyle=t.tie,o.fillRect(28,68,8,5)),o.fillStyle=u;for(const[g,_]of f?[[16,14],[48,14]]:[[8,26],[56,26]])i(o,g,_,9,9);if(i(o,32,38,24,22),d&&(o.fillStyle=d,o.beginPath(),o.ellipse(32,24,24,12,0,Math.PI,Math.PI*2),o.fill(),c===rn.FRONT&&o.fillRect(32,22,26,5)),c===rn.FRONT){if(o.fillStyle=ae.black,o.fillRect(19,42,9,3),o.fillRect(36,42,9,3),!l&&a%2===0){o.fillStyle=ae.white,o.strokeStyle=ae.ink,o.lineWidth=1.5;for(const g of[22,32])o.fillRect(g,74,10,14),o.strokeRect(g,74,10,14)}l&&(o.fillStyle=ae.white,o.fillRect(24,80,16,4))}else l&&(o.fillStyle=t.shirt,o.fillRect(6,62,52,4));return}o.fillStyle=h,mo(o,14,62,38,62,14),o.fill(),l&&(o.fillStyle=t.shirt,o.fillRect(40,64,8,60)),o.fillStyle=u,i(o,f?24:16,f?14:26,8,9),i(o,30,38,21,21),i(o,47,45,10,8),d&&(o.fillStyle=d,o.beginPath(),o.ellipse(30,26,22,11,0,Math.PI,Math.PI*2),o.fill(),o.fillRect(30,24,26,5)),o.fillStyle=ae.black,o.fillRect(40,38,6,3),i(o,56,44,2.5,2.5),o.fillStyle=h,mo(o,34,76,26,12,6),o.fill()};return Fn(1024,512,o=>{for(let a=0;a<=rn.dealer;a++)for(let l=0;l<rn.rows;l++)o.save(),o.translate(a*64,l*128),l===rn.LEFT&&(o.translate(64,0),o.scale(-1,1)),r(o,a,a===rn.dealer,l===rn.LEFT?rn.RIGHT:l),o.restore()})}function yS(s=Ce){const t=s.scoreboard.screen,e=Fn(256,128,()=>{});return e.userData.draw=(n,i)=>{const r=e.userData.base.getContext("2d");r.fillStyle=t.background,r.fillRect(0,0,256,128),r.fillStyle=t.bars,r.fillRect(0,0,256,6),r.fillRect(0,122,256,6),r.textAlign="center",r.textBaseline="middle",r.fillStyle=t.time,r.font=`900 64px ${Kn}`,r.fillText(n,128,52),r.fillStyle=t.info,r.font=`800 24px ${Kn}`,r.fillText(i,128,104),e.userData.refresh()},e}const bS={normal:["normal","smile"],poker:["poker","flat"],happy:["happy","grin"],shock:["shock","o"],think:["think","frown"],blink:["blink",null]},lr=64*(10/14),MS={panda:{iris:"#1a1423",lid:"#24212b",rx:7,ry:7.5},white_cat:{iris:"#1fa7a8",lid:"#f8f5f0",rx:8.5,ry:9}};function Bd(s,t,e,n,i,r){const o=ae.black;s.lineCap="round";const a=(g,_)=>{s.strokeStyle=o,s.lineWidth=3.2,s.beginPath(),s.moveTo(t-9,e-15+g-_*r),s.lineTo(t+9,e-15+g+_*r),s.stroke()};if(i==="happy"){s.strokeStyle=o,s.lineWidth=3.6,s.beginPath(),s.arc(t,e+5,8,Math.PI*1.1,Math.PI*1.9),s.stroke(),a(-3,0);return}if(i==="blink"){s.strokeStyle=o,s.lineWidth=3.4,s.beginPath(),s.moveTo(t-8,e+1),s.lineTo(t+8,e+1),s.stroke(),a(0,n==="leopard"?2:0);return}const l=n==="leopard",c=MS[n],h=i==="shock"?1.25:1,u=(c?.rx??(l?9:7.5))*h,d=(c?.ry??(l?6:8))*h,f=l||!!c||i==="shock"||i==="think";if(s.fillStyle=f?ae.white:o,s.beginPath(),s.ellipse(t,e,u,d,0,0,Math.PI*2),s.fill(),s.strokeStyle=o,s.lineWidth=2.4,s.stroke(),f){const g=i==="think"?-3:0,_=i==="think"?2*r:0,p=i==="shock"?2.6:4.2;s.fillStyle=c&&i!=="shock"?c.iris:l&&i!=="shock"?"#5f8f3a":o,s.beginPath(),s.arc(t+_,e+g,p,0,Math.PI*2),s.fill(),l&&i!=="shock"&&(s.fillStyle=o,s.fillRect(t+_-1,e+g-p,2,p*2))}s.fillStyle=ae.white,s.beginPath(),s.arc(t-u*.35,e-d*.35,1.8,0,Math.PI*2),s.fill(),i==="poker"&&(s.fillStyle=c?c.lid:l?"#d8ccc4":"#7a4a2c",s.fillRect(t-u-2,e-d-2,u*2+4,d+1),s.strokeStyle=o,s.lineWidth=3,s.beginPath(),s.moveTo(t-u,e-1),s.lineTo(t+u,e-1),s.stroke()),a(i==="shock"?-5:i==="think"?-3:0,l&&i==="normal"?2:i==="think"?-2:0)}function zd(s,t,e,n,i,r){const o=e+i/2,a=n+r/2;s.strokeStyle=ae.black,s.lineWidth=2.6,s.lineCap="round",s.beginPath(),t==="smile"?(s.arc(o-6,a-3,6,.15*Math.PI,.9*Math.PI),s.moveTo(o+12,a-2),s.arc(o+6,a-3,6,.1*Math.PI,.85*Math.PI),s.stroke()):t==="flat"?(s.moveTo(o-9,a),s.lineTo(o+9,a),s.stroke()):t==="frown"?(s.arc(o,a+7,8,1.2*Math.PI,1.8*Math.PI),s.stroke()):t==="grin"?(s.moveTo(o-11,a-4),s.lineTo(o+11,a-4),s.arc(o,a-4,11,0,Math.PI),s.closePath(),s.fillStyle="#c8202c",s.fill(),s.stroke()):(s.ellipse(o,a,6,7,0,0,Math.PI*2),s.fillStyle="#c8202c",s.fill(),s.stroke())}function Hd(s,t,e,n){const r="#241d22";if(s.save(),s.translate(t+n*4.5,20+5.5),s.rotate(-n*28*Math.PI/180),s.fillStyle=r,s.beginPath(),s.ellipse(0,0,16.5,21,0,0,Math.PI*2),s.fill(),s.restore(),s.lineCap="round",e==="blink"){s.strokeStyle="#9a939c",s.lineWidth=2.8,s.beginPath(),s.arc(t,15,10,.2*Math.PI,.8*Math.PI),s.stroke();return}if(e==="happy"){s.strokeStyle="#ffffff",s.lineWidth=4.2,s.beginPath(),s.arc(t,27,10,1.17*Math.PI,1.83*Math.PI),s.stroke();return}const o=e==="shock"?1.1:1,a=13.3*o,l=10.7*o;s.fillStyle="#ffffff",s.beginPath(),s.ellipse(t,20,a,l,0,0,Math.PI*2),s.fill();const c=e==="think"?-n*1:e==="shock"?0:-n*2.5,h=e==="think"?-4.5:e==="shock"?0:1.5,u=e==="shock"?.7:1;s.fillStyle="#100c10",s.beginPath(),s.ellipse(t+c,20+h,3.3*u,2.7*u,0,0,Math.PI*2),s.fill(),e==="poker"&&(s.save(),s.beginPath(),s.ellipse(t,20,a+.5,l+.5,0,0,Math.PI*2),s.clip(),s.fillStyle=r,s.fillRect(t-a-1,20-l-1,a*2+2,l*.95),s.restore())}function SS(s,t,e=!1){const[n,i]=bS[t];return Fn(128,64,r=>{if(s==="panda"){Hd(r,34,e?"blink":n,-1),Hd(r,94,e?"blink":n,1),i&&zd(r,i,0,lr,128/3,64-lr);return}Bd(r,34,lr*.62,s,e?"blink":n,1),Bd(r,94,lr*.62,s,e?"blink":n,-1),i&&zd(r,i,0,lr,128/3,64-lr)})}function wS(s,t,e,n,i,r,o){s.fillStyle=i,s.beginPath(),s.arc(t,e,n,0,Math.PI*2),s.fill(),s.fillStyle=r,s.beginPath(),s.arc(t,e,n*.86,0,Math.PI*2),s.fill(),s.fillStyle=i;for(let a=0;a<8;a++){const l=a/8*Math.PI*2;s.save(),s.translate(t+Math.cos(l)*n*.86,e+Math.sin(l)*n*.86),s.rotate(l),s.fillRect(-n*.1,-n*.16,n*.2,n*.32),s.restore()}s.fillStyle=i,s.beginPath(),s.arc(t,e,n*.6,0,Math.PI*2),s.fill(),ls(s,o,t,e+n*.02,n*.75,r)}function ES(s=Ce){const{neon:t,ring:e}=s.venue.final;return Fn(1024,128,n=>{n.fillStyle=e.background,n.fillRect(0,0,1024,128),n.fillStyle=t.teal,n.fillRect(0,0,1024,7),n.fillRect(0,121,1024,7),n.fillStyle=t.violet,n.fillRect(0,11,1024,3),n.fillRect(0,114,1024,3),n.textBaseline="middle",n.textAlign="center",wS(n,110,64,44,e.badgeLight,e.badgeDark,s.logo.symbol),n.font=`900 60px ${Kn}`,n.fillStyle=e.text,os(n,s.logo.words.join(" "),400,66,430),n.font=`900 44px ${Kn}`,n.fillStyle=e.highlight,n.fillText("FINAL TABLE",820,66),ls(n,"h",640,64,30,e.suits),ls(n,"d",990,64,30,e.suits)},{repeat:!0})}function TS(s=Ce){const{neon:t,rail:e}=s.venue.final;return Fn(1024,256,n=>{n.fillStyle=e.background,n.fillRect(0,0,1024,256),n.fillStyle=t.teal,n.fillRect(0,0,1024,14),n.fillStyle=t.violet,n.fillRect(0,240,1024,16),n.textBaseline="middle",n.textAlign="center",n.font=`900 108px ${Kn}`,n.fillStyle=e.text,os(n,s.logo.words.join(" "),360,132,740),[["s",e.text],["h",e.suits],["d",e.suits],["c",e.text]].forEach(([i,r],o)=>ls(n,i,748+o*72,128,62,r))},{repeat:!0})}class ec extends Jn{constructor(t,e,n,i){super(),this.ax=t,this.az=e,this.y=n,this.cz=i}getPoint(t,e=new w){const n=t*Math.PI*2;return e.set(Math.cos(n)*this.ax,this.y,this.cz+Math.sin(n)*this.az)}}function Gd(s,t,e=!1){const n=new Map;for(const i of t){i.updateMatrixWorld(!0);const r=i.geometry.clone().applyMatrix4(i.matrixWorld);n.has(i.material)||n.set(i.material,[]),n.get(i.material).push(r)}for(const[i,r]of n){const o=new Ft(as(r,!1),i);e&&(o.userData.decal=!0),s.add(o)}}function AS({T:s,sprite:t,crowdCols:e,clockTex:n,look:i=Ce}){const r=new Oe;r.visible=!1;const o=[],a=[],l=i.venue.final,c=(H,V={})=>new an({color:H,...V}),h=c(l.neon.teal),u=c(l.neon.violet),d=c(l.lamp),f=c(l.neon.ice),g=c(l.tableGlow),_=s.cz,p=(H,V,z,X=_)=>{const it=new Ft(H.rotateX(-Math.PI/2),V);return it.position.set(0,z,X),it},m=(H,V,z,X,it,ct=160)=>new Ft(new sl(new ec(H,V,z,_),ct,X,5,!0),it);o.push(p(new Er(15,48),c(l.floor),.001,0));const y=new Ft(new Fe(15,15,10,48,1,!0),c(l.wall,{side:cn}));y.position.y=5;const v=new Ft(new Er(15,48).rotateX(Math.PI/2),c(l.ceiling));v.position.y=10,o.push(y,v),a.push(m(14.8,14.8,1.35,.03,h,96),m(14.8,14.8,1.5,.02,u,96)),a.forEach(H=>{H.position.z=-_}),o.push(p(new Er(3.3,64),c(l.stage),.004)),a.push(p(new yr(3.3,3.44,96),h,.006),p(new yr(4.05,4.16,96),u,.006)),a.push(p(new yr(2.3,2.36,80),c(l.stageRing),.006)),a.push(m(s.ax+.2,s.az+.2,s.y-.07,.013,h,120)),a.push(p(new yr(.46,.62,40),g,.008));const x=TS(i);x.repeat.set(-9,1);const C=new Ft(new Fe(6.2,6.2,1.05,96,1,!0),c(16777215,{map:x,side:cn}));C.position.set(0,.525,_),o.push(C),a.push(m(6.2,6.2,1.06,.03,h,120),m(6.2,6.2,.03,.025,u,120));for(const[H,V,z,X,it]of[[6.75,.95,1.3,.64,0],[7.45,1.15,1.3,.66,.5]]){const ct=1.3333333333333333*Math.PI,lt=Math.floor(H*ct/X);for(let W=0;W<lt;W++){const kt=-ct/2+(W+it)/lt*ct,Z=Math.sin(kt)*H,Y=_-Math.cos(kt)*H;o.push(t(z*.5,z,Z,V,Y,(W*7+Math.round(H*3))%e,0,_))}}const A=[c(16777215,{map:br(0,i)}),c(16777215,{map:br(2,i)})];[-46,-23,0,23,46].forEach((H,V)=>{const z=H*Math.PI/180,X=new Ft(new Un(2.6,1.3),A[V%2]);X.position.set(Math.sin(z)*12.5,2.3,-Math.cos(z)*12.5),X.lookAt(0,2.3,0),o.push(X)});const E=ES(i);E.repeat.set(-7,1);const N=new Ft(new Fe(1,1,1,120,1,!0),c(16777215,{map:E,side:cn}));N.scale.set(9.5,1,8.5),N.position.set(0,2.85,_),o.push(N),a.push(m(9.5,8.5,2.35,.045,h),m(9.5,8.5,3.35,.045,u));const k=new ec(9.35,8.35,2.22,_),b=52;for(let H=0;H<b;H++){const V=k.getPoint(H/b),z=new Ft(new Ye(.2,.11,.2),H%2?f:d);z.position.copy(V),a.push(z)}const S=c(l.truss);o.push(m(9.2,8.2,3.55,.05,S),m(9.2,8.2,3.9,.05,S));const $=new ec(9.2,8.2,3.72,_);for(let H=0;H<40;H++){const V=new Ft(new Ye(.05,.38,.05),S);V.position.copy($.getPoint(H/40)),o.push(V)}const et=new Ft(new Ye(2.16,1.12,.06),c(l.clockFrame));et.position.set(0,2.85,_-8.5+.14);const D=new Ft(new Un(2,1),c(16777215,{map:n}));return D.position.set(0,2.85,_-8.5+.18),r.add(et,D),Gd(r,o),Gd(r,a,!0),{group:r,update(H){x.offset.x=(x.offset.x+H*.035)%1,E.offset.x=(E.offset.x-H*.012)%1}}}const Rn={y:.75,cz:-1.1,ax:.88,az:.92},cs=.088*3*(360/484),We=.088*3,Vd=.05,Xc=.0085;let Wi=null;function Ao(){if(Wi)return Wi;const s=new Uint8Array([184,184,184,255,255,255,255,255]);return Wi=new tl(s,2,1,Dn),Wi.minFilter=Wi.magFilter=Ne,Wi.generateMipmaps=!1,Wi.needsUpdate=!0,Wi}function fe(s,t=null,e={}){return new rl({color:s,map:t,gradientMap:Ao(),...e})}class RS extends Jn{constructor(t,e,n,i){super(),this.ax=t,this.az=e,this.y=n,this.cz=i}getPoint(t,e=new w){const n=t*Math.PI*2;return e.set(Math.cos(n)*this.ax,this.y,this.cz+Math.sin(n)*this.az)}}function Wd(s,t){const e=new el;return e.absellipse(0,0,s,t,0,Math.PI*2,!1,0),e}const $d=[0,1,1,1,0,0,1,0];function Bp(s,t,[e,n,i,r]){const o=s.attributes.uv;for(let a=0;a<4;a++)o.setXY(t+a,e+$d[a*2]*(i-e),n+$d[a*2+1]*(r-n));o.needsUpdate=!0}let nc=null;function qc(s){nc??(nc=new an({map:s,alphaTest:.5}));const t=new Un(cs,We).rotateX(-Math.PI/2),e=new Un(cs,We).rotateX(Math.PI/2).translate(0,-5e-4,0),n=as([t,e],!1);Bp(n,4,$c());const i=new Ft(n,nc);return i.userData.sticker=!0,fi(i,null),i}function fi(s,t){s.userData.face!==t&&(s.userData.face=t,Bp(s.geometry,0,t?$c(t[0],t[1]):$c()))}function CS(){const s=new Fe(Vd,Vd,Xc,12,1),t=s.attributes.uv,e=s.index;for(const n of s.groups){const i=new Set;for(let r=n.start;r<n.start+n.count;r++){const o=e.getX(r);if(i.has(o))continue;i.add(o);const a=t.getX(o),l=t.getY(o);n.materialIndex===0?t.setXY(o,a*.5,l*.125):t.setXY(o,.5+a*.5,.5+l*.5)}}return s.clearGroups(),s}const LS=CS(),PS=s=>s.chips.denominations.map(t=>[t.color,...t.edges].map(e=>new Ht(e)));Ce.chips.denominations.length;class IS{constructor(t=1100,e=Ce){this.denoms=PS(e);const n=fe(16777215,dS(e));n.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 accentA;
attribute vec3 accentB;
varying vec3 vAccA;
varying vec3 vAccB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
	vAccA = accentA;
	vAccB = accentB;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAccA;
varying vec3 vAccB;`).replace("#include <map_fragment>","vec4 chipTex = texture2D( map, vMapUv );").replace("#include <color_fragment>",["#include <color_fragment>","vec3 chipBase = diffuseColor.rgb;","float chipInk = chipTex.r * chipTex.g * chipTex.b;","diffuseColor.rgb = mix( diffuseColor.rgb, vAccA, chipTex.g * ( 1.0 - chipTex.r ) );","diffuseColor.rgb = mix( diffuseColor.rgb, vAccB, chipTex.b * ( 1.0 - chipTex.r ) );","diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.97, 0.96, 0.93 ), chipTex.r * ( 1.0 - chipInk ) );","diffuseColor.rgb = mix( diffuseColor.rgb, chipBase, chipInk );"].join(`
`))},this.geo=LS.clone(),this.part=new Is(new Float32Array(t),1),this.geo.setAttribute("part",this.part),this.accA=new Is(new Float32Array(t*3),3),this.accB=new Is(new Float32Array(t*3),3),this.geo.setAttribute("accentA",this.accA),this.geo.setAttribute("accentB",this.accB),this.mesh=new vp(this.geo,n,t),this.mesh.instanceColor=new Is(new Float32Array(t*3),3),this.mesh.frustumCulled=!1,this.mesh.userData.sticker=!0,this.capacity=t,this.stacks=[]}add(t,e,n,i=1){const r={denom:t,count:e,pos:n.clone(),seed:i};return this.stacks.push(r),r}remove(t){const e=this.stacks.indexOf(t);e>=0&&this.stacks.splice(e,1)}update(){const t=this._t??(this._t={m:new Jt,q:new _e,up:new w(0,1,0),one:new w(1,1,1),p:new w}),{m:e,q:n,up:i,one:r}=t;let o=0;this.stacks.forEach((a,l)=>{if(!a.hidden)for(let c=0;c<a.count&&o<this.capacity;c++,o++){const h=Math.sin(a.seed*97+c*13.1)*.5+.5;n.setFromAxisAngle(i,h*6.28),e.compose(t.p.set(a.pos.x+(h-.5)*.004,a.pos.y+Xc/2+c*Xc,a.pos.z+Math.cos(c*7.7+a.seed)*.002),n,r),this.mesh.setMatrixAt(o,e);const[u,d,f]=this.denoms[a.denom%this.denoms.length];this.mesh.setColorAt(o,u),this.accA.setXYZ(o,d.r,d.g,d.b),this.accB.setXYZ(o,f.r,f.g,f.b),this.part.setX(o,l+1)}}),this.mesh.count=o,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.part.needsUpdate=!0,this.accA.needsUpdate=!0,this.accB.needsUpdate=!0}}function Xd(s){const t=new Oe,e=new Ft(new Fe(.052,.064,1,8),fe(ae.navy)),n=new Ft(new Fe(.058,.058,.035,8),fe(ae.white)),i=fe(ae.skin),r=new Ft(new vi(.056,10,8),i);r.scale.set(1,.72,1.25);const o=new Ft(new vi(.024,8,6),i);t.add(e,n,r,o),[e,n,r,o].forEach((c,h)=>{c.geometry.setAttribute("part",new ke(new Float32Array(c.geometry.attributes.position.count).fill(h+1),1))}),t.userData.sticker=!0;const a=new w(0,1,0),l=new w;return t.userData.update=(c,h)=>{const u=l.subVectors(c,h),d=u.length();u.normalize(),e.position.copy(h).addScaledVector(u,d/2),e.quaternion.setFromUnitVectors(a,u),e.scale.set(1,d,1),n.position.copy(c).addScaledVector(u,-.01),n.quaternion.copy(e.quaternion),r.position.copy(c).addScaledVector(u,.055),r.quaternion.copy(e.quaternion),r.rotateX(Math.PI/2),o.position.copy(r.position).add(new w(-s*.05,.012,0))},t}function NS(s,t){const e=new Map;for(const n of t){n.updateMatrixWorld(!0);const i=n.geometry.clone().applyMatrix4(n.matrixWorld);e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(i)}for(const[n,i]of e)s.add(new Ft(as(i,!1),n))}function DS(s,t=Ce){const e={pickTable:[]},n=t.venue.hall,i=t.table,r=[],o=new Oe;s.add(o);const a=14,l=gS(t);l.repeat.set(20,20);const c=new Ft(new Un(40,40),fe(16777215,l));c.rotation.x=-Math.PI/2,o.add(c);const h=_S(t);h.repeat.set(26,2);const u=new Ft(new Fe(a,a,8,48,1,!0),fe(16777215,h,{side:cn}));u.position.y=4,o.add(u);const d=vS(t);d.repeat.set(14,14);const f=new Ft(new Er(a,48),new an({map:d}));f.rotation.x=Math.PI/2,f.position.y=8,o.add(f);const g=fe(n.columns.body),_=fe(n.columns.cap);for(let Y=0;Y<16;Y++){const ut=Y/16*Math.PI*2,_t=new Ft(new Ye(.7,8,.7),g);_t.position.set(Math.sin(ut)*(a-.5),4,-Math.cos(ut)*(a-.5)),_t.lookAt(0,4,0);const Ct=new Ft(new Ye(1,.3,1),_);Ct.position.set(_t.position.x,6.6,_t.position.z),r.push(_t,Ct)}const p=new an({color:n.lamps});for(let Y=0;Y<8;Y++){const ut=Y/8*Math.PI*2+.2,_t=new Ft(new Th(.45,0),p);_t.scale.set(1.3,.7,1.3),_t.position.set(Math.sin(ut)*8,6.4,-Math.cos(ut)*8),r.push(_t)}const m=[new an({map:br(0,t)}),new an({map:br(1,t)})];for(let Y=0;Y<12;Y++){const ut=(Y+.5)/12*Math.PI*2;if(Math.abs(Math.sin(ut))<.2&&Math.cos(ut)>0)continue;const _t=new Ft(new Un(4.2,2.1),m[Y%3===1?1:0]);_t.position.set(Math.sin(ut)*(a-.6),3.3,-Math.cos(ut)*(a-.6)),_t.lookAt(0,3.3,0),r.push(_t)}const y=yS(t),v=new Ft(new Un(4.8,2.4),new an({map:y}));v.position.set(0,3.2,-13.3);const x=new Ft(new Ye(5,2.6,.12),fe(t.scoreboard.screen.frame));x.position.set(0,3.2,-13.4),o.add(x,v),e.clockTex=y;const C=m.map(Y=>Y.map),A={final:br(2,t),hand:br(3,t)};let E=null,N=null;e.update=Y=>{N?.group.visible&&N.update(Y)},e.setBroadcast=Y=>{if(!E&&Y){const ut=t.venue.final,_t=new Np(ut.spotlight,24,9,.5,.45,1.6);_t.position.set(0,5.2,-1.1),_t.target.position.set(0,.75,-1.1);const Ct=new an({color:ut.beam,transparent:!0,opacity:.07,depthWrite:!1,blending:Cc,side:ii}),Tt=[[0,-1.1,1.15],[-2.4,-2.6,.7],[2.4,-2.6,.7]].map(([q,I,P])=>{const ot=new Ft(new Fe(.12,P,4.6,24,1,!0),Ct);return ot.position.set(q,.75+2.3,I),ot.userData.decal=!0,ot});E={spot:_t,beams:Tt,crowd0:$.color.clone()},s.add(_t,_t.target,...Tt)}E&&(Y&&!N&&(N=AS({T:Rn,sprite:H,crowdCols:12,clockTex:y,look:t}),s.add(N.group),e.arenaGroup=N.group),N&&(N.group.visible=Y),o.visible=!Y,E.spot.visible=Y,E.beams.forEach(ut=>{ut.visible=Y}),$.color.copy(Y?new Ht(t.venue.final.crowdTint):E.crowd0))};let k=null;e.setLed=Y=>{Y!==k&&(k=Y,m.forEach((ut,_t)=>{ut.map=Y?A[Y]:C[_t],ut.needsUpdate=!0}))};const b=[fe(i.felt.color),fe(n.otherFelt)],S=fe(i.rail),$=new an({map:xS(t),alphaTest:.5}),et=new w,D=new w,H=(Y,ut,_t,Ct,Tt,q,I,P)=>{et.set(I-_t,0,P-Tt).normalize(),D.set(-_t,0,-Tt).normalize();const ot=et.dot(D),J=et.x*D.z-et.z*D.x,xt=ot>.45?rn.FRONT:ot<-.45?rn.BACK:J>0?rn.RIGHT:rn.LEFT,st=new Un(Y,ut),wt=st.attributes.uv;for(let bt=0;bt<wt.count;bt++)wt.setXY(bt,(q+wt.getX(bt))/rn.cols,1-(xt+1-wt.getY(bt))/rn.rows);const mt=new Ft(st,$);return mt.position.set(_t,Ct,Tt),mt.lookAt(0,Ct,0),mt};let V=0;for(let Y=-11;Y<=11;Y+=3.7)for(let ut=-12;ut<=7;ut+=3.1){const _t=Y+(Math.round(ut)&1?1.2:0),Ct=ut,Tt=Math.hypot(_t,Ct);if(Tt>a-2.2||Tt<3.4||Math.abs(_t)<2.9&&Ct>-4.6&&Ct<2.2)continue;const q=new Ft(new Fe(1,1,.06,20),b[(V>>3)%2===0?0:1]);q.scale.set(1.25,1,.72),q.position.set(_t,.75,Ct);const I=new Ft(new Fe(1.1,1.1,.1,20,1,!0),S);I.scale.set(1.25,1,.72),I.position.set(_t,.77,Ct),r.push(q,I);for(let P=0;P<10;P++){const ot=P/10*Math.PI*2+.3,J=P===0;r.push(H(.52,.78,_t+Math.cos(ot)*1.55,.93,Ct+Math.sin(ot)*1,J?rn.dealer:V++%12,_t,Ct))}}for(let Y=0;Y<14;Y++){const ut=Y/14*Math.PI*2+.25,_t=4.2+Y%3*2.6;if(Math.abs(Math.sin(ut)*_t)<2.6&&-Math.cos(ut)*_t>-4.5&&-Math.cos(ut)*_t<2.5)continue;const Ct=Math.sin(ut)*_t,Tt=-Math.cos(ut)*_t,q=ut+(Y%2?1.9:-1.9);r.push(H(.55,1.15,Ct,.6,Tt,Y*7%12,Ct+Math.sin(q),Tt-Math.cos(q)))}const z=Rn,X=new Ft(new Va(Wd(z.ax,z.az),48),fe(16777215,(()=>{const Y=mS(t);return Y.repeat.set(1/(2*z.ax),1/(2*z.az)),Y.offset.set(.5,.5),Y})()));X.rotation.x=-Math.PI/2,X.position.set(0,z.y,z.cz),X.userData.pick="felt",e.pickTable.push(X);const it=new Ft(new Va(Wd(z.ax+.09,z.az+.09),48),fe(i.rim));it.rotation.x=-Math.PI/2,it.position.set(0,z.y-.003,z.cz);const ct=new Ft(new sl(new RS(z.ax+.13,z.az+.13,z.y+.02,z.cz),80,.065,6,!0),fe(i.rail)),lt=new Ft(new Fe(1,1,.12,48,1,!0),fe(i.rail));lt.scale.set(z.ax+.17,1,z.az+.17),lt.position.set(0,z.y-.06,z.cz);const W=new Ft(new Fe(.3,.42,.7,12),fe(i.base));W.position.set(0,.35,z.cz),s.add(X,it,ct,lt,W);const kt=new Ft(new Ye(.64,.05,.16),fe(i.rail));kt.position.set(0,z.y+.02,-1.92),s.add(kt);const Z=new IS(1100,t);e.chips=Z,s.add(Z.mesh);for(let Y=0;Y<5;Y++)Z.add([0,1,2,3,4][Y],6,new w(-.24+Y*.12,z.y+.02,-1.92),40+Y);return NS(o,r),e.arms=[Xd(-1),Xd(1)],e.arms.forEach(Y=>s.add(Y)),e}class zp extends Br{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new BS(e)}),this.register(function(e){return new YS(e)}),this.register(function(e){return new jS(e)}),this.register(function(e){return new KS(e)}),this.register(function(e){return new HS(e)}),this.register(function(e){return new GS(e)}),this.register(function(e){return new VS(e)}),this.register(function(e){return new WS(e)}),this.register(function(e){return new kS(e)}),this.register(function(e){return new $S(e)}),this.register(function(e){return new zS(e)}),this.register(function(e){return new qS(e)}),this.register(function(e){return new XS(e)}),this.register(function(e){return new FS(e)}),this.register(function(e){return new ZS(e)}),this.register(function(e){return new JS(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=po.extractUrlBase(t);o=po.resolveURL(c,this.path)}else o=po.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Ip(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Hp){try{o[ce.KHR_BINARY_GLTF]=new QS(t)}catch(u){i&&i(u);return}r=JSON.parse(o[ce.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new dw(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ce.KHR_MATERIALS_UNLIT:o[u]=new OS;break;case ce.KHR_DRACO_MESH_COMPRESSION:o[u]=new tw(r,this.dracoLoader);break;case ce.KHR_TEXTURE_TRANSFORM:o[u]=new ew;break;case ce.KHR_MESH_QUANTIZATION:o[u]=new nw;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function US(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const ce={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class FS{constructor(t){this.parser=t,this.name=ce.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new Ht(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],hn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ch(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new EM(h),c.distance=u;break;case"spot":c=new Np(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class OS{constructor(){this.name=ce.KHR_MATERIALS_UNLIT}getMaterialType(){return an}extendParams(t,e,n){const i=[];t.color=new Ht(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],hn),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,An))}return Promise.all(i)}}class kS{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class BS{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ni}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Mt(a,a)}return Promise.all(r)}}class zS{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ni}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class HS{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ni}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Ht(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,An)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class GS{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ni}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class VS{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ni}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Ht().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}}class WS{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ni}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class $S{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ni}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Ht().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,An)),Promise.all(r)}}class XS{constructor(t){this.parser=t,this.name=ce.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ni}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class qS{constructor(t){this.parser=t,this.name=ce.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ni}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class YS{constructor(t){this.parser=t,this.name=ce.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class jS{constructor(t){this.parser=t,this.name=ce.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class KS{constructor(t){this.parser=t,this.name=ce.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class ZS{constructor(t){this.name=ce.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class JS{constructor(t){this.name=ce.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==qn.TRIANGLES&&c.mode!==qn.TRIANGLE_STRIP&&c.mode!==qn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new Jt,p=new w,m=new _e,y=new w(1,1,1),v=new vp(g.geometry,g.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&y.fromBufferAttribute(l.SCALE,x),v.setMatrixAt(x,_.compose(p,m,y));for(const x in l)if(x==="_COLOR_0"){const C=l[x];v.instanceColor=new Is(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);Te.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Hp="glTF",Zr=12,qd={JSON:1313821514,BIN:5130562};class QS{constructor(t){this.name=ce.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Hp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Zr,r=new DataView(t,Zr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===qd.JSON){const c=new Uint8Array(t,Zr+o,a);this.content=n.decode(c)}else if(l===qd.BIN){const c=Zr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class tw{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ce.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Yc[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Yc[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Tr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}u(f)},a,c,hn,d)})})}}class ew{constructor(){this.name=ce.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class nw{constructor(){this.name=ce.KHR_MESH_QUANTIZATION}}class Gp extends Io{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,_=g-c,p=-2*f+3*d,m=f-d,y=1-p,v=m-d+u;for(let x=0;x!==a;x++){const C=o[_+x+a],A=o[_+x+l]*h,E=o[g+x+a],N=o[g+x]*h;r[x]=y*C+v*A+p*E+m*N}return r}}const iw=new _e;class sw extends Gp{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return iw.fromArray(r).normalize().toArray(r),r}}const qn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yd={9728:Ne,9729:on,9984:Dc,9985:Ta,9986:pr,9987:_i},jd={33071:jn,33648:Na,10497:ks},ic={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rw={CUBICSPLINE:void 0,LINEAR:Lr,STEP:xo},sc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ow(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ah({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),s.DefaultMaterial}function Ms(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Zi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function aw(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function lw(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cw(s){let t;const e=s.extensions&&s.extensions[ce.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+rc(e.attributes):t=s.indices+":"+rc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+rc(s.targets[n]);return t}function rc(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function jc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const uw=new Jt;class dw{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new US,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new MM(this.options.manager):this.textureLoader=new AM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ip(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ms(r,a,i),Zi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ce.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(po.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=ic[i.type],a=Tr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ke(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=ic[i.type],c=Tr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,p;if(f&&f!==u){const m=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let v=e.cache.get(y);v||(_=new c(a,m*f,i.count*f/h),v=new Eb(_,f/h),e.cache.add(y,v)),p=new xh(v,l,d%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),p=new ke(_,l,g);if(i.sparse!==void 0){const m=ic.SCALAR,y=Tr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,C=new y(o[1],v,i.sparse.count*m),A=new c(o[2],x,i.sparse.count*l);a!==null&&(p=new ke(p.array.slice(),p.itemSize,p.normalized));for(let E=0,N=C.length;E<N;E++){const k=C[E];if(p.setX(k,A[E*l]),l>=2&&p.setY(k,A[E*l+1]),l>=3&&p.setZ(k,A[E*l+2]),l>=4&&p.setW(k,A[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Yd[d.magFilter]||on,h.minFilter=Yd[d.minFilter]||_i,h.wrapS=jd[d.wrapS]||ks,h.wrapT=jd[d.wrapT]||ks,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(_){const p=new je(_);p.needsUpdate=!0,d(p)}),e.load(po.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||hw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ce.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ce.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ce.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new yp,oi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new xp,oi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Ah}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[ce.KHR_MATERIALS_UNLIT]){const u=i[ce.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Ht(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],hn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,An)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=ii);const h=r.alphaMode||sc.OPAQUE;if(h===sc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===sc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==an&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Mt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==an&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==an){const u=r.emissiveFactor;a.emissive=new Ht().setRGB(u[0],u[1],u[2],hn)}return r.emissiveTexture!==void 0&&o!==an&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,An)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Zi(u,r),e.associations.set(u,{materials:t}),r.extensions&&Ms(i,u,r),u})}createUniqueName(t){const e=ge.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ce.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Kd(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=cw(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ce.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Kd(new $e,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?ow(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],p=o[f];let m;const y=c[f];if(p.mode===qn.TRIANGLES||p.mode===qn.TRIANGLE_STRIP||p.mode===qn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new gp(_,y):new Ft(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===qn.TRIANGLE_STRIP?m.geometry=Ud(m.geometry,Zf):p.mode===qn.TRIANGLE_FAN&&(m.geometry=Ud(m.geometry,Uc));else if(p.mode===qn.LINES)m=new Cb(_,y);else if(p.mode===qn.LINE_STRIP)m=new bh(_,y);else if(p.mode===qn.LINE_LOOP)m=new Lb(_,y);else if(p.mode===qn.POINTS)m=new Pb(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&lw(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Zi(m,r),p.extensions&&Ms(i,m,p),e.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Ms(i,u[0],r),u[0];const d=new Oe;r.extensions&&Ms(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Mn(za.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ja(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Zi(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Jt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new yh(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,p=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let y=0,v=d.length;y<v;y++){const x=d[y],C=f[y],A=g[y],E=_[y],N=p[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const k=n._createAnimationTracks(x,C,A,E,N);if(k)for(let b=0;b<k.length;b++)m.push(k[b])}return new Vc(r,void 0,m)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,uw)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new _p:c.length>1?h=new Oe:c.length===1?h=c[0]:h=new Te,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Zi(h,r),r.extensions&&Ms(n,h,r),r.matrix!==void 0){const u=new Jt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new Oe;n.name&&(r.name=i.createUniqueName(n.name)),Zi(r,n),n.extensions&&Ms(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof oi||d instanceof je)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,l=[];$i[r.path]===$i.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch($i[r.path]){case $i.weights:c=Nr;break;case $i.rotation:c=zs;break;case $i.position:case $i.scale:c=Dr;break;default:n.itemSize===1?c=Nr:c=Dr;break}const h=i.interpolation!==void 0?rw[i.interpolation]:Lr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+$i[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=jc(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof zs?sw:Gp;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function fw(s,t,e){const n=t.attributes,i=new Ii;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),a.normalized){const h=jc(Tr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new w,l=new w;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=jc(Tr[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new yi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Kd(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=Yc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return pe.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pe.workingColorSpace}" not supported.`),Zi(s,t),fw(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?aw(s,t.targets,e):s})}function pw(s){const t=new Map,e=new Map,n=s.clone();return Vp(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=t.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vp(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Vp(s.children[n],t.children[n],e)}const Ro=.56,mw=.86,oc={panda:{scale:.7,lift:.21,gap:.155,rail:.37,palm:[-.064,-.103,.08],pushLean:20},rabbit_dealer:{scale:1,lift:.167},polar_bear:{scale:1,lift:.033,back:.24,rail:.3}},Wp=(s,t)=>s?.scale??(t?mw:1);function gw(s,t,e){return!s||!(t?.scale||e)?.29:.29+.845*Ro-s*Ro*Wp(t,e)+(t?.lift??0)}function _w(s,t){if(s?.gap!==void 0&&t){const e=-t.x,n=Cn-t.z,i=Math.hypot(e,n)||1;return Xp(t.x,t.z,e/i,n/i)-s.gap}return .17-(s?.back??0)}const Ji={a:Up+.13,b:Fp+.13,y:.75+.02,r:.065},$p=Ji.y+Ji.r;function Xp(s,t,e,n){const i=t-Cn,r=(e/Ji.a)**2+(n/Ji.b)**2,o=2*(s*e/Ji.a**2+i*n/Ji.b**2),a=(s/Ji.a)**2+(i/Ji.b)**2-1;return(-o-Math.sqrt(Math.max(0,o*o-4*r*a)))/(2*r)}const vw=.03,xw=.03;function yw(s,t,e){const n=-s.x,i=Cn-s.z,r=Math.hypot(n,i)||1,o=n/r,a=i/r,l=s.x+o*t,c=s.z+a*t,h=u=>{const d=l+a*u*e,f=c-o*u*e,g=Xp(d,f,o,a)-vw;return{x:d+o*g,y:$p+xw,z:f+a*g}};return{L:h(1),R:h(-1)}}const bw=.2,Mw=.07,Sw=.06,ww=.14;function Ew(s,t,e,n,i){const r=e==="push"||e==="deal"?n:0,o=e==="fold"?n:0,a=bw*r+Sw*o;return i.x=s.x+t.x*a,i.y=s.y-Mw*r+ww*o,i.z=s.z+t.z*a,i}function Tw(s,t,e){return!s?.pushLean||t!=="push"&&t!=="deal"?0:s.pushLean*Math.PI/180*e}const Ns=Math.PI/180,pi={limits:{yaw:45*Ns,up:10*Ns,down:30*Ns},gain:{yaw:.9,pitch:.75},omega:7,maxSpeed:200*Ns,remoteStale:1.5},Aw={panda:{down:24*Ns},polar_bear:{down:24*Ns},rabbit_dealer:{down:24*Ns}};function Rw(s){return{...pi.limits,...Aw[s]??{}}}const Zd={yaw:0,pitch:0};function Cw(s,t,e,n=pi.gain,i={yaw:0,pitch:0}){const r=e.x-s.x,o=e.y-s.y,a=e.z-s.z,l=Math.cos(t),c=Math.sin(t),h=r*l-a*c,u=r*c+a*l,d=Math.hypot(h,u);return d<1e-9&&Math.abs(o)<1e-9?(i.yaw=0,i.pitch=0,i):(i.yaw=Math.atan2(h,u)*n.yaw,i.pitch=Math.atan2(o,d)*n.pitch,i)}function Jd(s,t=pi.limits,e={yaw:0,pitch:0}){const n=Number.isFinite(s.yaw)?s.yaw:0,i=Number.isFinite(s.pitch)?s.pitch:0;return e.yaw=Math.max(-t.yaw,Math.min(t.yaw,n)),e.pitch=Math.max(-t.down,Math.min(t.up,i)),e}function Qd(s,t,e,n,i,r){const o=s-e,a=Math.exp(-i*n),l=(t+i*o)*n;let c=e+(o+l)*a,h=(t-i*l)*a;const u=c-s,d=r*n;return Math.abs(u)>d&&(c=s+Math.sign(u)*d,h=Math.sign(u)*Math.min(Math.abs(h),r)),[c,h]}class Lw{constructor(t=pi.limits){Pn(this,"yaw",0);Pn(this,"pitch",0);Pn(this,"vy",0);Pn(this,"vp",0);Pn(this,"limits");Pn(this,"target",null);Pn(this,"targetBuf",{yaw:0,pitch:0});Pn(this,"remote",null);Pn(this,"goalBuf",{yaw:0,pitch:0});this.limits=t}setTarget(t){if(!t){this.target=null;return}this.targetBuf.yaw=t.yaw,this.targetBuf.pitch=t.pitch,this.target=this.targetBuf}setRemote(t,e){this.remote=t?{yaw:t.yaw,pitch:t.pitch,at:e}:null}goal(t){const e=this.remote&&t-this.remote.at<=pi.remoteStale?this.remote:null;return Jd(e??this.target??Zd,this.limits,{yaw:0,pitch:0})}step(t,e){if(!(t>0))return this;t=Math.min(t,10);const n=this.remote&&e-this.remote.at<=pi.remoteStale?this.remote:null,i=Jd(n??this.target??Zd,this.limits,this.goalBuf);[this.yaw,this.vy]=Qd(this.yaw,this.vy,i.yaw,t,pi.omega,pi.maxSpeed),[this.pitch,this.vp]=Qd(this.pitch,this.vp,i.pitch,t,pi.omega,pi.maxSpeed);const r=this.limits;return Math.abs(this.yaw)>r.yaw&&(this.yaw=Math.sign(this.yaw)*r.yaw,this.vy=0),this.pitch>r.up&&(this.pitch=r.up,this.vp=0),this.pitch<-r.down&&(this.pitch=-r.down,this.vp=0),this}}const Yn={hero:1,event:2,cards:3},Jr={heroFirst:[3,12],heroEvery:[7,16],heroFor:[.9,1.6],heroRetry:[1,3]},Qr=(s,t)=>s[0]+(s[1]-s[0])*t;class ac{constructor(t=Math.random,e){Pn(this,"glances",[]);Pn(this,"nextHero");Pn(this,"seq",0);Pn(this,"rng");this.rng=t,this.nextHero=e===void 0?NaN:e+Qr(Jr.heroFirst,t())}glance(t,e,n,i,r){r>Yn.hero&&(this.glances=this.glances.filter(o=>o.prio!==Yn.hero)),this.glances.push({focus:t,from:e+n,until:e+n+i,prio:r,seq:++this.seq})}clear(){this.glances=[]}pick(t,e){Number.isNaN(this.nextHero)&&(this.nextHero=t+Qr(Jr.heroFirst,this.rng())),this.glances.length&&(this.glances=this.glances.filter(r=>r.until>t)),this.glances.some(r=>r.from<=t&&r.prio>Yn.hero)&&(this.glances=this.glances.filter(r=>r.prio!==Yn.hero));const n=e.actor!==null&&e.actor===e.self;if(t>=this.nextHero)if((e.heroBusy||this.glances.some(o=>o.from<=t&&o.prio>Yn.hero))&&!n)this.nextHero=t+Qr(Jr.heroRetry,this.rng());else{const o=Qr(Jr.heroFor,this.rng());n||this.glance({kind:"hero"},t,0,o,Yn.hero),this.nextHero=t+o+Qr(Jr.heroEvery,this.rng())}let i=null;for(const r of this.glances)r.from>t||n&&r.prio===Yn.hero||(!i||r.prio>i.prio||r.prio===i.prio&&r.seq>i.seq)&&(i=r);return i?i.focus:n?{kind:"board"}:e.actor==="hero"?{kind:"hero"}:typeof e.actor=="number"?{kind:"seat",L:e.actor}:{kind:"rest"}}}const Pw=/(Frost|markings|muzzle|Inner ears|nose|fur|mask|warmth)/i,Iw=["position","normal","skinIndex","skinWeight","uv"],qp=1.05,tf=.56*Ro*qp,Nw={leopard:{eyes:[0,1.372,.262],mouth:[0,1.205,.318]},otter:{eyes:[0,1.378,.25],mouth:[0,1.2,.305]},white_cat:{eyes:[0,1.345,.272],mouth:[0,1.19,.302],w:.44}},lc=new Map;function Kc(s,t,e=!1){const n=`${s}:${t}:${e}`;return lc.has(n)||lc.set(n,SS(s,t,e)),lc.get(n)}const cc=new Map;function Dw(s,t){return cc.has(t)||cc.set(t,new Promise((e,n)=>{const i=new Image;i.onload=()=>{const r=s.clone();r.source=new ph(i),r.needsUpdate=!0,e(r)},i.onerror=n,i.src=t})),cc.get(t)}async function Uw(s,t){const e=await new zp().loadAsync(s),n=e.scene,i=[];n.traverse(k=>{k.isSkinnedMesh&&i.push(k)});const r=i.find(k=>/facedecal/i.test(k.name))??null,o=i.filter(k=>k!==r),a=[],l=[],c=o.find(k=>k.material.map)?.material.map??null;o.forEach((k,b)=>{const S=k.geometry.clone(),$=S.attributes.color??null,et=c?$:null;for(const z of Object.keys(S.attributes))Iw.includes(z)||S.deleteAttribute(z);S.morphAttributes={};const D=S.attributes.position.count,H=new Float32Array(D).fill(b+1);if(et)for(let z=0;z<D;z++)H[z]=1+Math.round(et.getX(z)*16);else{const z=k.material.color,X=new Ht,it=new Float32Array(D*3);for(let ct=0;ct<D;ct++)X.copy(z),$&&X.setRGB(z.r*$.getX(ct),z.g*$.getY(ct),z.b*$.getZ(ct)),X.convertLinearToSRGB(),it.set([Math.min(1,X.r),Math.min(1,X.g),Math.min(1,X.b)],ct*3);S.setAttribute("color",new ke(it,3))}S.setAttribute("part",new ke(H,1));const V=S.attributes.skinIndex;S.setAttribute("skinIndex",new gh(Array.from(V.array),4)),S.setAttribute("skinWeight",new he(Array.from(S.attributes.skinWeight.array),4)),l.push({fur:Pw.test(k.material.name),name:k.material.name,count:D}),a.push(S)});const h=as(a,!1),u=o[0],d=c&&t==="rabbit_dealer"?new an({map:c}):new rl(c?{map:c,gradientMap:Ao()}:{vertexColors:!0,gradientMap:Ao()}),f=new gp(h,d);f.name="body",f.position.copy(u.position),f.quaternion.copy(u.quaternion),f.scale.copy(u.scale),u.parent.add(f),f.bind(u.skeleton,u.bindMatrix);for(const k of o)k.parent.remove(k);f.frustumCulled=!1;const g=()=>new an({map:Kc(t,"normal"),alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});n.updateMatrixWorld(!0);const _=Zc(n,"head"),p=Nw[t],m=h.index.count/3,y=Zc(n,"chest").getWorldPosition(new w).y,v=_.matrixWorld.clone().invert();if(r){const k=r.geometry.clone();for(const $ of Object.keys(k.attributes))$!=="position"&&$!=="uv"&&k.deleteAttribute($);k.applyMatrix4(r.bindMatrix).applyMatrix4(v);const b=k.attributes.uv;for(let $=0;$<b.count;$++)b.setY($,1-b.getY($));k.computeVertexNormals(),r.parent.remove(r);const S=new Ft(k,g());return S.name="face",S.userData.decal=!0,_.add(S),{root:n,clip:e.animations[0],species:t,parts:l,tris:m,textured:!!c,chestZ:y,opt:oc[t]??null}}if(!p)return{root:n,clip:e.animations[0],species:t,parts:l,tris:m,textured:!!c,chestZ:y,opt:oc[t]??null};const x=(k,b,S,$,et,D,H)=>{const V=new Un(k,b),z=V.attributes.uv;for(let X=0;X<z.count;X++)z.setXY(X,$+z.getX(X)*(et-$),D+z.getY(X)*(H-D));return V.translate(...S).applyMatrix4(v)},C=p.w??.34,A=C/.34,E=as([x(C,.142*A,p.eyes,0,1,4/14,1),x(.12*A,.06*A,p.mouth,0,8/24,0,4/14)],!1),N=new Ft(E,g());return N.name="face",N.userData.decal=!0,_.add(N),{root:n,clip:e.animations[0],species:t,parts:l,tris:m,textured:!!c,chestZ:y,opt:oc[t]??null}}function ef(s){return s.replace(/[^a-z]/gi,"").toLowerCase()}function Zc(s,t){let e=null;const n=ef(t);return s.traverse(i=>{!e&&i.isBone&&ef(i.name)===n&&(e=i)}),e}function Fw(s,t,e,n,i=null){const r=s.geometry.clone(),o=r.attributes.color,a=new Ht,l={};let c=0;for(const h of t){if(!h.fur)for(let u=c;u<c+h.count;u++)a.fromArray(o.array,u*3).getHSL(l),a.setHSL((l.h+e+1)%1,i??Math.min(1,l.s*1.4+.1),Math.min(.92,l.l*n)).toArray(o.array,u*3);c+=h.count}o.needsUpdate=!0,s.geometry=r}function Ss(s,t){return new Ft(s,new rl({color:t,gradientMap:Ao()}))}function Ow(s,t,e){const n=[];for(const o of e){const[a,l="#e83b3b"]=o.split(":");if(a==="cap"||a==="capBack"){const c=Ss(new vi(.29,12,6,0,Math.PI*2,0,Math.PI/2),l);c.scale.set(1,.72,1.02),c.position.set(0,1.44,.02);const h=Ss(new Ye(.3,.025,.2),l);h.position.set(0,1.45,a==="cap"?.33:-.3),n.push(c,h)}else if(a==="beanie"){const c=Ss(new vi(.3,12,6,0,Math.PI*2,0,Math.PI/2),l);c.scale.set(1,.85,1),c.position.set(0,1.42,.02);const h=Ss(new Fe(.305,.305,.07,14,1,!0),"#fff5dc");h.position.set(0,1.44,.02),n.push(c,h)}else if(a==="shades"){const c=Ss(new Ye(.42,.08,.05),"#120d1c");c.position.set(0,1.375,.3),n.push(c)}else if(a==="phones"){const c=Ss(new il(.31,.024,6,16,Math.PI),l);c.position.set(0,1.36,0),n.push(c);for(const h of[-1,1]){const u=Ss(new Fe(.08,.08,.06,10),l);u.rotation.z=Math.PI/2,u.position.set(h*.3,1.36,0),n.push(u)}}}if(!n.length)return;s.updateMatrixWorld(!0);const i=n.map(o=>{s.add(o),o.updateMatrixWorld(!0),t.attach(o),o.updateMatrix();const a=o.geometry.clone().applyMatrix4(o.matrix),l=a.attributes.position.count,c=o.material.color,h=new Float32Array(l*3);for(let u=0;u<l;u++)h.set([c.r,c.g,c.b],u*3);return a.setAttribute("color",new ke(h,3)),a.setAttribute("part",new ke(new Float32Array(l).fill(90),1)),t.remove(o),a}),r=new Ft(as(i,!1),new rl({vertexColors:!0,gradientMap:Ao()}));r.name="accessories",t.add(r)}const yn=(s,t,e)=>new w(s,t,e).normalize(),un={a:new w,b:new w,q:new _e,w:new _e,pw:new _e,upR:new w,foR:new w,dirs:Array.from({length:8},()=>new w),restU:new w,restF:new w,railR:new w},en={thighL:yn(.08,-.12,1),thighR:yn(-.08,-.12,1),shinL:yn(0,-1,.05),shinR:yn(0,-1,.05),upperL:yn(.22,-.32,1),upperR:yn(-.22,-.32,1),foreL:yn(-.3,-.06,1),foreR:yn(.3,-.06,1),pushUpperR:yn(-.08,-.12,1),pushForeR:yn(.08,-.1,1),foldUpperR:yn(-.2,.05,1),foldForeR:yn(.35,.35,1),restPushUpperR:yn(-.1,-.75,.65),restPushForeR:yn(.05,-.35,1),restFoldUpperR:yn(-.25,-.65,.7),restFoldForeR:yn(.3,-.15,1)},kw=new w(.104,.859,.251),hc=new w(-.181,.817,.238),nf=new w(.062,.928,.267),Bw=new w(.025,.018,.035),uc=s=>(s=za.clamp(s,0,1),s*s*(3-2*s)),ni={pos:new w,target:new w,shoulder:new w,elbow:new w,dir:new w,bend:new w,goal:new w,rot:new _e},zw=.1,Xi={pos:new w,look:{yaw:0,pitch:0},eu:new Vn,d:new _e,inv:new _e,hw:new _e,pw:new _e};class _o{constructor(t,e,n,i={}){this.species=t.species,this.armsRest=!!t.textured,this.root=pw(t.root),this.body=this.root.getObjectByName("body"),this.ownGeometry=i.hue!==void 0,this.ownGeometry&&Fw(this.body,t.parts,i.hue,i.light??1,i.sat??null),this.wrap=new Oe,this.wrap.add(this.root);const r=t.opt??{};this.opt=r,this.spineQ0=new _e,this.bowed=!1;const o=Wp(r,this.armsRest);this.root.scale.setScalar(Ro*o),this.root.position.y=gw(t.chestZ,r,this.armsRest);const a=new w(-e.x,0,Rn.cz-e.z).normalize(),l=_w(r,e);if(this.wrap.position.set(e.x+a.x*l,0,e.z+a.z*l),this.wrap.lookAt(0,0,Rn.cz),this.armsRest&&r.rail){const u=yw(e,l,r.rail*Ro*o);this.rail={L:new w(u.L.x,u.L.y,u.L.z),R:new w(u.R.x,u.R.y,u.R.z),toC:{x:a.x,z:a.z}}}this.wrap.userData.sticker=!0,this.mixer=new HM(this.root);const c=this.mixer.clipAction(t.clip);c.play(),c.time=n*.77%t.clip.duration,this.b={};for(const u of["hips","spine","head","chest","thigh.L","thigh.R","shin.L","shin.R","foot.L","foot.R","upper_arm.L","upper_arm.R","forearm.L","forearm.R","paw.L","paw.R"])this.b[u]=Zc(this.root,u);if(this.rail&&r.palm){this.wrap.updateMatrixWorld(!0),this.palm={};for(const[u,d]of[["L",1],["R",-1]]){const f=this.b["paw."+u],g=new Te,_=this.root.worldToLocal(f.getWorldPosition(new w));_.x+=r.palm[0]*d,_.y+=r.palm[1],_.z+=r.palm[2],g.position.copy(f.worldToLocal(this.root.localToWorld(_))),f.add(g),this.palm[u]=g}}this.faceMesh=this.root.getObjectByName("face")??null,this.faceMesh&&(this.faceMesh.material=this.faceMesh.material.clone()),this.face=i.face??"normal",this.blinkAt=1+Math.random()*3,this.action=null,this.deals=[],this.seat=e,this.setFace(this.face),i.acc&&Ow(this.root,this.b.head,i.acc),this.look=new Lw(Rw(this.species)),this.lookOn=!1,this.lookPt=new w;const h=new w(0,0,1).applyQuaternion(this.wrap.quaternion);this.facing=Math.atan2(h.x,h.z),this.headQ0=new _e,this.turned=!1}setLookAt(t){this.lookOn=!!t,t&&this.lookPt.copy(t)}setRemoteLook(t,e){this.look.setRemote(t,e)}turnHead(t,e){const n=this.b.head;if(!n)return;this.lookOn?(n.getWorldPosition(Xi.pos).y+=zw,this.look.setTarget(Cw(Xi.pos,this.facing,this.lookPt,void 0,Xi.look))):this.look.setTarget(null);const{yaw:i,pitch:r}=this.look.step(t,e);if(Math.abs(i)<1e-4&&Math.abs(r)<1e-4)return;this.headQ0.copy(n.quaternion),this.turned=!0;const o=this.wrap.quaternion,a=Xi.d.setFromEuler(Xi.eu.set(-r,i,0,"YXZ"));a.premultiply(o).multiply(Xi.inv.copy(o).invert());const l=n.getWorldQuaternion(Xi.hw),c=n.parent.getWorldQuaternion(Xi.pw);n.quaternion.copy(c.invert().multiply(a.multiply(l))),n.updateMatrixWorld(!0)}setOutfit(t){const e=this.body.material.map,n=No(t);return!e||!n?(t&&console.warn(`[look] outfit not applied: ${t}`),Promise.resolve(!1)):Dw(e,n).then(i=>{if(this.disposed)return!1;const r=this.body.material.clone();return r.map=i,this.body.material=r,this.outfitMat=r,!0},()=>(console.warn(`[look] outfit failed to load: ${t}`),!1))}dispose(){this.disposed=!0,this.outfitMat?.dispose(),this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.root),this.ownGeometry&&this.body.geometry.dispose(),this.faceMesh?.material.dispose();const t=this.root.getObjectByName("accessories");t&&(t.geometry.dispose(),t.material.dispose()),this.body.skeleton?.dispose()}setFace(t){this.face=t,this.faceMesh&&(this.faceMesh.material.map=Kc(this.species,t))}start(t,e){this.action={kind:t,t0:e,dur:t==="push"?1.3:t==="deal"?.32:.9}}queueDeal(t,e){if(this.species!=="rabbit_dealer")return null;const n=this.root.worldToLocal(t.clone()),i=za.clamp(n.x/Math.max(.32,n.z),-1,1),r=new w(-.13+i*.13,.86,.315-.052*Math.abs(i)),o=Bw.clone();o.x+=.04*i;const a={release:e,wrist:r,offset:o,from:this.root.localToWorld(r.clone().add(o))};return this.deals.push(a),a}heldDealCard(t,e,n){return this.root.localToWorld(this.dealerWrist(t,e,n).add(t.offset))}dealerWrist(t,e,n){if(!t)return n.copy(hc);const i=e-t.release;return i<-.067?n.copy(hc).lerp(nf,uc((i+le.dealWindup)/(le.dealWindup-le.dealGrip))):i<=0?n.copy(nf).lerp(t.wrist,uc(1+i/le.dealGrip)):n.copy(t.wrist).lerp(hc,uc(i/le.dealReturn))}reachDealer(t,e,n=!1){const i=this.b["upper_arm."+t],r=this.b["forearm."+t],o=this.b["paw."+t],a=this.palm?.[t]??o,l=i.getWorldPosition(ni.shoulder),c=r.getWorldPosition(ni.elbow),h=c.distanceTo(l),u=a.getWorldPosition(ni.goal).distanceTo(c),d=ni.dir.copy(e).sub(l),f=d.length();d.divideScalar(f);const g=za.clamp(f,Math.abs(h-u)+.001,h+u-.001),_=(h*h-u*u+g*g)/(2*g),p=ni.bend.set(t==="L"?1:-1,-.9,0).applyQuaternion(this.wrap.quaternion);p.addScaledVector(d,-p.dot(d)).normalize(),c.copy(l).addScaledVector(d,_).addScaledVector(p,Math.sqrt(Math.max(0,h*h-_*_))),ni.goal.copy(l).addScaledVector(d,g),n&&o.getWorldQuaternion(ni.rot),this.aim(i,r,d.copy(c).sub(l).normalize()),this.aim(r,a,d.copy(ni.goal).sub(r.getWorldPosition(c)).normalize()),n&&(o.quaternion.copy(r.getWorldQuaternion(un.pw).invert().multiply(ni.rot)),o.updateMatrixWorld(!0))}aim(t,e,n){const i=t.getWorldPosition(un.a),r=e.getWorldPosition(un.b).sub(i).normalize(),o=un.q.setFromUnitVectors(r,n),a=t.getWorldQuaternion(un.w),l=t.parent.getWorldQuaternion(un.pw);t.quaternion.copy(l.invert().multiply(o.multiply(a))),t.updateMatrixWorld(!0)}update(t,e){this.bowed&&(this.b.spine.quaternion.copy(this.spineQ0),this.bowed=!1),this.turned&&(this.b.head.quaternion.copy(this.headQ0),this.turned=!1),this.mixer.update(t);const n=this.b;n.head.scale.setScalar(qp),this.root.updateMatrixWorld(!0);const i=this.wrap.quaternion;let r=0;const o=d=>un.dirs[r++].copy(d).applyQuaternion(i);this.aim(n["thigh.L"],n["shin.L"],o(en.thighL)),this.aim(n["thigh.R"],n["shin.R"],o(en.thighR)),this.aim(n["shin.L"],n["foot.L"],o(en.shinL)),this.aim(n["shin.R"],n["foot.R"],o(en.shinR));let a=0,l=null;if(this.action){const d=(e-this.action.t0)/this.action.dur;d>=1?this.action=null:(a=Math.sin(Math.PI*d),l=this.action.kind)}const c=l==="push"||l==="deal",h=l?un.upR.copy(en.upperR).lerp(c?en.pushUpperR:en.foldUpperR,a).normalize():en.upperR,u=l?un.foR.copy(en.foreR).lerp(c?en.pushForeR:en.foldForeR,a).normalize():en.foreR;if(this.species==="rabbit_dealer"){for(;this.deals.length&&e>this.deals[0].release+le.dealReturn;)this.deals.shift();const d=this.deals[0],f=d&&e>=d.release-le.dealWindup?d:null;this.reachDealer("L",this.root.localToWorld(ni.target.copy(kw)),!0),this.reachDealer("R",this.root.localToWorld(this.dealerWrist(f,e,ni.pos)))}else if(this.armsRest){if(this.rail){const d=Tw(this.opt,l,a);if(d&&n.spine){this.spineQ0.copy(n.spine.quaternion),this.bowed=!0;const f=un.q.setFromAxisAngle(un.a.set(1,0,0).applyQuaternion(this.wrap.quaternion),d),g=n.spine.getWorldQuaternion(un.w),_=n.spine.parent.getWorldQuaternion(un.pw);n.spine.quaternion.copy(_.invert().multiply(f.multiply(g))),n.spine.updateMatrixWorld(!0)}this.reachDealer("L",this.rail.L),this.reachDealer("R",Ew(this.rail.R,this.rail.toC,l,a,un.railR))}else if(l){const d=(_,p,m)=>p.getWorldPosition(m).sub(_.getWorldPosition(un.a)).normalize(),f=d(n["upper_arm.R"],n["forearm.R"],un.restU);this.aim(n["upper_arm.R"],n["forearm.R"],f.lerp(o(c?en.restPushUpperR:en.restFoldUpperR),a).normalize());const g=d(n["forearm.R"],n["paw.R"],un.restF);this.aim(n["forearm.R"],n["paw.R"],g.lerp(o(c?en.restPushForeR:en.restFoldForeR),a).normalize())}}else this.aim(n["upper_arm.L"],n["forearm.L"],o(en.upperL)),this.aim(n["forearm.L"],n["paw.L"],o(en.foreL)),this.aim(n["upper_arm.R"],n["forearm.R"],o(h)),this.aim(n["forearm.R"],n["paw.R"],o(u));if(this.turnHead(t,e),this.faceMesh&&e>this.blinkAt){const d=e<this.blinkAt+.13;this.faceMesh.material.map=Kc(this.species,this.face,d),d||(this.blinkAt=e+2+Math.random()*3.5)}return a}}const sf={panda:{sleeve:"#a04c26",cuff:"#6e2f1c",paw:"#1d1820",claw:null,stud:null},polar_bear:{sleeve:"#e8ecf5",cuff:null,paw:"#d0d8e5",claw:"#2b2733",stud:null},otter:{sleeve:"#975336",cuff:"#075365",paw:"#975336",claw:null,stud:null},leopard:{sleeve:"#f1dbd1",cuff:"#f7e5d9",paw:"#ddd0cd",claw:null,stud:"#e4a842"}},rf=new w(0,1,0);function cr(s,t,e,n){s.setAttribute("part",new ke(new Float32Array(s.attributes.position.count).fill(n),1));const i=new Ft(s,t);return i.name=e,i}function Hw(s,t){const e=new Oe;e.name="hero-hand",e.visible=!1;const n={sleeve:t("#ffffff"),cuff:t("#ffffff"),paw:t("#ffffff"),claw:t("#ffffff"),stud:t("#ffffff")},i=cr(new Fe(.052,.064,1,8),n.sleeve,"hero-sleeve",1),r=cr(new Fe(.058,.058,.035,8),n.cuff,"hero-cuff",2),o=cr(new vi(.056,10,8),n.paw,"hero-paw",3);o.scale.set(1,.72,1.25);const a=cr(new vi(.024,8,6),n.paw,"hero-thumb",4),l=[-.3,0,.3].map((d,f)=>{const g=new w(d,.78,-.58).normalize(),_=cr(new vi(1,8,6),n.claw,`hero-claw-${f}`,5);return _.scale.set(.003,.003,.011),_.quaternion.setFromUnitVectors(rf,g),_.position.copy(g).multiplyScalar(.056-.0015),_.userData.detail=!0,o.add(_),_}),c=cr(new vi(.009,8,6),n.stud,"hero-stud",6);c.position.copy(new w(s*.45,0,.89).normalize().multiplyScalar(.0535)),c.userData.detail=!0,r.add(c),e.add(i,r,o,a);const h=new w,u=new w;return{group:e,place(d,f){h.subVectors(d,f);const g=h.length();h.normalize(),i.position.copy(f).addScaledVector(h,g/2),i.quaternion.setFromUnitVectors(rf,h),i.scale.set(1,g,1),r.position.copy(d).addScaledVector(h,-.01),r.quaternion.copy(i.quaternion),o.position.copy(d).addScaledVector(h,.055),o.quaternion.copy(i.quaternion),o.rotateX(Math.PI/2),a.position.copy(o.position).add(u.set(-s*.05,.012,0))},paint(d){n.sleeve.color.set(d.sleeve),n.paw.color.set(d.paw),r.visible=!!d.cuff,d.cuff&&n.cuff.color.set(d.cuff);for(const f of l)f.visible=!!d.claw;d.claw&&n.claw.color.set(d.claw),c.visible=!!d.stud,d.stud&&n.stud.color.set(d.stud)}}}function Gw(s,{toon:t}){const e=s.map((i,r)=>{const o=[...i.children],a=Hw(r===0?-1:1,t);i.add(a.group);const l=i.userData.update;return i.userData.update=(c,h)=>{l?.(c,h),a.group.visible&&a.place(c,h)},{own:o,rig:a}});let n=null;return{get current(){return n},set(i){const r=typeof i=="string"&&Object.prototype.hasOwnProperty.call(sf,i)?sf[i]:null;n=r?i:null;for(const{own:o,rig:a}of e){for(const l of o)l.visible=!r;a.group.visible=!!r,r&&a.paint(r)}}}}const Vw=[{key:"leopard",url:"./models/snow-leopard-q.glb"},{key:"otter",url:"./models/river-otter-q.glb"},{key:"panda",url:"./models/panda-q.glb"},{key:"polar_bear",url:"./models/polar-bear-q.glb"},{key:"rabbit_dealer",url:"./models/rabbit-dealer-q.glb"}],Ww=["leopard","otter","panda","polar_bear"];function $w(s,t){if(t("panda")&&(s>>>3)%2===0)return"panda";const e=Ww.filter(i=>i!=="panda"&&t(i));if(!e.length)return t("panda")?"panda":"leopard";const n=Math.imul((s^s>>>16)>>>0,73244475)>>>0;return e[(n>>>8)%e.length]}const Yp="poker-mtt/3d-hero",jp=["panda","polar_bear","otter","leopard"];function Nh(s){return typeof s=="string"&&jp.includes(s)?s:null}function Xw(s){return Nh(s.get(Yp))}function qw(s,t){if(Nh(t)===null)throw new Error(`不能選的角色:${String(t)}`);s.set(Yp,t)}const Yw=[26,20,35],jw=[255,245,220];function Kw(s,t,e){const n=(r,o)=>r<0||r>=t||o<0?!1:s[((e-1-Math.min(o,e-1))*t+r)*4+3]>=128,i=new Uint8ClampedArray(t*e*4);for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=(r*t+o)*4,l=[n(o+1,r),n(o-1,r),n(o,r+1),n(o,r-1)];if(n(o,r))if(l.every(Boolean)){const c=((e-1-r)*t+o)*4;i.set([s[c],s[c+1],s[c+2],255],a)}else i.set([...Yw,255],a);else l.some(Boolean)&&i.set([...jw,255],a)}return i}const of=48,af=120;function Zw(s,t,e){const n=s*t;let i=Math.max(1,Math.round(e)),r=Math.round(n/i);r>af?(i=Math.ceil(n/af),r=Math.round(n/i)):r<of&&(i=Math.max(1,Math.floor(n/of)),r=Math.round(n/i));const o=Math.round(r*.9);return{w:o,h:r,n:i,cssW:o*i/t,cssH:r*i/t}}function Jw(s,t,e,n){const i=document.createElement("canvas");i.width=t*n,i.height=e*n;const r=new Uint8ClampedArray(i.width*i.height*4);for(let o=0;o<i.height;o++){const a=Math.floor(o/n);for(let l=0;l<i.width;l++){const c=(a*t+Math.floor(l/n))*4;r.set(s.subarray(c,c+4),(o*i.width+l)*4)}}return i.getContext("2d").putImageData(new ImageData(r,i.width,i.height),0,0),i.toDataURL("image/png")}const Qw={x:0,z:-2.25},Jc=.8,lf=16,tE=1.1;function eE(s){const t=new w,e=s.geometry.attributes.position,n={minX:1/0,maxX:-1/0,maxZ:-1/0,top:-1/0};for(let i=0;i<e.count;i+=2)s.getVertexPosition(i,t).applyMatrix4(s.matrixWorld),!(t.y<Jc)&&(n.minX=Math.min(n.minX,t.x),n.maxX=Math.max(n.maxX,t.x),n.maxZ=Math.max(n.maxZ,t.z),n.top=Math.max(n.top,t.y));return n}function nE(s,t,e,n,i){const r=new Ha;r.add(new Dp(16773858,1.45));const o=new Ch(16774890,1.9);o.position.set(-2,6,3),r.add(o);const a=new e(t,Qw,0,{});r.add(a.wrap),r.updateMatrixWorld(!0),a.update(0,0),r.updateMatrixWorld(!0);const l=eE(a.body),c=Math.tan(lf/2*Math.PI/180),h=Math.max((l.top-Jc)/2,(l.maxX-l.minX)/2/(n/i))*tE,u=(l.minX+l.maxX)/2,d=(l.top+Jc)/2,f=new Mn(lf,n/i,.1,30);f.position.set(u,d,l.maxZ+h/c),f.lookAt(u,d,l.maxZ);const g=new Pi(n,i,{minFilter:Ne,magFilter:Ne,depthBuffer:!0,generateMipmaps:!1}),_=s.getClearColor(new Ht),p=s.getClearAlpha(),m=new Uint8Array(n*i*4);try{s.setRenderTarget(g),s.setClearColor(0,0),s.clear(),s.render(r,f),s.readRenderTargetPixels(g,0,0,n,i,m)}finally{s.setRenderTarget(null),s.setClearColor(_,p),g.dispose(),r.remove(a.wrap),a.dispose()}return Kw(m,n,i)}const iE=Ce.palette.colors.map(s=>parseInt(s.slice(1),16)),Kp=[390,300,240,195],sE=[720,560,...Kp];function rE(s,t,e,n){const i=/Android|iPhone|iPad|iPod|Mobile/i.test(e),r=n>1&&/Macintosh/i.test(e);return!(s||t||i||r)}function oE(s,t,e=195,n=1/0){const i=Math.max(1,Math.round(t/e),Math.ceil(Math.max(s,t)/n));return{k:i,W:Math.floor(s/i),H:Math.floor(t/i)}}function aE(s,t){const e=Math.round(5e5*(s/195)**2);return t?Math.min(e,4e6):e}const lE=422/2,cE=195;function cf(s,t,e=t==="fish"?150:100){const n=lE*(s/cE),i=e/2*Math.PI/180;return t==="fish"?n/i:n/Math.tan(i)}function hE(s,t,e,n){const i=Math.hypot(s,t);if(i===0)return{x:0,y:0};const r=n*Math.atan(i/e)/i;return{x:s*r,y:t*r}}function uE(s,t,e,n,i){let r=0,o=0;const a=256;for(let u=0;u<=a;u++){const d=u/a;for(const[f,g]of[[d*s,0],[d*s,t],[0,d*t],[s,d*t]]){const _=f-s/2,p=g-t/2,m=Math.hypot(_,p);if(m===0)continue;const y=Math.min(m/e,n),v=Math.tan(y)/m;r=Math.max(r,Math.abs(_)*v),o=Math.max(o,Math.abs(p)*v)}}let l=e,c=1;const h=2*r*l*(2*o*l);return h>i&&(c=Math.sqrt(i/h)*.995,l*=c),{Wr:Math.ceil(2*r*l),Hr:Math.ceil(2*o*l),fr:l,sampleScale:c}}function dE(s){let t=Math.sqrt(s*4);return t=Math.ceil(t/4)*4,Math.max(t,4)}function fE(s,t,e,n){return s>e*.33&&s<e*.67&&t>n*.6}const pE=`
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
}`,mE=`
uniform float uGroup;
uniform sampler2D map;
uniform float uUseMap;
varying float vDepth;
varying float vPart;
varying vec2 vUv;
void main() {
  if (uUseMap > 0.5 && texture2D(map, vUv).a < 0.5) discard;
  gl_FragColor = vec4(uGroup / 255.0, mod(vPart, 256.0) / 255.0, clamp(vDepth / 12.0, 0.0, 1.0), 1.0);
}`,hf="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",gE=`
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
}`,_E="uniform sampler2D tLow; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(tLow, vUv).rgb, 1.0); }";function vE(){const s=iE.map(n=>[n>>16&255,n>>8&255,n&255]),t=new Uint8Array(256*16*4);for(let n=0;n<16;n++)for(let i=0;i<16;i++)for(let r=0;r<16;r++){const o=[r*17,i*17,n*17];let a=0,l=1/0;s.forEach((h,u)=>{const d=2*(h[0]-o[0])**2+4*(h[1]-o[1])**2+3*(h[2]-o[2])**2;d<l&&(l=d,a=u)});const c=(i*256+r+16*n)*4;t.set([...s[a],255],c)}const e=new tl(t,256,16,Dn);return e.minFilter=e.magFilter=Ne,e.generateMipmaps=!1,e.needsUpdate=!0,e}function dc(s,t,e){return new Pi(s,t,{minFilter:Ne,magFilter:Ne,depthBuffer:e,stencilBuffer:e,generateMipmaps:!1})}const fc=s=>new w((s>>16&255)/255,(s>>8&255)/255,(s&255)/255);class xE{constructor(t){this.renderer=t,this.cam=new Mn(60,2,.1,40),this.cam.rotation.order="YXZ",this.opts={mode:"fish",fishDeg:135,capDeg:74,budget:5e5,outline:!0,sticker:!0,palette:!1,kOverride:0},this.quadCam=new Ja(-1,1,1,-1,0,1),this.composite=new ai({vertexShader:hf,fragmentShader:gE,depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:null},tId:{value:null},tLut:{value:vE()},uRes:{value:new Mt},uRtRes:{value:new Mt},uFish:{value:1},uFOut:{value:1},uFr:{value:1},uCap:{value:1},uOutline:{value:1},uSticker:{value:1},uPalette:{value:1},uInk:{value:fc(1709091)},uCream:{value:fc(16774620)},uVig:{value:fc(2761272)}}}),this.blit=new ai({vertexShader:hf,fragmentShader:_E,depthTest:!1,depthWrite:!1,uniforms:{tLow:{value:null}}});const e=new Un(2,2);this.compScene=new Ha,this.compScene.add(new Ft(e,this.composite)),this.blitScene=new Ha,this.blitScene.add(new Ft(e,this.blit)),this.idMats=new Map,this.grid=null}resize(t,e,n){this.grid=n;const{W:i,H:r}=n,o=this.opts.mode==="fish",a=o?cf(r,"fish",this.opts.fishDeg):cf(r,"rect");let l=i,c=r,h=a;if(o){const d=uE(i,r,a,this.opts.capDeg*Math.PI/180,this.opts.budget);({Wr:l,Hr:c,fr:h}=d),this.sampleScale=d.sampleScale}else this.sampleScale=1;this.f=a,this.fr=h,this.Wr=l,this.Hr=c,this.cam.aspect=l/c,this.cam.fov=2*Math.atan(c/2/h)*180/Math.PI,this.cam.updateProjectionMatrix();for(const d of[this.rtColor,this.rtId,this.rtLow])d?.dispose();this.rtColor=dc(l,c,!0),this.rtId=dc(l,c,!0),this.rtLow=dc(i,r,!1);const u=this.composite.uniforms;u.uRes.value.set(i,r),u.uRtRes.value.set(l,c),u.uFish.value=o?1:0,u.uFOut.value=a,u.uFr.value=h,u.uCap.value=this.opts.capDeg*Math.PI/180,this.renderer.setSize(i*n.k,r*n.k,!1)}idMaterialFor(t,e){let n=this.idMats.get(t);if(!n){const i=t.material?.map&&t.material.alphaTest>0?t.material.map:null;n=new ai({vertexShader:pE,fragmentShader:mE,uniforms:{uGroup:{value:e},map:{value:i},uUseMap:{value:i?1:0}},side:t.material?.side??xi}),this.idMats.set(t,n)}return n}render(t){const e=this.renderer,n=this.composite.uniforms;n.uOutline.value=this.opts.outline?1:0,n.uSticker.value=this.opts.sticker?1:0,n.uPalette.value=this.opts.palette?1:0,e.setRenderTarget(this.rtColor),e.setClearColor(2761272,1),e.clear(),e.render(t,this.cam);const i=[],r=[];t.traverse(o=>{if(o.isMesh){if(o.userData.decal){o.visible&&(o.visible=!1,r.push(o));return}i.push([o,o.material]),o.material=this.idMaterialFor(o,o.userData.group??1)}}),e.setRenderTarget(this.rtId),e.setClearColor(255,1),e.clear(),e.render(t,this.cam);for(const[o,a]of i)o.material=a;for(const o of r)o.visible=!0;n.tColor.value=this.rtColor.texture,n.tId.value=this.rtId.texture,e.setRenderTarget(this.rtLow),e.render(this.compScene,this.quadCam),this.blit.uniforms.tLow.value=this.rtLow.texture,e.setRenderTarget(null),e.render(this.blitScene,this.quadCam)}}function yE(s){const t=s.toFixed(1);ie.skinning_pars_vertex=`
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
`}const bE={frame:s=>`#board{border-color:${s}}#boardFull .ev{border-bottom-color:${s}}#boardFull .pay{border-right-color:${s}}#boardFull .side{border-left-color:${s}}`,shadow:s=>`#board{box-shadow:0 2px 0 ${s}}`,label:s=>`#board .lv,#board .brk,#board .r2,#boardFull .ev,#boardFull .h{color:${s}}`,highlight:s=>`#board .time,#boardFull .pay b,#boardFull .clockbig{color:${s}}#board .badge{background:${s}}`};function ME(s,t=xm.scoreboard.panel){return Object.entries(bE).filter(([e])=>s[e]!==t[e]).map(([e,n])=>n(s[e])).join(`
`)}function SE(s,t=ym()){return t[s]??null}const nn=ja,pc=s=>{if(!Number.isFinite(s))return"--:--";const t=Math.max(0,Math.ceil(s)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=t%60;return e?`${e}:${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`:`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`},uf=s=>F("board.place",{n:s});class wE{constructor(t,e,n){this.c=t,this.f=e,this.felt=n,this.m=null;const i=ME(Ce.scoreboard.panel);if(i){const r=document.createElement("style");r.dataset.packLook="scoreboard",r.textContent=i,document.head.append(r)}this.c.addEventListener("click",r=>{r.stopPropagation(),this.f.classList.add("open"),this.render(this.m,!0)}),this.f.addEventListener("click",r=>{r.stopPropagation(),this.f.classList.remove("open")})}render(t,e=!1){if(this.m=t,!t)return;const n=t.nextLevel!==void 0?t.nextLevel:SE(t.level),i=`${nn(t.smallBlind)}/${nn(t.bigBlind)}`,r=n?`${nn(n.smallBlind)}/${nn(n.bigBlind)} (${nn(n.ante)})`:"—",o=t.clock?t.clock.onBreak?pc(t.clock.onBreak.leftMs/1e3):pc(t.clock.levelLeft):F("board.handsLeft",{n:t.handsLeftInLevel}),a=t.clock?.onBreak?F("board.onBreak"):t.clock?.nextBreakIn!=null?pc(t.clock.nextBreakIn):null,l=t.standing,c=l.finalTable&&l.tables===1&&l.entries>9?F("board.ft"):l.table!==null?F("board.table",{n:l.table+1}):"",h=l.handForHand?F("board.hfh"):l.registrationOpen?F("board.lateReg"):"",u=(t.payouts??[]).length,d=u?t.playersLeft>u?F("board.toMoney",{n:nn(t.playersLeft-u)}):F("board.inMoney"):"",f=[t.smallBlind,t.bigBlind,t.ante].join("|"),g=`<span>${F("blind.small")} <b>${nn(t.smallBlind)}</b></span><span>${F("blind.big")} <b>${nn(t.bigBlind)}</b></span><span>${F("word.ante")} <b>${nn(t.ante)}</b></span>`;f!==this.blindKey&&(this.blindKey=f,this.felt.innerHTML=g);const _=[t.level,o,a,t.playersLeft,t.entrants,t.hero.rank,t.hero.seated,c,h,f].join("|");if(_!==this.key&&(this.key=_,this.c.innerHTML=`
        <div class="r1"><span class="lv">${F("board.level")} <b>${t.level}</b></span><span class="time">${o}</span>${a?`<span class="brk">${F("board.break")} <b>${a}</b></span>`:""}</div>
        <div class="r-blinds">${g}</div>
        <div class="r2">${F("board.next")} <b>${r}</b></div>
        <div class="r2">${h?`<span class="badge">${h}</span> `:""}${F("board.leftOf",{left:nn(t.playersLeft),entries:nn(t.entrants)})} · ${t.hero.seated?F("board.yourRank",{rank:nn(t.hero.rank)}):F("board.youOut")}${c&&t.hero.seated?` · ${c}`:""}</div>`),!e&&!this.f.classList.contains("open"))return;const p=t.payouts??[],m=p.slice(0,9).map((y,v)=>`<div><span>${uf(v+1)}</span><b>${Nn(y)}</b></div>`).join("");this.f.innerHTML=`
      <div class="ev">${t.eventName}</div>
      <div class="grid">
        <div class="pay"><div class="h">${F("board.payouts")}${l.payoutsFinal?"":F("board.payoutsLive")}</div>${m}${p.length>9?`<div class="gap">⋯</div><div><span>${uf(p.length)}</span><b>${Nn(p[p.length-1])}</b></div>`:""}</div>
        <div class="mid"><div class="h">${F("board.levelN",{n:t.level})}</div><div class="clockbig">${o}</div>
          <div class="row"><div><div class="h">${F("board.blinds")}</div><b>${i}</b></div><div><div class="h">${F("word.ante")}</div><b>${nn(t.ante)}</b></div></div>
          <div class="row"><div><div class="h">${F("board.next")}</div><b>${r}</b></div></div></div>
        <div class="side"><div class="h">${F("board.toBreak")}</div><b>${a??"—"}</b><div class="h">${F("board.avg")}</div><b>${nn(t.averageStack)}</b>
          <div class="h">${F("board.players")}</div><b>${nn(t.playersLeft)}/${nn(t.entrants)}</b><div class="h">${F("board.pool")}</div><b>${Nn(t.prizePool)}</b>
          <div class="h">${F("board.yourPlace")}</div><b>${nn(t.hero.rank)}</b>${d?`<div class="h">${F("board.money",{n:nn(u)})}</div><b>${d}</b>`:""}${c?`<div class="h">${F("board.seat")}</div><b>${c}</b>`:""}</div>
      </div>
      <div class="close">${F("board.close")}</div>`}}const Qc=(s,t,e)=>Math.max(t,Math.min(e,s));function Co(s,t,e,n,i,r=4){if(t>n.right-n.left||e>n.bottom-n.top)return null;const o=Qc(s.x-t/2,n.left,n.right-t),a=Qc(s.y-e/2,n.top,n.bottom-e),l=(g,_)=>!i.some(p=>g<p.right+r&&g+t>p.left-r&&_<p.bottom+r&&_+e>p.top-r);if(l(o,a))return{left:o,top:a,right:o+t,bottom:a+e};const c=g=>(_,p)=>Math.abs(_-g)-Math.abs(p-g),h=[o,n.left,n.right-t],u=[a,n.top,n.bottom-e];for(const g of i)h.push(g.left-r-t,g.right+r),u.push(g.top-r-e,g.bottom+r);let d=null,f=1/0;u.sort(c(a));for(const g of h.sort(c(o))){if(g<n.left||g+t>n.right)continue;const _=(g-o)**2;if(_>=f)break;for(const p of u){if(p<n.top||p+e>n.bottom)continue;const m=_+(p-a)**2;if(m>=f)break;if(l(g,p)){d={left:g,top:p,right:g+t,bottom:p+e},f=m;break}}}return d}function Wa(s,t,e,n,i,r,o,a=1){if(t>n.right-n.left)return null;const l=Qc(s.x,n.left+t/2,n.right-t/2),c=Math.min(60,(n.right-n.left)*.055)*a,h={left:Math.max(n.left,l-c-t/2),right:Math.min(n.right,l+c+t/2)};return Co(s,t,e,{...n,...h},r,o)??Co(s,t,e,{...i,...h},r,o)}function EE(s,t,e){const n=document.createElement("div");n.id="feltBets",s.insertBefore(n,s.querySelector("#labels"));const i=Array.from({length:10},(l,c)=>{const h=document.createElement("div");h.className="felt-bet",h.dataset.layout=c,h.hidden=!0;const u=document.createElement("span"),d=document.createElement("b");return h.append(u,d),(c===0?t:n).append(h),{el:h,title:u,amount:d,layout:c}});let r=[];function o(l){r=[];let c=!1;for(const h of i){const{el:u,layout:d,title:f,amount:g}=h,_=l?.seats.find(x=>x.layout===d);let p=null;if(l?.phase==="playing"&&_&&!_.busted&&!_.empty&&(_.allIn?_.isHero&&l.hero.seated&&!_.folded&&!l.showdownPots.length&&_.allInAmount>0&&(p={tag:"ALL IN",amount:_.allInAmount}):p=_.feltBet||(_.isHero&&!_.folded&&_.bet>0?{tag:null,amount:_.bet}:null)),u.hidden=!p,!p)continue;const m=_.isHero?F("who.you"):_.position??F("seat.n",{n:_.seat+1}),y=p.tag?`${m} · ${p.tag}`:_.isHero?F("felt.committed",{seat:m}):m;f.textContent!==y&&(f.textContent=y);const v=p.amount>0?e(p.amount):"";g.textContent!==v&&(g.textContent=v),g.hidden=!v,u.dataset.tag=p.tag??"",d===0?c=!0:r.push(h)}s.classList.toggle("hero-wager-visible",c)}function a(l,c,h,u,d){if(!r.length)return;const f=c.right-c.left,g=f<740&&r.filter(({amount:x})=>!x.hidden).length>=6,_=f<600&&(g||d);n.classList.toggle("felt-dense",g),n.classList.toggle("felt-one-line",_);const p=r.map(x=>{const{el:C,layout:A}=x,E=l(A);return{...x,point:E,w:C.offsetWidth,h:C.offsetHeight}});p.sort((x,C)=>Number(x.amount.hidden)-Number(C.amount.hidden)||(_?C.w-x.w:0));const m=_?3:4;function y(x,C=!1){const A=[...u],N=(C?p.slice().reverse():p).map(({point:k,w:b,h:S})=>{if(!k||k.behind)return null;const $=x?Wa(k,b,S,c,h,A,m,x):Co(k,b,S,h,A,m);return $&&A.push($),$});return C?N.reverse():N}let v=y(1);for(const x of[1,2,0]){if(v.every(Boolean))break;const C=y(x,x===1);C.filter(Boolean).length>v.filter(Boolean).length&&(v=C)}p.forEach(({el:x},C)=>{const A=v[C];if(x.style.visibility=A?"":"hidden",!A)return;const E=`translate(${A.left.toFixed(1)}px,${A.top.toFixed(1)}px)`;x.style.transform!==E&&(x.style.transform=E)})}return{render:o,place:a}}function TE(s,t){const e=s.querySelector(".allin-felt"),n=s.querySelector(".allin-dock"),i=s.querySelector(".allin-amounts"),r=s.querySelector(".allin-pots");let o=[],a=[],l="",c=!1,h=!1,u="",d=!1;const f=8;function g(m,y){const v=y&&m.phase!=="over",x=v?m.seats.filter(S=>S.allIn&&S.allInAmount>0&&!S.folded).sort((S,$)=>(S.layout||m.seats.length/2)-($.layout||m.seats.length/2)):[],C=v&&(x.length||m.showdownPots.length>1)?m.showdownPots:[],A=v&&m.phase==="playing"&&m.hero.seated&&!C.length?x.filter(S=>!S.isHero):x,E=JSON.stringify([A.map(S=>[S.layout,S.position,S.allInAmount]),C]);if(l===E)return!1;l=E,h=!1,d=C.length>0,s.hidden=A.length===0&&!d;const N=Math.max(...A.map(S=>S.allInAmount));o=A.map(S=>({layout:S.layout,label:`${S.isHero?F("who.you"):S.position??F("seat.n",{n:S.seat+1})} · ALL IN`,amount:t(S.allInAmount),largest:S.allInAmount===N}));const k=({label:S,amount:$,largest:et})=>`<span>${S}</span><b${et?' class="allin-largest"':""}>${$}</b>`;e.innerHTML=o.map(S=>`<div data-layout="${S.layout}">${k(S)}</div>`).join(""),a=[...e.querySelectorAll("div")].map((S,$)=>({layout:o[$].layout,label:S})),i.innerHTML=o.map(S=>`<div>${k(S)}</div>`).join(""),i.hidden=o.length===0;const b=(S,$,et="")=>`<div${et?` class="${et}"`:""}><span>${S}</span><b>${t($)}</b></div>`;return r.innerHTML=d?b(F("pot.total"),C.reduce((S,$)=>S+$,0),"allin-total")+C.map((S,$)=>b($===0?F("pot.main"):F("pot.side",{n:$}),S)).join(""):"",r.hidden=!d,!0}function _(m,y,v,x,C){const A=`${m}|${y}|${v}|${x}|${C}`;u!==A&&(h=!1),u=A;const E=m-v-x-16,N=o.length,k=Math.max(1,...o.map(it=>it.amount.length)),b=y<355||E<640,S=Math.min(222,(E-(N-1)*f)/Math.max(1,N)),$=Math.min(b?18:27,(S-16)/(k*.62));c=!s.hidden&&(d||N>4||y<300||$<16||h),s.dataset.mode=c?"dock":"felt",e.classList.toggle("allin-felt-compact",b),s.style.setProperty("--allin-size",`${Math.max(14,$)}px`),n.classList.toggle("allin-dense",y<350||N>4),n.classList.toggle("allin-tight",E<300);const et=Math.max(2,Math.floor(E/140)),D=Math.max(2,Math.floor(E/130)),H=y<355?D:C||E<620?2:et,V=Math.max(1,Math.min(N,N<=4?H:et,5)),z=r.childElementCount,X=Math.max(2,Math.min(z,Math.floor(E/116),5));return n.classList.toggle("allin-pot-total-row",z>X&&(z-1)%X===0),n.style.setProperty("--allin-columns",V),n.style.setProperty("--pot-columns",X),n.classList.toggle("allin-scrollable",c&&n.scrollHeight>n.clientHeight),{height:c?n.offsetHeight:0,settled:d,felt:!s.hidden&&!c}}function p(m,y,v,x){if(s.hidden||c)return;const C=a.map(N=>({...N,point:m(N.layout),width:N.label.offsetWidth,height:N.label.offsetHeight})),A=(N,k)=>{const b=[...x];return N.map(({point:S,width:$,height:et})=>{const D=S&&!S.behind?Wa(S,$,et,y,v,b,4,k):null;return D&&b.push(D),D})};let E=A(C,1);if(E.includes(null)&&(E=A(C.slice().reverse(),1).reverse()),E.includes(null)&&(E=A(C,2)),E.includes(null))return h=!0,!0;C.forEach(({label:N},k)=>{const b=E[k];N.style.transform=`translate(${b.left.toFixed(1)}px,${b.top.toFixed(1)}px)`}),x.push(...E)}return{render:g,layout:_,place:p}}const qe=Rn.y,Ca=fn.boardZ,df=s=>(s-2)*(cs+.014),ff=new w(0,qe+.035,-1.8),ws=fn.hole,to=fn.oppCard,hi=(s,t=qe)=>new w(s.x,t,s.z),AE=[new w(-.36,.86,.16),new w(.36,.86,.16)],pf=[new w(-.28,.79,-.3),new w(.29,.79,-.3)],RE=[{x:-.085,y:-.05,z:-.56,fan:.1},{x:.085,y:-.05,z:-.575,fan:-.1}],CE=new _e().setFromAxisAngle(new w(1,0,0),-Math.PI/2),mc=new _e,mf=new _e,LE=new _e,PE=new Vn,gc=new w,gf=new w,IE=new w(0,0,1),_f=[{hue:0,acc:["capBack:#2a2238"]},{hue:0,light:.3,sat:.08,acc:["phones:#e83b3b"]},{hue:.55,light:1.3,sat:.12,acc:["cap:#4fa3ff"]},{hue:.02,light:1.1,acc:["shades"]},{hue:.6,light:.9,acc:["beanie:#f07f1f"]},{hue:0,light:1.6,sat:.05,acc:["cap:#2e9a4f","shades"]},{hue:.85,light:1,acc:[]},{hue:0,light:.95,acc:["phones:#2a2238"]}],vf={normal:"normal",poker:"poker",think:"think",happy:"happy",smug:"happy",fired:"shock",meh:"think",shock:"shock",cry:"think"};function NE(s){let t=2166136261;for(let e=0;e<s.length;e++)t=Math.imul(t^s.charCodeAt(e),16777619);return t>>>0}const bn=s=>s*s*(3-2*s),_c=s=>Math.max(0,Math.min(1,s)),eo={kind:"rest"},Es=Math.random,xf=new w,DE=1.15,La={unit:100};class Ts{constructor(t,e){this.chips=t,this.seed=e,this.stacks=[],this.amount=0,this.unit=0,this.center=new w,this.ax=new w(1,0,0),this.az=new w(0,0,1)}orient(t){return this.az.set(-t.x,0,-t.z),this.ax.set(-t.z,0,t.x),this}at(t){return this.center.copy(t),this.place(),this}set(t){if(t===this.amount&&La.unit===this.unit&&(this.stacks.length>0||t<=0))return this;this.clear(),this.amount=t,this.unit=La.unit;const e=jM(t,La.unit,this.seed,12),n=QM(e.length);return e.forEach((i,r)=>{const o=this.chips.add(i.denom,i.count,this.center,this.seed+r*7);o.off=new w().addScaledVector(this.ax,n[r].a).addScaledVector(this.az,n[r].b),this.stacks.push(o)}),this.place(),this}place(){for(const t of this.stacks)t.pos.copy(this.center).add(t.off)}clear(){for(const t of this.stacks)this.chips.remove(t);this.stacks=[],this.amount=0}}const th=fn.puckR,Zp=.035,vc=.32;function UE(){const s=new Fe(th,th,Zp,28,1),t=s.attributes.uv,e=new Set;for(const i of s.groups)for(let r=i.start;r<i.start+i.count;r++){const o=s.index.getX(r);e.has(o)||(e.add(o),i.materialIndex===0?t.setXY(o,.5+t.getX(o)*.5,t.getY(o)):t.setXY(o,t.getX(o)*.5,t.getY(o)))}s.clearGroups();const n=new Ft(s,fe(16777215,fS()));return n.userData.sticker=!0,n}const eh=.028,xc=.32;function FE(){const s=kp(1),t=new el,e=To.round;for(let l=0;l<3;l++){const c=s[l],h=s[(l+1)%3],u=s[(l+2)%3],d=(_,p,m)=>{const y=p[0]-_[0],v=p[1]-_[1],x=Math.hypot(y,v);return[_[0]+y/x*m,_[1]+v/x*m]},f=d(h,c,e),g=d(h,u,e);l===0&&t.moveTo(...d(c,h,e)),t.lineTo(...f),t.quadraticCurveTo(h[0],h[1],g[0],g[1])}t.closePath();const n=new Eh(t,{depth:eh,bevelEnabled:!1,curveSegments:4}),i=n.attributes.position,r=n.attributes.uv,o=To;for(const l of n.groups)for(let c=l.start;c<l.start+l.count;c++)l.materialIndex===0?r.setXY(c,.5*(i.getX(c)-o.minX)/o.box,(i.getY(c)-o.minY)/o.box):r.setXY(c,.75,.5);n.clearGroups(),n.rotateX(-Math.PI/2).translate(0,-eh/2,0),n.scale(fn.tentScale,1,fn.tentScale);const a=new Ft(n,fe(16777215,pS()));return a.userData.sticker=!0,a}function OE(s,t){const e=s.map(n=>{const i=new Ye(.5,.75,.08),r=new w(n.x,0,n.z-Cn).normalize(),o=new Te;return o.position.set(n.x+r.x*.3,.75,n.z+r.z*.3),o.lookAt(0,.75,Cn),o.updateMatrix(),i.applyMatrix4(o.matrix)});return new Ft(as(e,!1),fe(t))}const ba={bet:"bet",raise:"bet",call:"call",allin:null};class kE{constructor(t,{species:e,atlas:n,chips:i,arms:r,cam:o,adopt:a,sfx:l=null,look:c=Ce}){Object.assign(this,{scene:t,species:e,atlas:n,chips:i,arms:r,cam:o,adopt:a,sfx:l,look:c}),this.zoomUntil=0,this.now=0,this.m=null,this.n=0,this.anims=[],this.tok=0,this.slots=[],this.chairs=null,this.dealer=null;const h=()=>{const u=qc(n);return u.visible=!1,t.add(u),a(u),u};this.board=Array.from({length:5},h),this.burns=Array.from({length:3},h),this.heroPivots=ws.map(()=>{const u=new Oe,d=qc(n);return d.rotation.set(Math.PI,0,0),d.position.z=We/2,u.add(d),u.visible=!1,u.userData.card=d,t.add(u),a(u),u}),this.hero={mode:"none",act:null,slide:0};for(let u=0;u<10;u++){const d=u===0?[]:[h(),h()];this.slots.push({L:u,id:null,char:null,cards:d,stack:new Ts(i,10+u*31),bet:new Ts(i,300+u*17),tent:null,spots:null,hiddenChar:!1,brain:new ac,focus:eo})}this.dealerBrain=new ac,this.dealerFocus=eo,this.pot=new Ts(i,900),this.potAt=hi(kd(9)),this.flying=[],this.puck=UE(),this.puck.visible=!1,t.add(this.puck),a(this.puck),this.slots.forEach(u=>{u.tent=FE(),u.tent.visible=!1,t.add(u.tent),a(u.tent)})}buildRing(t){this.n=t;const e=Ih(t);this.ring=e,this.potAt=hi(kd(t)),this.pot.orient(new w(-this.potAt.x,0,Cn-this.potAt.z).normalize());const n=tS(t);for(const o of this.slots){if(o.char&&(this.scene.remove(o.char.wrap),o.char.dispose(),o.char=null,o.id=null),o.L>=t){o.spots=null;continue}const a=n[o.L],l=new w(a.toC.x,0,a.toC.z),c=o.L===0?void 0:new w(a.seat.x+l.x*.27,qe+.05,a.seat.z+l.z*.27),h=Math.atan2((a.seat.z-Cn)/Rn.az,a.seat.x/Rn.ax),u=fn.line+.05,d=o.L===0?hi(a.bet):new w(Math.cos(h)*Rn.ax*u,qe,Cn+Math.sin(h)*Rn.az*u);o.spots={seat:a.seat,sign:a.sign,toC:l,plate:c,act:d,cards:hi(a.cards),stack:hi(a.stack),bet:hi(a.bet),puck:hi(a.puck),tent:hi(a.tent),fold:hi(a.fold),show:hi(a.show)},o.stack.orient(l),o.bet.orient(l)}this.chairs&&this.scene.remove(this.chairs),this.chairs=OE([...e.seats,e.dealer],this.look.table.chairs),this.scene.add(this.chairs),this.dealer&&(this.scene.remove(this.dealer.wrap),this.dealer.dispose());const i=this.species[this.look.dealer.model],r=i??this.species.rabbit_dealer??this.species.white_cat;this.dealer=r?new _o(r,e.dealer,9,{face:"normal"}):new _o(this.species.leopard,e.dealer,9,{hue:.62,light:.45,face:"poker"}),i&&this.look.dealer.outfit&&this.dealer.setOutfit?.(this.look.dealer.outfit),this.scene.add(this.dealer.wrap),this.adopt(this.dealer.wrap)}seatPlayer(t,e){if(t.char&&(this.scene.remove(t.char.wrap),t.char.dispose(),t.char=null),t.id=e,t.brain=new ac,t.focus=eo,!e)return;const n=NE(e),i=_f[(n>>>1)%_f.length],r=this.species[$w(n,l=>!!this.species[l])],o=r?.textured?{}:{...i,hue:(i.hue+(n>>>5)%5*.13)%1},a=new _o(r,t.spots.seat,t.L,o);a.spec={sp:r,opts:o},this.scene.add(a.wrap),this.adopt(a.wrap),t.char=a}anim(t,e,n,i,r){const o=++this.tok;t&&(t.userData.tok=o),this.anims.push({obj:t,tok:o,t0:this.now+e,dur:n,fn:i,done:r})}later(t,e){this.anims.push({obj:null,tok:0,t0:this.now+t,dur:0,fn:()=>{},done:e})}reset(){this.m=null}sync(t){const e=this.m;this.m=t,t.seats.length!==this.n&&this.buildRing(t.seats.length);const n=!e,i=!!e&&e.seats.length!==t.seats.length;for(const l of t.seats){const c=this.slots[l.layout];if(l.layout===0)continue;const h=l.empty?null:l.id;c.id!==h&&this.seatPlayer(c,h)}if(n||i||t.handNo!==e.handNo){this.startHand(t,n);return}const r=new Map(e.seats.map(l=>[l.layout,l])),o=l=>l.seats.reduce((c,h)=>c+h.bet,0),a=o(e)>0&&o(t)===0;for(const l of t.seats)this.seatDiff(r.get(l.layout),l,t,a);a?this.gather(t,r):t.pot!==e.pot&&t.phase==="playing"&&this.pot.at(this.potAt).set(t.pot),t.board.length>e.board.length&&this.dealBoard(e.board.length,t),t.phase==="handEnd"&&e.phase!=="handEnd"&&this.award(t)}startHand(t,e){this.anims=[],this.dealer?.deals&&(this.dealer.deals.length=0),this.zoomUntil=0,this.pushUntil=0,this.muckReadyAt=0,this.heroMucked=!1,this.heroPivots.forEach(l=>l.scale.setScalar(1));for(const l of this.slots)l.mucked=!1;for(const l of this.flying)l.clear();this.flying=[];for(const l of[...this.board,...this.burns])l.visible=!1,fi(l,null);for(const l of this.slots){l.tent.visible=!1;for(const c of l.cards)c.visible=!1,fi(c,null),c.scale.setScalar(to);l.stack.clear(),l.bet.clear()}this.pot.clear(),La.unit=YM(t.seats.filter(l=>!l.empty&&!l.busted).map(l=>l.stack+l.bet)),this.hero={mode:"none",act:null,slide:0},this.heroPivots.forEach(l=>{l.visible=!1,fi(l.userData.card,null)});const n=[];for(const l of t.seats){const c=this.slots[l.layout];c.spots&&(c.char&&(c.char.wrap.visible=!l.busted,c.char.setFace(vf[l.face]??"normal"),c.char.action=null),!(l.empty||l.busted)&&(c.stack.at(c.spots.stack).set(l.stack),c.bet.at(c.spots.bet).set(l.bet),l.inHand&&n.push(l)))}this.pot.at(this.potAt).set(t.pot);const i=t.seats.find(l=>l.button);if(i){const l=this.slots[i.layout].spots.puck,c=this.puck,h=this.puckQuat(l),u=qe+th*Math.sin(vc)+Zp/2*Math.cos(vc);if(e||!c.visible)c.visible=!0,c.position.set(l.x,u,l.z),c.quaternion.copy(h);else{const d=c.position.clone(),f=c.quaternion.clone();this.anim(c,0,.5,g=>{const _=bn(g);c.position.lerpVectors(d,l,_).setY(u+Math.sin(Math.PI*g)*.05),c.quaternion.slerpQuaternions(f,h,_)})}}const r=t.seats.find(l=>l.isHero);r?.inHand&&r.hole.length===2&&r.hole.forEach((l,c)=>fi(this.heroPivots[c].userData.card,fr(l)));const o=KM(n.map(l=>l.layout),i?i.layout:0,this.n),a=t.board.length>0||t.seats.some(l=>l.folded||l.tabled||l.allIn);o.forEach((l,c)=>{const h=c<o.length/2?0:1;a?this.placeHole(l,h):this.flyHole(l,h,le.dealWindup+c*le.dealGap)});for(const l of this.slots)l.brain.clear();if(this.dealerBrain.clear(),!a&&o.length){const l=le.dealWindup+(o.length-1)*le.dealGap+le.dealFly;this.dealerBrain.glance({kind:"board"},this.now,0,l,Yn.event);for(const c of new Set(o)){if(c===0)continue;const h=le.dealWindup+o.lastIndexOf(c)*le.dealGap+le.dealFly;this.slots[c].brain.glance({kind:"cards"},this.now,h+.15+Es()*.5,1+Es()*.6,Yn.cards)}}if(a){for(const l of t.seats)l.folded&&this.fold(l.layout,!0),l.allIn&&this.showTent(l.layout,!0),l.tabled&&!l.folded&&this.showCards(l.layout,l.hole,!0);t.board.forEach((l,c)=>this.placeBoard(c,l,!0))}}faceQuat(t,e,n){const i=new w(this.cam.position.x-t.x,0,this.cam.position.z-t.z).normalize(),r=new _e().setFromAxisAngle(new w(0,1,0),e+Math.atan2(i.x,i.z)),o=new w(0,1,0).cross(i).normalize();return new _e().setFromAxisAngle(o,n).multiply(r)}puckQuat(t){return this.faceQuat(t,Math.PI/2,vc)}placeAllIn(t,e,n=1){t.position.set(e.x,qe+n*(.0577*fn.tentScale*Math.sin(xc)+eh/2*Math.cos(xc)),e.z),t.quaternion.copy(this.faceQuat(e,0,xc))}holeRest(t,e){const n=this.slots[t].spots,i=new w(-n.toC.z,0,n.toC.x),r=n.cards.clone().addScaledVector(i,(e-.5)*fn.cardGap).setY(qe+.004+e*8e-4),o=Math.atan2(n.toC.x,n.toC.z)+(e?-1:1)*.12;return{pos:r,yaw:o}}placeHole(t,e){if(t===0){const r=this.heroPivots[e];r.visible=!0,this.hero.mode="held";return}const n=this.slots[t].cards[e],i=this.holeRest(t,e);n.visible=!0,n.position.copy(i.pos),n.rotation.set(0,i.yaw,Math.PI),n.scale.setScalar(to)}say(t){this.sfx?.play(t)}dealCard(t,e,n,i,r,o,a,l=0){const c=this.dealer?.queueDeal?.(e,this.now+n),h=c?le.dealGrip:0;this.later(n,()=>{c||this.dealer?.start("deal",this.now),this.say("deal")});const u=h+i+l;this.anim(t,n-h,u,d=>{const f=d*u-h,g=_c(f/i);t.visible=!0,f<0&&c?this.dealer.heldDealCard(c,this.now,t.position):(t.position.lerpVectors(c?.from??ff,e,bn(g)),t.position.y+=Math.sin(Math.PI*g)*r),o(g,f)},a)}flyHole(t,e,n){if(t===0){const o=this.heroPivots[e],a=ws[e].ry,l=new w(ws[e].x,qe+.003,ws[e].z+We/2);l.x+=Math.sin(a)*We/2,l.z+=(Math.cos(a)-1)*We/2,this.dealCard(o,l,n,le.dealFly,.028,c=>{this.hero.mode==="none"&&(this.hero.mode="dealing");const h=a+(1-c)*1.2;o.rotation.set(0,h,0),o.position.x-=Math.sin(h)*We/2,o.position.z-=Math.cos(h)*We/2},()=>{e===1&&this.hero.mode==="dealing"&&(this.hero.mode="held")});return}const i=this.slots[t].cards[e],r=this.holeRest(t,e);this.dealCard(i,r.pos,n,le.dealFly,.028,o=>{i.rotation.set(0,r.yaw+(1-o)*2.4,Math.PI),i.scale.setScalar(to)})}seatDiff(t,e,n,i){const r=this.slots[e.layout];if(!t||!r.spots||e.empty)return;const o=r.char;if(o){const c=vf[e.face]??"normal";o.face!==c&&o.setFace(c),e.act!==t.act&&e.actKind&&e.actKind!=="check"&&e.actKind!=="out"&&o.start(e.actKind==="fold"?"fold":"push",this.now)}e.layout===0&&e.act!==t.act&&e.actKind&&e.actKind!=="check"&&(this.hero.act={kind:e.actKind==="fold"?"fold":"push",t0:this.now}),e.layout!==0&&e.thinkingSince!=null&&t.thinkingSince==null&&r.brain.glance({kind:"cards"},this.now,.15,1+Es()*.6,Yn.cards),e.act!==t.act&&e.bet>t.bet&&!i&&this.glanceAll({kind:"bet",L:e.layout},.1,.25,.9,.4),e.folded&&!t.folded&&this.fold(e.layout,!1);const a=e.act!==t.act?e.actKind:null;a==="check"&&this.later(.12,()=>this.say("check"));const l=t.stack-e.stack;i?(r.paid=l,r.paidSound=a in ba?ba[a]:"chips"):(e.bet>t.bet?this.push(e.layout,e.bet-t.bet,e.bet,a in ba?ba[a]:"chips"):e.bet!==t.bet&&r.bet.at(r.spots.bet).set(e.bet),e.stack!==t.stack&&!(n.phase==="handEnd"&&e.won>0)&&r.stack.at(r.spots.stack).set(e.stack)),e.allIn&&!t.allIn?this.showTent(e.layout,!1):!e.allIn&&t.allIn&&!e.busted&&(r.tent.visible=!1),e.tabled&&!t.tabled&&e.hole.length===2&&this.showCards(e.layout,e.hole,!1)}push(t,e,n,i="chips"){i&&this.later(t===0?.25:.3,()=>this.say(i));const r=this.slots[t].spots,o=new Ts(this.chips,700+t).orient(r.toC).at(r.stack).set(e);this.flying.push(o);const a=r.stack.clone(),l=r.bet.clone(),c=t===0?.25:.3;this.pushUntil=Math.max(this.pushUntil??0,this.now+c+.32),this.anim(null,c,.32,h=>o.at(a.clone().lerp(l,bn(h))),()=>{o.clear(),this.slots[t].bet.at(r.bet).set(n)})}gather(t,e){this.later(.05,()=>this.clearMucked());for(const i of t.seats){const r=this.slots[i.layout];if(!r.spots||i.empty)continue;const o=e.get(i.layout),a=r.paid??0,l=r.paidSound===void 0?"chips":r.paidSound;r.paid=0,r.paidSound=void 0,a>0&&this.push(i.layout,a,(o?.bet??0)+a,l)}const n=Math.max(0,(this.pushUntil??0)-this.now+.03);this.glanceAll({kind:"pot"},n,.25,1,.4),this.later(n,()=>{for(const i of t.seats){const r=this.slots[i.layout];if(!r.spots||r.bet.amount<=0)continue;const o=e.get(i.layout),a=r.bet;r.bet=new Ts(this.chips,300+i.layout*17).orient(r.spots.toC),this.flying.push(a);const l=a.center.clone(),c=o?Math.max(0,Math.min(a.amount,i.stack-o.stack)):0;if(c>0){const h=new Ts(this.chips,750+i.layout).orient(r.spots.toC).at(l).set(c);this.flying.push(h);const u=r.spots.stack.clone();if(this.anim(null,0,.42,d=>h.at(l.clone().lerp(u,bn(d))),()=>{h.clear(),r.stack.at(r.spots.stack).set(i.stack)}),a.amount-c>0)a.set(a.amount-c);else{a.clear();continue}}this.anim(null,0,.42,h=>a.at(l.clone().lerp(this.potAt,bn(h))),()=>a.clear()),this.later(.3,()=>this.say("chips"))}this.later(.45,()=>{this.pot.at(this.potAt).set(t.pot)})}),this.potReadyAt=this.now+n+.5;for(const i of t.seats){const r=this.slots[i.layout],o=e.get(i.layout);!r.spots||i.empty||o&&i.stack>o.stack||t.phase==="handEnd"&&i.won>0||r.stack.at(r.spots.stack).set(i.stack)}}fold(t,e){if(t===0){if(e){this.hero.mode="none",this.heroPivots.forEach(h=>{h.visible=!1});return}this.later(.25,()=>this.say("fold")),this.hero.mode="mucked",this.heroMucked=!0,this.muckReadyAt=Math.max(this.muckReadyAt??0,this.now+.65);const l=fn.heroFold,c=this.slots[0].spots.fold;nS(l,Math.random).forEach((h,u)=>{const d=this.heroPivots[u],f=d.position.clone(),g=d.rotation.x,_=d.rotation.y,p=d.scale.x,m=new w(c.x+h.dx-Math.sin(h.ry)*l.scale*We/2,qe+.003+u*.001,c.z+h.dz-Math.cos(h.ry)*l.scale*We/2);this.anim(d,.2+u*.05,.35,y=>{const v=bn(y);d.position.lerpVectors(f,m,v).y+=Math.sin(Math.PI*y)*.03,d.rotation.set(g*(1-v),_+(h.ry-_)*v,0),d.scale.setScalar(p+(l.scale-p)*v)})});return}const n=this.slots[t];if(e){n.cards.forEach(l=>{l.visible=!1});return}this.later(.3,()=>this.say("fold")),n.mucked=!0,this.muckReadyAt=Math.max(this.muckReadyAt??0,this.now+.7);const i=n.spots,r=new w(-i.toC.z,0,i.toC.x),o=Math.atan2(i.toC.x,i.toC.z),a=eS(fn.fold,Math.random);n.cards.forEach((l,c)=>{const h=l.position.clone(),u=l.quaternion.clone(),d=i.fold.clone().addScaledVector(i.toC,a[c].u).addScaledVector(r,a[c].w).setY(qe+.004+c*8e-4),f=new _e().setFromEuler(new Vn(0,o+a[c].yaw,Math.PI));this.anim(l,.25+c*.05,.35,g=>{const _=bn(g);l.visible=!0,l.position.lerpVectors(h,d,_).y+=Math.sin(Math.PI*g)*.03,l.quaternion.slerpQuaternions(u,f,_)})})}clearMucked(){const t=(this.muckReadyAt??0)-this.now;if(t>.02){this.later(t,()=>this.clearMucked());return}for(const e of this.slots)if(e.mucked){e.mucked=!1;for(const n of e.cards){const i=n.scale.x;this.anim(n,0,.18,r=>{n.scale.setScalar(Math.max(.001,i*(1-r)))},()=>{n.visible=!1,n.scale.setScalar(to)})}}this.heroMucked&&(this.heroMucked=!1,this.heroPivots.forEach(e=>{const n=e.scale.x;this.anim(e,0,.18,i=>e.scale.setScalar(Math.max(.001,n*(1-i))),()=>{e.visible=!1,e.scale.setScalar(1),this.hero.mode==="mucked"&&(this.hero.mode="none")})}))}showTent(t,e){const n=this.slots[t],i=n.spots.tent,r=n.tent;if(r.visible=!0,this.placeAllIn(r,i),e){r.scale.setScalar(1);return}this.later(.2,()=>this.say("allin")),this.anim(r,.2,.3,o=>r.scale.setScalar(Math.max(.01,1+Math.sin(Math.PI*o)*.25*(1-o))*(.3+.7*bn(o))))}showCards(t,e,n){if(n||this.later(.15,()=>this.say("flip")),t===0){e.forEach((u,d)=>fi(this.heroPivots[d].userData.card,fr(u))),this.hero.mode="tabling";const c=this.heroPivots.map(u=>({pos:u.position.clone(),rx:u.rotation.x}));this.anim(this.heroPivots[0],0,n?.01:.55,u=>{const d=bn(u);this.heroPivots.forEach((f,g)=>{f.visible=!0,f.position.set(ws[g].x*1.15,qe+.004+Math.sin(Math.PI*u)*.06,c[g].pos.z+(fn.heroShowZ-c[g].pos.z)*d),f.rotation.set(c[g].rx+(-Math.PI-c[g].rx)*d,ws[g].ry,0)})},()=>{this.hero.mode="tabled"});const h=fn.hero.showTent;this.slots[0].tent.visible&&h&&this.moveShowTent(this.slots[0].tent,h,n,.16,h.scale);return}const i=this.slots[t],r=i.spots,o=new w().subVectors(this.cam.position,r.show).setY(0).normalize(),a=new w(-o.z,0,o.x).negate();e.forEach((c,h)=>{const u=i.cards[h];fi(u,fr(c));const d=r.show.clone().addScaledVector(a,(h-.5)*(cs+.012)).setY(qe+.006+h*.001),f=new w(0,1,0),g=new w().crossVectors(f,o).normalize(),_=new _e().setFromRotationMatrix(new Jt().makeBasis(g,f,o.clone())),p=u.quaternion.clone(),m=u.position.clone(),y=u.scale.x;u.visible=!0,this.anim(u,n?0:.1+h*.12,n?.01:.5,v=>{const x=bn(v);u.position.lerpVectors(m,d,x).y+=Math.sin(Math.PI*v)*.08,u.quaternion.slerpQuaternions(p,_,x),u.scale.setScalar(y+(1-y)*x)})});const l=i.tent;if(l.visible){const c=r.show.clone().addScaledVector(o,.13).addScaledVector(a,.17);this.moveShowTent(l,c,n)}}moveShowTent(t,e,n,i=.35,r=1){const o=t.position.clone(),a=t.quaternion.clone(),l=t.scale.x,c=new Te;this.placeAllIn(c,e,r),this.anim(t,n?0:i,n?.01:.35,h=>{t.position.lerpVectors(o,c.position,bn(h)),t.quaternion.slerpQuaternions(a,c.quaternion,bn(h)),t.scale.setScalar(l+(r-l)*bn(h))})}dealBoard(t,e){this.clearMucked();const n=e.board.length,i=n<=3?"flop":n===4?"turn":"river",r=e.phase==="playing"&&e.seats.some(h=>h.tabled),o=Op(i,r),a=n-o.cards.length;for(let h=t;h<a;h++)this.placeBoard(h,e.board[h]);const l=this.burns[n<=3?0:n-3],c=(this.dealer?.wrap?this.dealer.wrap.localToWorld(new w(-.27,0,.29)):ff.clone()).setY(qe+.012);l.scale.setScalar(to),this.dealCard(l,c,le.dealWindup,le.burnFly,.014,h=>l.rotation.set(0,.4+h*.3,Math.PI),()=>{l.visible=!1}),o.slow&&(this.zoomUntil=this.now+o.end+.2),this.glanceAll({kind:"board"},le.dealWindup,.3,Math.max(1.4,o.end),.6);for(let h=Math.max(a,t);h<n;h++){const u=this.board[h];fi(u,fr(e.board[h]));const d=new w(df(h),qe+.002,Ca),{release:f,flip:g}=o.cards[h-a],{slow:_,flipDuration:p}=o;this.later(g+(_?p*.6:0),()=>this.say("flip")),this.dealCard(u,d,f,le.boardSlide,.019,(m,y)=>{const v=_c((y-(g-f))/p),x=_?v<.6?v*.5:.3+(v-.6)/.4*.7:bn(v);u.position.y+=Math.sin(Math.PI*x)*(_?.09:.06),u.rotation.set(0,0,Math.PI*(1-bn(x)))},void 0,g-f+p-le.boardSlide)}}placeBoard(t,e){const n=this.board[t];fi(n,fr(e)),n.visible=!0,n.position.set(df(t),qe+.002,Ca),n.rotation.set(0,0,0)}award(t){this.clearMucked();const e=t.seats.filter(i=>i.won>0),n=Math.max(.7,(this.potReadyAt??0)-this.now+.3);this.glanceAll({kind:"pot"},n-.3,.2,.7,.2);for(const i of e)this.glanceAll(i.layout===0?{kind:"hero"}:{kind:"seat",L:i.layout},n+.5,.3,1.4,.6,i.layout);this.later(n,()=>{this.pot.clear();for(const i of e){const r=this.slots[i.layout];if(!r.spots)continue;const o=new Ts(this.chips,800+i.layout).orient(r.spots.toC).at(this.potAt).set(i.won);this.later(.5,()=>this.say("chips")),this.flying.push(o);const a=r.spots.stack.clone();this.anim(null,0,.8,l=>o.at(this.potAt.clone().lerp(a,bn(l))),()=>{o.clear(),r.stack.at(r.spots.stack).set(i.stack)})}})}glanceAll(t,e,n,i,r,o=-1){for(const a of this.slots)a.L===0||a.L===o||!a.char||a.brain.glance(t,this.now,e+Es()*n,i+Es()*r,Yn.event);this.dealerBrain.glance(t,this.now,e+Es()*n,i+Es()*r,Yn.event)}updateLooks(t){const e=this.m;let n=null;if(e){const o=e.seats.find(a=>a.thinkingSince!=null&&!a.empty);n=e.hero?.toAct||o?.layout===0?"hero":o?o.layout:null}let i=this.slots.reduce((o,a)=>o+(a.focus.kind==="hero"?1:0),0)+(this.dealerFocus.kind==="hero"?1:0);const r=(o,a,l)=>{const c=l.kind==="hero"?1:0,h=e?o.pick(t,{self:a,actor:n,heroBusy:i-c>0}):eo;return i+=(h.kind==="hero"?1:0)-c,h};for(const o of this.slots){const a=o.char;if(!a||o.L===0||!a.wrap.visible){o.focus.kind==="hero"&&i--,o.focus=eo;continue}o.focus=r(o.brain,o.L,o.focus),a.setLookAt?.(this.focusPoint(o.focus,o.L,xf))}this.dealer&&(this.dealerFocus=r(this.dealerBrain,"dealer",this.dealerFocus),this.dealer.setLookAt?.(this.focusPoint(this.dealerFocus,-1,xf)))}focusPoint(t,e,n){switch(t.kind){case"hero":return n.copy(this.cam.position);case"pot":return n.copy(this.potAt);case"board":return n.set(0,qe,Ca);case"cards":{const i=this.slots[e]?.spots;return i?n.copy(i.cards):null}case"bet":{const i=this.slots[t.L]?.spots;return i?n.copy(i.bet):null}case"seat":{if(t.L===e)return null;if(t.L===0)return n.copy(this.cam.position);const i=this.slots[t.L];return i?.char?.wrap.visible?(i.char.b.head.getWorldPosition(n),n.y+=.08,n):i?.spots?n.set(i.spots.seat.x,DE,i.spots.seat.z):null}default:return null}}update(t,e,n,i=0){this.now=e;const r=this.anims;this.anims=[];for(const o of r){if(e<o.t0){this.anims.push(o);continue}if(o.obj&&o.obj.userData.tok!==o.tok)continue;const a=o.dur>0?_c((e-o.t0)/o.dur):1;o.fn(a),a>=1?o.done?.():this.anims.push(o)}this.updateLooks(e);for(const o of this.slots)o.char?.update(t,e);this.dealer?.update(t,e),this.updateHero(n,i),this.chips.update()}updateHero(t,e=0){const n=this.hero,i=n.mode==="held",r=i?t:0,o=this.cam?.quaternion,a=i?e:0,l=a*a*(3-2*a);if(i||n.mode==="folding"){const u=n.mode==="folding"?n.slide:0;this.heroPivots.forEach((d,f)=>{const g=ws[f];if(gc.set(g.x*(1-u)+.1*u,qe+.003+r*.11,g.z-u*.8+r*.2),mc.setFromEuler(PE.set(-r*1.32,g.ry*(1-r*.6),0)),l>.001&&o){const _=RE[f];mf.copy(o).multiply(LE.setFromAxisAngle(IE,_.fan)).multiply(CE),gf.set(_.x+Math.sin(_.fan)*We/2,_.y-Math.cos(_.fan)*We/2,_.z).applyQuaternion(o).add(this.cam.position),d.position.lerpVectors(gc,gf,l),d.quaternion.slerpQuaternions(mc,mf,l)}else d.position.copy(gc),d.quaternion.copy(mc)})}const c=[pf[0].clone(),pf[1].clone()],h=Math.max(Math.min(1,r*3),l);if(h>.01&&this.heroPivots.forEach((u,d)=>{u.updateMatrixWorld();const f=u.localToWorld(new w((d===0?-1:1)*(cs/2+.03),-.02,We*(.75-.45*l)));c[d].lerp(f,h)}),n.act){const u=(this.now-n.act.t0)/1.3,d=Math.sin(Math.PI*Math.min(1,u));n.act.kind==="push"?c[1].lerp(new w(.3,.8,-.62),d):(c[0].lerp(new w(-.12,.79,-.62),d),c[1].lerp(new w(.12,.79,-.62),d)),u>=1&&(n.act=null)}this.arms.forEach((u,d)=>u.userData.update(c[d],AE[d]))}anchor(t,e,n){const i=this.slots[t];if(!i?.spots)return null;if(e==="allin")return n.copy(i.tent.visible?i.tent.position:i.spots.tent);if(e==="head")return!i.char||!i.char.wrap.visible?null:(i.char.b.head.getWorldPosition(n).y+=.33,n);const r=i.spots[e==="bet"?"act":e];return r?(n.copy(r),e==="show"&&(t===0?n.set(0,qe+.01,fn.heroShowZ-We-.04):n.y+=We*.95),n):null}potAnchor(t){return t.copy(this.potAt).setY(qe+.09)}}function Jp(s){let t=3735928559,e=1103547991;for(let n=0;n<s.length;n++){const i=s.charCodeAt(n);t=Math.imul(t^i,2654435761),e=Math.imul(e^i,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),(4294967296*(2097151&e)+(t>>>0)).toString(36)}function BE(s){const t=JSON.stringify(s);return{sum:Jp(t),text:t}}function zE(s){const t=s;if(!t||typeof t!="object"||typeof t.text!="string"||typeof t.sum!="string"||Jp(t.text)!==t.sum)return null;try{return JSON.parse(t.text)}catch{return null}}const HE="poker-mtt-snapshots",$a="snap";function yc(){return new Promise((s,t)=>{const e=globalThis.indexedDB;if(!e){t(new Error("沒有 IndexedDB"));return}const n=e.open(HE,1);n.onupgradeneeded=()=>{n.result.objectStoreNames.contains($a)||n.result.createObjectStore($a)},n.onsuccess=()=>{const i=n.result;i.onversionchange=()=>i.close(),s(i)},n.onerror=()=>t(n.error??new Error("IndexedDB 打不開")),n.onblocked=()=>t(new Error("IndexedDB 被擋"))})}function bc(s,t,e){return new Promise((n,i)=>{const r=s.transaction($a,t),o=e(r.objectStore($a));r.oncomplete=()=>n(o.result),r.onerror=()=>i(r.error??new Error("IndexedDB 寫入失敗")),r.onabort=()=>i(r.error??new Error("IndexedDB 寫入中止"))})}function GE(s){let t=null,e=null,n=Promise.resolve();return{async init(){try{t=await yc();const i=await bc(t,"readonly",o=>o.get(s)),r=zE(i);e===null&&r&&(e=r)}catch{}},peek:i=>e&&e.eventId===i?e:null,put(i){return e=i,n=n.catch(()=>{}).then(async()=>{if(e!==i)return;const r=BE(i);t||(t=await yc());try{await bc(t,"readwrite",o=>o.put(r,s))}catch(o){throw t=null,o}}).catch(()=>{}),n},clear(){return e=null,n=n.catch(()=>{}).then(async()=>{t||(t=await yc()),await bc(t,"readwrite",i=>i.delete(s))}).catch(()=>{t=null}),n}}}function VE(s){return`${lo(s).id}:${s.eventId}`}function WE(s,t){const e=()=>{try{const n=JSON.parse(s.get(t)??"[]");return Array.isArray(n)?n.filter(i=>!!i&&typeof i.id=="string"):[]}catch{return[]}};return{has:n=>e().some(i=>i.id===n),add:n=>{const i=e();i.some(r=>r.id===n.id)||s.set(t,JSON.stringify([...i,n]))},list:e}}function $E(s,t,e){const n=VE(s);return s.award?.id===n||t.has(n)?{id:n,granted:!1}:(t.add({id:n,pack:lo(s).id,event:e.event,place:1,prize:e.prize,award:e.award,hero:e.hero,at:e.now}),s.award={id:n,at:e.now},{id:n,granted:!0})}function XE(s,t,e,n,i){return t!=="over"||!s||s==="over"||i||!n||!n.ft&&n.mode!=="mtt"?!1:e?.find(r=>r.isHero)?.place===1}const qE=$p,YE={thighL:[.1,-1,.03],thighR:[-.1,-1,.03],shin:[0,-1,.02],upperL:[.3,-1,.05],foreL:[.12,-1,.3],upperR:[-.3,-1,.05],foreR:[-.12,-1,.3],raiseUpperR:[-1,.35,.25],raiseForeR:[-.2,1,.1],holdUpperL:[.15,-.55,.8],holdForeL:[-.6,.35,.7],holdUpperR:[-.15,-.55,.8],holdForeR:[.6,.35,.7]};function jE(s){return{...YE}}const Mr=new w,yf=Array.from({length:16},()=>new w);class KE extends _o{constructor(t,e,n,i={},r={x:0,z:Rn.cz}){super(t,e,n,i),this.rail=null,this.raise=0,this.raiseGoal=0,this.hold=0,this.holdGoal=0,this.dirs=jE(this.armsRest),this.sitY=this.root.position.y,this.root.position.y=0,this.wrap.updateMatrixWorld(!0),this.hipY=this.b["thigh.L"].getWorldPosition(Mr).y,this.root.position.y=qE-this.hipY,this.place(e,r)}place(t,e={x:0,z:Rn.cz}){this.wrap.position.set(t.x,0,t.z),this.wrap.lookAt(e.x,0,e.z),this.wrap.updateMatrixWorld(!0);const n=Mr.set(0,0,1).applyQuaternion(this.wrap.quaternion);this.facing=Math.atan2(n.x,n.z)}setRaise(t,e=!1){this.raiseGoal=t,e&&(this.raise=t)}setHold(t,e=!1){this.holdGoal=t,e&&(this.hold=t)}holdPoint(t=new w){return this.b["paw.L"].getWorldPosition(t),t.add(this.b["paw.R"].getWorldPosition(Mr)).multiplyScalar(.5)}handPoint(t=new w){return this.b["paw.R"].getWorldPosition(t)}update(t,e){this.action=null;const n=super.update(t,e);this.raise+=(this.raiseGoal-this.raise)*Math.min(1,t*5),this.hold+=(this.holdGoal-this.hold)*Math.min(1,t*5);const i=this.b,r=this.wrap.quaternion,o=this.dirs;let a=0;const l=h=>yf[a++].set(h[0],h[1],h[2]).normalize().applyQuaternion(r),c=(h,u)=>u.getWorldPosition(yf[a++]).sub(h.getWorldPosition(Mr)).normalize();if(this.aim(i["thigh.L"],i["shin.L"],l(o.thighL)),this.aim(i["thigh.R"],i["shin.R"],l(o.thighR)),this.aim(i["shin.L"],i["foot.L"],l(o.shin)),this.aim(i["shin.R"],i["foot.R"],l(o.shin)),!this.armsRest||this.hold>.01){const h=this.armsRest?c(i["upper_arm.L"],i["forearm.L"]):l(o.upperL);this.aim(i["upper_arm.L"],i["forearm.L"],h.lerp(l(o.holdUpperL),this.hold).normalize());const u=this.armsRest?c(i["forearm.L"],i["paw.L"]):l(o.foreL);this.aim(i["forearm.L"],i["paw.L"],u.lerp(l(o.holdForeL),this.hold).normalize())}if(!this.armsRest||this.raise>.01||this.hold>.01){const h=this.armsRest?c(i["upper_arm.R"],i["forearm.R"]):l(o.upperR);h.lerp(l(o.raiseUpperR),this.raise).normalize().lerp(l(o.holdUpperR),this.hold).normalize(),this.aim(i["upper_arm.R"],i["forearm.R"],h);const u=this.armsRest?c(i["forearm.R"],i["paw.R"]):l(o.foreR);u.lerp(l(o.raiseForeR),this.raise).normalize().lerp(l(o.holdForeR),this.hold).normalize(),this.aim(i["forearm.R"],i["paw.R"],u)}return n}}function bf(s,t=new w){return s.b.head.getWorldPosition(t).add(Mr.set(0,.5*s.root.scale.y,0))}function ZE(s){let t=-1/0;return s.wrap.updateMatrixWorld(!0),s.wrap.traverse(e=>{if(!e.isMesh||!e.visible)return;e.isSkinnedMesh&&e.skeleton.update();const n=e.geometry.attributes.position.count;for(let i=0;i<n;i++)t=Math.max(t,e.getVertexPosition(i,Mr).applyMatrix4(e.matrixWorld).y)}),t}const JE=2.5,QE=.35,Mc=new Map;function Qp(s){return Mc.has(s)||Mc.set(s,(async()=>{const t=No(s);if(!t)return null;try{const e=await new zp().loadAsync(t);return eT(e.scene)}catch(e){return console.warn(`[awards] model failed: ${s}`,e),null}})()),Mc.get(s)}function Mf(s=Ce.awards.champion){return Qp(s).then(t=>()=>{const e=new Oe;return e.add(t?t.clone():nT()),e.scale.setScalar(JE),e.userData.sticker=!0,e})}function tT(s=Ce.awards.cash){return Qp(s).then(t=>()=>{const e=new Oe;if(t){const n=t.clone();n.scale.setScalar(QE),e.add(n)}else e.add(tm(4,4));return e.userData.sticker=!0,e})}function eT(s){s.updateMatrixWorld(!0);const t=new Map;s.traverse(n=>{if(!n.isMesh)return;const i=n.material.color??new Ht(1,1,1),r=i.getHexString(),o=n.geometry.clone().applyMatrix4(n.matrixWorld);for(const l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&o.deleteAttribute(l);const a=o.index?o.toNonIndexed():o;t.has(r)||t.set(r,{color:i.clone().convertLinearToSRGB(),geos:[]}),t.get(r).geos.push(a)});const e=new Oe;for(const{color:n,geos:i}of t.values()){const r=as(i,!1);r&&e.add(new Ft(r,fe(n)))}return e}function nT(){const s=new Oe,t=fe(new Ht("#f5c02e")),e=new Ft(new il(.032,.006,6,20),t);e.rotation.x=Math.PI/2,e.position.y=.006;const n=new Ft(new Fe(.014,.014,.006,16),fe(new Ht("#ffe066")));return n.position.set(0,.012,.03),s.add(e,n),s}function iT(){const s=new Oe,t=new Ft(new Ye(.2,.05,.2),fe(new Ht("#1a1423")));t.position.y=.025;const e=new Ft(new Fe(.085,.09,.018,20),fe(new Ht("#c98a1b")));e.position.y=.059;const n=new Ft(new Fe(.075,.075,.006,20),fe(new Ht("#5e1129")));return n.position.y=.071,s.add(t,e,n),s.userData.top=.074,s.userData.sticker=!0,s}function tm(s=5,t=4){const e=new Oe,n=.12,i=.022,r=.055,o=fe(new Ht("#6fd36b")),a=fe(new Ht("#fff5dc")),l=new Ye(n,i,r),c=new Ye(.03,i+.002,r+.002);for(let h=0;h<s;h++){const u=t-h%2;for(let d=0;d<u;d++){const f=(h-(s-1)/2)*(n+.012),g=i/2+d*i,_=new Ft(l,o);_.position.set(f,g,0);const p=new Ft(c,a);p.position.set(f,g,0),e.add(_,p)}}return e.userData.sticker=!0,e}function sT(s,t){const e=new Oe,n=new Ft(new Ye(cs*1.1,.02,.05),fe(new Ht("#1a1423")));n.position.y=.01;const i=qc(s);return fi(i,t),i.rotation.set(Math.PI/2-.2,0,0),i.position.set(0,.02+We/2*Math.cos(.2),-.01),e.add(n,i),e.userData.sticker=!0,e}const zn=1024,Hn=512;function rT(s){const t=Math.max(1,Math.round(s));return{k:t,W:Math.round(zn/t),H:Math.round(Hn/t)}}const oT="POKER FACE",aT="goldencircccle.github.io/poker-3d-sample";function lT(s,t,e,n){s.resize(0,0,rT(n)),e(),s.render(t);const i=document.createElement("canvas");i.width=zn,i.height=Hn;const r=i.getContext("2d");return r.imageSmoothingEnabled=!1,r.fillStyle="#1a1423",r.fillRect(0,0,zn,Hn),r.drawImage(s.renderer.domElement,0,0),i}const Sc=new Map;function cT(s){const t=No(s);return t?(Sc.has(t)||Sc.set(t,new Promise(e=>{const n=new Image;n.onload=()=>e(n),n.onerror=()=>{console.warn(`[photo] frame failed: ${s}`),e(null)},n.src=t})),Sc.get(t)):Promise.resolve(null)}async function Sf(s,t,e=null,n=[]){const i=document.createElement("canvas");i.width=zn,i.height=Hn;const r=i.getContext("2d");r.imageSmoothingEnabled=!1,r.drawImage(s,0,0);const o=await cT(e);o?r.drawImage(o,0,0,zn,Hn):(r.lineWidth=16,r.strokeStyle="#f5c02e",r.strokeRect(8,8,zn-16,Hn-16),r.lineWidth=4,r.strokeStyle="#1a1423",r.strokeRect(2,2,zn-4,Hn-4),r.strokeRect(18,18,zn-36,Hn-36),r.fillStyle="rgba(26,20,35,.86)",r.fillRect(18,Hn-104,zn-36,86));const a="'PingFang TC','Noto Sans TC','Arial Rounded MT Bold',system-ui,sans-serif";for(const l of n){r.font=`900 24px ${a}`;const c=r.measureText(l.text).width+20,h=34,u=Math.round(l.x-c/2),d=Math.round(l.y-h-12);r.fillStyle="#ffe066",r.strokeStyle="#1a1423",r.lineWidth=3,r.beginPath(),r.roundRect?r.roundRect(u,d,c,h,8):r.rect(u,d,c,h),r.fill(),r.stroke(),r.beginPath(),r.moveTo(l.x-8,d+h),r.lineTo(l.x+8,d+h),r.lineTo(l.x,d+h+10),r.closePath(),r.fillStyle="#1a1423",r.fill(),r.fillStyle="#1a1423",r.textAlign="center",r.textBaseline="middle",r.fillText(l.text,l.x,d+h/2+1)}return r.textAlign="left",r.textBaseline="middle",r.fillStyle="#ffe066",r.font=`900 34px ${a}`,r.fillText(wf(r,t[0]??"",zn-80),40,Hn-76),r.fillStyle="#fff5dc",r.font=`800 22px ${a}`,r.fillText(wf(r,t[1]??"",zn-420),40,Hn-38),r.textAlign="right",r.font=`900 22px ${a}`,r.fillText(`${oT} · ${aT}`,zn-40,Hn-38),i}function wf(s,t,e){if(s.measureText(t).width<=e)return t;let n=t;for(;n.length>1&&s.measureText(n+"…").width>e;)n=n.slice(0,-1);return n+"…"}function hT(s,t){return new Promise(e=>s.toBlob(n=>e(n?new File([n],t,{type:"image/png"}):null),"image/png"))}function em(s){try{return!!(s&&navigator.canShare?.({files:[s]}))}catch{return!1}}async function uT(s){if(!s)return"fail";if(em(s))try{return await navigator.share({files:[s]}),"shared"}catch(t){if(t?.name==="AbortError")return"cancel"}try{const t=URL.createObjectURL(s),e=document.createElement("a");return e.href=t,e.download=s.name,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4),"download"}catch{return"fail"}}const sn={e1:0,e2:3,e3:8,e4:11,snap:12.6,e5:14,land:15,end:16},qi={w1:0,w2:3,w3:7,w4:10,snap:11.2,w5:13},dn={e1From:{pos:[0,4.6,4.6],look:[0,1,-2.2],fov:50},e1To:{pos:[0,2.05,1.75],look:[0,.95,-1.35],fov:50},e2:{y:1.22,dist:1.5,fov:24},e3:{fov:30},e4:{pos:[0,1,-3],look:[0,1.16,.16],fov:32},e4Photo:{pos:[0,1,-3],look:[0,1.12,.16],fov:38},e5From:{pos:[0,1.75,1.3],look:[0,1,-1.1],fov:50},w2:{pos:[.05,1.18,-1.55],look:[.15,.82,-.32],fov:40},w3:{pos:[0,1.18,-1.3],look:[0,1.05,.05],fov:44}};function dT(s,t){return t<=0?-1:Math.min(t-1,Math.max(0,Math.floor(s/((sn.e3-sn.e2)/t))))}function fT(s){const t=-s.x,e=Cn-s.z,n=Math.hypot(t,e)||1;return{x:s.x+t/n*dn.e2.dist,y:dn.e2.y,z:s.z+e/n*dn.e2.dist}}const hr={from:{back:1.1,up:.3},to:{back:.45,up:.16},lookUp:.035,lookFwd:.09},Ef={x:.05,z:-1.84},wc={raise:3,hold:5},Ec=[{x:-.6,z:-.56},{x:.6,z:-.56}],pT=.7;function mT(s,t){return Math.atan2(t.pos[0]-s.x,t.pos[2]-s.z)}const Tf={fwd:.05,up:-.095},gT={short:{top:1.29,shot:{pos:[0,1.24,-2.35],look:[0,.87,0],fov:25}},tall:{top:1.55,shot:{pos:[0,.98,-2.1],look:[0,.98,0],fov:33}}};function _T(s){const{short:t,tall:e}=gT,n=Math.min(1,Math.max(0,(s-t.top)/(e.top-t.top)))||0,i=(r,o)=>[r[0]+(o[0]-r[0])*n,r[1]+(o[1]-r[1])*n,r[2]+(o[2]-r[2])*n];return{pos:i(t.shot.pos,e.shot.pos),look:i(t.shot.look,e.shot.look),fov:t.shot.fov+(e.shot.fov-t.shot.fov)*n}}const nh={x:0,z:.16},vT=.36;function xT(s){const[t,,e]=dn.e4.pos,n=Math.hypot(nh.x-t,nh.z-e),i=(s-1)/2;return Array.from({length:s},(r,o)=>{const a=(i-o)*vT/n;return{x:t+n*Math.sin(a),z:e+n*Math.cos(a)}})}const Yi=s=>{const t=Math.min(1,Math.max(0,s));return t*t*(3-2*t)},Af=new w(0,1.2,0),Rf=-16*Math.PI/180,no=new w,io=new w,ji=new w,yT={shared:"cut.saved.shared",cancel:"cut.saved.cancel",download:"cut.saved.download",fail:"cut.saved.fail"};function bT(s){const{stage:t,scene:e,table:n,world:i,cam:r,pipe:o,sfx:a}=s,l=document.createElement("div");l.id="cutUi",l.innerHTML='<div class="cut-gold"></div><div class="cut-big"><b></b><span></span></div><div class="cut-cap"><b></b><span></span></div><div class="cut-plate"></div><div class="cut-you"></div><div class="cut-photo"></div><div class="cut-flash"></div><div class="cut-w5"></div><button class="cut-skip"></button>',t.appendChild(l);const c=q=>l.querySelector(q),h=c(".cut-cap"),u=c(".cut-plate"),d=c(".cut-you"),f=c(".cut-photo"),g=c(".cut-flash"),_=c(".cut-gold"),p=c(".cut-w5"),m=c(".cut-skip"),y=c(".cut-big");m.textContent=F("cut.skip"),d.textContent=F("cut.you"),l.addEventListener("pointerdown",q=>q.stopPropagation()),m.addEventListener("click",q=>{q.stopPropagation(),v?.plan.skip()});let v=null;const x=()=>[].concat(i.arms),C=q=>x().forEach(I=>{I.visible=q});function A(q){o.opts.mode!==q&&(o.opts.mode=q,s.relayout())}function E(q,I,P){r.up.set(0,1,0),r.position.copy(q),r.lookAt(I),r.fov!==P&&(r.fov=P,r.updateProjectionMatrix()),r.updateMatrixWorld(!0)}function N(q){E(no.set(...q.pos),io.set(...q.look),q.fov)}function k(q,I,P){E(no.set(...q.pos).lerp(ji.set(...I.pos),P),io.set(...q.look).lerp(ji.set(...I.look),P),q.fov+(I.fov-q.fov)*P)}function b(){r.position.copy(Af),r.rotation.set(Rf,0,0)}function S(q,I=""){if(!q){h.classList.remove("on");return}h.querySelector("b").textContent=q,h.querySelector("span").textContent=I,h.classList.remove("on"),h.offsetWidth,h.classList.add("on")}function $(q){if(!q){u.classList.remove("on");return}u.textContent=q,u.classList.remove("on"),u.offsetWidth,u.classList.add("on")}function et(q="on"){g.className="cut-flash",g.offsetWidth,g.className=`cut-flash ${q}`}function D(q,I=""){if(!q){y.classList.remove("on");return}y.querySelector("b").textContent=q,y.querySelector("span").textContent=I,y.classList.remove("on"),y.offsetWidth,y.classList.add("on")}function H(q,I="gold"){if(!q){_.classList.remove("on"),_.innerHTML="";return}const P=I==="gold"?["#ffe066","#f5c02e","#ffa84a","#fff5dc","#c98a1b"]:["#ff5cb8","#ffe066","#6fd36b","#4fa3ff","#ff7a1a","#a77bff"];_.innerHTML=Array.from({length:60},(ot,J)=>`<i style="left:${J*37%100}%;background:${P[J%P.length]};animation-delay:${J*53%140/100}s;animation-duration:${2+J*29%14/10}s"></i>`).join(""),_.classList.add("on")}function V(q){const I=s.dpr();let P=q.width/I,ot=q.height/I;const J=t.clientWidth*.86,xt=t.clientHeight*.74,st=Math.min(1,J/P,xt/ot);return{w:P*st,h:ot*st}}function z(q){if(!q){f.classList.remove("on"),f.innerHTML="";return}const{w:I,h:P}=V(q);q.style.width=`${I}px`,q.style.height=`${P}px`,f.innerHTML="",f.appendChild(q),f.classList.remove("on"),f.offsetWidth,f.classList.add("on")}function X(q){if(!q){d.classList.remove("on");return}const I=s.toCss(bf(q,ji));if(I.behind){d.classList.remove("on");return}d.classList.add("on"),d.style.transform=`translate(${I.x.toFixed(1)}px, ${I.y.toFixed(1)}px) translate(-50%, -120%)`}function it(q){const I=bf(q,ji).project(r);return{x:(I.x+1)/2*zn,y:(1-I.y)/2*Hn,text:F("cut.you")}}function ct(q,I){let P=null;const ot=lT(o,e,()=>{N(q),e.updateMatrixWorld(!0),P=I?it(I):null},o.grid.k);return s.relayout(),{c:ot,mark:P}}function lt(){const q=[];return{hide(I){I&&I.visible&&(I.visible=!1,q.push(I))},restore(){for(const I of q)I.visible=!0;q.length=0}}}function W(q,I,P,ot){const J=new KE(q.sp,I,ot,q.opts??{},P);return e.add(J.wrap),s.adopt(J.wrap),J}function kt(q){for(const I of q)e.remove(I.wrap),I.dispose();q.length=0}const Z=()=>{const q=s.heroKey();return{sp:s.species[q]??s.species.panda??s.species.leopard,opts:{}}};function Y(q,I){return v&&v.plan.abort(),new Promise(P=>{v={kind:q,plan:I,t:0,now:0,step:-1,resolve:P},t.classList.add("cut-on"),m.hidden=!1,I.begin?.()})}function ut(){const q=v;q&&(v=null,q.plan.cleanup(),t.classList.remove("cut-on"),l.classList.remove("keep"),q.resolve())}function _t(q){if(!v)return!1;const I=v;I.t+=q,I.now+=q;const P=I.plan.shots;for(;I.step+1<P.length&&I.t>=P[I.step+1].at;)if(I.step++,P[I.step].enter?.(),v!==I)return!1;const ot=P[I.step];ot?.frame?.(I.t-ot.at,q);for(const J of I.plan.standers??[])J.update(q,I.now);return I.plan.after?.(q),v===I&&I.plan.end!==void 0&&I.t>=I.plan.end&&ut(),!0}function Ct(q){const I={row:[],hidden:lt(),stand:null,bracelet:null,snapped:!1,landed:!1},P=new Oe,ot=new w(Ef.x,Rn.y,Ef.z);function J(){I.landed||(I.landed=!0,m.hidden=!0,S(null),$(null),z(null),X(null),kt(I.row),I.hidden.restore(),e.remove(P),A("fish"),b(),C(!0),t.classList.remove("cut-on"),t.classList.add("cut-fade"),setTimeout(()=>t.classList.remove("cut-fade"),1e3),q.onLand?.(),ut())}const xt={standers:I.row,begin(){A("rect"),C(!1),e.add(P),I.stand=iT(),I.stand.position.copy(ot),P.add(I.stand),s.adopt(I.stand),Mf(Ce.awards.champion).then(st=>{!v||v.plan!==xt||I.landed||(I.bracelet=st(),I.bracelet.position.copy(ot).y+=I.stand.userData.top,P.add(I.bracelet),s.adopt(I.bracelet))})},shots:[{at:sn.e1,enter(){S(F("cut.e1Title",{event:q.event}),F("cut.e1Sub",{left:q.left,prize:q.prize}))},frame(st){k(dn.e1From,dn.e1To,Yi(st/(sn.e2-sn.e1)))}},{at:sn.e2,enter(){S(null),I.plate=-1},frame(st){const wt=q.plates,mt=dT(st,wt.length);if(mt<0)return;const bt=wt[mt];mt!==I.plate&&(I.plate=mt,$(bt.text));const Xt=n.slots[bt.L]?.char;if(!Xt)return;const L=Xt.b.head.getWorldPosition(io);L.y+=.1*Xt.root.scale.y/.56;const M=fT(L),tt=(sn.e3-sn.e2)/wt.length,rt=Yi((st-mt*tt)/tt)*.06;E(no.set(M.x,M.y,M.z).lerp(L,rt),L,dn.e2.fov)}},{at:sn.e3,enter(){$(null),S(F("cut.e3Title",{event:q.event}),F("cut.e3Sub",{prize:q.prize}))},frame(st){const wt=Yi(st/(sn.e4-sn.e3)),mt=ot.y+I.stand.userData.top,bt=io.set(ot.x,mt+hr.lookUp,ot.z+hr.lookFwd),Xt=no.set(ot.x,mt+hr.from.up,ot.z+hr.from.back),L=ji.set(ot.x,mt+hr.to.up,ot.z+hr.to.back);E(Xt.lerp(L,wt),bt,dn.e3.fov)}},{at:sn.e4,enter(){S(null);const st=q.row.length,wt=xT(st),mt={x:0,z:dn.e4.pos[2]};q.row.forEach((bt,Xt)=>{const L=W(bt.isHero?Z():bt,wt[Xt],mt,Xt);I.row.push(L),bt.isHero&&(I.me=L)});for(const bt of n.slots)bt.char&&I.hidden.hide(bt.char.wrap);I.hidden.hide(n.dealer?.wrap),I.hidden.hide(n.chairs)},frame(st){if(N(dn.e4),!I.snapped&&st>=sn.snap-sn.e4){I.snapped=!0,X(null);const{c:wt,mark:mt}=ct(dn.e4Photo,I.me);et(),a.play("flip"),Sf(wt,[F("cut.groupTitle",{event:q.event}),q.date],Ce.awards.groupFrame,mt?[mt]:[]).then(bt=>{v?.plan===xt&&!I.landed&&z(bt)})}else I.snapped||X(I.me)}},{at:sn.e5,enter(){et("dip"),I.dipAt=.25,I.fp=new Te,I.fp.rotation.order="YXZ",I.fp.rotation.set(Rf,0,0)},frame(st){const wt=sn.land-sn.e5;if(!(st<I.dipAt))if(I.seated||(I.seated=!0,z(null),X(null),kt(I.row),I.hidden.restore(),e.remove(P),N(dn.e5From),I.fromQ=r.quaternion.clone()),st<wt){const mt=Yi((st-I.dipAt)/(wt-I.dipAt));r.position.set(...dn.e5From.pos).lerp(Af,mt),r.quaternion.slerpQuaternions(I.fromQ,I.fp.quaternion,mt),r.updateMatrixWorld(!0)}else J()}}],end:sn.end,skip(){J()},abort(){J()},cleanup(){I.landed||(kt(I.row),I.hidden.restore(),e.remove(P))}};return Y("intro",xt)}function Tt(q){const I={me:[],hidden:lt(),props:new Oe,bracelet:null,photo:null,file:null,w5:!1,stack0:0},P=n.slots[0];let ot=null,J=null;Mf(Ce.awards.champion).then(St=>{ot=St}),tT(Ce.awards.cash).then(St=>{J=St});function xt(){for(const St of n.slots){St.L!==0&&St.char&&I.hidden.hide(St.char.wrap);for(const Nt of St.cards??[])I.hidden.hide(Nt);I.hidden.hide(St.tent)}I.hidden.hide(n.dealer?.wrap)}function st(){for(const St of n.board)I.hidden.hide(St);I.hidden.hide(n.puck)}function wt(){st();for(const St of n.heroPivots)I.hidden.hide(St)}function mt(){I.bricks||(I.bricks=J?J():tm(4,4),I.bricks.position.set(-.06,Rn.y,-.3),I.bricks.rotation.y=Math.PI,I.props.add(I.bricks),s.adopt(I.bricks))}function bt(){P.stack.at(P.spots.stack).set(q.chips)}function Xt(St){if(I.me.length)return I.me[0];const Nt=W(Z(),nh,{x:0,z:Rn.cz},0);return I.me.push(Nt),Nt.update(0,v?.now??0),I.top=ZE(Nt),Nt.setRaise(St?1:0,St),Nt}function L(){return Xt(!0),I.shot||(I.shot=_T(I.top)),I.shot}function M(){if(I.stands||!q.hole?.length)return;const St=L();I.stands=q.hole.map((Nt,gt)=>{const yt=sT(s.atlas,Nt);return yt.position.set(Ec[gt].x,Rn.y,Ec[gt].z),yt.rotation.y=mT(Ec[gt],St),yt.scale.setScalar(pT),I.props.add(yt),s.adopt(yt),yt})}function tt(){if(I.photo)return;const St=Xt(!0);St.setRaise(0,!0),St.setHold(1,!0),St.update(0,v?.now??0);const Nt=L();N(Nt),r.updateMatrixWorld(!0),rt();const{c:gt}=ct(Nt);et(),a.play("flip"),I.photo=Sf(gt,[F("cut.photoTitle",{event:q.event}),F("cut.photoSub",{name:q.name,date:q.date,prize:q.prize})],Ce.awards.photoFrame),I.photo.then(yt=>{v?.plan===dt&&!I.w5&&z(yt)})}function rt(){const St=I.me[0];if(!St||(!I.bracelet&&ot&&(I.bracelet=ot(),I.props.add(I.bracelet),s.adopt(I.bracelet)),!I.bracelet))return;const Nt=St.handPoint(io).add(ji.set(0,.03,0)),gt=St.holdPoint(ji).addScaledVector(no.copy(r.position).sub(ji).setY(0).normalize(),Tf.fwd);gt.y+=Tf.up,I.bracelet.position.copy(Nt).lerp(gt,St.hold),I.bracelet.scale.setScalar(wc.raise+(wc.hold-wc.raise)*St.hold),I.bracelet.lookAt(r.position)}async function vt(){if(I.w5)return;I.w5=!0,m.hidden=!0,S(null),H(!1),z(null);const St=await I.photo;if(v?.plan!==dt)return;const Nt=St.toDataURL("image/png");if(I.file=await hT(St,`poker-face-champion-${q.date.replaceAll("/","")}.png`),v?.plan!==dt)return;const{w:gt,h:yt}=V(St);p.innerHTML=`<div class="pic"><img alt="" src="${Nt}" style="width:${gt}px;height:${yt}px"></div><div class="msg"></div><div class="row"><button class="main" data-w5="save"></button><button data-w5="go"></button></div><div class="note"></div>`,p.querySelector(".msg").textContent=q.claimed,p.querySelector('[data-w5="save"]').textContent=F("cut.save"),p.querySelector('[data-w5="go"]').textContent=F("cut.continue"),p.querySelector(".note").textContent=em(I.file)?"":F("cut.longPress"),p.classList.add("on")}p.onclick=St=>{const Nt=St.target.closest("button[data-w5]");if(!(!Nt||!v||v.plan!==dt)){if(St.stopPropagation(),Nt.dataset.w5==="go"){ut();return}uT(I.file).then(gt=>{const yt=p.querySelector(".note");yt&&(yt.textContent=F(yT[gt]??"cut.saved.fail"))})}};const dt={standers:I.me,begin(){e.add(I.props),A("fish"),D(F("cut.champTitle"),q.event),H(!0,"party"),a.play("bubble"),a.play("win")},shots:[{at:qi.w1,frame(){b()}},{at:qi.w2,enter(){D(null),H(!1),A("rect"),C(!1),xt(),st(),mt(),I.stack0=P.stack.amount,S(F("cut.prize",{prize:q.fmtMoney(0)}),q.chipsText)},frame(St){N(dn.w2);const Nt=Yi(St/2.6),gt=Math.round(I.stack0+(q.chips-I.stack0)*Nt);gt!==P.stack.amount&&P.stack.at(P.spots.stack).set(gt),I.bricks.scale.set(1,Math.max(.05,Yi(St/.8)),1),h.querySelector("b").textContent=F("cut.prize",{prize:q.fmtMoney(Math.round(q.prizeUsd*Nt))})}},{at:qi.w3,enter(){bt(),I.bricks.scale.set(1,1,1),wt(),Xt(!1),H(!0),S(F("cut.w3",{event:q.event}))},frame(St){k(dn.w2,dn.w3,Yi(St/1)),St>.4&&I.me[0]?.setRaise(1)}},{at:qi.w4,enter(){S(null),M(),I.me[0]?.setRaise(0),I.me[0]?.setHold(1)},frame(St){k(dn.w3,L(),Yi(St/.8)),St>=qi.snap-qi.w4&&tt()}},{at:qi.w5,enter(){vt()},frame(){N(L())}}],after(){rt()},skip(){m.hidden=!0,A("rect"),C(!1),D(null),H(!1),xt(),mt(),I.bricks.scale.set(1,1,1),bt(),wt(),M(),v.step=dt.shots.length-1,v.t=qi.w5,N(L()),tt(),vt()},abort(){ut()},cleanup(){p.classList.remove("on"),p.innerHTML="",S(null),D(null),H(!1),z(null),kt(I.me),e.remove(I.props),I.hidden.restore(),bt(),A("fish"),C(!0)}};return Y("victory",dt)}return{intro:Ct,victory:Tt,frame:_t,get active(){return!!v},get kind(){return v?.kind??null},skip(){v?.plan.skip()},abort(){v?.plan.abort()}}}const MT=ja,so=[{pack:"wcop-2026-e25",tier:"low"},{pack:"wcop-2026-main",tier:"mid"},{pack:"wcop-2026-e25",tier:"high"}],ur=s=>rh(oh(s.pack)),dr=s=>`${s.pack}:${s.tier}`,Ma=s=>[...s.modes.mtt.entrySizes];function Cf(s,t,e){const n=s.indexOf(t);return e[n<0?0:Math.min(n,e.length-1)]}const Dh=s=>s.modes.mtt.lateRegLastLevel;function ao(s,t){const e=Number.isFinite(s)?Math.round(s):1;return Math.max(1,Math.min(Dh(t),e))}function Lf(s,t){return t===Math.min(...s)?{name:F("lobby.event72"),note:F("lobby.event72Note")}:{name:F("lobby.eventFull"),note:F("lobby.eventFullNote")}}const Pf={"wcop-2026-e25":"lobby.struct.wcop-2026-e25","wcop-2026-main":"lobby.struct.wcop-2026-main"};function ST(s){const t=Object.prototype.hasOwnProperty.call(Pf,s)?Pf[s]:null;return t?F(t):null}function nm(s,t,e){const n=MT(t.structure.startingChips),i=wm(t,e),r=ST(s);return r?F("lobby.structLine",{name:r,chips:n,min:i}):F("lobby.structPlain",{chips:n,min:i})}const Lo=[["新手","#6fd36b","lobby.group.novice"],["業餘","#7cc0ea","lobby.group.amateur"],["職業","#ffa84a","lobby.group.pro"],["高額職業","#a77bff","lobby.group.highPro"],["老闆","#ff5cb8","lobby.group.boss"]],ih=s=>F(Lo.find(t=>t[0]===s)[2]),Sa={quick:'<svg viewBox="0 0 24 24"><path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="#ffe066" stroke="#1a1423" stroke-width="1.6" stroke-linejoin="round"/></svg>',mtt:'<svg viewBox="0 0 24 24"><path d="M7 3h10v4a5 5 0 0 1-10 0z M7 5H4a3 3 0 0 0 3 4 M17 5h3a3 3 0 0 1-3 4 M12 12v4 M8 21h8l-1-5H9z" fill="#ffd34d" stroke="#1a1423" stroke-width="1.6" stroke-linejoin="round"/></svg>',resume:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fff5dc" stroke="#1a1423" stroke-width="1.6"/><path d="M10 8l6 4-6 4z" fill="#1a1423"/></svg>',hero:'<svg viewBox="0 0 24 24"><ellipse cx="12" cy="15.5" rx="5.2" ry="4.3" fill="#ffa84a" stroke="#1a1423" stroke-width="1.6"/><circle cx="5.6" cy="10" r="2.2" fill="#ffa84a" stroke="#1a1423" stroke-width="1.5"/><circle cx="9.6" cy="6.4" r="2.2" fill="#ffa84a" stroke="#1a1423" stroke-width="1.5"/><circle cx="14.4" cy="6.4" r="2.2" fill="#ffa84a" stroke="#1a1423" stroke-width="1.5"/><circle cx="18.4" cy="10" r="2.2" fill="#ffa84a" stroke="#1a1423" stroke-width="1.5"/></svg>'},If={panda:"hero.panda",polar_bear:"hero.polarBear",otter:"hero.otter",leopard:"hero.leopard"};function sh(s){const t=s.reduce((n,[,i])=>n+i,0),e=Object.fromEntries(Lo.map(([n])=>[n,0]));for(const[n,i]of s)e[Mm[n]]+=i/t;return e}const wT=(()=>{const s=sh(bm(rh(oh())));return Lo.map(([t])=>[t,s[t]]).filter(([,t])=>t>=.05).sort((t,e)=>e[1]-t[1])})(),ET=()=>wT.map(([s,t])=>F("lobby.ftShare",{group:ih(s),n:Math.round(t*10)})).join(F("sep.list"));function TT(s,t){const e={page:"home",size:72,card:dr(so[0]),level:1,notice:null},n=()=>so.find(d=>dr(d)===e.card)??so[0];function i(d,f){const g=t.hero.portrait(d,f);if(!g)return"";const _=t.hero.size?.(f),p=`<img class="px" src="${g}" alt=""${_?` style="width:${_.w}px;height:${_.h}px"`:""}>`;return f==="chip"?`<span class="ph"${_?` style="width:${Math.round(_.w*.72)}px;height:${Math.round(_.h*.56)}px"`:""}>${p}</span>`:p}function r(){if(!t.hero)return"";const d=t.hero.get();return`<button class="lb-hero" data-go="hero">${(d?i(d,"chip"):"")||`<i>${Sa.hero}</i>`}<span>${d?`<small>${F("hero.yours")}</small><b>${F(If[d])}</b>`:`<b>${F("hero.choose")}</b><small>${F("hero.chooseSub")}</small>`}</span></button>`}function o(){const d=t.saveInfo();return`
      <div class="lb-home">
        <div class="lb-logo"><img class="wm" src="./art/logo.webp" alt="POKER FACE"><div class="sub">${F("lobby.subtitle")}</div>${r()}</div>
        <div class="lb-modes">
          <button class="lb-mode quick" data-go="quickPage"><i>${Sa.quick}</i><span><b>${F("lobby.quick")}</b><small>${F("lobby.quickSub")}</small></span></button>
          <button class="lb-mode mtt" data-go="mtt"><i>${Sa.mtt}</i><span><b>${F("lobby.mtt")}</b><small>${F("lobby.mttSub")}</small></span></button>
          <button class="lb-mode resume" data-go="resume" ${d.live?"":"disabled"}><i>${Sa.resume}</i><span><b>${F("lobby.resume")}</b><small>${d.text}</small></span></button>
        </div>
        ${e.notice?`<div class="lb-notice">${e.notice}</div>`:""}
        <div class="lb-foot">${F("lobby.saveAt",{where:t.where(),overwrite:d.live?F("lobby.overwrite"):""})}</div>
      </div>`}function a(){const d=n(),f=ur(d),g=Bh(f,d.tier),_=Ma(f);_.includes(e.size)||(e.size=_[0]),e.level=ao(e.level,f);const p=Lf(_,e.size),m=x=>Lo.map(([C,A])=>`<i style="flex:${(x[C]??0).toFixed(3)};background:${A}" title="${ih(C)}"></i>`).join(""),y=so.map(x=>{const C=ur(x),A=Bh(C,x.tier),E=sh(A.mix),N=Cf(_,e.size,Ma(C)),k=sh(Sm(C,A.id,N)),b=N*A.buyIn*(1e4-A.withholdingBasisPoints)/1e4;return`<button class="lb-card tier ${dr(x)===e.card?"sel":""}" data-card="${dr(x)}">
          <b class="price">${Nn(A.buyIn)}</b><span class="tname">${A.name.replace(/^\$[\d,]+ /,"")}</span>
          <span class="crowd struct">${nm(x.pack,C,N)}</span>
          <span class="crowd">${A.crowd}</span>
          <span class="bars"><em>${F("lobby.barEntry")}</em><span class="bar">${m(E)}</span><em>${F("lobby.barFt")}</em><span class="bar">${m(k)}</span></span>
          <span class="pool">${F("lobby.pool",{pool:Nn(Number(b.toPrecision(2)))})}</span>
        </button>`}).join(""),v=Lo.map(([x,C])=>`<span><i style="background:${C}"></i>${ih(x)}</span>`).join("");return`
      <div class="lb-mttp">
        <div class="lb-head"><button class="lb-back" data-go="back">${F("lobby.back")}</button><b>${F("lobby.mttTitle")}</b><span class="lb-ev">${F("lobby.mttEvent")}</span></div>
        <div class="lb-sec">${F("lobby.step1")}</div>
        <div class="lb-row events">${_.map(x=>{const C=Lf(_,x);return`<button class="lb-card ev ${x===e.size?"sel":""}" data-size="${x}"><b>${C.name}</b><small>${C.note}</small></button>`}).join("")}</div>
        <div class="lb-sec">${F("lobby.step2")} <span class="legend">${v}</span></div>
        <div class="lb-row tiers">${y}</div>
        <div class="lb-bottom">
          <div class="lb-level">${F("lobby.lateReg",{ctl:`<button data-lv="-1">−</button><b>${e.level}</b><button data-lv="1">＋</button>`})}<small class="lb-lmax"> (≤ ${Dh(f)})</small></div>
          <button class="lb-start" data-go="start">${F("lobby.start",{buyIn:Nn(g.buyIn),event:p.name})}</button>
        </div>
      </div>`}function l(){return`
      <div class="lb-mttp">
        <div class="lb-head"><button class="lb-back" data-go="back">${F("lobby.back")}</button><b>${F("lobby.quick")}</b><span class="lb-ev">${F("lobby.quickHint")}</span></div>
        <div class="lb-row quick2">
          <button class="lb-card qm" data-go="quick">
            <b class="qt">${F("lobby.sng")}</b>
            <span class="qd">${F("lobby.sngDesc")}</span>
            <span class="qs">${F("lobby.go")}</span>
          </button>
          <button class="lb-card qm ft" data-go="final">
            <b class="qt">${F("lobby.ftMode")} <em>FT</em></b>
            <span class="qd">${F("lobby.ftDesc1")}</span>
            <span class="qd">${F("lobby.ftDesc2")}</span>
            <span class="qd">${F("lobby.ftDesc3",{mix:ET()})}</span>
            <span class="qs">${F("lobby.go")}</span>
          </button>
        </div>
      </div>`}function c(){const d=t.hero.get(),f=jp.map(_=>`<button class="lb-card hero${_===d?" sel":""}" data-hero="${_}">
          <span class="pic">${i(_,"card")}</span>
          <b>${F(If[_])}</b>
          <span class="hs">${F(_===d?"hero.inUse":"hero.pick")}</span>
        </button>`).join("");return`
      <div class="lb-mttp">
        <div class="lb-head">${e.pick?`<button class="lb-back" data-go="pickSkip">${F("cut.pickSkip")}</button><b>${F("cut.pickTitle")}</b><span class="lb-ev">${F("cut.pickHint")}</span>`:`<button class="lb-back" data-go="back">${F("lobby.back")}</button><b>${F("hero.choose")}</b><span class="lb-ev">${F("hero.hint")}</span>`}</div>
        <div class="lb-row heroes">${f}</div>
      </div>`}function h(d){const f=e.pick;e.pick=null,e.page="home",s.classList.remove("on"),f?.(d)}function u(){const d=e.page==="home"?o():e.page==="quick"?l():e.page==="hero"&&t.hero?c():a();s.innerHTML=`<div class="lb-bg"></div><div class="lb-shade"></div>${d}`}return s.addEventListener("click",d=>{const f=d.target.closest("button");if(!(!f||f.disabled))if(d.stopPropagation(),f.dataset.go==="quickPage")e.page="quick",u();else if(f.dataset.go==="quick")t.onQuick();else if(f.dataset.go==="final")t.onFinal();else if(f.dataset.go==="resume")t.onResume();else if(f.dataset.go==="mtt")e.page="mtt",u();else if(f.dataset.go==="back")e.page="home",u();else if(f.dataset.go==="hero")e.page="hero",u();else if(f.dataset.go==="pickSkip")h(null);else if(f.dataset.hero){const g=Nh(f.dataset.hero);g&&t.hero&&(t.hero.set(g),e.pick?h(g):(e.page="home",u()))}else if(f.dataset.go==="start"){const g=n();t.onMtt({size:e.size,tier:g.tier,pack:g.pack,level:ao(e.level,ur(g))})}else if(f.dataset.size)e.size=Number(f.dataset.size),u();else if(f.dataset.card){const g=ur(n()),_=so.find(p=>dr(p)===f.dataset.card);if(_){const p=ur(_);e.size=Cf(Ma(g),e.size,Ma(p)),e.card=dr(_),e.level=ao(e.level,p)}u()}else f.dataset.lv&&(e.level=ao(e.level+Number(f.dataset.lv),ur(n())),u())}),s.addEventListener("pointerdown",d=>d.stopPropagation()),{show(d=null){if(e.pick){const f=e.pick;e.pick=null,f(null)}e.notice=d,e.page="home",u(),s.classList.add("on")},hide(){s.classList.remove("on")},pickHero(){return t.hero?new Promise(d=>{e.pick=d,e.page="hero",e.notice=null,u(),s.classList.add("on")}):Promise.resolve(null)},get open(){return s.classList.contains("on")}}}const Gn=ja,Nf="23456789TJQKA",AT=["♠","♥","♦","♣"],RT=s=>`<span class="hc ${(s&3)===1||(s&3)===2?"red":""}">${Nf[s>>2]==="T"?"10":Nf[s>>2]}${AT[s&3]}</span>`,al=s=>(s??[]).map(RT).join(""),Os=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),CT=()=>["","showdown","bigPot","allIn","bubble","finalTable"].map(s=>[s,s?ah[s]:F("review.filterAll")]),Df=s=>Em(s),Xa=s=>F("hand.no",{n:s}),im=s=>`<span>${F("hist.board",{cards:s.length?al(s):"—"})}</span>`,LT=s=>{const t=s.players.find(e=>e.isHero);return t?t.end-t.start:0},sm=s=>`<span class="delta ${s>0?"up":s<0?"down":""}">${s>0?"+":""}${Gn(s)}</span>`;function rm(s){return`
      <div class="hd-players">${s.players.map(t=>`<span class="${t.isHero?"me":""}">${Os(t.name)}(${t.position})${t.hole?al(t.hole):""} <i>${Gn(t.start)}→${Gn(t.end)}</i></span>`).join("")}</div>
      <div class="hd-steps">${s.steps.map(t=>`<div class="st ${t.kind}">${Os(t.text)}</div>`).join("")}</div>
      <div class="hd-sum">${Os(s.summary)}</div>`}function PT(s){const t=s.action==="fold"?F("act.fold"):s.action==="check"?F("act.check"):s.allIn?F("rv.actAllIn",{amount:Gn(s.put)}):s.action==="call"?F("act.call",{amount:Gn(s.put)}):s.action==="bet"?F("act.bet",{amount:Gn(s.to)}):F("act.raiseTo",{amount:Gn(s.to)}),e=s.toCall>0?F("rv.facing",{toCall:Gn(s.toCall),pot:Gn(s.pot),odds:Df(s.potOdds)}):F("rv.free",{pot:Gn(s.pot)}),n=s.icmNeed!==null?`<div class="rv-icm">${F("rv.icmNeed",{pct:Df(s.icmNeed)})}</div>`:"";return`<div class="rv-dec"><span class="rv-street">${Ea(s.street)}</span>${F("rv.dec",{stack:Gn(s.stack),bb:(s.stack/s.bigBlind).toFixed(1),facing:e,act:t})}${n}</div>`}function IT(s,t){return`
      <button class="hl-item rv-item ${s.handNo===t?"sel":""}" data-hand="${s.handNo}">
        <b>${Xa(s.handNo+1)}</b>${s.record.heroHole?al(s.record.heroHole):""}
        ${sm(LT(s.record))}
        <span class="rv-tags">${s.tags.map(e=>`<i class="tg ${e}">${ah[e]}</i>`).join("")}</span>
      </button>`}function NT(s){const t=s.record,e=s.ladder?`<div class="rv-box"><b>${F("rv.stage")}</b> ${Os(s.ladder.text)}</div>`:`<div class="rv-box muted">${F("rv.noStage")}</div>`,n=s.icm?`<div class="rv-box"><b>${F("rv.icmTitle")}</b> ${F("rv.icmValue",{before:Nn(s.icm.before),after:Nn(s.icm.after)})}<div class="rv-note">${Os(s.icm.note)}</div></div>`:s.ladder?`<div class="rv-note">${F("rv.icmOneTable")}</div>`:"",i=s.decisions.length?s.decisions.map(PT).join(""):`<div class="muted">${F("rv.noDecision")}</div>`,r=F(s.revealAll?"rv.cardsAll":"rv.cardsLive");return`
      <div class="hd-top"><b>${Xa(t.handNo+1)}</b><span>${Os(t.level)}</span>${im(t.board)}</div>
      <div class="rv-tags big">${s.tags.map(o=>`<i class="tg ${o}">${ah[o]}</i>`).join("")}<span class="muted">${F("rv.pot",{pot:Gn(s.pot),potBB:s.potBB.toFixed(1),start:Gn(s.heroStart),heroBB:s.heroBB.toFixed(1)})}</span></div>
      ${e}${n}
      <div class="rv-sec">${F("rv.yourDecisions")}</div>${i}
      <div class="rv-sec">${F("rv.handFlow")} <span class="muted">${r}</span></div>${rm(t)}`}function DT(s,t,e){let n=null,i=[],r="all",o=[],a="";function l(){const h=r==="review"?o.filter(f=>!a||f.tags.includes(a)):i;h.some(f=>f.handNo===n)||(n=h[0]?.handNo??null);let u,d;if(r==="review"){u=`<div class="rv-chips">${CT().map(([_,p])=>{const m=_?o.filter(y=>y.tags.includes(_)).length:o.length;return`<button class="rv-chip ${_===a?"sel":""}" data-filter="${_}" ${m?"":"disabled"}>${p} ${m}</button>`}).join("")}</div>${h.map(_=>IT(_,n)).join("")||`<div class="muted" style="padding:10px">${F("rv.emptyFilter")}</div>`}`;const g=h.find(_=>_.handNo===n);d=g?NT(g):`<div class="muted" style="padding:20px">${F("rv.empty")}</div>`}else{u=i.map(g=>`
      <button class="hl-item ${g.handNo===n?"sel":""}" data-hand="${g.handNo}">
        <b>${Xa(g.handNo+1)}</b>${g.heroHole?al(g.heroHole):`<span class="muted">${F("hist.noCards")}</span>`}
        ${sm(g.heroDelta)}
      </button>`).join("")||`<div class="muted" style="padding:10px">${F("hist.empty")}</div>`;const f=i.find(g=>g.handNo===n);d=f?`
      <div class="hd-top"><b>${Xa(f.handNo+1)}</b><span>${Os(f.level)}</span>${im(f.board)}</div>${rm(f)}`:`<div class="muted" style="padding:20px">${F("hist.empty")}</div>`}s.innerHTML=`
      <div class="hist ${r==="review"?"rv":""}">
        <div class="hist-head"><b>${F("hist.title")}</b>
          <span class="rv-tabs"><button data-tab="all" class="${r==="all"?"sel":""}">${F("hist.tabAll")}</button><button data-tab="review" class="${r==="review"?"sel":""}">${F("hist.tabReview")}</button></span>
          <span class="muted">${F("hist.pausedNote")}</span><button data-close="1">${F("hist.close")}</button></div>
        <div class="hist-body"><div class="hist-list">${u}</div><div class="hist-detail">${d}</div></div>
      </div>`}function c(h){r=h,r==="review"?o=t.review?t.review():[]:i=t.list(),n=(r==="review"?o:i)[0]?.handNo??null}return s.addEventListener("click",h=>{const u=h.target.closest("button");if(u){if(h.stopPropagation(),u.dataset.close){s.classList.remove("on"),e();return}if(u.dataset.tab){u.dataset.tab!==r&&(c(u.dataset.tab),a="",l());return}if(u.dataset.filter!==void 0){a=u.dataset.filter,n=null,l(),s.querySelector(".hist-detail").scrollTop=0;return}u.dataset.hand&&(n=Number(u.dataset.hand),l(),s.querySelector(".hist-detail").scrollTop=0)}}),s.addEventListener("pointerdown",h=>h.stopPropagation()),{open(h="all"){a="",c(h),l(),s.classList.add("on")},get isOpen(){return s.classList.contains("on")}}}const Tc={bet:{urls:["sfx/bet.wav"],gain:.55},call:{urls:["sfx/call.wav"],gain:1},check:{urls:["sfx/check.wav"],gain:1},fold:{urls:["sfx/fold.wav"],gain:.7},allin:{urls:["sfx/allin.wav"],gain:.8},deal:{urls:["sfx/deal1.wav","sfx/deal2.wav","sfx/deal3.wav","sfx/deal4.wav"],gain:.8},flip:{urls:["sfx/flip1.wav","sfx/flip2.wav","sfx/flip3.wav"],gain:.9},chips:{urls:["sfx/chips1.wav","sfx/chips2.wav","sfx/chips3.wav"],gain:.8},turn:{urls:["sfx/turn.wav"],gain:.9},win:{urls:["sfx/win.wav"],gain:.8},bubble:{urls:["sfx/bubble.wav"],gain:.8},heart:{urls:["sfx/heart.wav"],gain:.9}};class UT{constructor(t=!0){this.enabled=t,this.ctx=null,this.out=null,this.buffers={},this.loading=Promise.resolve(),this.heart=null}unlock(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume?.().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.out=e.createGain(),this.out.gain.value=.55,this.out.connect(e.destination),this.loading=this.loadSamples()}loadSamples(){const t=this.ctx,e=i=>new Promise((r,o)=>{const a=t.decodeAudioData(i,r,o);a&&a.then&&a.then(r,o)}),n=i=>Promise.resolve().then(()=>fetch(i)).then(r=>r.ok?r.arrayBuffer():Promise.reject(new Error(`${i} ${r.status}`))).then(e).catch(()=>null);return Promise.all(Object.entries(Tc).map(([i,{urls:r}])=>Promise.all(r.map(n)).then(o=>{const a=o.filter(Boolean);a.length&&(this.buffers[i]=a)})))}setEnabled(t){this.enabled=t,t||this.stopHeart()}get ready(){return this.enabled&&this.ctx&&this.ctx.state==="running"}source(t,e,n=!1){const i=this.ctx,r=i.createBufferSource();r.buffer=t,r.loop=n;const o=i.createGain();return o.gain.value=e,r.connect(o),o.connect(this.out),r.start(i.currentTime+.005),r.onended=()=>{r.disconnect?.(),o.disconnect?.()},r}play(t){if(!this.ready)return;const e=this.buffers[t];if(e)try{this.source(e[Math.floor(Math.random()*e.length)],Tc[t].gain)}catch{}}startHeart(){if(!(this.heart||!this.ready||!this.buffers.heart))try{this.heart=this.source(this.buffers.heart[0],Tc.heart.gain,!0)}catch{this.heart=null}}stopHeart(){if(this.heart){try{this.heart.stop()}catch{}this.heart=null}}}function FT(s){return!!s&&!s.hero.seated&&(s.phase!=="handEnd"||!!s.afterBust)}const wa=s=>String(s??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function OT({confirmQuit:s,m:t,heroGone:e,fmt:n,speedLabel:i}){if(s)return{html:`<h1>${F("pause.quitTitle")}</h1><p>${F("pause.quitBody")}</p><div class="btns"><button data-p="quitNo" class="alt">${F("pause.quitNo")}</button><button data-p="quitYes" style="background:#ff7a6b">${F("pause.quitYes")}</button></div>`,live:[]};if(t?.phase==="over"){const r=(t.results??[]).filter((o,a)=>a<10||o.isHero);return{html:`<h1>${F("pause.overTitle")}</h1><p>${wa(t.banner)}</p><table>${r.map(o=>`<tr class="${o.isHero?"me":""}"><td>${o.place}</td><td>${wa(o.name)}</td><td>${o.prize>0?`$${n(o.prize)}`:""}</td></tr>`).join("")}</table>
        ${t.revealedSeed?`<p style="font-size:10px;word-break:break-all">${F("pause.seed",{seed:wa(t.revealedSeed)})}</p>`:""}<div class="btns"><button data-p="lobby">${F("pause.lobby")}</button></div>`,live:[]}}if(t&&e)return{html:`<h1>${F("pause.goneTitle")}</h1><p data-live="0" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></p><p>${F("pause.goneBody")}</p><div class="btns"><button data-p="lobby" class="alt">${F("pause.lobby")}</button></div>`,live:[t.ticker??""]};if(t?.clock?.onBreak){const r=i?'<button data-p="speed" data-live="1" class="alt"></button>':"";return{html:`<h1>${wa(t.clock.onBreak.name)}</h1><p data-live="0" style="font-size:30px;font-family:Menlo,monospace;font-weight:900"></p><div class="btns">${r}<button data-p="skip">${F("pause.skipBreak")}</button></div>`,live:i?[F("pause.breakSec",{sec:Math.ceil(t.clock.onBreak.leftMs/1e3)}),i]:[F("pause.breakSec",{sec:Math.ceil(t.clock.onBreak.leftMs/1e3)})]}}return{html:"",live:[]}}function kT(s,{min:t,max:e,unit:n}){if(!(e>t))return e;const i=Math.min(1,Math.max(0,s));if(i>=1-1e-9)return e;const r=t*Math.pow(e/t,i),o=Math.round(r/n)*n;return Math.min(e,Math.max(t,o))}function BT(s,{min:t,max:e}){return!(e>t)||s>=e?1:s<=t?0:Math.log(s/t)/Math.log(e/t)}function zT(s,{pointOf:t,rectOf:e,onPick:n}){const i=s.querySelector(".fill"),r=s.querySelector(".thumb"),o=12;let a=null;const l=h=>{const u=t(h),d=e(),f=1-(u.y-(d.y+o))/Math.max(1,d.h-2*o);n(Math.min(1,Math.max(0,f)))};s.addEventListener("pointerdown",h=>{h.stopPropagation(),h.preventDefault(),a=h.pointerId;try{s.setPointerCapture(h.pointerId)}catch{}s.classList.add("drag"),l(h)}),s.addEventListener("pointermove",h=>{h.pointerId===a&&l(h)});const c=h=>{h.pointerId===a&&(a=null,s.classList.remove("drag"))};return s.addEventListener("pointerup",c),s.addEventListener("pointercancel",c),s.addEventListener("click",h=>h.stopPropagation()),{show(h,u){const d=Math.min(1,Math.max(0,h)),f=s.clientHeight-2*o;i.style.height=`${Math.round(o+d*f)}px`,r.style.bottom=`${Math.round(o+d*f-r.offsetHeight/2)}px`,s.classList.toggle("all",!!u)}}}pe.enabled=!1;let Uf=!1;function qa(){if(!Uf){Uf=!0;try{"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&window.top===window&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}catch{}}}const Pa={main:0,models:0,lobby:0},Ac=s=>{Pa[s]=performance.now();try{performance.mark(`pf46:${s}`)}catch{}},ee=s=>document.getElementById(s),we=ee("stage"),ro=ee("c"),Ki=Math.PI/180,Ve=ja,HT=Tm(Am(location.search));document.documentElement.lang=Rm[HT];Cm(document);const Ff=/debug/.test(location.search),Ya=[["speed.fast",.4],["speed.faster",.15],["speed.real",1]],In={get(s){try{return localStorage.getItem(s)}catch{return null}},set(s,t){try{localStorage.setItem(s,t)}catch{}}};let Ds=Number(In.get("poker-mtt/speed")??0);Ya[Ds]||(Ds=0);const Of=()=>Ya[Ds][1],Ur=Lm(location.search),Rc=Ur??Um,Ps=Ur?`poker-mtt/3d-preview/${Ur}`:"poker-mtt/3d",GT=Ur?`?botStrategy=${Ur}`:"",ui=Pm({localKey:`${Ps}-save`,cloudDoc:Ur?null:"3d-save"}),oo=GE(`${Ps}-save`);let kf=Promise.resolve();function VT(s){s&&In.set("poker-mtt/3d-flat-reason",s),qa(),location.replace(`./flat.html${GT}`)}function WT(){if(/[?&]flat/.test(location.search))return!1;try{const s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}}async function $T(){Ac("main");const s=navigator.locks;if(s&&!await new Promise(U=>{try{s.request(Ps,{ifAvailable:!0},O=>(U(O!==null),O?new Promise(()=>{}):void 0)).catch(()=>U(!0))}catch{U(!0)}})){om(F("main.otherTab")),qa();return}if(!WT()){VT(F("main.noWebgl"));return}const e=/webgl1/.test(location.search)?ro.getContext("webgl",{antialias:!1,alpha:!1}):void 0,n=new mp({canvas:ro,context:e,antialias:!1,alpha:!1,powerPreference:"high-performance"});n.outputColorSpace=hn,n.setPixelRatio(1),n.info.autoReset=!1;const i=n.capabilities.isWebGL2?"WebGL 2":"WebGL 1",r=new Ha,o=new Dp(16773858,1.45);r.add(o);const a=new Ch(16774890,1.9);a.position.set(-2,6,3),r.add(a);const l=DS(r),c=Gw(l.arms,{toon:fe});c.set(Xw(In));const h=uS(),u=Vw;window.__pf46Preload?.go();const[d]=await Promise.all([Promise.all(u.map(T=>Uw(T.url,T.key))),h.ready]);Ac("models");const f=Object.fromEntries(u.map((T,U)=>[T.key,d[U]]));if(!n.capabilities.isWebGL2){const T=new Set(d.map(U=>U.root.getObjectByName("body").skeleton.bones.length));if(T.size!==1)throw new Error("WebGL 1 模式:角色骨頭數不一致");yE(dE([...T][0]))}let g=1,_=128;const p=(T,U)=>{let O=U;T.userData.sticker&&U===null&&(O=_,_=_>=254?128:_+1),T.isMesh&&(T.userData.group=O??(g=g>=126?1:g+1));for(const at of T.children)p(at,O)};for(const T of r.children)p(T,null);const m=new xE(n),y=m.cam,v=new UT(In.get("poker-mtt/3d-sfx")!=="0");for(const T of["pointerdown","touchend"])addEventListener(T,()=>v.unlock(),{capture:!0});const x=new kE(r,{species:f,atlas:h.tex,chips:l.chips,arms:l.arms,cam:y,adopt:T=>p(T,null),sfx:v}),C=bT({stage:we,scene:r,table:x,world:l,cam:y,pipe:m,sfx:v,atlas:h.tex,species:f,relayout:()=>Tt(!0),adopt:T=>p(T,null),toCss:T=>ps(T),dpr:()=>W.dpr,heroKey:()=>c.current??"panda"}),A=WE(In,`${Ps}-awards`),E=ee("you"),N=ee("youStack"),k=TE(ee("allinHud"),Ve),b=EE(we,E,Ve),S=E.querySelector(".felt-bet"),$=new Nm,et=new Map;function D(T,U,O=!1){T.classList.add("on");const at=O?T.getAnimations?.({subtree:!0})??[]:[];for(const It of at)It.pause(),It.currentTime=0;et.set(T,{start:$.now(),duration:U,animations:at})}function H(T){for(const[U,O]of et){const at=T-O.start;if(at>=O.duration)et.delete(U),U.classList.remove("on");else for(const It of O.animations)It.currentTime=at}}const V=rE(matchMedia("(pointer: coarse)").matches,navigator.userAgentData?.mobile===!0,navigator.userAgent,navigator.maxTouchPoints),z=/[?&]q=([1-4])/.exec(location.search),X=V&&!z,it=X?sE:Kp;let ct=z?Number(z[1])-1:0;const lt={since:0,frames:0,settled:!!z,slowNoted:!1},W={rotate:!1,Ls:0,Ss:0,sceneHeight:0,dpr:1,left:0,top:0,heroShift:0},kt=ee("decide"),Z=ee("think"),Y=T=>{let U=0,O=0;for(let at=T;at&&at!==we;at=at.offsetParent)U+=at.offsetLeft,O+=at.offsetTop;return{x:U,y:O,w:T.offsetWidth,h:T.offsetHeight}};function ut(){let T=0;if(kt.classList.contains("on")&&E.classList.contains("on")){const U=Y(Z);W.Ls/2+E.offsetWidth/2+5>U.x&&(T=W.sceneHeight-U.y+5)}we.style.setProperty("--you-clearance",`${Math.max(0,T)}px`),we.classList.toggle("stack-clearance",T>W.sceneHeight*.165)}const _t=T=>oE(Math.round(W.Ls*W.dpr),Math.round(W.sceneHeight*W.dpr),it[T],X?n.capabilities.maxTextureSize:1/0),Ct=ee("safe");function Tt(T=!1){const U=document.documentElement.clientWidth||innerWidth,O=document.documentElement.clientHeight||innerHeight,at=matchMedia("(pointer: coarse)").matches;W.rotate=at&&O>U,W.Ls=W.rotate?O:U,W.Ss=W.rotate?U:O,W.dpr=Math.min(devicePixelRatio||1,3),Object.assign(we.style,{width:`${W.Ls}px`,height:`${W.Ss}px`,transform:`translate(-50%, -50%)${W.rotate?" rotate(90deg)":""}`});const It=getComputedStyle(Ct),[ht,pt,At,Et]=["paddingTop","paddingRight","paddingBottom","paddingLeft"].map(ms=>parseFloat(It[ms])||0),[zt,de,re,Be]=W.rotate?[ht,pt,At,Et]:[Et,ht,pt,At];we.style.setProperty("--sl",`${zt}px`),we.style.setProperty("--st",`${de}px`),we.style.setProperty("--sr",`${re}px`),we.style.setProperty("--sb",`${Be}px`),we.style.setProperty("--sh",`${W.Ss}px`);const xe=k.layout(W.Ls,W.Ss,zt,re,at);W.sceneHeight=Math.max(90,W.Ss-xe.height),W.safeLeft=zt,W.safeTop=de,W.safeRight=re,W.safeBottom=Be,we.style.setProperty("--scene-height",`${W.sceneHeight}px`),we.style.setProperty("--allin-dock-height",`${W.Ss-W.sceneHeight}px`),we.classList.toggle("table-compact",W.Ls-zt-re<720||W.sceneHeight<355),we.classList.toggle("allin-docked",xe.height>0),we.classList.toggle("allin-settled",xe.settled),we.classList.toggle("felt-blinds",xe.height===0&&W.Ls-zt-re>=730&&W.sceneHeight>=(xe.felt?575:355)),ut();const wn=Math.round(W.Ls*W.dpr),$n=Math.round(W.sceneHeight*W.dpr),gn=_t(ct);(T||!m.grid||gn.W!==m.grid.W||gn.H!==m.grid.H||gn.k!==m.grid.k)&&(m.opts.budget=aE(gn.H,X),m.resize(wn,$n,gn));const _n=gn.W*gn.k,Pe=gn.H*gn.k;W.left=Math.floor((wn-_n)/2)/W.dpr,W.top=Math.floor(($n-Pe)/2)/W.dpr,Object.assign(ro.style,{width:`${_n/W.dpr}px`,height:`${Pe/W.dpr}px`,left:`${W.left}px`,top:`${W.top}px`})}Tt(),addEventListener("resize",()=>Tt());let q="";setInterval(()=>{const T=`${document.documentElement.clientWidth}x${document.documentElement.clientHeight}`;T!==q&&(q=T,Tt())},500);const I={yawOff:0,pitchOff:0,lean:0,leanTarget:0,peek:0,peekTarget:0,drag:null},P=-16*Ki;function ot(T){const U=we.getBoundingClientRect(),O=U.left+U.width/2,at=U.top+U.height/2;let It=T.clientX-O,ht=T.clientY-at;return W.rotate&&([It,ht]=[ht,-It]),{x:It+W.Ls/2,y:ht+W.Ss/2}}const J=new GM;function xt(T,U){const O=m.grid,at=(T-W.left)*W.dpr/O.k,It=(U-W.top)*W.dpr/O.k,ht=at-O.W/2,pt=O.H/2-It,At=Math.hypot(ht,pt)||1e-6,Et=At/m.f,zt=new w(Math.sin(Et)*ht/At,Math.sin(Et)*pt/At,-Math.cos(Et)).applyQuaternion(y.quaternion);J.set(y.position,zt);const de=[...x.heroPivots,...l.pickTable].filter(xe=>xe.visible),re=J.intersectObjects(de,!0)[0];if(!re)return null;const Be=re.object;return x.heroPivots.some(xe=>xe===Be||xe.getObjectById(Be.id))?{kind:"hero"}:Be.userData.pick==="felt"?{kind:"felt"}:null}we.addEventListener("pointerdown",T=>{if(C.active||T.target.closest("button, #board, #boardFull, .ov"))return;const U=ot(T);if(U.y>=W.sceneHeight)return;const O=xt(U.x,U.y);if(I.drag)return;const at=O?.kind==="hero"||fE(U.x,U.y,W.Ls,W.sceneHeight);I.drag={id:T.pointerId,x0:U.x,y0:U.y,moved:0,hit:O,yaw0:I.yawOff,pitch0:I.pitchOff,mode:at?"peek":"look"},at&&(I.peekTarget=1);try{we.setPointerCapture(T.pointerId)}catch{}}),we.addEventListener("pointermove",T=>{if(!I.drag||T.pointerId!==I.drag.id)return;const U=ot(T),O=U.x-I.drag.x0,at=U.y-I.drag.y0;if(I.drag.moved=Math.max(I.drag.moved,Math.hypot(O,at)),I.drag.mode==="peek")I.peekTarget=1;else{const It=70/W.Ss;I.yawOff=Math.max(-40*Ki,Math.min(40*Ki,I.drag.yaw0+O*It*Ki)),I.pitchOff=Math.max(-30*Ki,Math.min(24*Ki,I.drag.pitch0+at*It*Ki))}});const st=(T,U=!1)=>{const O=I.drag;if(!(!O||T.pointerId!==O.id)&&(I.drag=null,I.peekTarget=0,!(U||O.moved>8))){if(O.mode==="look"){const at=lm(O.x0,O.y0);if(at!==null){Bo(at);return}}O.mode==="look"&&O.hit?.kind==="felt"&&(I.leanTarget=I.leanTarget>.5?0:1)}};we.addEventListener("pointerup",st),we.addEventListener("pointercancel",T=>st(T,!0));const wt=new wE(ee("board"),ee("boardFull"),ee("feltBlinds")),mt=ee("toast");function bt(T,U=2.4,O=!1){mt.textContent=T,clearTimeout(bt.t),et.delete(mt),O?D(mt,U*1e3):(mt.classList.add("on"),bt.t=setTimeout(()=>mt.classList.remove("on"),U*1e3))}const Xt=ee("labels"),L=T=>{const U=document.createElement("div");return U.className=`lbl ${T}`,Xt.appendChild(U),U},M=Array.from({length:10},()=>({act:L("act"),head:L("act"),hand:L("hand")})),tt=Array.from({length:10},()=>L("plate")),rt="A23456789TJQK",vt="23456789TJQKA",dt=T=>{const U=rt.indexOf(vt[T>>2]),O=T&3,at=26/148;return`<i class="mc" style="background-size:${(2048*at).toFixed(1)}px auto;background-position:-${((U*157+4)*at).toFixed(1)}px -${((O*204+2)*at).toFixed(1)}px"></i>`},St={BTN:"btn",SB:"sb",BB:"bb"},Nt=ee("pot"),gt=ee("banner"),yt=(T,U,O)=>{if(!U){T.classList.remove("on");return}if(T.textContent!==U&&(T.textContent=U),O!==void 0){const at=`lbl ${T.dataset.base} ${O} on`;T.className!==at&&(T.className=at)}else T.classList.add("on")};M.forEach(T=>{T.act.dataset.base="act",T.head.dataset.base="act",T.hand.dataset.base="hand"});const Yt=(T,U,O)=>{if(!U){T.classList.remove("on");return}T.dataset.html!==U&&(T.dataset.html=U,T.innerHTML=U);const at=`lbl plate on ${O}`;T.className!==at&&(T.className=at)},ft={raiseTo:0,turnKey:"",open:!1},Le=ee("raise"),ne=ee("presets"),Wt=ee("thinkFill"),Bt=ee("thinkText");function Gt(T){return{legal:T.hero.legal,street:T.hero.street,pot:T.pot,currentBet:0,bigBlind:T.bigBlind,chipUnit:T.hero.chipUnit}}function oe(T){const U=F("word.allIn"),O=T.hero.options.filter(At=>At.label!==U);let at;if(T.hero.street==="preflop"){const At=Et=>parseFloat(Et.label);at=[2.5,3,4].map(Et=>O.reduce((zt,de)=>Math.abs(At(de)-Et)<Math.abs(At(zt)-Et)?de:zt,O[0])).filter(Boolean)}else at=[F("bet.potFrac",{frac:"1/3"}),F("bet.potFrac",{frac:"2/3"}),F("bet.pot")].map(At=>O.find(Et=>Et.label===At)).filter(Boolean),at.length<3&&(at=[O[0],O[Math.floor(O.length/2)],O[O.length-1]].filter(Boolean));const It=new Set,ht=at.filter(At=>At&&!It.has(At.to)&&It.add(At.to)),pt=T.hero.options.find(At=>At.label===U);return pt&&ht.push(pt),ht}function Qt(T){const U=!!(T.hero.toAct&&T.hero.legal);if(kt.classList.toggle("on",U),!U){ft.open=!1,Le.classList.remove("on");return}const O=T.hero.legal,at=`${T.handNo}:${T.hero.street}:${O.minRaiseTo}:${O.callAmount}`;if(at!==ft.turnKey){ft.turnKey=at,ft.open=!1,v.play("turn");const re=oe(T);ft.raiseTo=(re[0]??{to:O.minRaiseTo}).to,ne.innerHTML=re.map(Be=>`<button data-to="${Be.to}" class="${Be.label===F("word.allIn")?"all":""}">${Be.label}<br><b>${Ve(Be.to)}</b></button>`).join("")}const It=Math.max(0,...T.seats.map(re=>re.bet)),ht=O.callAmount>0&&T.seats.some(re=>re.allIn&&!re.isHero&&re.bet===It&&re.bet>0),pt=O.callAmount>0&&O.callAmount===T.hero.stack,At=ee("callBtn");At.classList.toggle("allin-call",ht||pt);const Et=F(pt?"btn.callAllIn":ht?"btn.callTopUp":"word.call");At.innerHTML=O.canCheck?F("act.check"):`${Et}<br><b>${Ve(O.callAmount)}</b>`,ee("raiseBtn").style.display=O.canRaise?"":"none",ee("raiseBtn").innerHTML=O.maxRaiseTo<=O.callAmount+(T.seats.find(re=>re.isHero)?.bet??0)?`${F("word.allIn")}…`:`${F(T.hero.raiseWord===F("word.bet")?"word.bet":"word.raise")}…`,Le.classList.toggle("on",ft.open);const zt=ft.raiseTo>=O.maxRaiseTo,de=ee("goBtn");de.classList.toggle("allin-confirm",zt),de.innerHTML=`${zt?F("btn.confirmAllIn"):T.hero.raiseWord} <b>${Ve(ft.raiseTo)}</b>`,ne.querySelectorAll("button").forEach(re=>re.classList.toggle("sel",Number(re.dataset.to)===ft.raiseTo)),ft.open&&Ut.show(BT(ft.raiseTo,Rt(T)),zt)}function be(T){if(!ue)return;const U=ue.model(),O=U.hero.legal;if(!U.hero.toAct||!O)return;let at;if(T==="fold")at={type:"fold"};else if(T==="call")at=O.canCheck?{type:"check"}:{type:"call"};else{const It=Math.min(Math.max(ft.raiseTo||O.minRaiseTo,O.minRaiseTo),O.maxRaiseTo),ht=U.hero.chipUnit,pt=It>=O.maxRaiseTo?O.maxRaiseTo:Math.max(O.minRaiseTo,Math.round(It/ht)*ht);at={type:"raise",to:Math.min(pt,O.maxRaiseTo)}}ft.open=!1,kt.classList.remove("on"),ue.humanAct(at)}const B=(T,U)=>ee(T).addEventListener("click",O=>{O.stopPropagation(),U(O)});B("foldBtn",()=>be("fold")),B("callBtn",()=>be("call")),B("raiseBtn",()=>{ft.open=!ft.open,mn=!0}),B("goBtn",()=>be("raise")),ne.addEventListener("click",T=>{const U=T.target.closest("button[data-to]");U&&(T.stopPropagation(),ft.raiseTo=Number(U.dataset.to),mn=!0)});const Pt=T=>{if(!ue)return;const U=ue.model();if(!U.hero.legal||!U.hero.street)return;const O=Math.max(U.hero.chipUnit,Math.round(U.bigBlind/2/U.hero.chipUnit)*U.hero.chipUnit);ft.raiseTo=Ym(Gt(U),(ft.raiseTo||U.hero.legal.minRaiseTo)+T*O),mn=!0};B("minusBtn",()=>Pt(-1)),B("plusBtn",()=>Pt(1));const K=ee("slider"),Rt=T=>({min:T.hero.legal.minRaiseTo,max:T.hero.legal.maxRaiseTo,unit:T.hero.chipUnit}),Ut=zT(K,{pointOf:ot,rectOf:()=>Y(K),onPick:T=>{const U=Vt;if(!ue||!U?.hero.toAct||!U.hero.legal)return;const O=kT(T,Rt(U));O!==ft.raiseTo&&(ft.raiseTo=O,mn=!0)}}),jt=ee("menu"),ve=()=>F("menu.speed",{speed:F(Ya[Ds][0])}),ze=()=>{ee("speedBtn").textContent=ve()};ze(),B("menuBtn",()=>jt.classList.toggle("on"));let pn=0;const Me=T=>!jt.contains(T)&&!ee("menuBtn").contains(T);document.addEventListener("pointerdown",T=>{!jt.classList.contains("on")||!Me(T.target)||(jt.classList.remove("on"),pn=performance.now()+600,T.stopPropagation(),T.preventDefault())},!0),document.addEventListener("click",T=>{performance.now()>pn||(pn=0,T.stopPropagation(),T.preventDefault())},!0);function Je(){Ds=(Ds+1)%Ya.length,In.set("poker-mtt/speed",String(Ds)),ze(),mn=!0}B("speedBtn",Je);const On=()=>{ee("sfxBtn").textContent=F("menu.sfx",{state:F(v.enabled?"menu.on":"menu.off")})};On(),B("sfxBtn",()=>{v.unlock(),v.setEnabled(!v.enabled),In.set("poker-mtt/3d-sfx",v.enabled?"1":"0"),On()});let hs=!1;const Do=DT(ee("histOv"),{list:()=>ue?.historyList()??[],review:()=>ue?.reviewList()??[]},()=>{hs=!1,ue?.setPaused(!1)}),us=T=>{ue&&(jt.classList.remove("on"),ue.setPaused(!0),v.stopHeart(),hs=!0,Do.open(T))};B("histBtn",()=>us("all")),B("reviewBtn",()=>us("review")),B("quitBtn",()=>{jt.classList.remove("on"),Di=!0,mn=!0});let Di=!1,ue=null,Qe=!1,Ui=null,mn=!0;const Uo=ee("pauseOv"),ds=ee("pauseCard"),R=new Map,G=new Map;function Q(T){const U=(W.Ls-W.safeLeft-W.safeRight-62)/4-22,O=Zw(Math.max(60,Math.min(W.Ss-W.safeTop-W.safeBottom-135,U/.9)),W.dpr,m.grid?.k??3);if(T!=="chip")return O;const at=Math.max(1,Math.round(O.n/2));return{...O,n:at,cssW:O.w*at/W.dpr,cssH:O.h*at/W.dpr}}function nt(T,U){const O=Q(U),at=`${T}:${O.w}x${O.h}x${O.n}`;if(!R.has(at)){let It="";try{if(f[T]){const ht=`${T}:${O.w}x${O.h}`;G.has(ht)||G.set(ht,nE(n,f[T],_o,O.w,O.h)),It=Jw(G.get(ht),O.w,O.h,O.n)}}catch(ht){console.error(ht)}R.set(at,It)}return R.get(at)}const j=TT(ee("lobby"),{hero:{get:()=>c.current,set:T=>{qw(In,T),c.set(T)},portrait:nt,size:T=>{const U=Q(T);return{w:U.cssW,h:U.cssH}}},where:()=>ui.where,saveInfo:()=>{const T=U=>nm(lo(U).id,zh(U),U.mtt.size);try{const U=ui.load();if(!U)return{live:!1,text:F(ui.problem==="corrupt"?"save.corrupt":"save.none")};if(U.finished)return{live:!1,text:F("save.finished")};const O=zm(U);if(O?.tooNew)return{live:!0,text:F("save.tooNew")};if(O)return{live:!0,text:F("save.unreadable")};const at=U.mode==="mtt"?F("save.mttStruct",{buyIn:Nn(Gm(U).buyIn),struct:T(U),size:Hm(zh(U),U.mtt.size)}):F(U.ft?"save.ft":"save.sng"),It=ui.problem==="fellBack"?F("save.fellBack"):"";return{live:!0,text:F("save.live",{what:at,n:U.actions.length,fell:It})}}catch{return{live:!0,text:F("save.unreadable")}}},onQuick:()=>$t(Om(km(T=>T in Bm),{levelMinutes:10},void 0,void 0,Rc),!0),onFinal:()=>$t(Fm(void 0,void 0,Rc),!0),onMtt:({size:T,tier:U,level:O,pack:at})=>{let It,ht=null;try{const pt=rh(oh(at)),At=ao(O,pt);At!==O&&(ht=F("notice.lateRegClamped",{max:Dh(pt)})),It=Dm(T,At,void 0,void 0,U,Rc,at)}catch(pt){Ui=F("notice.loadFailed",{reason:pt.message}),Dt();return}$t(It,!0),ht&&bt(ht,4)},onResume:()=>{const T=ui.load();T&&kf.then(()=>$t(T))}});function Dt(){C.abort(),jt.classList.remove("on"),v.stopHeart(),Wn(!1),k.render(null,!1)&&Tt(),b.render(null),j.show(Ui)}ds.addEventListener("click",T=>{const U=T.target.closest("button[data-p]");if(!U)return;T.stopPropagation();const O=U.dataset.p;O==="skip"?ue?.skipBreak():O==="speed"?Je():O==="quitYes"?(Di=!1,ue?.stop(),ue=null,ui.clear(),oo.clear(),Dt()):O==="quitNo"?Di=!1:O==="lobby"&&(ue?.stop(),ue=null,Dt()),mn=!0});function Ot(T){const U=OT({confirmQuit:Di,m:T,heroGone:Qe,fmt:Ve,speedLabel:ve()});U.html!==ds.dataset.html&&(ds.dataset.html=U.html,ds.innerHTML=U.html),U.live.forEach((at,It)=>{const ht=ds.querySelector(`[data-live="${It}"]`);ht&&ht.textContent!==at&&(ht.textContent=at)}),Uo.classList.toggle("on",!!U.html&&!C.active);const O=!!U.html&&!Di&&!!T&&(T.phase==="over"||Qe);ee("reviewBtn").classList.toggle("on",O),Uo.classList.toggle("rv",O)}function $t(T,U=!1){C.abort();let O;const at=oo.peek(T.eventId);try{O=Vm(T,at)}catch(pt){O={ok:!1,reason:pt.message}}if(at||oo.clear(),!O.ok){Ui=F(O.tooNew?"notice.loadTooNew":"notice.loadFailed",{reason:O.reason}),Dt();return}ft.turnKey="",ft.open=!1,Wn(!!T.ft),Zt=!!T.ft,li=T,Mi=U&&!!T.ft,ko(),ui.write(T),Ui=null,j.hide(),ue?.stop();const It={speed:Of,playback:$,now:()=>performance.now(),sleep:pt=>new Promise(At=>setTimeout(At,pt))},ht=new Wm(O.game,T,ui,It,()=>{mn=!0},{showMucked:!0,reviewLog:{load:()=>In.get(`${Ps}-review`),save:pt=>In.set(`${Ps}-review`,pt)},snapshots:oo,beforeHand:()=>Hr(ht),hold:(pt,At)=>{if(pt==="end")return At?2200:400;if(pt!=="deal")return JM(pt,At);const Et=ht.model();return ZM(2*Et.seats.filter(zt=>zt.inHand).length)}});ue=ht,Vt=null,Qe=!1,x.reset(),ht.run().catch(pt=>{ue===ht&&(ue=null,Ui=F("notice.crashed",{error:pt.message}),Dt())}),In.get("poker-mtt/3d-peek-tip")||(In.set("poker-mtt/3d-peek-tip","1"),setTimeout(()=>bt(F("tip.peek"),5),2500))}let Vt=null,qt=null,Kt=null;function te(T){const U=Vt;Vt=T,qt=T,FT(T)&&(Qe=!0),Qe||x.sync(T),wt.render(T),k.render(T,!Qe)&&Tt(),b.render(Qe?null:T),Qt(T),Ot(T);for(let ht=0;ht<10;ht++){const pt=T.seats.find(Pe=>Pe.layout===ht),At=M[ht];if(Qe||!pt||pt.empty||pt.busted&&T.phase!=="handEnd"){for(const Pe in At)At[Pe].classList.remove("on");tt[ht].classList.remove("on");continue}let Et=null,zt="";const de=pt.allIn&&pt.allInAmount>0&&T.phase!=="over";if(T.phase==="handEnd"&&pt.won>0?(Et=F("seat.won",{amount:Ve(pt.won)}),zt="win"):pt.busted?(Et=F("seat.out"),zt="out"):!de&&pt.actKind==="check"?(Et=pt.act,zt="check"):!de&&!pt.act&&pt.bet>0&&(pt.position==="SB"||pt.position==="BB")&&ht!==0&&(Et=`${pt.position} ${Ve(pt.bet)}`,zt="betn"),ht===0){yt(At.act,pt.tabled?null:Et,zt),yt(At.hand,pt.tabled&&pt.handName?pt.handName:null,T.phase==="handEnd"&&pt.winner?"win":"");continue}At.act.classList.remove("on"),At.hand.classList.remove("on"),yt(At.head,pt.say||null,"say");const re=pt.position??"",Be=pt.thinkingSince!==null,xe=Be?`<span class="act think">${F("seat.thinking")}</span>`:Et?`<span class="act ${zt}">${Et}</span>`:"",wn=pt.tabled&&pt.hole.length===2?`<div class="pl-cards">${pt.hole.map(dt).join("")}${pt.handName?`<span class="hn ${T.phase==="handEnd"&&pt.winner?"win":""}">${pt.handName}</span>`:""}</div>`:"",$n=Pe=>Pe>=1e6?`${(Pe/1e6).toFixed(Pe>=1e8?0:2)}M`:Ve(Pe),gn=de&&pt.stack===0&&re?"":pt.allIn&&pt.stack===0?'<b class="ai">ALL IN</b>':`<b>${$n(pt.stack)}</b>`,_n=`<div class="pl-top">${re?`<span class="pos ${St[re]??""}">${re}</span>`:""}${gn}</div>${xe}${wn}`;Yt(tt[ht],_n,`${pt.folded?"folded":""} ${Be?"thinking":""} ${de?"plate-allin":""} ${T.phase==="handEnd"&&pt.winner?"winner":""}`)}const O=T.seats.find(ht=>ht.isHero);if(O&&T.hero.seated){const ht=T.hero.position??"",pt=`${ht?`<span class="pos ${St[ht]??""}">${ht}</span> `:""}${Ve(O.stack)}`;N.dataset.html!==pt&&(N.dataset.html=pt,N.innerHTML=pt),E.classList.add("on")}else E.classList.remove("on");ut();const at=T.phase==="handEnd"?T.banner:T.tickerBackground?T.ticker:null;if(gt.textContent=at??"",gt.classList.toggle("on",!!at),T.phase==="playing"&&T.banner&&T.banner!==Kt&&(!U||U.handNo!==T.handNo)&&bt(T.banner,3.5,!0),Kt=T.banner,T.burst&&T.burst!==U?.burst&&T.burst===F("burst.youWon")&&(bt(F("burst.youWon"),2,!0),v.play("win")),!Qe&&T.phase==="playing"&&T.board.length<5&&T.seats.filter(ht=>ht.tabled).length>=2&&!hs?v.startHeart():v.stopHeart(),am(U,T),Vs(T)||(Mi=!0),XE(U?.phase,T.phase,T.results,li,Qe)&&Fo(T),me&&!Qe&&Zt&&T.hero.seated&&!C.active&&!Mi&&!Ue){Zt=!1;const ht=T.seats.find(Et=>Et.isHero),pt=ht?ht.stack/(T.bigBlind||1):0,At=T.hero.rank;Xe(F("ann.ftTitle"),F("ann.ftBody",{left:T.playersLeft,stack:ht?Ve(ht.stack):"",bb:pt.toFixed(pt<10?1:0),rank:At,prize:Nn(T.payouts[0]??0)}),!0)}fs!==null&&(U?.handNo!==T.handNo||U?.seats.find(ht=>ht.layout===fs)?.id!==T.seats.find(ht=>ht.layout===fs)?.id)&&ko()}const Ae=ee("announce");function Xe(T,U,O){Ae.innerHTML=`<b>${T}</b>${U?`<span>${U}</span>`:""}`,Ae.classList.remove("on"),Ae.offsetWidth,D(Ae,3600,!0),O&&v.play("bubble"),O&&He()}function He(){const T=ee("confetti"),U=["#ff5cb8","#ffe066","#6fd36b","#4fa3ff","#ff7a1a","#a77bff"];T.innerHTML=Array.from({length:46},(O,at)=>`<i style="left:${at*37%100}%;background:${U[at%U.length]};animation-delay:${at*53%90/100}s;animation-duration:${1.8+at*29%12/10}s"></i>`).join(""),T.classList.remove("on"),T.offsetWidth,D(T,3800,!0)}let Sn=!1,me=!1,Zt=!1;function Gs(){o.color.set(me?14080255:Sn?16769736:16773858),o.intensity=me?.62:Sn?1.6:1.45,a.intensity=me?.7:Sn?2.2:1.9}function Se(T){Sn!==T&&(Sn=T,Gs())}function Wn(T){me=T,l.setBroadcast(T);const U=l.arenaGroup;U&&!U.userData.adopted&&(U.userData.adopted=!0,p(U,null)),ee("live").classList.toggle("on",T),Gs()}function Vs(T){const U=T.standing;return U.finalTable&&U.tables===1&&U.entries>9}let li=null,Mi=!1,Ue=!1;function ci(T){const U=lo(T).id;return U==="wcop-2026-e25"?F("cut.eventNo",{n:$m.number}):Xm(U).manifest.names.short}function Ws(){const T=new Date;return`${T.getFullYear()}/${String(T.getMonth()+1).padStart(2,"0")}/${String(T.getDate()).padStart(2,"0")}`}function Ln(T,U){return{...T,handNo:T.handNo-1,phase:"playing",board:[],pot:0,banner:null,burst:null,seats:T.seats.map(O=>({...O,stack:U.get(O.seat)??O.stack+O.bet,bet:0,cards:"none",hole:[],inHand:!1,folded:!1,allIn:!1,allInAmount:null,tabled:!1,handName:null,act:null,actKind:null,actTag:null,feltBet:null,say:null,thinkingSince:null,winner:!1,won:0}))}}function Hr(T){if(ue!==T||Qe||!Mi)return;const U=T.model();if(!Vs(U)||!U.hero.seated)return;Mi=!1;const O=`${Ps}-ftintro`;if(In.get(O)!==T.eventId)return In.set(O,T.eventId),Ue=!0,ll(T,U).finally(()=>{Ue=!1,mn=!0})}async function ll(T,U){const O=Ln(U,T.startStacks());if(ko(),jt.classList.remove("on"),Wn(!0),Se(!0),l.setLed("final"),x.reset(),x.sync(O),c.current||await j.pickHero(),ue!==T)return;const at=O.seats.filter(Et=>!Et.empty&&!Et.busted),It=Et=>1+at.filter(zt=>zt.stack>Et).length,ht=at.filter(Et=>Et.layout!==0).sort((Et,zt)=>Et.layout-zt.layout),pt=ht.map(Et=>({L:Et.layout,text:F("cut.e2Plate",{n:Et.layout,name:Et.name,stack:Ve(Et.stack),rank:It(Et.stack)})})),At=ht.map(Et=>x.slots[Et.layout]?.char?.spec).filter(Boolean).map(Et=>({...Et,isHero:!1}));At.splice(Math.floor((At.length+1)/2),0,{isHero:!0}),await C.intro({event:ci(li),prize:Nn(U.payouts[0]??0),left:Ve(U.playersLeft),plates:pt,row:At,date:Ws()})}async function Fo(T){const U=li;if(!U||C.active)return;const O=T.results.find(At=>At.isHero),at=T.seats.find(At=>At.isHero),It=ci(U);let ht=!1;try{const At=Bf(lo(U).id).awards.champion??"champion";$E(U,A,{event:It,prize:O.prize,award:At,hero:c.current??"panda",now:Date.now()}).granted&&await ui.write(U),ht=!0}catch(At){console.error(At)}const pt=T.seats.reduce((At,Et)=>At+(Et.empty?0:Et.stack),0);await C.victory({event:It,prizeUsd:O.prize,prize:Nn(O.prize),fmtMoney:Nn,chips:pt,chipsText:F("cut.chips",{chips:Ve(pt)}),name:at?.name||F("cut.you"),date:Ws(),hole:(at?.hole??[]).map(At=>fr(At)),claimed:ht?F("cut.claimed"):""}),mn=!0,Ot(Vt)}function am(T,U){const O=U.standing,at=T?.standing,It=(U.payouts??[]).length,ht=Vs(U);l.setLed(ht?"final":O.handForHand?"hand":null),Se(ht),ht!==me&&Wn(ht),!(!T||Qe)&&(O.handForHand&&!at.handForHand&&Xe(F("ann.hfhTitle"),F("ann.hfhBody"),!1),It&&T.playersLeft>It&&U.playersLeft<=It&&Xe(F("ann.bubbleTitle"),F(U.hero.seated?"ann.bubbleYou":"ann.bubbleAll",{left:Ve(U.playersLeft)}),!0),ht&&!(at.finalTable&&at.tables===1)&&Xe(F("ann.ftReachedTitle"),F("ann.ftReachedBody",{left:Ve(U.playersLeft),prize:Nn(U.payouts[0]??0)}),!0))}const Oo=ee("pinfo");let fs=null;function lm(T,U){const O=Vt;if(!O)return null;let at=null,It=60;for(const ht of O.seats){if(ht.layout===0||ht.empty)continue;const pt=x.anchor(ht.layout,"head",Fi);if(!pt)continue;pt.y-=.25;const At=ps(pt),Et=Math.hypot(At.x-T,At.y-U);Et<It&&(It=Et,at=ht.layout)}return at}function ko(){Oo.classList.remove("on"),fs=null}function Bo(T){const U=Vt,O=U?.seats.find(ht=>ht.layout===T);if(!O)return;const at=U.bigBlind||1,It=O.busted?F("info.busted"):O.allIn?F("info.allIn"):O.folded?F("info.folded"):O.inHand?F("info.inHand"):"";Oo.innerHTML=`<b>${O.name}</b><span>${O.position??""}${It?` · ${It}`:""}</span><span>${F("info.stack",{stack:Ve(O.stack),bb:(O.stack/at).toFixed(O.stack/at<10?1:0)})}</span>`,Oo.classList.add("on"),fs=T,clearTimeout(Bo.t),Bo.t=setTimeout(ko,4e3)}let cl=!1;ro.addEventListener("webglcontextlost",T=>{T.preventDefault(),cl=!0,ee("lost").style.display="flex"}),ro.addEventListener("webglcontextrestored",()=>{cl=!1,ee("lost").style.display="none",Tt(!0)});const zo=new w;function Gr(T){zo.copy(T).project(y);const U=zo.x*m.Wr/2,O=zo.y*m.Hr/2;return m.opts.mode==="fish"?hE(U,O,m.fr,m.f):{x:U,y:O}}function ps(T){const U=Gr(T),O=m.grid;return{x:(U.x+O.W/2)*O.k/W.dpr+W.left,y:(O.H/2-U.y)*O.k/W.dpr+W.top,behind:zo.z>1}}const Fi=new w,Ho=(T,U,O=-50,at=-50)=>{if(!U){T.style.visibility="hidden";return}const It=ps(U);T.style.visibility=It.behind?"hidden":"",T.style.transform=`translate(${It.x.toFixed(1)}px, ${It.y.toFixed(1)}px) translate(${O}%, ${at}%)`},cm="#labels .lbl.on:not(.plate), #feltBlinds, #pot.on, #board, #banner.on, #pinfo.on, #live.on, #menuBtn, #menu.on, #toast.on, #decide.on > .row, #decide.on #think, #raise.on #slider, #raise.on #raiseL",hm=new w;function Uh(T){const U=x.anchor(T,"bet",Fi);if(!U)return null;const O=ps(U),at=x.anchor(T,"plate",Fi),It=at?ps(at):O;return{...O,x:(O.x*2+It.x)/3,y:O.y+W.sceneHeight*.026}}function Go(T){T!==W.heroShift&&(W.heroShift=T,E.style.setProperty("--hero-shift",`${T}px`))}function um(T,U,O){if(!E.offsetWidth){Go(0);return}if(S.hidden){Go(0),O.push(T(E));return}const at=T(E),It=T(S),ht=Math.min(at.left,It.left),pt=Math.max(at.right,It.right),At=It.top-W.heroShift,Et=at.bottom-W.heroShift,zt={...U,left:ht-.01,right:pt+.01,top:W.safeTop+3},de=Co({x:(ht+pt)/2,y:(At+Et)/2},pt-ht,Et-At,zt,O,3),re=de?Math.round((de.top-At)*10)/10:0;Go(re),O.push({left:ht,right:pt,top:At+re,bottom:Et+re})}function dm(T,U,O){const at=[];for(const{layout:It}of T.seats){const ht=tt[It];if(!ht?.classList.contains("on"))continue;const pt=x.anchor(It,"plate",Fi),At=pt?ps(pt):null,Et=ht.offsetWidth,zt=ht.offsetHeight;if(!At||At.behind||At.x<-Et/2||At.x>W.Ls+Et/2){ht.style.visibility="hidden";continue}at.push({el:ht,point:At,w:Et,h:zt})}at.sort((It,ht)=>ht.h-It.h);for(const{el:It,point:ht,w:pt,h:At}of at){const Et={...U,top:Math.max(U.top,ht.y-W.sceneHeight*.16)},zt=Wa(ht,pt,At,Et,U,O,4)??Wa(ht,pt,At,Et,U,O,4,2)??Co(ht,pt,At,U,O,3);It.style.visibility=zt?"":"hidden",zt&&(It.style.transform=`translate(${zt.left.toFixed(1)}px,${zt.top.toFixed(1)}px)`,O.push(zt))}}function fm(T){const U=we.getBoundingClientRect(),O=[],at=Et=>{const zt=Et.getBoundingClientRect();return W.rotate?{left:zt.top-U.top,right:zt.bottom-U.top,top:U.right-zt.right,bottom:U.right-zt.left}:{left:zt.left-U.left,right:zt.right-U.left,top:zt.top-U.top,bottom:zt.bottom-U.top}};for(const Et of we.querySelectorAll(cm))Et.offsetWidth&&Et.style.visibility!=="hidden"&&O.push(at(Et));const It=[...x.board,...x.heroPivots.filter(Et=>Et.visible).map(Et=>Et.userData.card)];for(const Et of T.seats)Et.tabled&&!Et.folded&&It.push(...x.slots[Et.layout].cards);for(const Et of It){if(!Et.visible)continue;const zt=[];for(const de of[-cs/2,cs/2])for(const re of[-We/2,We/2]){const Be=ps(hm.set(de,0,re).applyMatrix4(Et.matrixWorld));Be.behind||zt.push(Be)}zt.length&&O.push({left:Math.min(...zt.map(de=>de.x)),right:Math.max(...zt.map(de=>de.x)),top:Math.min(...zt.map(de=>de.y)),bottom:Math.max(...zt.map(de=>de.y))})}const ht={left:W.safeLeft+6,right:W.Ls-W.safeRight-6,top:W.sceneHeight*.38,bottom:W.sceneHeight-W.safeBottom-6},pt={...ht,top:Math.max(W.safeTop+4,W.sceneHeight*.08)};if(um(at,ht,O),dm(T,pt,O),k.place(Uh,ht,pt,O)){Tt();return}b.place(Uh,ht,pt,O,Le.classList.contains("on"))}Ff&&(window.__game={table:x,cam:y,S:I,pipe:m,world:l,board:wt,sfx:v,announce:Xe,showInfo:Bo,history:Do,cuts:C,get director(){return ue},get model(){return Vt}});const hl=new RM;hl.start(),document.addEventListener("visibilitychange",()=>hl.getDelta());let ul=0,dl=performance.now(),fl=0,Fh="",Oh=-1,pl=0;function kh(){requestAnimationFrame(kh);const T=hl.getDelta(),U=Math.min(.1,T);if(cl)return;const O=hs||document.hidden?0:T/Of(),at=$.advance(O*1e3),It=at/1e3;if(H(at),l.update(O),n.info.reset(),mn&&ue&&!Ue?(mn=!1,te(ue.model())):mn&&(mn=!1,Ot(null)),pl+=O,ue&&!Ue&&(ue.busyClock||ue.busyThinking)&&pl>=.1&&(pl=0,qt=ue.model(),wt.render(qt),Ot(qt)),!I.drag||I.drag.mode!=="look"){const xe=Math.exp(-U*6);I.yawOff*=xe,I.pitchOff*=xe}const ht=I.peekTarget>0||I.peek>.05?0:Math.max(I.leanTarget,x.zoomUntil>It?1:0),pt=ht>I.leanTarget&&I.peek<=.05?O:U;I.lean+=(ht-I.lean)*Math.min(1,pt*4),C.frame(U)||(y.position.set(0,1.2-I.lean*.1,-I.lean*.28),y.rotation.set(P-I.lean*16*Ki+I.pitchOff,I.yawOff,0));const At=Vt,Et=qt?.clock,zt=Et?Math.max(0,Math.ceil(Et.onBreak?Et.onBreak.leftMs/1e3:Et.levelLeft)):-1,de=Et?.onBreak?Et.onBreak.name:At?`LV ${At.level} ${Ve(At.smallBlind)}/${Ve(At.bigBlind)}`:"",re=`${zt}|${de}`;if(At&&re!==Fh){Fh=re;const xe=Math.floor(Math.max(0,zt)/60),wn=Math.max(0,zt)%60;l.clockTex.userData.draw(zt>=0&&Number.isFinite(zt)?`${String(xe).padStart(2,"0")}:${String(wn).padStart(2,"0")}`:`LV ${At.level}`,de)}if(I.peek+=(I.peekTarget-I.peek)*Math.min(1,U*12),x.update(O,It,0,I.peek),we.classList.toggle("peeking",x.hero.mode==="held"&&I.peek>.25),m.render(r),At){for(const _n of At.seats){const Pe=M[_n.layout];Pe&&(Pe.head.classList.contains("on")&&Ho(Pe.head,x.anchor(_n.layout,"head",Fi),-50,-100),Pe.act.classList.contains("on")&&Ho(Pe.act,x.anchor(_n.layout,"bet",Fi),-50,25),Pe.hand.classList.contains("on")&&Ho(Pe.hand,x.anchor(_n.layout,"show",Fi),-50,_n.layout===0?-50:-100))}const xe=Qe?0:x.pot.amount,wn=[F("table.preflop"),"","",Ea("flop"),Ea("turn"),Ea("river")][At.board.length]??"",$n=`${xe}|${wn}`;$n!==Oh&&(Oh=$n,Nt.innerHTML=`<small>${wn}</small>${F("table.pot",{amount:Ve(xe)})}`,Nt.classList.toggle("on",xe>0)),E.classList.toggle("peek",x.hero.mode==="held"&&I.peek>.3),E.classList.toggle("tabled",x.hero.mode==="tabling"||x.hero.mode==="tabled"),fs!==null&&Ho(Oo,x.anchor(fs,"head",Fi),-50,-100);const gn=qt?.hero.shotClock;if(kt.classList.contains("on")&&gn){const{left:_n,span:Pe,label:ms,extension:Oi}=qm(gn),Wo=_n>10?Oi?"#ffb347":"#6fd36b":_n>5?"#ffe066":"#ff7a6b";Wt.style.width=`${Math.max(0,Math.min(1,_n/Pe))*100}%`,Wt.style.background=Wo,Bt.textContent!==ms&&(Bt.textContent=ms)}!Qe&&!we.classList.contains("peeking")&&!C.active?fm(At):S.hidden&&Go(0)}if(ul++,fl||(fl=performance.now()),!lt.settled&&(document.hidden||X&&(!ue||!x.n)))lt.since=0,lt.frames=0;else if(!lt.settled){const xe=performance.now();if(!lt.since)lt.since=xe+1500;else if(xe>lt.since&&(lt.frames++,xe-lt.since>2e3)){const wn=lt.frames/((xe-lt.since)/1e3);if(wn<45&&ct<it.length-1){const $n=m.grid.k;do ct++;while(X&&ct<it.length-1&&_t(ct).k===$n);Tt(),lt.since=xe+1e3,lt.frames=0}else lt.settled=!0,wn<24&&!lt.slowNoted&&(lt.slowNoted=!0,bt(F("tip.lowQuality"),4))}}const Be=performance.now();if(Ff&&Be-dl>500){const xe=ul/((Be-dl)/1e3);ul=0,dl=Be;const wn=n.info.render,$n=new w(0,.75,Ca),gn=Gr($n.clone().add(new w(0,0,We/2))),_n=Gr($n.clone().add(new w(0,0,-We/2))),Pe=x.slots.find(Oi=>Oi.char&&Oi.spots?.seat&&Oi.spots.seat.z<-2)?.char;let ms=0;if(Pe){const Oi=Pe.b.head.getWorldPosition(new w).add(new w(0,.12,0)),Wo=new w(1,0,0).applyQuaternion(y.quaternion);ms=Math.abs(Gr(Oi.clone().addScaledVector(Wo,tf/2)).x-Gr(Oi.clone().addScaledVector(Wo,-tf/2)).x)}ee("stats").style.display="block",ee("stats").style.zIndex="10",ee("stats").innerHTML=[`${xe.toFixed(0)} fps · ${i}`,`算圖 ${m.grid.W}×${m.grid.H} · 每格 ${m.grid.k}×${m.grid.k} · 畫質第 ${ct+1} 級 · 取樣 ${Math.round(m.Wr*m.Hr/1e3)}k`,`公牌高 ${Math.abs(gn.y-_n.y).toFixed(1)} px · 最遠的頭 ${ms.toFixed(0)} px`,`三角面 ${(wn.triangles/1e3).toFixed(1)}k · 繪製 ${wn.calls} 次`,`載入 程式 ${Vo(Pa.main)} · 模型 ${Vo(Pa.models)} · 畫面 ${Vo(fl)} · 大廳 ${Vo(Pa.lobby)} 秒(${pm?"離線快取":"網路"};模型檔 ${mm()}/${u.length})`].join("<br>")}}const Vo=T=>T?(T/1e3).toFixed(2):"…",pm=!!navigator.serviceWorker?.controller,mm=()=>{try{return performance.getEntriesByType("resource").filter(T=>/\.glb(\?|$)/.test(T.name)).length}catch{return 0}};kh(),kf=oo.init(),await ui.init(),Dt(),Ac("lobby"),Im(),qa()}function om(s){const t=document.querySelector("#splash .load");t&&(t.textContent=s)}$T().catch(s=>{om(F("main.loadFailed",{error:s?.message??s})),console.error(s),qa()});
