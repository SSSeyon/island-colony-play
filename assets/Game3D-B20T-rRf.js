const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Realistic-RADyk1_P.js","./index-nL6A5cv1.js","./index-DtBkMIxw.css","./wildArt-ClxCIVZ5.js"])))=>i.map(i=>d[i]);
var Kc=Object.defineProperty;var Zc=(a,t,e)=>t in a?Kc(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var L=(a,t,e)=>Zc(a,typeof t!="symbol"?t+"":t,e);import{f as Jc,h as Qc,c as jc,i as tr,T as Vo,a as Os,k as Wo,b as H0,s as td,d as ed,e as id,g as nd,l as sd,W as ad,r as rd,j as od,S as ld,m as hd,n as cd,o as dd,P as se,B as Ee,p as ud,q as fd,t as Zr,u as kh,v as Bh,M as pd,w as md,x as gd,L as _d,y as vd,z as xd,A as yd,G as ha,C as Md,D as Sd,E as Xo,F as wd,H as bd,I as Ed,R as Td,J as Ad,K as qo,N as $o,O as Yo,_ as Rd}from"./index-nL6A5cv1.js";import{r as Cd,G as Pd,m as u0,T as Ld,h as Dd,e as Id,s as Nd,A as Ud,l as Fd,c as Od,g as kd,a as Bd,b as ws,t as zd,d as Gd,f as Hd,i as Vd,j as Wd,k as Ko,p as bs,n as f0,o as er,q as Zo,u as Xd,v as qd,w as $d,F as Yd,x as Kd,y as Zd,z as Jd,P as Qd,B as jd,C as tu,D as Jo,E as eu,H as Qo,I as ca,J as iu,K as nu,W as su,L as V0,M as au,N as jo,O as tl,Q as el,R as da,S as il,U as ru,V as nl,X as ou,Y as lu,Z as hu,_ as cu,$ as du}from"./wildArt-ClxCIVZ5.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jr="188",uu=0,sl=1,fu=2,C0=1,pu=2,T0=3,bn=0,Xe=1,ze=2,t0=0,P0=1,ir=2,al=3,rl=4,Qr=5,Jn=100,mu=101,gu=102,_u=103,vu=104,xu=200,jr=201,yu=202,Mu=203,zh=204,ea=205,Su=206,wu=207,bu=208,Eu=209,Tu=210,Au=211,Ru=212,Cu=213,Pu=214,nr=0,sr=1,ar=2,N0=3,rr=4,or=5,lr=6,hr=7,to=0,Lu=1,Du=2,Wi=0,Gh=1,Hh=2,Vh=3,eo=4,Wh=5,Xh=6,qh=7,$h=300,rn=301,En=302,Es=303,Ts=304,ks=1e3,Gi=1001,cr=1002,ve=1003,ua=1004,ol=1005,Ue=1006,Iu=1007,Tn=1008,Je=1009,Yh=1010,Kh=1011,U0=1012,io=1013,Ri=1014,ai=1015,Ci=1016,no=1017,so=1018,n0=1020,Zh=35902,Jh=35899,Qh=1021,jh=1022,Ti=1023,$i=1026,Oi=1027,ao=1028,ro=1029,An=1030,oo=1031,lo=1033,As=33776,Rs=33777,Cs=33778,Ps=33779,dr=35840,ur=35841,fr=35842,pr=35843,mr=36196,gr=37492,_r=37496,vr=37488,xr=37489,Bs=37490,yr=37491,Mr=37808,Sr=37809,wr=37810,br=37811,Er=37812,Tr=37813,Ar=37814,Rr=37815,Cr=37816,Pr=37817,Lr=37818,Dr=37819,Ir=37820,Nr=37821,Ur=36492,Fr=36494,Or=36495,kr=36283,Br=36284,zs=36285,zr=36286,Nu=3200,Gs=0,Uu=1,ki="",Le="srgb",Hs="srgb-linear",Vs="linear",ae="srgb",fa=7680,Fu=519,Ou=512,ku=513,Bu=514,tc=515,zu=516,Gu=517,ec=518,ic=519,nc=35044,sn=35048,ll="300 es",vi=2e3,F0=2001;function Hu(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Ws(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Vu(){const a=Ws("canvas");return a.style.display="block",a}const hl={};function Xs(...a){const t="THREE."+a.shift();console.log(t,...a)}function sc(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function It(...a){a=sc(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...a)}}function te(...a){a=sc(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...a)}}function Hi(...a){const t=a.join(" ");t in hl||(hl[t]=!0,It(...a))}function Wu(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Xu={[nr]:nr,[ar]:lr,[rr]:rr,[N0]:or,[sr]:sr,[lr]:ar,[hr]:hr,[or]:N0};class Pn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cl=1234567;const L0=Math.PI/180,O0=180/Math.PI;function on(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[a&255]+ke[a>>8&255]+ke[a>>16&255]+ke[a>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function zt(a,t,e){return Math.max(t,Math.min(e,a))}function ho(a,t){return(a%t+t)%t}function qu(a,t,e,i,n){return i+(a-t)*(n-i)/(e-t)}function $u(a,t,e){return a!==t?(e-a)/(t-a):0}function D0(a,t,e){return(1-e)*a+e*t}function Yu(a,t,e,i){return D0(a,t,1-Math.exp(-e*i))}function Ku(a,t=1){return t-Math.abs(ho(a,t*2)-t)}function Zu(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*(3-2*a))}function Ju(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*a*(a*(a*6-15)+10))}function Qu(a,t){return a+Math.floor(Math.random()*(t-a+1))}function ju(a,t){return a+Math.random()*(t-a)}function tf(a){return a*(.5-Math.random())}function ef(a){a!==void 0&&(cl=a);let t=cl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nf(a){return a*L0}function sf(a){return a*O0}function af(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function rf(a){return Math.pow(2,Math.ceil(Math.log2(a)))}function qs(a){return Math.pow(2,Math.floor(Math.log2(a)))}function of(a,t,e,i,n){const s=Math.cos,r=Math.sin,o=s(e/2),l=r(e/2),h=s((t+i)/2),c=r((t+i)/2),f=s((t-i)/2),u=r((t-i)/2),d=s((i-t)/2),p=r((i-t)/2);switch(n){case"XYX":a.set(o*c,l*f,l*u,o*h);break;case"YZY":a.set(l*u,o*c,l*f,o*h);break;case"ZXZ":a.set(l*f,l*u,o*c,o*h);break;case"XZX":a.set(o*c,l*p,l*d,o*h);break;case"YXY":a.set(l*d,o*c,l*p,o*h);break;case"ZYZ":a.set(l*p,l*d,o*c,o*h);break;default:It("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ia(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function co(a,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return a;const e=ia(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/e,-1)}function uo(a,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return a;const e=ia(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*e)}const lf={DEG2RAD:L0,RAD2DEG:O0,generateUUID:on,clamp:zt,euclideanModulo:ho,mapLinear:qu,inverseLerp:$u,lerp:D0,damp:Yu,pingpong:Ku,smoothstep:Zu,smootherstep:Ju,randInt:Qu,randFloat:ju,randFloatSpread:tf,seededRandom:ef,degToRad:nf,radToDeg:sf,isPowerOfTwo:af,ceilPowerOfTwo:rf,floorPowerOfTwo:qs,setQuaternionFromProperEuler:of,normalize:uo,denormalize:co},Ro=class Ro{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ro.prototype.isVector2=!0;let Rt=Ro;class Ln{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let l=i[n+0],h=i[n+1],c=i[n+2],f=i[n+3],u=s[r+0],d=s[r+1],p=s[r+2],v=s[r+3];if(f!==v||l!==u||h!==d||c!==p){let g=l*u+h*d+c*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){const y=Math.acos(g),T=Math.sin(y);m=Math.sin(m*y)/T,o=Math.sin(o*y)/T,l=l*m+u*o,h=h*m+d*o,c=c*m+p*o,f=f*m+v*o}else{l=l*m+u*o,h=h*m+d*o,c=c*m+p*o,f=f*m+v*o;const y=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=y,h*=y,c*=y,f*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,s,r){const o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],f=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return t[e]=o*p+c*f+l*d-h*u,t[e+1]=l*p+c*u+h*f-o*d,t[e+2]=h*p+c*d+o*u-l*f,t[e+3]=c*p-o*f-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),f=o(s/2),u=l(i/2),d=l(n/2),p=l(s/2);switch(r){case"XYZ":this._x=u*c*f+h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f-u*d*p;break;case"YXZ":this._x=u*c*f+h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f+u*d*p;break;case"ZXY":this._x=u*c*f-h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f-u*d*p;break;case"ZYX":this._x=u*c*f-h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f+u*d*p;break;case"YZX":this._x=u*c*f+h*d*p,this._y=h*d*f+u*c*p,this._z=h*c*p-u*d*f,this._w=h*c*f-u*d*p;break;case"XZY":this._x=u*c*f-h*d*p,this._y=h*d*f-u*c*p,this._z=h*c*p+u*d*f,this._w=h*c*f+u*d*p;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],f=e[10],u=i+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(s-h)*d,this._z=(r-n)*d}else if(i>o&&i>f){const d=2*Math.sqrt(1+i-o-f);this._w=(c-l)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(s+h)/d}else if(o>f){const d=2*Math.sqrt(1+o-i-f);this._w=(s-h)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+f-i-o);this._w=(r-n)/d,this._x=(s+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+r*o+n*h-s*l,this._y=n*c+r*l+s*o-i*h,this._z=s*c+r*h+i*l-n*o,this._w=r*c-i*o-n*l-s*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,r=-r,o=-o);let l=1-e;if(o<.9995){const h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Co=class Co{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,l=t.w,h=2*(r*n-o*i),c=2*(o*e-s*n),f=2*(s*i-r*e);return this.x=e+l*h+r*f-o*c,this.y=i+l*c+o*h-s*f,this.z=n+l*f+s*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Co.prototype.isVector3=!0;let k=Co;const pa=new k,dl=new Ln,Po=class Po{constructor(t,e,i,n,s,r,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,h)}set(t,e,i,n,s,r,o,l,h){const c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=l,c[6]=i,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],h=i[1],c=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=n[0],g=n[3],m=n[6],y=n[1],T=n[4],x=n[7],M=n[2],S=n[5],_=n[8];return s[0]=r*v+o*y+l*M,s[3]=r*g+o*T+l*S,s[6]=r*m+o*x+l*_,s[1]=h*v+c*y+f*M,s[4]=h*g+c*T+f*S,s[7]=h*m+c*x+f*_,s[2]=u*v+d*y+p*M,s[5]=u*g+d*T+p*S,s[8]=u*m+d*x+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*o*h-i*s*c+i*o*l+n*s*h-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=c*r-o*h,u=o*l-c*s,d=h*s-r*l,p=e*f+i*u+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=f*v,t[1]=(n*h-c*i)*v,t[2]=(o*i-n*r)*v,t[3]=u*v,t[4]=(c*e-n*l)*v,t[5]=(n*s-o*e)*v,t[6]=d*v,t[7]=(i*l-h*e)*v,t[8]=(r*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){const l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*r+h*o)+r+t,-n*h,n*l,-n*(-h*r+l*o)+o+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ma.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ma.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Po.prototype.isMatrix3=!0;let Nt=Po;const ma=new Nt,ul=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fl=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hf(){const a={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ae&&(n.r=Xi(n.r),n.g=Xi(n.g),n.b=Xi(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ae&&(n.r=e0(n.r),n.g=e0(n.g),n.b=e0(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ki?Vs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[Hs]:{primaries:t,whitePoint:i,transfer:Vs,toXYZ:ul,fromXYZ:fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:ae,toXYZ:ul,fromXYZ:fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),a}const Kt=hf();function Xi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function e0(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Dn;class cf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Dn===void 0&&(Dn=Ws("canvas")),Dn.width=t.width,Dn.height=t.height;const n=Dn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Dn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ws("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Xi(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xi(e[i]/255)*255):e[i]=Xi(e[i]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let df=0;class fo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=on(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(ga(n[r].image)):s.push(ga(n[r]))}else s=ga(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function ga(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?cf.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}let uf=0;const _a=new k;class Te extends Pn{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,i=Gi,n=Gi,s=Ue,r=Tn,o=Ti,l=Je,h=Te.DEFAULT_ANISOTROPY,c=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=on(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_a).x}get height(){return this.source.getSize(_a).y}get depth(){return this.source.getSize(_a).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=$h;Te.DEFAULT_ANISOTROPY=1;const Lo=class Lo{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=zt(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(h+1)/2,x=(d+1)/2,M=(m+1)/2,S=(c+u)/4,_=(f+v)/4,w=(p+g)/4;return T>x&&T>M?T<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(T),n=S/i,s=_/i):x>M?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=S/n,s=w/n):M<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(M),i=_/s,n=w/s),this.set(i,n,s,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-v)/y,this.z=(u-c)/y,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lo.prototype.isVector4=!0;let he=Lo;class ff extends Pn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];const n=i.count;for(let s=0;s<n;s++)this.textures[s]=new Te({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new fo(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends ff{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class po extends Te{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ve,this.minFilter=ve,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pf extends Te{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ve,this.minFilter=ve,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const ta=class ta{constructor(t,e,i,n,s,r,o,l,h,c,f,u,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,h,c,f,u,d,p,v,g)}set(t,e,i,n,s,r,o,l,h,c,f,u,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=r,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ta().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/In.setFromMatrixColumn(t,0).length(),s=1/In.setFromMatrixColumn(t,1).length(),r=1/In.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=r*c,d=r*f,p=o*c,v=o*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+p*h,e[5]=u-v*h,e[9]=-o*l,e[2]=v-u*h,e[6]=p+d*h,e[10]=r*l}else if(t.order==="YXZ"){const u=l*c,d=l*f,p=h*c,v=h*f;e[0]=u+v*o,e[4]=p*o-d,e[8]=r*h,e[1]=r*f,e[5]=r*c,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*c,d=l*f,p=h*c,v=h*f;e[0]=u-v*o,e[4]=-r*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*c,e[9]=v-u*o,e[2]=-r*h,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*c,d=r*f,p=o*c,v=o*f;e[0]=l*c,e[4]=p*h-d,e[8]=u*h+v,e[1]=l*f,e[5]=v*h+u,e[9]=d*h-p,e[2]=-h,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,d=r*h,p=o*l,v=o*h;e[0]=l*c,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=r*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){const u=r*l,d=r*h,p=o*l,v=o*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=u*f+v,e[5]=r*c,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*c,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mf,t,gf)}lookAt(t,e,i){const n=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Ki.crossVectors(i,Ke),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Ki.crossVectors(i,Ke)),Ki.normalize(),W0.crossVectors(Ke,Ki),n[0]=Ki.x,n[4]=W0.x,n[8]=Ke.x,n[1]=Ki.y,n[5]=W0.y,n[9]=Ke.y,n[2]=Ki.z,n[6]=W0.z,n[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],h=i[12],c=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],y=i[3],T=i[7],x=i[11],M=i[15],S=n[0],_=n[4],w=n[8],D=n[12],P=n[1],F=n[5],R=n[9],C=n[13],N=n[2],B=n[6],X=n[10],H=n[14],Q=n[3],W=n[7],Z=n[11],nt=n[15];return s[0]=r*S+o*P+l*N+h*Q,s[4]=r*_+o*F+l*B+h*W,s[8]=r*w+o*R+l*X+h*Z,s[12]=r*D+o*C+l*H+h*nt,s[1]=c*S+f*P+u*N+d*Q,s[5]=c*_+f*F+u*B+d*W,s[9]=c*w+f*R+u*X+d*Z,s[13]=c*D+f*C+u*H+d*nt,s[2]=p*S+v*P+g*N+m*Q,s[6]=p*_+v*F+g*B+m*W,s[10]=p*w+v*R+g*X+m*Z,s[14]=p*D+v*C+g*H+m*nt,s[3]=y*S+T*P+x*N+M*Q,s[7]=y*_+T*F+x*B+M*W,s[11]=y*w+T*R+x*X+M*Z,s[15]=y*D+T*C+x*H+M*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],l=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],y=l*d-h*u,T=o*d-h*f,x=o*u-l*f,M=r*d-h*c,S=r*u-l*c,_=r*f-o*c;return e*(v*y-g*T+m*x)-i*(p*y-g*M+m*S)+n*(p*T-v*M+m*_)-s*(p*x-v*S+g*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],r=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(r*c-o*h)-i*(s*c-o*l)+n*(s*h-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=e*o-i*r,T=e*l-n*r,x=e*h-s*r,M=i*l-n*o,S=i*h-s*o,_=n*h-s*l,w=c*v-f*p,D=c*g-u*p,P=c*m-d*p,F=f*g-u*v,R=f*m-d*v,C=u*m-d*g,N=y*C-T*R+x*F+M*P-S*D+_*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/N;return t[0]=(o*C-l*R+h*F)*B,t[1]=(n*R-i*C-s*F)*B,t[2]=(v*_-g*S+m*M)*B,t[3]=(u*S-f*_-d*M)*B,t[4]=(l*P-r*C-h*D)*B,t[5]=(e*C-n*P+s*D)*B,t[6]=(g*x-p*_-m*T)*B,t[7]=(c*_-u*x+d*T)*B,t[8]=(r*R-o*P+h*w)*B,t[9]=(i*P-e*R-s*w)*B,t[10]=(p*S-v*x+m*y)*B,t[11]=(f*x-c*S-d*y)*B,t[12]=(o*D-r*F-l*w)*B,t[13]=(e*F-i*D+n*w)*B,t[14]=(v*T-p*M-g*y)*B,t[15]=(c*M-f*T+u*y)*B,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,h=s*r,c=s*o;return this.set(h*r+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*r,0,h*l-n*o,c*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,h=s+s,c=r+r,f=o+o,u=s*h,d=s*c,p=s*f,v=r*c,g=r*f,m=o*f,y=l*h,T=l*c,x=l*f,M=i.x,S=i.y,_=i.z;return n[0]=(1-(v+m))*M,n[1]=(d+x)*M,n[2]=(p-T)*M,n[3]=0,n[4]=(d-x)*S,n[5]=(1-(u+m))*S,n[6]=(g+y)*S,n[7]=0,n[8]=(p+T)*_,n[9]=(g-y)*_,n[10]=(1-(u+v))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let r=In.set(n[0],n[1],n[2]).length();const o=In.set(n[4],n[5],n[6]).length(),l=In.set(n[8],n[9],n[10]).length();s<0&&(r=-r),ui.copy(this);const h=1/r,c=1/o,f=1/l;return ui.elements[0]*=h,ui.elements[1]*=h,ui.elements[2]*=h,ui.elements[4]*=c,ui.elements[5]*=c,ui.elements[6]*=c,ui.elements[8]*=f,ui.elements[9]*=f,ui.elements[10]*=f,e.setFromRotationMatrix(ui),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,r,o=vi,l=!1){const h=this.elements,c=2*s/(e-t),f=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let p,v;if(l)p=s/(r-s),v=r*s/(r-s);else if(o===vi)p=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===F0)p=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=vi,l=!1){const h=this.elements,c=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n);let p,v;if(l)p=1/(r-s),v=r/(r-s);else if(o===vi)p=-2/(r-s),v=-(r+s)/(r-s);else if(o===F0)p=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ta.prototype.isMatrix4=!0;let Zt=ta;const In=new k,ui=new Zt,mf=new k(0,0,0),gf=new k(1,1,1),Ki=new k,W0=new k,Ke=new k,pl=new Zt,ml=new Ln;class Pi{constructor(t=0,e=0,i=0,n=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],o=n[8],l=n[1],h=n[5],c=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ml.setFromEuler(this),this.setFromQuaternion(ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class mo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _f=0;const gl=new k,Nn=new Ln,Li=new Zt,X0=new k,p0=new k,vf=new k,xf=new Ln,_l=new k(1,0,0),vl=new k(0,1,0),xl=new k(0,0,1),yl={type:"added"},yf={type:"removed"},Un={type:"childadded",child:null},va={type:"childremoved",child:null};let xa=!0,ya=!0;class $e extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=on(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new k,e=new Pi,i=new Ln,n=new k(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Nt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=xa,this.matrixWorldAutoUpdate=ya,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.premultiply(Nn),this}rotateX(t){return this.rotateOnAxis(_l,t)}rotateY(t){return this.rotateOnAxis(vl,t)}rotateZ(t){return this.rotateOnAxis(xl,t)}translateOnAxis(t,e){return gl.copy(t).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_l,t)}translateY(t){return this.translateOnAxis(vl,t)}translateZ(t){return this.translateOnAxis(xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?X0.copy(t):X0.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),p0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(p0,X0,this.up):Li.lookAt(X0,p0,this.up),this.quaternion.setFromRotationMatrix(Li),n&&(Li.extractRotation(n.matrixWorld),Nn.setFromRotationMatrix(Li),this.quaternion.premultiply(Nn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yl),Un.child=t,this.dispatchEvent(Un),Un.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yf),va.child=t,this.dispatchEvent(va),va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yl),Un.child=t,this.dispatchEvent(Un),Un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(p0,t,vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(p0,xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const f=l[h];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),f=r(t.shapes),u=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ya}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ya=t}}$e.DEFAULT_UP=new k(0,1,0);class ri extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mf={type:"move"};class Ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),m=this._getHandJoint(h,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,p=.005;h.inputState.pinching&&u>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const ac={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},fn={h:0,s:0,l:0};function Sa(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class Ot{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=ho(t,1),e=zt(e,0,1),i=zt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=Sa(r,s,t+1/3),this.g=Sa(r,s,t),this.b=Sa(r,s,t-1/3)}return Kt.colorSpaceToWorking(this,n),this}setStyle(t,e=Le){function i(s){s!==void 0&&parseFloat(s)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const i=ac[t.toLowerCase()];return i!==void 0?this.setHex(i,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=e0(t.r),this.g=e0(t.g),this.b=e0(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Kt.workingToColorSpace(Be.copy(this),t),Math.round(zt(Be.r*255,0,255))*65536+Math.round(zt(Be.g*255,0,255))*256+Math.round(zt(Be.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Be.copy(this),e);const i=Be.r,n=Be.g,s=Be.b,r=Math.max(i,n,s),o=Math.min(i,n,s);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const f=r-o;switch(h=c<=.5?f/(r+o):f/(2-r-o),r){case i:l=(n-s)/f+(n<s?6:0);break;case n:l=(s-i)/f+2;break;case s:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Le){Kt.workingToColorSpace(Be.copy(this),t);const e=Be.r,i=Be.g,n=Be.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(fn),fi.s===0&&(fi.h=fn.h),fn.s===0&&(fn.h=fi.h);const i=D0(fi.h,fn.h,e),n=D0(fi.s,fn.s,e),s=D0(fi.l,fn.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Ot;Ot.NAMES=ac;class Sf extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const pi=new k,Di=new k,wa=new k,Ii=new k,Fn=new k,On=new k,Ml=new k,ba=new k,Ea=new k,Ta=new k,Aa=new he,Ra=new he,Ca=new he;class en{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),pi.subVectors(t,e),n.cross(pi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){pi.subVectors(n,e),Di.subVectors(i,e),wa.subVectors(t,e);const r=pi.dot(pi),o=pi.dot(Di),l=pi.dot(wa),h=Di.dot(Di),c=Di.dot(wa),f=r*h-o*o;if(f===0)return s.set(0,0,0),null;const u=1/f,d=(h*l-o*c)*u,p=(r*c-o*l)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,n,s,r,o,l){return this.getBarycoord(t,e,i,n,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(r,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(t,e),Ra.fromBufferAttribute(t,i),Ca.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Aa,s.x),r.addScaledVector(Ra,s.y),r.addScaledVector(Ca,s.z),r}static isFrontFacing(t,e,i,n){return pi.subVectors(i,e),Di.subVectors(t,e),pi.cross(Di).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),pi.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return en.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let r,o;Fn.subVectors(n,i),On.subVectors(s,i),ba.subVectors(t,i);const l=Fn.dot(ba),h=On.dot(ba);if(l<=0&&h<=0)return e.copy(i);Ea.subVectors(t,n);const c=Fn.dot(Ea),f=On.dot(Ea);if(c>=0&&f<=c)return e.copy(n);const u=l*f-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),e.copy(i).addScaledVector(Fn,r);Ta.subVectors(t,s);const d=Fn.dot(Ta),p=On.dot(Ta);if(p>=0&&d<=p)return e.copy(s);const v=d*h-l*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(On,o);const g=c*p-d*f;if(g<=0&&f-c>=0&&d-p>=0)return Ml.subVectors(s,n),o=(f-c)/(f-c+(d-p)),e.copy(n).addScaledVector(Ml,o);const m=1/(g+v+u);return r=v*m,o=u*m,e.copy(i).addScaledVector(Fn,r).addScaledVector(On,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ln{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,mi):mi.fromBufferAttribute(s,r),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),q0.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),q0.copy(i.boundingBox)),q0.applyMatrix4(t.matrixWorld),this.union(q0)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(m0),$0.subVectors(this.max,m0),kn.subVectors(t.a,m0),Bn.subVectors(t.b,m0),zn.subVectors(t.c,m0),!Pa(wf,kn,Bn,zn,$0)))return!1;Zi.subVectors(Bn,kn),Ji.subVectors(zn,Bn),pn.subVectors(kn,zn);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-pn.z,pn.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,pn.z,0,-pn.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-pn.y,pn.x,0];return Pa(e,kn,Bn,zn,$0)?(Y0.crossVectors(Zi,Ji),e=[Y0.x,Y0.y,Y0.z],Pa(e,kn,Bn,zn,$0)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ni=[new k,new k,new k,new k,new k,new k,new k,new k],mi=new k,q0=new ln,kn=new k,Bn=new k,zn=new k,Zi=new k,Ji=new k,pn=new k,m0=new k,$0=new k,Y0=new k,mn=new k,wf=[1,0,0,0,1,0,0,0,1];function Pa(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){mn.fromArray(a,s);const o=n.x*Math.abs(mn.x)+n.y*Math.abs(mn.y)+n.z*Math.abs(mn.z),l=t.dot(mn),h=e.dot(mn),c=i.dot(mn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Me=new k,K0=new Rt;let bf=0;class me extends Pn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nc,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?ia(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)K0.fromBufferAttribute(this,e),K0.applyMatrix3(t),this.setXY(e,K0.x,K0.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):co(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):uo(t,this.array)}}class rc extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class oc extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Jt extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Ef=new ln,g0=new k,La=new k;class B0{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ef.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;g0.subVectors(t,this.center);const e=g0.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(g0,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(La.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(g0.copy(t.center).add(La)),this.expandByPoint(g0.copy(t.center).sub(La))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Tf=0;const ni=new Zt,Da=new $e,Gn=new k,Ze=new ln,_0=new ln,yi=new k,Z0=new k,J0=new k;class ce extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=on(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?oc:rc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Nt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,i){return ni.makeTranslation(t,e,i),this.applyMatrix4(ni),this}scale(t,e,i){return ni.makeScale(t,e,i),this.applyMatrix4(ni),this}lookAt(t){return Da.lookAt(t),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gn).negate(),this.translate(Gn.x,Gn.y,Gn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Jt(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];Ze.setFromBufferAttribute(s),this.morphTargetsRelative?(Z0.addVectors(this.boundingBox.min,Ze.min),J0.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Z0),this.boundingBox.expandByPoint(J0)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new B0);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];_0.setFromBufferAttribute(o),this.morphTargetsRelative?(Z0.addVectors(Ze.min,_0.min),J0.addVectors(Ze.max,_0.max),Ze.expandByPoint(Z0),Ze.expandByPoint(J0)):(Ze.expandByPoint(_0.min),Ze.expandByPoint(_0.max))}Ze.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)yi.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(yi));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)yi.fromBufferAttribute(o,h),l&&(Gn.fromBufferAttribute(t,h),yi.add(Gn)),n=Math.max(n,i.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new me(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],h=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new k,l[D]=new k;const c=new k,f=new k,u=new k,d=new Rt,p=new Rt,v=new Rt,g=new k,m=new k;function y(D,P,F){h[D]=h[P]=h[F]=1,c.fromBufferAttribute(i,D),f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,F),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,P),v.fromBufferAttribute(s,F),f.sub(c),u.sub(c),p.sub(d),v.sub(d);const R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(R),o[D].add(g),o[P].add(g),o[F].add(g),l[D].add(m),l[P].add(m),l[F].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,P=T.length;D<P;++D){const F=T[D],R=F.start,C=F.count;for(let N=R,B=Math.min(t.count,R+C);N<B;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const x=new k,M=new k,S=new k,_=new k;function w(D){S.fromBufferAttribute(n,D),_.copy(S);const P=o[D];x.copy(P),x.sub(S.multiplyScalar(S.dot(P))).normalize(),x.lengthSq()===0&&(Math.abs(_.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(_,x).normalize()),M.crossVectors(_,P);const R=M.dot(l[D])<0?-1:1;r.setXYZW(D,x.x,x.y,x.z,R)}for(let D=0,P=i.count;D<P;++D)h[D]&&w(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const n=new k,s=new k,r=new k,o=new k,l=new k,h=new k,c=new k,f=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),c.subVectors(r,s),f.subVectors(n,s),c.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),o.add(c),l.add(c),h.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,s),f.subVectors(n,s),c.cross(f),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yi.fromBufferAttribute(t,e),yi.normalize(),t.setXYZ(e,yi.x,yi.y,yi.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,f=o.normalized,u=new h.constructor(l.length*c);let d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*c;for(let m=0;m<c;m++)u[p++]=h[d++]}return new me(u,c,f)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ce,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],h=t(l,i);e.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let c=0,f=h.length;c<f;c++){const u=h[c],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){const d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(n[l]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const h in n){const c=n[h];this.setAttribute(h,c.clone(e))}const s=t.morphAttributes;for(const h in s){const c=[],f=s[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,c=r.length;h<c;h++){const f=r[h];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Af{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nc,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Sl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Sl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Sl(a){return a.buffer._uuid===void 0&&(a.buffer._uuid=on()),a.byteOffset===0&&a.byteLength===a.buffer.byteLength?a.buffer._uuid:a.buffer._uuid+":"+a.byteOffset+":"+a.byteLength}const He=new k;class $s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?ia(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Xs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):co(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):uo(t,this.data.array)}}const Ia=new k,Rf=new k,Cf=new Nt;class ji{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Ia.subVectors(i,e).cross(Rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(Ia),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Cf.getNormalMatrix(t),n=this.coplanarPoint(Ia).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Pf=0;class o0 extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=on(),this.name="",this.type="Material",this.blending=P0,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=ea,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=N0,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ji().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ui=new k,Na=new k,Q0=new k,j0=new k;class lc{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Na.copy(t).add(e).multiplyScalar(.5),Q0.copy(e).sub(t).normalize(),j0.copy(this.origin).sub(Na);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Q0),o=j0.dot(this.direction),l=-j0.dot(Q0),h=j0.lengthSq(),c=Math.abs(1-r*r);let f,u,d,p;if(c>0)if(f=r*l-o,u=r*o-l,p=s*c,f>=0)if(u>=-p)if(u<=p){const v=1/c;f*=v,u*=v,d=f*(f+r*u+2*o)+u*(r*f+u+2*l)+h}else u=s,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+h;else u=-s,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+h;else u<=-p?(f=Math.max(0,-(-r*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+h):u<=p?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+h):(f=Math.max(0,-(r*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+h);else u=r>0?-s:s,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Na).addScaledVector(Q0,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);const i=Ui.dot(this.direction),n=Ui.dot(Ui)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(i=(t.min.x-u.x)*h,n=(t.max.x-u.x)*h):(i=(t.max.x-u.x)*h,n=(t.min.x-u.x)*h),c>=0?(s=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c):(s=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,i,n,s){const r=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,f=t.x-r.x,u=t.y-r.y,d=t.z-r.z,p=e.x-r.x,v=e.y-r.y,g=e.z-r.z,m=i.x-r.x,y=i.y-r.y,T=i.z-r.z,x=Math.abs(l),M=Math.abs(h),S=Math.abs(c);let _,w,D,P,F,R,C,N,B,X,H,Q;if(x>=M&&x>=S?(D=l,R=f,B=p,Q=m,l>=0?(_=h,w=c,P=u,F=d,C=v,N=g,X=y,H=T):(_=c,w=h,P=d,F=u,C=g,N=v,X=T,H=y)):M>=S?(D=h,R=u,B=v,Q=y,h>=0?(_=c,w=l,P=d,F=f,C=g,N=p,X=T,H=m):(_=l,w=c,P=f,F=d,C=p,N=g,X=m,H=T)):(D=c,R=d,B=g,Q=T,c>=0?(_=l,w=h,P=f,F=u,C=p,N=v,X=m,H=y):(_=h,w=l,P=u,F=f,C=v,N=p,X=y,H=m)),D===0)return null;const W=_/D,Z=w/D,nt=1/D,mt=P-W*R,Ut=F-Z*R,Y=C-W*B,_t=N-Z*B,Mt=X-W*Q,At=H-Z*Q,vt=Mt*_t-At*Y,kt=mt*At-Ut*Mt,xe=Y*Ut-_t*mt;if(n){if(vt<0||kt<0||xe<0)return null}else if((vt<0||kt<0||xe<0)&&(vt>0||kt>0||xe>0))return null;const Ct=vt+kt+xe;if(Ct===0)return null;const ie=nt*(vt*R+kt*B+xe*Q);return(Ct>0?ie<0:ie>0)?null:this.at(ie/Ct,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class go extends o0{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=to,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const wl=new Zt,gn=new lc,ts=new B0,bl=new k,es=new k,is=new k,ns=new k,El=new k,Tl=new k,Al=new k,ss=new Rt,as=new Rt,rs=new Rt,Ua=new he,os=new he,Rl=new k,ls=new k;class Se extends $e{constructor(t=new ce,e=new go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const n=this.geometry,s=n.attributes[t],r=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){os.setScalar(0);for(let h=0,c=r.length;h<c;h++){const f=l[h];f!==0&&(Ua.fromBufferAttribute(r[h],e),o?os.addScaledVector(Ua,f):os.addScaledVector(Ua.sub(i),f))}i.add(os)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ts.copy(i.boundingSphere),ts.applyMatrix4(s),gn.copy(t.ray).recast(t.near),!(ts.containsPoint(gn.origin)===!1&&(gn.intersectSphere(ts,bl)===null||gn.origin.distanceToSquared(bl)>(t.far-t.near)**2))&&(wl.copy(s).invert(),gn.copy(t.ray).applyMatrix4(wl),!(i.boundingBox!==null&&gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],y=Math.max(g.start,d.start),T=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,M=T;x<M;x+=3){const S=o.getX(x),_=o.getX(x+1),w=o.getX(x+2);n=hs(this,m,t,i,h,c,f,S,_,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=o.getX(g),T=o.getX(g+1),x=o.getX(g+2);n=hs(this,r,t,i,h,c,f,y,T,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],y=Math.max(g.start,d.start),T=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,M=T;x<M;x+=3){const S=x,_=x+1,w=x+2;n=hs(this,m,t,i,h,c,f,S,_,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=g,T=g+1,x=g+2;n=hs(this,r,t,i,h,c,f,y,T,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Lf(a,t,e,i,n,s,r,o){let l;if(t.side===Xe?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,t.side===bn,o),l===null)return null;ls.copy(o),ls.applyMatrix4(a.matrixWorld);const h=e.ray.origin.distanceTo(ls);return h<e.near||h>e.far?null:{distance:h,point:ls.clone(),object:a}}function hs(a,t,e,i,n,s,r,o,l,h){a.getVertexAttribute("position",o,es),a.getVertexAttribute("position",l,is),a.getVertexAttribute("position",h,ns);const c=Lf(a,t,e,i,es,is,ns,Rl);if(c){const f=new k;en.getBarycoord(Rl,es,is,ns,f),n&&(a.getVertexAttribute("uv",o,ss),a.getVertexAttribute("uv",l,as),a.getVertexAttribute("uv",h,rs),c.uv=new Rt().addScaledVector(ss,f.x).addScaledVector(as,f.y).addScaledVector(rs,f.z)),s&&(a.getVertexAttribute("uv1",o,ss),a.getVertexAttribute("uv1",l,as),a.getVertexAttribute("uv1",h,rs),c.uv1=new Rt().addScaledVector(ss,f.x).addScaledVector(as,f.y).addScaledVector(rs,f.z)),r&&(a.getVertexAttribute("normal",o,El),a.getVertexAttribute("normal",l,Tl),a.getVertexAttribute("normal",h,Al),c.normal=new k().addScaledVector(El,f.x).addScaledVector(Tl,f.y).addScaledVector(Al,f.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const u={a:o,b:l,c:h,normal:new k,materialIndex:0};en.getNormal(es,is,ns,u.normal),c.face=u,c.barycoord=f}return c}class na extends Te{constructor(t=null,e=1,i=1,n,s,r,o,l,h=ve,c=ve,f,u){super(null,r,o,l,h,c,n,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi extends me{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hn=new Zt,Cl=new Zt,cs=[],Pl=new ln,Df=new Zt,v0=new Se,x0=new B0;class i0 extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Df)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hn),Pl.copy(t.boundingBox).applyMatrix4(Hn),this.boundingBox.union(Pl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new B0),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hn),x0.copy(t.boundingSphere).applyMatrix4(Hn),this.boundingSphere.union(x0)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(v0.geometry=this.geometry,v0.material=this.material,v0.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),x0.copy(this.boundingSphere),x0.applyMatrix4(i),t.ray.intersectsSphere(x0)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Hn),Cl.multiplyMatrices(i,Hn),v0.matrixWorld=Cl,v0.raycast(t,cs);for(let r=0,o=cs.length;r<o;r++){const l=cs[r];l.instanceId=s,l.object=this,e.push(l)}cs.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(n*this.count),n,this.count,ao,ai));const s=this.morphTexture.source.data.data;let r=0;for(let h=0;h<i.length;h++)r+=i[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const _n=new B0,If=new Rt(.5,.5),ds=new k;class k0{constructor(t=new ji,e=new ji,i=new ji,n=new ji,s=new ji,r=new ji){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){const n=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],h=s[3],c=s[4],f=s[5],u=s[6],d=s[7],p=s[8],v=s[9],g=s[10],m=s[11],y=s[12],T=s[13],x=s[14],M=s[15];if(n[0].setComponents(h-r,d-c,m-p,M-y).normalize(),n[1].setComponents(h+r,d+c,m+p,M+y).normalize(),n[2].setComponents(h+o,d+f,m+v,M+T).normalize(),n[3].setComponents(h-o,d-f,m-v,M-T).normalize(),i)n[4].setComponents(l,u,g,x).normalize(),n[5].setComponents(h-l,d-u,m-g,M-x).normalize();else if(n[4].setComponents(h-l,d-u,m-g,M-x).normalize(),e===vi)n[5].setComponents(h+l,d+u,m+g,M+x).normalize();else if(e===F0)n[5].setComponents(l,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_n)}intersectsSprite(t){_n.center.set(0,0,0);const e=If.distanceTo(t.center);return _n.radius=.7071067811865476+e,_n.applyMatrix4(t.matrixWorld),this.intersectsSphere(_n)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ds.x=n.normal.x>0?t.max.x:t.min.x,ds.y=n.normal.y>0?t.max.y:t.min.y,ds.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ds)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ll=new Zt;class _o{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const s=e[n];Ll.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new k0),i[n].setFromProjectionMatrix(Ll,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new k0),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new _o().copy(this)}}class hc extends Te{constructor(t=[],e=rn,i,n,s,r,o,l,h,c){super(t,e,i,n,s,r,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rn extends Te{constructor(t,e,i,n,s,r,o,l,h){super(t,e,i,n,s,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class s0 extends Te{constructor(t,e,i=Ri,n,s,r,o=ve,l=ve,h,c=$i,f=1){if(c!==$i&&c!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,n,s,r,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class cc extends s0{constructor(t,e=Ri,i=rn,n,s,r=ve,o=ve,l,h=$i){const c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,i,n,s,r,o,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class dc extends Te{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class l0 extends ce{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],h=[],c=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,i,e,t,r,s,0),p("z","y","x",1,-1,i,e,-t,r,s,1),p("x","z","y",1,1,t,i,e,n,r,2),p("x","z","y",1,-1,t,i,-e,n,r,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(f,2));function p(v,g,m,y,T,x,M,S,_,w,D){const P=x/_,F=M/w,R=x/2,C=M/2,N=S/2,B=_+1,X=w+1;let H=0,Q=0;const W=new k;for(let Z=0;Z<X;Z++){const nt=Z*F-C;for(let mt=0;mt<B;mt++){const Ut=mt*P-R;W[v]=Ut*y,W[g]=nt*T,W[m]=N,h.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=S>0?1:-1,c.push(W.x,W.y,W.z),f.push(mt/_),f.push(1-Z/w),H+=1}}for(let Z=0;Z<w;Z++)for(let nt=0;nt<_;nt++){const mt=u+nt+B*Z,Ut=u+nt+B*(Z+1),Y=u+(nt+1)+B*(Z+1),_t=u+(nt+1)+B*Z;l.push(mt,Ut,_t),l.push(Ut,Y,_t),Q+=6}o.addGroup(d,Q,D),d+=Q,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l0(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class uc extends ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],r=[],o=[],l=[],h=new k,c=new Rt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=i+f/e*n;h.x=t*Math.cos(d),h.y=t*Math.sin(d),r.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(r[u]/t+1)/2,c.y=(r[u+1]/t+1)/2,l.push(c.x,c.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class sa extends ce{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const h=this;n=Math.floor(n),s=Math.floor(s);const c=[],f=[],u=[],d=[];let p=0;const v=[],g=i/2;let m=0;y(),r===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(c),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function y(){const x=new k,M=new k;let S=0;const _=(e-t)/i;for(let w=0;w<=s;w++){const D=[],P=w/s,F=P*(e-t)+t;for(let R=0;R<=n;R++){const C=R/n,N=C*l+o,B=Math.sin(N),X=Math.cos(N);M.x=F*B,M.y=-P*i+g,M.z=F*X,f.push(M.x,M.y,M.z),x.set(B,_,X).normalize(),u.push(x.x,x.y,x.z),d.push(C,1-P),D.push(p++)}v.push(D)}for(let w=0;w<n;w++)for(let D=0;D<s;D++){const P=v[D][w],F=v[D+1][w],R=v[D+1][w+1],C=v[D][w+1];(t>0||D!==0)&&(c.push(P,F,C),S+=3),(e>0||D!==s-1)&&(c.push(F,R,C),S+=3)}h.addGroup(m,S,0),m+=S}function T(x){const M=p,S=new Rt,_=new k;let w=0;const D=x===!0?t:e,P=x===!0?1:-1;for(let R=1;R<=n;R++)f.push(0,g*P,0),u.push(0,P,0),d.push(.5,.5),p++;const F=p;for(let R=0;R<=n;R++){const N=R/n*l+o,B=Math.cos(N),X=Math.sin(N);_.x=D*X,_.y=g*P,_.z=D*B,f.push(_.x,_.y,_.z),u.push(0,P,0),S.x=B*.5+.5,S.y=X*.5*P+.5,d.push(S.x,S.y),p++}for(let R=0;R<n;R++){const C=M+R,N=F+R;x===!0?c.push(N,N+1,C):c.push(N+1,N,C),w+=3}h.addGroup(m,w,x===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sa(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vo extends ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],r=[];o(n),h(i),c(),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(s.slice(),3)),this.setAttribute("uv",new Jt(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const T=new k,x=new k,M=new k;for(let S=0;S<e.length;S+=3)d(e[S+0],T),d(e[S+1],x),d(e[S+2],M),l(T,x,M,y)}function l(y,T,x,M){const S=M+1,_=[];for(let w=0;w<=S;w++){_[w]=[];const D=y.clone().lerp(x,w/S),P=T.clone().lerp(x,w/S),F=S-w;for(let R=0;R<=F;R++)R===0&&w===S?_[w][R]=D:_[w][R]=D.clone().lerp(P,R/F)}for(let w=0;w<S;w++)for(let D=0;D<2*(S-w)-1;D++){const P=Math.floor(D/2);D%2===0?(u(_[w][P+1]),u(_[w+1][P]),u(_[w][P])):(u(_[w][P+1]),u(_[w+1][P+1]),u(_[w+1][P]))}}function h(y){const T=new k;for(let x=0;x<s.length;x+=3)T.x=s[x+0],T.y=s[x+1],T.z=s[x+2],T.normalize().multiplyScalar(y),s[x+0]=T.x,s[x+1]=T.y,s[x+2]=T.z}function c(){const y=new k;for(let T=0;T<s.length;T+=3){y.x=s[T+0],y.y=s[T+1],y.z=s[T+2];const x=g(y)/2/Math.PI+.5,M=m(y)/Math.PI+.5;r.push(x,1-M)}p(),f()}function f(){for(let y=0;y<r.length;y+=6){const T=r[y+0],x=r[y+2],M=r[y+4],S=Math.max(T,x,M),_=Math.min(T,x,M);S>.9&&_<.1&&(T<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),M<.2&&(r[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function d(y,T){const x=y*3;T.x=t[x+0],T.y=t[x+1],T.z=t[x+2]}function p(){const y=new k,T=new k,x=new k,M=new k,S=new Rt,_=new Rt,w=new Rt;for(let D=0,P=0;D<s.length;D+=9,P+=6){y.set(s[D+0],s[D+1],s[D+2]),T.set(s[D+3],s[D+4],s[D+5]),x.set(s[D+6],s[D+7],s[D+8]),S.set(r[P+0],r[P+1]),_.set(r[P+2],r[P+3]),w.set(r[P+4],r[P+5]),M.copy(y).add(T).add(x).divideScalar(3);const F=g(M);v(S,P+0,y,F),v(_,P+2,T,F),v(w,P+4,x,F)}}function v(y,T,x,M){M<0&&y.x===1&&(r[T]=y.x-1),x.x===0&&x.z===0&&(r[T]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vo(t.vertices,t.indices,t.radius,t.detail)}}class Nf{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){It("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let o=0,l=s-1,h;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),h=i[n]-r,h<0)o=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===r)return n/(s-1);const c=i[n],u=i[n+1]-c,d=(r-c)/u;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const r=this.getPoint(n),o=this.getPoint(s),l=e||(r.isVector2?new Rt:new k);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new k,n=[],s=[],r=[],o=new k,l=new Zt;for(let d=0;d<=t;d++){const p=d/t;n[d]=this.getTangentAt(p,new k)}s[0]=new k,r[0]=new k;let h=Number.MAX_VALUE;const c=Math.abs(n[0].x),f=Math.abs(n[0].y),u=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),r[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(zt(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}r[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(zt(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),r[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}function xo(){let a=0,t=0,e=0,i=0;function n(s,r,o,l){a=s,t=o,e=-3*s+3*r-2*o-l,i=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,h){n(r,o,h*(o-s),h*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,h,c,f){let u=(r-s)/h-(o-s)/(h+c)+(o-r)/c,d=(o-r)/c-(l-r)/(c+f)+(l-o)/f;u*=c,d*=c,n(r,o,u,d)},calc:function(s){const r=s*s,o=r*s;return a+t*s+e*r+i*o}}}const Dl=new k,Il=new k,Fa=new xo,Oa=new xo,ka=new xo;class y_ extends Nf{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new k){const i=e,n=this.points,s=n.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,c;this.closed||o>0?h=n[(o-1)%s]:(Il.subVectors(n[0],n[1]).add(n[0]),h=Il);const f=n[o%s],u=n[(o+1)%s];if(this.closed||o+2<s?c=n[(o+2)%s]:(Dl.subVectors(n[s-1],n[s-2]).add(n[s-1]),c=Dl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(h.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(c),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Fa.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,p,v,g),Oa.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,p,v,g),ka.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,p,v,g)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),Oa.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),ka.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return i.set(Fa.calc(l),Oa.calc(l),ka.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new k().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class yo extends vo{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yo(t.radius,t.detail)}}class Mo extends ce{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=zt(n,0,Math.PI*2);const s=[],r=[],o=[],l=[],h=[],c=1/e,f=new k,u=new Rt,d=new k,p=new k,v=new k;let g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){const T=i+y*c*n,x=Math.sin(T),M=Math.cos(T);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*x,f.y=t[S].y,f.z=t[S].x*M,r.push(f.x,f.y,f.z),u.x=y/e,u.y=S/(t.length-1),o.push(u.x,u.y);const _=l[3*S+0]*x,w=l[3*S+1],D=l[3*S+0]*M;h.push(_,w,D)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){const x=T+y*t.length,M=x,S=x+t.length,_=x+t.length+1,w=x+1;s.push(M,S,w),s.push(_,w,S)}this.setIndex(s),this.setAttribute("position",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.points,t.segments,t.phiStart,t.phiLength)}}class li extends ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,f=t/o,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<c;m++){const y=m*u-r;for(let T=0;T<h;T++){const x=T*f-s;p.push(x,-y,0),v.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const T=y+h*m,x=y+h*(m+1),M=y+1+h*(m+1),S=y+1+h*m;d.push(T,x,S),d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.width,t.height,t.widthSegments,t.heightSegments)}}class fc extends ce{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let h=0;const c=[],f=new k,u=new k,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const y=[],T=m/i,x=r+T*o,M=t*Math.cos(x),S=Math.sqrt(t*t-M*M);let _=0;m===0&&r===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const D=w/e,P=n+D*s;f.x=-S*Math.cos(P),f.y=M,f.z=S*Math.sin(P),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(D+_,1-T),y.push(h++)}c.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){const T=c[m][y+1],x=c[m][y],M=c[m+1][y],S=c[m+1][y+1];(m!==0||r>0)&&d.push(T,x,S),(m!==i-1||l<Math.PI)&&d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function a0(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];if(Nl(n))n.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Nl(n[0])){const s=[];for(let r=0,o=n.length;r<o;r++)s[r]=n[r].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ve(a){const t={};for(let e=0;e<a.length;e++){const i=a0(a[e]);for(const n in i)t[n]=i[n]}return t}function Nl(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function Uf(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function pc(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Ff={clone:a0,merge:Ve};var Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qe extends o0{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=a0(t.uniforms),this.uniformsGroups=Uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(n.value);break;case"v2":this.uniforms[i].value=new Rt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new k().fromArray(n.value);break;case"v4":this.uniforms[i].value=new he().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Nt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Zt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Bf extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class M_ extends o0{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class an extends o0{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=to,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class So extends o0{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zf extends o0{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class mc extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Gf extends mc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ba=new Zt,Ul=new k,Fl=new k;class Hf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=Je,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new k0,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ul),Fl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ba,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,r=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,h=n?n.y/s.y:0;t.coordinateSystem===F0||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const us=new k,fs=new Ln,Mi=new k;class gc extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(us,fs,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(us,fs,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(us,fs,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(us,fs,Mi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}}const Qi=new k,Ol=new Rt,kl=new Rt;class gi extends gc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=O0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(L0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return O0*2*Math.atan(Math.tan(L0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Ol,kl),e.subVectors(kl,Ol)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(L0*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/h,n*=r.width/l,i*=r.height/h}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class _c extends gc{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,r=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vf extends Hf{constructor(){super(new _c(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wf extends mc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Vf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Cn extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Vn=-90,Wn=1;class wo extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new gi(Vn,Wn,t,e);n.layers=this.layers,this.add(n);const s=new gi(Vn,Wn,t,e);s.layers=this.layers,this.add(s);const r=new gi(Vn,Wn,t,e);r.layers=this.layers,this.add(r);const o=new gi(Vn,Wn,t,e);o.layers=this.layers,this.add(o);const l=new gi(Vn,Wn,t,e);l.layers=this.layers,this.add(l);const h=new gi(Vn,Wn,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,l]=e;for(const h of e)this.remove(h);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===F0)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,h,c]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Xf extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Bl=new Zt;class qf{constructor(t,e,i=0,n=1/0){this.ray=new lc(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bl),this}intersectObject(t,e=!0,i=[]){return Gr(t,this,i,e),i.sort(zl),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)Gr(t[n],this,i,e);return i.sort(zl),i}}function zl(a,t){return a.distance-t.distance}function Gr(a,t,e,i){let n=!0;if(a.layers.test(t.layers)&&a.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const s=a.children;for(let r=0,o=s.length;r<o;r++)Gr(s[r],t,e,!0)}}const Bi=$f();function $f(){const a=new ArrayBuffer(4),t=new Float32Array(a),e=new Uint32Array(a),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){const h=l-127;h<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,n[l]=-h-1,n[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,n[l]=13,n[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,s[l]=h|c}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:r,offsetTable:o}}function Yf(a){Math.abs(a)>65504&&It("DataUtils.toHalfFloat(): Value out of range."),a=zt(a,-65504,65504),Bi.floatView[0]=a;const t=Bi.uint32View[0],e=t>>23&511;return Bi.baseTable[e]+((t&8388607)>>Bi.shiftTable[e])}function Kf(a){const t=a>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[t]+(a&1023)]+Bi.exponentTable[t],Bi.floatView[0]}class S_{static toHalfFloat(t){return Yf(t)}static fromHalfFloat(t){return Kf(t)}}function Gl(a,t,e,i){const n=Zf(i);switch(e){case Qh:return a*t;case ao:return a*t/n.components*n.byteLength;case ro:return a*t/n.components*n.byteLength;case An:return a*t*2/n.components*n.byteLength;case oo:return a*t*2/n.components*n.byteLength;case jh:return a*t*3/n.components*n.byteLength;case Ti:return a*t*4/n.components*n.byteLength;case lo:return a*t*4/n.components*n.byteLength;case As:case Rs:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Cs:case Ps:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case ur:case pr:return Math.max(a,16)*Math.max(t,8)/4;case dr:case fr:return Math.max(a,8)*Math.max(t,8)/2;case mr:case gr:case vr:case xr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case _r:case Bs:case yr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Mr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Sr:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case wr:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case br:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Er:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Tr:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Ar:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Rr:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Cr:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Pr:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Lr:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Dr:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Ir:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case Nr:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Ur:case Fr:case Or:return Math.ceil(a/4)*Math.ceil(t/4)*16;case kr:case Br:return Math.ceil(a/4)*Math.ceil(t/4)*8;case zs:case zr:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zf(a){switch(a){case Je:case Yh:return{byteLength:1,components:1};case U0:case Kh:case Ci:return{byteLength:2,components:1};case no:case so:return{byteLength:2,components:4};case Ri:case io:case ai:return{byteLength:4,components:1};case Zh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jr}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jr);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vc(){let a=null,t=!1,e=null,i=null;function n(s,r){i=a.requestAnimationFrame(n),e(s,r)}return{start:function(){t!==!0&&e!==null&&a!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function Jf(a){const t=new WeakMap;function e(l,h){const c=l.array,f=l.usage,u=c.byteLength,d=a.createBuffer();a.bindBuffer(h,d),a.bufferData(h,c,f),l.onUploadCallback();let p;if(c instanceof Float32Array)p=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=a.HALF_FLOAT;else if(c instanceof Uint16Array)p=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=a.SHORT;else if(c instanceof Uint32Array)p=a.UNSIGNED_INT;else if(c instanceof Int32Array)p=a.INT;else if(c instanceof Int8Array)p=a.BYTE;else if(c instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,h,c){const f=h.array,u=h.updateRanges;if(a.bindBuffer(c,l),u.length===0)a.bufferSubData(c,0,f);else{u.sort(n);let d=0;for(let p=1;p<u.length;p++){const v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){const g=u[p];a.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(l,h){return l.start-h.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=t.get(l);h&&(a.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:s,remove:r,update:o}}var Qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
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
#endif`,t1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,a1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d1=`#ifdef USE_IRIDESCENCE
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
#endif`,u1=`#ifdef USE_BUMPMAP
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,M1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,S1=`vec3 transformedNormal = objectNormal;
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
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A1="gl_FragColor = linearToOutputTexel( gl_FragColor );",R1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,N1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,V1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,W1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,K1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Z1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,J1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,t2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o2=`#if defined( USE_POINTS_UV )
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
#endif`,l2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d2=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f2=`#ifdef USE_MORPHTARGETS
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
#endif`,p2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,g2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y2=`#ifdef USE_NORMALMAP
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
#endif`,M2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,A2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,N2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,U2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,F2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,O2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k2=`#ifdef USE_SKINNING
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
#endif`,B2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z2=`#ifdef USE_SKINNING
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
#endif`,G2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X2=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,q2=`#ifdef USE_TRANSMISSION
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
#endif`,$2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,K2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Z2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const J2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q2=`uniform sampler2D t2D;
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
}`,j2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t5=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n5=`#include <common>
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
}`,s5=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,a5=`#define DISTANCE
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
}`,r5=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,o5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h5=`uniform float scale;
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
}`,c5=`uniform vec3 diffuse;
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
}`,d5=`#include <common>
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
}`,u5=`uniform vec3 diffuse;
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
}`,f5=`#define LAMBERT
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
}`,p5=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,m5=`#define MATCAP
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
}`,g5=`#define MATCAP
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
}`,_5=`#define NORMAL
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
}`,v5=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x5=`#define PHONG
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
}`,y5=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,M5=`#define STANDARD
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
}`,S5=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,w5=`#define TOON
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
}`,b5=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,E5=`uniform float size;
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
}`,T5=`uniform vec3 diffuse;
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
}`,A5=`#include <common>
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
}`,R5=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,C5=`uniform float rotation;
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
}`,P5=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Qf,alphahash_pars_fragment:jf,alphamap_fragment:t1,alphamap_pars_fragment:e1,alphatest_fragment:i1,alphatest_pars_fragment:n1,aomap_fragment:s1,aomap_pars_fragment:a1,batching_pars_vertex:r1,batching_vertex:o1,begin_vertex:l1,beginnormal_vertex:h1,bsdfs:c1,iridescence_fragment:d1,bumpmap_pars_fragment:u1,clipping_planes_fragment:f1,clipping_planes_pars_fragment:p1,clipping_planes_pars_vertex:m1,clipping_planes_vertex:g1,color_fragment:_1,color_pars_fragment:v1,color_pars_vertex:x1,color_vertex:y1,common:M1,defaultnormal_vertex:S1,displacementmap_pars_vertex:w1,displacementmap_vertex:b1,emissivemap_fragment:E1,emissivemap_pars_fragment:T1,colorspace_fragment:A1,colorspace_pars_fragment:R1,envmap_fragment:C1,envmap_common_pars_fragment:P1,envmap_pars_fragment:L1,envmap_pars_vertex:D1,envmap_physical_pars_fragment:V1,envmap_vertex:I1,fog_vertex:N1,fog_pars_vertex:U1,fog_fragment:F1,fog_pars_fragment:O1,gradientmap_pars_fragment:k1,lightmap_pars_fragment:B1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:G1,lights_pars_begin:H1,lights_toon_fragment:W1,lights_toon_pars_fragment:X1,lights_phong_fragment:q1,lights_phong_pars_fragment:$1,lights_physical_fragment:Y1,lights_physical_pars_fragment:K1,lights_fragment_begin:Z1,lights_fragment_maps:J1,lights_fragment_end:Q1,lightprobes_pars_fragment:j1,logdepthbuf_fragment:t2,logdepthbuf_pars_fragment:e2,logdepthbuf_pars_vertex:i2,logdepthbuf_vertex:n2,map_fragment:s2,map_pars_fragment:a2,map_particle_fragment:r2,map_particle_pars_fragment:o2,metalnessmap_fragment:l2,metalnessmap_pars_fragment:h2,morphinstance_vertex:c2,morphcolor_vertex:d2,morphnormal_vertex:u2,morphtarget_pars_vertex:f2,morphtarget_vertex:p2,normal_fragment_begin:m2,normal_fragment_maps:g2,normal_pars_fragment:_2,normal_pars_vertex:v2,normal_vertex:x2,normalmap_pars_fragment:y2,clearcoat_normal_fragment_begin:M2,clearcoat_normal_fragment_maps:S2,clearcoat_pars_fragment:w2,iridescence_pars_fragment:b2,opaque_fragment:E2,packing:T2,premultiplied_alpha_fragment:A2,project_vertex:R2,dithering_fragment:C2,dithering_pars_fragment:P2,roughnessmap_fragment:L2,roughnessmap_pars_fragment:D2,shadowmap_pars_fragment:I2,shadowmap_pars_vertex:N2,shadowmap_vertex:U2,shadowmask_pars_fragment:F2,skinbase_vertex:O2,skinning_pars_vertex:k2,skinning_vertex:B2,skinnormal_vertex:z2,specularmap_fragment:G2,specularmap_pars_fragment:H2,tonemapping_fragment:V2,tonemapping_pars_fragment:W2,transmission_fragment:X2,transmission_pars_fragment:q2,uv_pars_fragment:$2,uv_pars_vertex:Y2,uv_vertex:K2,worldpos_vertex:Z2,background_vert:J2,background_frag:Q2,backgroundCube_vert:j2,backgroundCube_frag:t5,cube_vert:e5,cube_frag:i5,depth_vert:n5,depth_frag:s5,distance_vert:a5,distance_frag:r5,equirect_vert:o5,equirect_frag:l5,linedashed_vert:h5,linedashed_frag:c5,meshbasic_vert:d5,meshbasic_frag:u5,meshlambert_vert:f5,meshlambert_frag:p5,meshmatcap_vert:m5,meshmatcap_frag:g5,meshnormal_vert:_5,meshnormal_frag:v5,meshphong_vert:x5,meshphong_frag:y5,meshphysical_vert:M5,meshphysical_frag:S5,meshtoon_vert:w5,meshtoon_frag:b5,points_vert:E5,points_frag:T5,shadow_vert:A5,shadow_frag:R5,sprite_vert:C5,sprite_frag:P5};class bo extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new hc(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new l0(5,5,5),s=new qe({name:"CubemapFromEquirect",uniforms:a0(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:t0});s.uniforms.tEquirect.value=e;const r=new Se(n,s),o=e.minFilter;return e.minFilter===Tn&&(e.minFilter=Ue),new wo(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}}class xc{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wo(1,10,null),this._boxMesh=new Se(new l0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===rn||t.mapping===En?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hl(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ys(a,t,e){return new bo(a,{minFilter:Tn,generateMipmaps:t,type:Ci,colorSpace:Hs,depthBuffer:e})}function h0(a,t,e){return new qe({name:a,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:Xe,blending:t0,depthTest:!1,depthWrite:!1})}function Hl(a){return h0(a+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vl(a){return h0(a+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const L5=256,Wl=256,D5=512;class I5{constructor(t){this._cubeMapGenerator=new xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,r=Math.min(Math.max(qs(6/s),16),L5),o=Math.min(2*r,Wl),l=2/o,h=2/r,c=Math.max(Math.sqrt(Math.max(s*s-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Ys(r,!1,!1),i.texture.minFilter=Ue);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=N5());const u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,n=t.mapping===rn||t.mapping===En?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(qs(n),Wl),D5);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ys(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function N5(){return h0("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const gt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Ei={basic:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ve([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ve([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ve([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ve([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ve([gt.points,gt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ve([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ve([gt.common,gt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ve([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ve([gt.sprite,gt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:Ve([gt.common,gt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:Ve([gt.lights,gt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Ei.physical={uniforms:Ve([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const ps={r:0,b:0,g:0},U5=new Zt,yc=new Nt;yc.set(-1,0,0,0,1,0,0,0,1);function F5(a,t,e,i,n,s){const r=new Ot(0);let o=n===!0?0:1,l,h,c=null,f=0,u=null,d=new WeakMap,p=null;function v(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){const _=S.mapping;(_===rn||_===En||_===Es||_===Ts)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(M):S=t.get(S)}return S}function g(M){const S=M.background;let _=d.get(M);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(M,_));const w=M.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==w){const D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new I5(a)),_.renderTarget=p.fromTexture(S,w,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function m(M){let S=!1;const _=v(M);_===null?T(r,o):_&&_.isColor&&(T(_,1),S=!0);const w=a.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(a.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function y(M,S){const _=v(S);_&&_.isCubeTexture?(h===void 0&&(h=new Se(new l0(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:a0(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U5.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(yc),h.material.toneMapped=Kt.getTransfer(_.colorSpace)!==ae,(c!==_||f!==_.version||u!==a.toneMapping)&&(h.material.needsUpdate=!0,c=_,f=_.version,u=a.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Se(new li(2,2),new qe({name:"BackgroundMaterial",uniforms:a0(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(_.colorSpace)!==ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||f!==_.version||u!==a.toneMapping)&&(l.material.needsUpdate=!0,c=_,f=_.version,u=a.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function T(M,S){M.getRGB(ps,pc(a)),e.buffers.color.setClear(ps.r,ps.g,ps.b,S,s)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(M,S=1){r.set(M),o=S,T(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,T(r,o)},render:m,addToRenderList:y,dispose:x}}function O5(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,r=!1;function o(F,R,C,N,B){let X=!1;const H=f(F,N,C,R);s!==H&&(s=H,h(s.object)),X=d(F,N,C,B),X&&p(F,N,C,B),B!==null&&t.update(B,a.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,x(F,R,C,N),B!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return a.createVertexArray()}function h(F){return a.bindVertexArray(F)}function c(F){return a.deleteVertexArray(F)}function f(F,R,C,N){const B=N.wireframe===!0;let X=i[R.id];X===void 0&&(X={},i[R.id]=X);const H=F.isInstancedMesh===!0?F.id:0;let Q=X[H];Q===void 0&&(Q={},X[H]=Q);let W=Q[C.id];W===void 0&&(W={},Q[C.id]=W);let Z=W[B];return Z===void 0&&(Z=u(l()),W[B]=Z),Z}function u(F){const R=[],C=[],N=[];for(let B=0;B<e;B++)R[B]=0,C[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:N,object:F,attributes:{},index:null}}function d(F,R,C,N){const B=s.attributes,X=R.attributes;let H=0;const Q=C.getAttributes();for(const W in Q)if(Q[W].location>=0){const nt=B[W];let mt=X[W];if(mt===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(mt=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(mt=F.instanceColor)),nt===void 0||nt.attribute!==mt||mt&&nt.data!==mt.data)return!0;H++}return s.attributesNum!==H||s.index!==N}function p(F,R,C,N){const B={},X=R.attributes;let H=0;const Q=C.getAttributes();for(const W in Q)if(Q[W].location>=0){let nt=X[W];nt===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(nt=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(nt=F.instanceColor));const mt={};mt.attribute=nt,nt&&nt.data&&(mt.data=nt.data),B[W]=mt,H++}s.attributes=B,s.attributesNum=H,s.index=N}function v(){const F=s.newAttributes;for(let R=0,C=F.length;R<C;R++)F[R]=0}function g(F){m(F,0)}function m(F,R){const C=s.newAttributes,N=s.enabledAttributes,B=s.attributeDivisors;C[F]=1,N[F]===0&&(a.enableVertexAttribArray(F),N[F]=1),B[F]!==R&&(a.vertexAttribDivisor(F,R),B[F]=R)}function y(){const F=s.newAttributes,R=s.enabledAttributes;for(let C=0,N=R.length;C<N;C++)R[C]!==F[C]&&(a.disableVertexAttribArray(C),R[C]=0)}function T(F,R,C,N,B,X,H){H===!0?a.vertexAttribIPointer(F,R,C,B,X):a.vertexAttribPointer(F,R,C,N,B,X)}function x(F,R,C,N){v();const B=N.attributes,X=C.getAttributes(),H=R.defaultAttributeValues;for(const Q in X){const W=X[Q];if(W.location>=0){let Z=B[Q];if(Z===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor)),Z!==void 0){const nt=Z.normalized,mt=Z.itemSize,Ut=t.get(Z);if(Ut===void 0)continue;const Y=Ut.buffer,_t=Ut.type,Mt=Ut.bytesPerElement,At=_t===a.INT||_t===a.UNSIGNED_INT||Z.gpuType===io;if(Z.isInterleavedBufferAttribute){const vt=Z.data,kt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,xe=Z.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ct=0;Ct<W.locationSize;Ct++)m(W.location+Ct,vt.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ct=0;Ct<W.locationSize;Ct++)g(W.location+Ct);a.bindBuffer(a.ARRAY_BUFFER,Y);for(let Ct=0;Ct<W.locationSize;Ct++)T(W.location+Ct,mt/W.locationSize,_t,nt,kt*Mt,(xe+mt/W.locationSize*Ct)*Mt,At)}else{if(Z.isInstancedBufferAttribute){for(let vt=0;vt<W.locationSize;vt++)m(W.location+vt,Z.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let vt=0;vt<W.locationSize;vt++)g(W.location+vt);a.bindBuffer(a.ARRAY_BUFFER,Y);for(let vt=0;vt<W.locationSize;vt++)T(W.location+vt,mt/W.locationSize,_t,nt,mt*Mt,mt/W.locationSize*vt*Mt,At)}}else if(H!==void 0){const nt=H[Q];if(nt!==void 0)switch(nt.length){case 2:a.vertexAttrib2fv(W.location,nt);break;case 3:a.vertexAttrib3fv(W.location,nt);break;case 4:a.vertexAttrib4fv(W.location,nt);break;default:a.vertexAttrib1fv(W.location,nt)}}}}y()}function M(){D();for(const F in i){const R=i[F];for(const C in R){const N=R[C];for(const B in N){const X=N[B];for(const H in X)c(X[H].object),delete X[H];delete N[B]}}delete i[F]}}function S(F){if(i[F.id]===void 0)return;const R=i[F.id];for(const C in R){const N=R[C];for(const B in N){const X=N[B];for(const H in X)c(X[H].object),delete X[H];delete N[B]}}delete i[F.id]}function _(F){for(const R in i){const C=i[R];for(const N in C){const B=C[N];if(B[F.id]===void 0)continue;const X=B[F.id];for(const H in X)c(X[H].object),delete X[H];delete B[F.id]}}}function w(F){for(const R in i){const C=i[R],N=F.isInstancedMesh===!0?F.id:0,B=C[N];if(B!==void 0){for(const X in B){const H=B[X];for(const Q in H)c(H[Q].object),delete H[Q];delete B[X]}delete C[N],Object.keys(C).length===0&&delete i[R]}}}function D(){P(),r=!0,s!==n&&(s=n,h(s.object))}function P(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function k5(a,t,e){let i;function n(l){i=l}function s(l,h){a.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,c){c!==0&&(a.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function B5(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(_){return!(_!==Ti&&i.convert(_)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Je&&_!==ai&&!w&&i.convert(_)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(It("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),p=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),g=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),m=a.getParameter(a.MAX_VERTEX_ATTRIBS),y=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),T=a.getParameter(a.MAX_VARYING_VECTORS),x=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),M=a.getParameter(a.MAX_SAMPLES),S=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:x,maxSamples:M,samples:S}}function z5(a){const t=this;let e=null,i=0,n=!1,s=!1;const r=new ji,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=a.get(f);if(!n||p===null||p.length===0||s&&!g)s?c(null):h();else{const y=s?0:i,T=y*4;let x=m.clippingState||null;l.value=x,x=c(p,u,T,d);for(let M=0;M!==T;++M)x[M]=e[M];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(f,u,d,p){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=d+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,x=d;T!==v;++T,x+=4)r.copy(f[T]).applyMatrix4(y,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}const Xl=256,G5=3,H5=20,Mc=256,Sc=16,V5=3,W5=new k,X5=new Ot;class Ks{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){const{size:r=256,position:o=W5}=s,l=this._renderer;this._setSize(r);const h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(X5));const g=new wo(i,n,c);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xl,qs(t))}_fromTexture(t,e){t.mapping===rn||t.mapping===En?this._setSize(t.image.length===0?Xl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Ys(t,!1,!1),i=Math.log2(t)-G5;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ys(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q5(),this._integrationMaterial=$5());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Sc);for(let r=0;r<=i;r++){const o=Ks.lodToRoughness(r,i);if(r>i-V5)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Mc*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Y5());const i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}}function q5(){return h0("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $5(){return h0("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Y5(){return h0("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H5}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function K5(a){let t=new WeakMap,e=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?r(u):s(u)}function s(u){if(u&&u.isTexture){const d=u.mapping;if(d===Es||d===Ts)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new bo(p.height);return v.fromEquirectangularTexture(a,u),t.set(u,v),u.addEventListener("dispose",h),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,p=d===Es||d===Ts,v=d===rn||d===En;if(p||v){let g=e.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Ks(a)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const y=u.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Ks(a)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",c),g.texture):null}}}return u}function o(u,d){return d===Es?u.mapping=rn:d===Ts&&(u.mapping=En),u}function l(u){let d=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function h(u){const d=u.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(u){const d=u.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function Z5(a){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=a.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Hi("WebGLRenderer: "+i+" extension not supported."),n}}}function J5(a,t,e,i){const n={},s=new WeakMap,r=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],r.unregister(p);const v=s.get(p);v&&(t.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function c(p){const v=p.attributes;for(const g in v)t.update(v[g],a.ARRAY_BUFFER)}function f(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const y=v!==null?v.count:g.count-1,T=g.count>=65535?oc:rc,x=new T(Math.ceil(y/3)*6,1),M=x.array;if(v!==null){const _=v.array;m=v.version;for(let w=0,D=0;w<y;w+=3){const P=_[w+0],F=_[w+1],R=_[w+2];M[D++]=P,M[D++]=F,M[D++]=F,M[D++]=R,M[D++]=R,M[D++]=P}}else{m=g.version;for(let _=0,w=0;_<y;_+=3){const D=_+0,P=_+1,F=_+2;M[w++]=D,M[w++]=P,M[w++]=P,M[w++]=F,M[w++]=F,M[w++]=D}}x.version=m;const S=s.get(p);S&&t.remove(S),s.set(p,x)}function u(p){const v=s.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&f(p)}else f(p);return s.get(p)}function d(){for(const p in n){const v=n[p].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:u,dispose:d}}function Q5(a,t,e){let i;function n(f){i=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function l(f,u){a.drawElements(i,u,s,f*r),e.update(u,i,1)}function h(f,u,d){d!==0&&(a.drawElementsInstanced(i,u,s,f*r,d),e.update(u,i,d))}function c(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function j5(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:te("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function t3(a,t,e){const i=new WeakMap,n=new he;function s(r,o,l){const h=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0;let u=i.get(o);if(u===void 0||u.count!==f){let D=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let x=o.attributes.position.count*T,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const S=new Float32Array(x*M*4*f),_=new po(S,x,M,f);_.type=ai,_.needsUpdate=!0;const w=T*4;for(let P=0;P<f;P++){const F=g[P],R=m[P],C=y[P],N=x*M*4*P;for(let B=0;B<F.count;B++){const X=B*w;d===!0&&(n.fromBufferAttribute(F,B),S[N+X+0]=n.x,S[N+X+1]=n.y,S[N+X+2]=n.z,S[N+X+3]=0),p===!0&&(n.fromBufferAttribute(R,B),S[N+X+4]=n.x,S[N+X+5]=n.y,S[N+X+6]=n.z,S[N+X+7]=0),v===!0&&(n.fromBufferAttribute(C,B),S[N+X+8]=n.x,S[N+X+9]=n.y,S[N+X+10]=n.z,S[N+X+11]=C.itemSize===4?n.w:1)}}u={count:f,texture:_,size:new Rt(x,M)},i.set(o,u),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let d=0;for(let v=0;v<h.length;v++)d+=h[v];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(a,"morphTargetBaseInfluence",p),l.getUniforms().setValue(a,"morphTargetInfluences",h)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function e3(a,t,e,i,n){let s=new WeakMap;function r(h){const c=n.render.frame,f=h.geometry,u=t.get(h,f);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(e.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,a.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){const d=h.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function l(h){const c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const i3={[Gh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[eo]:"ACES_FILMIC_TONE_MAPPING",[Xh]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};function n3(a,t,e,i,n,s){const r=new Ai(t,e,{type:a,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,h=null;const c=new ce;c.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Jt([0,2,0,0,2,0],2));const f=new Bf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Se(c,f),d=new _c(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,y=null,T=[],x=!1,M=performance.now();this.setSize=function(S,_){r.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let w=0;w<T.length;w++){const D=T[w];D.setSize&&D.setSize(S,_)}},this.setEffects=function(S){T=S,x=T.length>0&&T[0].isRenderPass===!0;const _=r.width,w=r.height;T.length>0&&o===null&&(o=new Ai(_,w,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(_,w,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));const D=n===!0&&T.some(P=>P.needsDepthTexture===!0);D!==(r.depthTexture!==null)&&(D===!0&&h===null&&(h=new s0(_,w),s===!0&&(h.format=Oi,h.type=n0)),r.dispose(),r.depthTexture=D?h:null,r.resolveDepthBuffer=D,r.storeMultisampledDepthBuffer=D);for(let P=0;P<T.length;P++){const F=T[P];F.setSize&&F.setSize(_,w),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(h)}},this.begin=function(S,_){if(g||S.toneMapping===Wi&&T.length===0)return!1;if(y=_,_!==null){const w=_.width,D=_.height;(r.width!==w||r.height!==D)&&this.setSize(w,D)}return x===!1&&S.setRenderTarget(r),m=S.toneMapping,S.toneMapping=Wi,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=m,g=!0;const _=performance.now(),w=(_-M)/1e3;M=_;let D=r,P=o;for(let F=0;F<T.length;F++){const R=T[F];R.enabled!==!1&&(R.render(S,P,D,w),R.needsSwap!==!1&&(D=P,P=P===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,f.defines={},Kt.getTransfer(p)===ae&&(f.defines.SRGB_TRANSFER="");const F=i3[v];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(y),S.render(u,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),f.dispose()}}const wc=new Te,bc=new s0(1,1),Ec=new cc(1),Tc=new po,Ac=new pf,Rc=new hc,ql=[],$l=[],Yl=new Float32Array(16),Kl=new Float32Array(9),Zl=new Float32Array(4);function c0(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=ql[n];if(s===void 0&&(s=new Float32Array(n),ql[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function Ae(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function Re(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function aa(a,t){let e=$l[t];e===void 0&&(e=new Int32Array(t),$l[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function s3(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function a3(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;a.uniform2fv(this.addr,t),Re(e,t)}}function r3(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;a.uniform3fv(this.addr,t),Re(e,t)}}function o3(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;a.uniform4fv(this.addr,t),Re(e,t)}}function l3(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Zl.set(i),a.uniformMatrix2fv(this.addr,!1,Zl),Re(e,i)}}function h3(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Kl.set(i),a.uniformMatrix3fv(this.addr,!1,Kl),Re(e,i)}}function c3(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Yl.set(i),a.uniformMatrix4fv(this.addr,!1,Yl),Re(e,i)}}function d3(a,t){const e=this.cache;t=Number(t),e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function u3(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;a.uniform2iv(this.addr,t),Re(e,t)}}function f3(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;a.uniform3iv(this.addr,t),Re(e,t)}}function p3(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;a.uniform4iv(this.addr,t),Re(e,t)}}function m3(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function g3(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;a.uniform2uiv(this.addr,t),Re(e,t)}}function _3(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;a.uniform3uiv(this.addr,t),Re(e,t)}}function v3(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;a.uniform4uiv(this.addr,t),Re(e,t)}}function ra(a){return a.version===0&&(a.compareFunction=ic,a.needsUpdate=!0),a}function x3(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?s=ra(bc):s=wc,e.setTexture2D(t||s,n)}function y3(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ac,n)}function M3(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_CUBE_SHADOW?s=ra(Ec):s=Rc,e.setTextureCube(t||s,n)}function S3(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Tc,n)}function w3(a){switch(a){case 5126:return s3;case 35664:return a3;case 35665:return r3;case 35666:return o3;case 35674:return l3;case 35675:return h3;case 35676:return c3;case 5124:case 35670:return d3;case 35667:case 35671:return u3;case 35668:case 35672:return f3;case 35669:case 35673:return p3;case 5125:return m3;case 36294:return g3;case 36295:return _3;case 36296:return v3;case 35678:case 36198:case 36298:case 36306:case 35682:return x3;case 35679:case 36299:case 36307:return y3;case 35680:case 36300:case 36308:case 36293:return M3;case 36289:case 36303:case 36311:case 36292:return S3}}function b3(a,t){a.uniform1fv(this.addr,t)}function E3(a,t){const e=c0(t,this.size,2);a.uniform2fv(this.addr,e)}function T3(a,t){const e=c0(t,this.size,3);a.uniform3fv(this.addr,e)}function A3(a,t){const e=c0(t,this.size,4);a.uniform4fv(this.addr,e)}function R3(a,t){const e=c0(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function C3(a,t){const e=c0(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function P3(a,t){const e=c0(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function L3(a,t){a.uniform1iv(this.addr,t)}function D3(a,t){a.uniform2iv(this.addr,t)}function I3(a,t){a.uniform3iv(this.addr,t)}function N3(a,t){a.uniform4iv(this.addr,t)}function U3(a,t){a.uniform1uiv(this.addr,t)}function F3(a,t){a.uniform2uiv(this.addr,t)}function O3(a,t){a.uniform3uiv(this.addr,t)}function k3(a,t){a.uniform4uiv(this.addr,t)}function B3(a,t,e){const i=this.cache,n=t.length,s=aa(e,n);Ae(i,s)||(a.uniform1iv(this.addr,s),Re(i,s));let r;this.type===a.SAMPLER_2D_SHADOW?r=ra(bc):r=wc;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,s[o])}function z3(a,t,e){const i=this.cache,n=t.length,s=aa(e,n);Ae(i,s)||(a.uniform1iv(this.addr,s),Re(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Ac,s[r])}function G3(a,t,e){const i=this.cache,n=t.length,s=aa(e,n);Ae(i,s)||(a.uniform1iv(this.addr,s),Re(i,s));let r;this.type===a.SAMPLER_CUBE_SHADOW?r=ra(Ec):r=Rc;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||r,s[o])}function H3(a,t,e){const i=this.cache,n=t.length,s=aa(e,n);Ae(i,s)||(a.uniform1iv(this.addr,s),Re(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Tc,s[r])}function V3(a){switch(a){case 5126:return b3;case 35664:return E3;case 35665:return T3;case 35666:return A3;case 35674:return R3;case 35675:return C3;case 35676:return P3;case 5124:case 35670:return L3;case 35667:case 35671:return D3;case 35668:case 35672:return I3;case 35669:case 35673:return N3;case 5125:return U3;case 36294:return F3;case 36295:return O3;case 36296:return k3;case 35678:case 36198:case 36298:case 36306:case 35682:return B3;case 35679:case 36299:case 36307:return z3;case 35680:case 36300:case 36308:case 36293:return G3;case 36289:case 36303:case 36311:case 36292:return H3}}class W3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=w3(e.type)}}class X3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V3(e.type)}}class q3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const za=/(\w+)(\])?(\[|\.)?/g;function Jl(a,t){a.seq.push(t),a.map[t.id]=t}function $3(a,t,e){const i=a.name,n=i.length;for(za.lastIndex=0;;){const s=za.exec(i),r=za.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===n){Jl(e,h===void 0?new W3(o,a,t):new X3(o,a,t));break}else{let f=e.map[o];f===void 0&&(f=new q3(o),Jl(e,f)),e=f}}}class Ls{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);$3(o,l,this)}const n=[],s=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):s.push(r);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Ql(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const Y3=37297;let K3=0;function Z3(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const jl=new Nt;function J3(a){Kt._getMatrix(jl,Kt.workingColorSpace,a);const t=`mat3( ${jl.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(a)){case Vs:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function th(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Z3(a.getShaderSource(t),o)}else return s}function Q3(a,t){const e=J3(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const j3={[Gh]:"Linear",[Hh]:"Reinhard",[Vh]:"Cineon",[eo]:"ACESFilmic",[Xh]:"AgX",[qh]:"Neutral",[Wh]:"Custom"};function tp(a,t){const e=j3[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ms=new k;function ep(){Kt.getLuminanceCoefficients(ms);const a=ms.x.toFixed(4),t=ms.y.toFixed(4),e=ms.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ip(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(A0).join(`
`)}function np(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sp(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function A0(a){return a!==""}function eh(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ih(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ap=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hr(a){return a.replace(ap,rp)}function rp(a,t){const e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hr(e)}const op=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(a){return a.replace(op,lp)}function lp(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function sh(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const hp={[C0]:"SHADOWMAP_TYPE_PCF",[T0]:"SHADOWMAP_TYPE_VSM"};function cp(a){return hp[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dp={[En]:"ENVMAP_MODE_REFRACTION"};function up(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":dp[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const fp={[to]:"ENVMAP_BLENDING_MULTIPLY",[Lu]:"ENVMAP_BLENDING_MIX",[Du]:"ENVMAP_BLENDING_ADD"};function pp(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":fp[a.combine]||"ENVMAP_BLENDING_NONE"}function mp(a,t,e,i){const n=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=cp(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=up(e),f=pp(e),u=ip(e),d=np(s),p=n.createProgram();let v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(A0).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(A0).join(`
`),g.length>0&&(g+=`
`)):(v=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(A0).join(`
`),g=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Wi?tp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Q3("linearToOutputTexel",e.outputColorSpace),ep(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(A0).join(`
`)),r=Hr(r),r=eh(r,e),r=ih(r,e),o=Hr(o),o=eh(o,e),o=ih(o,e),r=nh(r),o=nh(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=m+v+r,T=m+g+o,x=Ql(n,n.VERTEX_SHADER,y),M=Ql(n,n.FRAGMENT_SHADER,T);n.attachShader(p,x),n.attachShader(p,M),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(P){if(a.debug.checkShaderErrors){const F=n.getProgramInfoLog(p)||"",R=n.getShaderInfoLog(x)||"",C=n.getShaderInfoLog(M)||"",N=F.trim(),B=R.trim(),X=C.trim();let H=!0,Q=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(H=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,p,x,M);else{const W=th(n,x,"vertex"),Z=th(n,M,"fragment");te("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+W+`
`+Z)}else N!==""?It("WebGLProgram: Program Info Log:",N):(B===""||X==="")&&(Q=!1);Q&&(P.diagnostics={runnable:H,programLog:N,vertexShader:{log:B,prefix:v},fragmentShader:{log:X,prefix:g}})}n.deleteShader(x),n.deleteShader(M),_=new Ls(n,p),w=sp(n,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(p,Y3)),D},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K3++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=M,this}let gp=0;class _p{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new vp(t),e.set(t,i)),i}}class vp{constructor(t){this.id=gp++,this.code=t,this.usedTimes=0}}function xp(a){return a===An||a===Bs||a===zs}function yp(a,t,e,i,n,s){const r=new mo,o=new _p,l=new Set,h=[],c=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,D,P,F,R){const C=P.fog,N=F.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||B,X),Q=u[_.type];let W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&It("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nt=Z!==void 0?Z.length:0;let mt=0;N.morphAttributes.position!==void 0&&(mt=1),N.morphAttributes.normal!==void 0&&(mt=2),N.morphAttributes.color!==void 0&&(mt=3);let Ut,Y,_t,Mt;if(Q){const pt=Ei[Q];Ut=pt.vertexShader,Y=pt.fragmentShader}else{Ut=_.vertexShader,Y=_.fragmentShader;const pt=o.getVertexShaderStage(_),Gt=o.getFragmentShaderStage(_);o.update(_,pt,Gt),_t=pt.id,Mt=Gt.id}const At=a.getRenderTarget(),vt=a.state.buffers.depth.getReversed(),kt=F.isInstancedMesh===!0,xe=F.isBatchedMesh===!0,Ct=!!_.map,ie=!!_.matcap,de=!!H,qt=de&&H.isPMREMTexture===!0,Ie=!!_.aoMap,ge=!!_.lightMap,je=!!_.bumpMap&&_.wireframe===!1,ue=!!_.normalMap,hi=!!_.displacementMap,Ne=!!_.emissiveMap,Ye=!!_.metalnessMap,ti=!!_.roughnessMap,ei=_.anisotropy>0,O=_.clearcoat>0,ii=_.diffuseRoughness>0,fe=_.dispersion>0,pe=_.retroreflectivity>0,ot=_.iridescence>0,we=_.sheen>0,Pt=_.transmission>0,Ft=ei&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,b=O&&!!_.clearcoatNormalMap,z=O&&!!_.clearcoatRoughnessMap,tt=ii&&!!_.diffuseRoughnessMap,j=ot&&!!_.iridescenceMap,at=ot&&!!_.iridescenceThicknessMap,lt=we&&!!_.sheenColorMap,K=we&&!!_.sheenRoughnessMap,J=!!_.specularMap,rt=!!_.specularColorMap,yt=!!_.specularIntensityMap,I=Pt&&!!_.transmissionMap,$=Pt&&!!_.thicknessMap,et=!!_.gradientMap,st=!!_.alphaMap,ut=_.alphaTest>0,ft=!!_.alphaHash,Lt=!!_.extensions;let it=Wi;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(it=a.toneMapping);const Bt=qt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Et={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Ut,fragmentShader:Y,defines:_.defines,customVertexShaderID:_t,customFragmentShaderID:Mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:xe,batchingColor:xe&&F._colorsTexture!==null,instancing:kt,instancingColor:kt&&F.instanceColor!==null,instancingMorph:kt&&F.morphTexture!==null,outputColorSpace:At===null?a.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ct,matcap:ie,envMap:de,envMapMode:de&&H.mapping,envMapPMREM:qt,envMapMaxLod:qt?Bt.length-1:null,envMapSize:qt?Bt[0].width:null,aoMap:Ie,lightMap:ge,bumpMap:je,normalMap:ue,displacementMap:hi,emissiveMap:Ne,normalMapObjectSpace:ue&&_.normalMapType===Uu,normalMapTangentSpace:ue&&_.normalMapType===Gs,packedNormalMap:ue&&_.normalMapType===Gs&&xp(_.normalMap.format),metalnessMap:Ye,roughnessMap:ti,anisotropy:ei,anisotropyMap:Ft,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:ii,diffuseRoughnessMap:tt,dispersion:fe,retroreflection:pe,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:at,sheen:we,sheenColorMap:lt,sheenRoughnessMap:K,specularMap:J,specularColorMap:rt,specularIntensityMap:yt,transmission:Pt,transmissionMap:I,thicknessMap:$,gradientMap:et,opaque:_.transparent===!1&&_.blending===P0&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:ft,combine:_.combine,mapUv:Ct&&d(_.map.channel),aoMapUv:Ie&&d(_.aoMap.channel),lightMapUv:ge&&d(_.lightMap.channel),bumpMapUv:je&&d(_.bumpMap.channel),normalMapUv:ue&&d(_.normalMap.channel),displacementMapUv:hi&&d(_.displacementMap.channel),emissiveMapUv:Ne&&d(_.emissiveMap.channel),metalnessMapUv:Ye&&d(_.metalnessMap.channel),roughnessMapUv:ti&&d(_.roughnessMap.channel),anisotropyMapUv:Ft&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(_.sheenRoughnessMap.channel),specularMapUv:J&&d(_.specularMap.channel),specularColorMapUv:rt&&d(_.specularColorMap.channel),specularIntensityMapUv:yt&&d(_.specularIntensityMap.channel),transmissionMapUv:I&&d(_.transmissionMap.channel),thicknessMapUv:$&&d(_.thicknessMap.channel),alphaMapUv:st&&d(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ue||ei),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Ct||st),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&ue===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(pt=>pt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:it,decodeVideoTexture:Ct&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===ae,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ze,flipSided:_.side===Xe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Lt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&_.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function v(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)w.push(D),w.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function y(_){const w=u[_.type];let D;if(w){const P=Ei[w];D=Ff.clone(P.uniforms)}else D=_.uniforms;return D}function T(_,w){let D=c.get(w);return D!==void 0?++D.usedTimes:(D=new mp(a,w,_,n),h.push(D),c.set(w,D)),D}function x(_){if(--_.usedTimes===0){const w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function M(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:x,releaseShaderCache:M,programs:h,dispose:S}}function Mp(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Sp(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.materialVariant!==t.materialVariant?a.materialVariant-t.materialVariant:a.z!==t.z?a.z-t.z:a.id-t.id}function ah(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function rh(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,g,m){let y=a[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},a[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=r(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=g,y.group=m),t++,y}function l(u,d,p,v,g,m,y){y.reversedDepth===!0&&(g=-g);const T=o(u,d,p,v,g,m);p.transmission>0?i.push(T):p.transparent===!0?n.push(T):e.push(T)}function h(u,d,p,v,g,m){const y=o(u,d,p,v,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function c(u,d){e.length>1&&e.sort(u||Sp),i.length>1&&i.sort(d||ah),n.length>1&&n.sort(d||ah)}function f(){for(let u=t,d=a.length;u<d;u++){const p=a[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:h,finish:f,sort:c}}function wp(){let a=new WeakMap;function t(i,n){const s=a.get(i);let r;return s===void 0?(r=new rh,a.set(i,[r])):n>=s.length?(r=new rh,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function bp(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ot};break;case"SpotLight":e={position:new k,direction:new k,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new k,halfWidth:new k,halfHeight:new k};break}return a[t.id]=e,e}}}function Ep(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Tp=0;function Ap(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Rp(a){const t=new bp,e=Ep(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new k,s=new Zt,r=new Zt;function o(h){let c=0,f=0,u=0,d=0,p=0,v=0,g=0,m=0,y=0,T=0,x=0,M=0,S=0,_=0,w=0,D=0;h.sort(Ap);for(let F=0,R=h.length;F<R;F++){const C=h[F],N=C.color,B=C.intensity,X=C.distance;let H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===An?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=N.r*B,f+=N.g*B,u+=N.b*B;else if(C.isSunLight){const Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,Z=e.get(C);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=Z,i.sunShadowMap[p]=H;const nt=W.getViewportCount();for(let mt=0;mt<nt;mt++)i.sunShadowMatrix[v+mt]=W.getMatrix(mt),i.sunShadowCascade[v+mt]=W._cascadeData[mt];v+=nt,p++}i.sun[d]=Q,d++}else if(C.isDirectionalLight){const Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,Z=e.get(C);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=C.shadow.matrix,M++}i.directional[g]=Q,g++}else if(C.isSpotLight){const Q=t.get(C);Q.position.setFromMatrixPosition(C.matrixWorld),Q.color.copy(N).multiplyScalar(B),Q.distance=X,Q.coneCos=Math.cos(C.angle),Q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Q.decay=C.decay,i.spot[y]=Q;const W=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,W.updateMatrices(C),C.castShadow&&D++),i.spotLightMatrix[y]=W.matrix,C.castShadow){const Z=e.get(C);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=H,_++}y++}else if(C.isRectAreaLight){const Q=t.get(C);Q.color.copy(N).multiplyScalar(B),Q.halfWidth.set(C.width*.5,0,0),Q.halfHeight.set(0,C.height*.5,0),i.rectArea[T]=Q,T++}else if(C.isPointLight){const Q=t.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),Q.distance=C.distance,Q.decay=C.decay,C.castShadow){const W=C.shadow,Z=e.get(C);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=C.shadow.matrix,S++}i.point[m]=Q,m++}else if(C.isHemisphereLight){const Q=t.get(C);Q.skyColor.copy(C.color).multiplyScalar(B),Q.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[x]=Q,x++}}T>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=u;const P=i.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==T||P.hemiLength!==x||P.numSunShadows!==p||P.numDirectionalShadows!==M||P.numPointShadows!==S||P.numSpotShadows!==_||P.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=T,i.point.length=m,i.hemi.length=x,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,P.sunLength=d,P.directionalLength=g,P.pointLength=m,P.spotLength=y,P.rectAreaLength=T,P.hemiLength=x,P.numSunShadows=p,P.numDirectionalShadows=M,P.numPointShadows=S,P.numSpotShadows=_,P.numSpotMaps=w,i.version=Tp++)}function l(h,c){let f=0,u=0,d=0,p=0,v=0,g=0;const m=c.matrixWorldInverse;for(let y=0,T=h.length;y<T;y++){const x=h[y];if(x.isSunLight){const M=i.sun[f];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),f++}else if(x.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),u++}else if(x.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const M=i.rectArea[v];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),r.identity(),s.copy(x.matrixWorld),s.premultiply(m),r.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),v++}else if(x.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function oh(a){const t=new Rp(a),e=[],i=[],n=[];function s(f){c.camera=f,e.length=0,i.length=0,n.length=0}function r(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function h(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:o}}function Cp(a){let t=new WeakMap;function e(n,s=0){const r=t.get(n);let o;return r===void 0?(o=new oh(a),t.set(n,[o])):s>=r.length?(o=new oh(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Pp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dp=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Ip=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],lh=new Zt,y0=new k,Ga=new k;function Np(a,t,e){let i=new k0;const n=new Rt,s=new Rt,r=new he,o=new So,l=new zf,h={},c=e.maxTextureSize,f={[bn]:Xe,[Xe]:bn,[ze]:ze},u=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Pp,fragmentShader:Lp}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new ce;p.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Se(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=C0;let m=this.type;this.render=function(S,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===pu&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=C0);const D=a.getRenderTarget(),P=a.getActiveCubeFace(),F=a.getActiveMipmapLevel(),R=a.state;R.setBlending(t0),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const C=m!==this.type;C&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=S.length;N<B;N++){const X=S[N],H=X.shadow;if(H===void 0){It("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const Q=H.getFrameExtents();n.multiply(Q),s.copy(H.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/Q.x),n.x=s.x*Q.x,H.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/Q.y),n.y=s.y*Q.y,H.mapSize.y=s.y));const W=a.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||C===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===T0){if(X.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ai(n.x,n.y,{format:An,type:Ci,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new s0(n.x,n.y,ai),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=$i,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ve,H.map.depthTexture.magFilter=ve}else X.isPointLight?(H.map=new bo(n.x),H.map.depthTexture=new cc(n.x,Ri)):(H.map=new Ai(n.x,n.y),H.map.depthTexture=new s0(n.x,n.y,Ri)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=$i,this.type===C0?(H.map.depthTexture.compareFunction=W?ec:tc,H.map.depthTexture.minFilter=Ue,H.map.depthTexture.magFilter=Ue):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ve,H.map.depthTexture.magFilter=ve);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);const Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,w);const nt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let mt=0;mt<Z;mt++){const Ut=H.getCamera(mt);if(X.isPointLight){const Y=H.camera,_t=H.matrix,Mt=X.distance||Y.far;Mt!==Y.far&&(Y.far=Mt,Y.updateProjectionMatrix()),y0.setFromMatrixPosition(X.matrixWorld),Y.position.copy(y0),Ga.copy(Y.position),Ga.add(Dp[mt]),Y.up.copy(Ip[mt]),Y.lookAt(Ga),Y.updateMatrixWorld(),_t.makeTranslation(-y0.x,-y0.y,-y0.z),lh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(lh,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)a.setRenderTarget(H.map,mt),a.clear();else{mt===0&&(a.setRenderTarget(H.map),a.clear());const Y=H.getViewport(mt);r.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),R.viewport(r)}i=H.getFrustum(mt),x(_,w,Ut,X,nt,this.type)}H.isPointLightShadow!==!0&&this.type===T0&&y(H,w),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,a.setRenderTarget(D,P,F)};function y(S,_){const w=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ai(n.x,n.y,{format:An,type:Ci}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,a.setRenderTarget(S.mapPass),a.clear(),a.renderBufferDirect(_,null,w,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,a.setRenderTarget(S.map),a.clear(),a.renderBufferDirect(_,null,w,d,v,null)}function T(S,_,w,D){let P=null;const F=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)P=F;else if(P=w.isPointLight===!0?l:o,a.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const R=P.uuid,C=_.uuid;let N=h[R];N===void 0&&(N={},h[R]=N);let B=N[C];B===void 0&&(B=P.clone(),N[C]=B,_.addEventListener("dispose",M)),P=B}if(P.visible=_.visible,P.wireframe=_.wireframe,D===T0?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const R=a.properties.get(P);R.light=w}return P}function x(S,_,w,D,P,F){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===T0)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const N=t.update(S),B=S.material;if(Array.isArray(B)){const X=N.groups;for(let H=0,Q=X.length;H<Q;H++){const W=X[H],Z=B[W.materialIndex];if(Z&&Z.visible){const nt=T(S,Z,D,F);S.onBeforeShadow(a,S,_,w,N,nt,W),a.renderBufferDirect(w,null,N,nt,S,W),S.onAfterShadow(a,S,_,w,N,nt,W)}}}else if(B.visible){const X=T(S,B,D,F);S.onBeforeShadow(a,S,_,w,N,X,null),a.renderBufferDirect(w,null,N,X,S,null),S.onAfterShadow(a,S,_,w,N,X,null)}}const C=S.children;for(let N=0,B=C.length;N<B;N++)x(C[N],_,w,D,P,F)}function M(S){S.target.removeEventListener("dispose",M);for(const w in h){const D=h[w],P=S.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function Up(a,t){function e(){let I=!1;const $=new he;let et=null;const st=new he(0,0,0,0);return{setMask:function(ut){et!==ut&&!I&&(a.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){I=ut},setClear:function(ut,ft,Lt,it,Bt){Bt===!0&&(ut*=it,ft*=it,Lt*=it),$.set(ut,ft,Lt,it),st.equals($)===!1&&(a.clearColor(ut,ft,Lt,it),st.copy($))},reset:function(){I=!1,et=null,st.set(-1,0,0,0)}}}function i(){let I=!1,$=!1,et=null,st=null,ut=null;return{setReversed:function(ft){if($!==ft){const Lt=t.get("EXT_clip_control");ft?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),$=ft;const it=ut;ut=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(ft){ft?vt(a.DEPTH_TEST):kt(a.DEPTH_TEST)},setMask:function(ft){et!==ft&&!I&&(a.depthMask(ft),et=ft)},setFunc:function(ft){if($&&(ft=Xu[ft]),st!==ft){switch(ft){case nr:a.depthFunc(a.NEVER);break;case sr:a.depthFunc(a.ALWAYS);break;case ar:a.depthFunc(a.LESS);break;case N0:a.depthFunc(a.LEQUAL);break;case rr:a.depthFunc(a.EQUAL);break;case or:a.depthFunc(a.GEQUAL);break;case lr:a.depthFunc(a.GREATER);break;case hr:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}st=ft}},setLocked:function(ft){I=ft},setClear:function(ft){ut!==ft&&(ut=ft,$&&(ft=1-ft),a.clearDepth(ft))},reset:function(){I=!1,et=null,st=null,ut=null,$=!1}}}function n(){let I=!1,$=null,et=null,st=null,ut=null,ft=null,Lt=null,it=null,Bt=null;return{setTest:function(Et){I||(Et?vt(a.STENCIL_TEST):kt(a.STENCIL_TEST))},setMask:function(Et){$!==Et&&!I&&(a.stencilMask(Et),$=Et)},setFunc:function(Et,pt,Gt){(et!==Et||st!==pt||ut!==Gt)&&(a.stencilFunc(Et,pt,Gt),et=Et,st=pt,ut=Gt)},setOp:function(Et,pt,Gt){(ft!==Et||Lt!==pt||it!==Gt)&&(a.stencilOp(Et,pt,Gt),ft=Et,Lt=pt,it=Gt)},setLocked:function(Et){I=Et},setClear:function(Et){Bt!==Et&&(a.clearStencil(Et),Bt=Et)},reset:function(){I=!1,$=null,et=null,st=null,ut=null,ft=null,Lt=null,it=null,Bt=null}}}const s=new e,r=new i,o=new n;let l={};const h=new WeakMap;let c={},f={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,y=null,T=null,x=null,M=null,S=null,_=null,w=new Ot(0,0,0),D=0,P=!1,F=null,R=null,C=null,N=null,B=null;const X=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Q=0;const W=a.getParameter(a.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=Q>=2);let Z=null,nt={};const mt=a.getParameter(a.SCISSOR_BOX),Ut=a.getParameter(a.VIEWPORT),Y=new he().fromArray(mt),_t=new he().fromArray(Ut);function Mt(I,$,et,st){const ut=new Uint8Array(4),ft=a.createTexture();a.bindTexture(I,ft),a.texParameteri(I,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(I,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Lt=0;Lt<et;Lt++)I===a.TEXTURE_3D||I===a.TEXTURE_2D_ARRAY?a.texImage3D($,0,a.RGBA,1,1,st,0,a.RGBA,a.UNSIGNED_BYTE,ut):a.texImage2D($+Lt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ut);return ft}const At={};At[a.TEXTURE_2D]=Mt(a.TEXTURE_2D,a.TEXTURE_2D,1),At[a.TEXTURE_CUBE_MAP]=Mt(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[a.TEXTURE_2D_ARRAY]=Mt(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),At[a.TEXTURE_3D]=Mt(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),vt(a.DEPTH_TEST),r.setFunc(N0),ue(!1),hi(sl),vt(a.CULL_FACE),ge(t0);function vt(I){c[I]!==!0&&(a.enable(I),c[I]=!0)}function kt(I){c[I]!==!1&&(a.disable(I),c[I]=!1)}function xe(I,$){return I===a.FRAMEBUFFER?u[a.DRAW_FRAMEBUFFER]===$&&u[a.READ_FRAMEBUFFER]===$?!1:(a.bindFramebuffer(a.FRAMEBUFFER,$),u[a.DRAW_FRAMEBUFFER]=$,u[a.READ_FRAMEBUFFER]=$,!0):u[I]===$?!1:(a.bindFramebuffer(I,$),u[I]=$,!0)}function Ct(I){return I===a.FRAMEBUFFER&&(I=a.DRAW_FRAMEBUFFER),u[I]||null}function ie(I,$){let et=p,st=!1;if(I){et=d.get($),et===void 0&&(et=[],d.set($,et));const ut=I.textures;if(et.length!==ut.length||et[0]!==a.COLOR_ATTACHMENT0){for(let ft=0,Lt=ut.length;ft<Lt;ft++)et[ft]=a.COLOR_ATTACHMENT0+ft;et.length=ut.length,st=!0}}else et[0]!==a.BACK&&(et[0]=a.BACK,st=!0);st&&a.drawBuffers(et)}function de(I){return v!==I?(a.useProgram(I),v=I,!0):!1}const qt={[Jn]:a.FUNC_ADD,[mu]:a.FUNC_SUBTRACT,[gu]:a.FUNC_REVERSE_SUBTRACT};qt[_u]=a.MIN,qt[vu]=a.MAX;const Ie={[xu]:a.ZERO,[jr]:a.ONE,[yu]:a.SRC_COLOR,[zh]:a.SRC_ALPHA,[Tu]:a.SRC_ALPHA_SATURATE,[bu]:a.DST_COLOR,[Su]:a.DST_ALPHA,[Mu]:a.ONE_MINUS_SRC_COLOR,[ea]:a.ONE_MINUS_SRC_ALPHA,[Eu]:a.ONE_MINUS_DST_COLOR,[wu]:a.ONE_MINUS_DST_ALPHA,[Au]:a.CONSTANT_COLOR,[Ru]:a.ONE_MINUS_CONSTANT_COLOR,[Cu]:a.CONSTANT_ALPHA,[Pu]:a.ONE_MINUS_CONSTANT_ALPHA};function ge(I,$,et,st,ut,ft,Lt,it,Bt,Et){if(I===t0){g===!0&&(kt(a.BLEND),g=!1);return}if(g===!1&&(vt(a.BLEND),g=!0),I!==Qr){if(I!==m||Et!==P){if((y!==Jn||M!==Jn)&&(a.blendEquation(a.FUNC_ADD),y=Jn,M=Jn),Et)switch(I){case P0:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case ir:a.blendFunc(a.ONE,a.ONE);break;case al:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case rl:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:te("WebGLState: Invalid blending: ",I);break}else switch(I){case P0:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case ir:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case al:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",I);break}T=null,x=null,S=null,_=null,w.set(0,0,0),D=0,m=I,P=Et}return}ut=ut||$,ft=ft||et,Lt=Lt||st,($!==y||ut!==M)&&(a.blendEquationSeparate(qt[$],qt[ut]),y=$,M=ut),(et!==T||st!==x||ft!==S||Lt!==_)&&(a.blendFuncSeparate(Ie[et],Ie[st],Ie[ft],Ie[Lt]),T=et,x=st,S=ft,_=Lt),(it.equals(w)===!1||Bt!==D)&&(a.blendColor(it.r,it.g,it.b,Bt),w.copy(it),D=Bt),m=I,P=!1}function je(I,$){I.side===ze?kt(a.CULL_FACE):vt(a.CULL_FACE);let et=I.side===Xe;$&&(et=!et),ue(et),I.blending===P0&&I.transparent===!1?ge(t0):ge(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),s.setMask(I.colorWrite);const st=I.stencilWrite;o.setTest(st),st&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ye(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?vt(a.SAMPLE_ALPHA_TO_COVERAGE):kt(a.SAMPLE_ALPHA_TO_COVERAGE)}function ue(I){F!==I&&(I?a.frontFace(a.CW):a.frontFace(a.CCW),F=I)}function hi(I){I!==uu?(vt(a.CULL_FACE),I!==R&&(I===sl?a.cullFace(a.BACK):I===fu?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):kt(a.CULL_FACE),R=I}function Ne(I){I!==C&&(H&&a.lineWidth(I),C=I)}function Ye(I,$,et){I?(vt(a.POLYGON_OFFSET_FILL),(N!==$||B!==et)&&(N=$,B=et,r.getReversed()&&($=-$,et=-et),a.polygonOffset($,et))):kt(a.POLYGON_OFFSET_FILL)}function ti(I){I?vt(a.SCISSOR_TEST):kt(a.SCISSOR_TEST)}function ei(I){I===void 0&&(I=a.TEXTURE0+X-1),Z!==I&&(a.activeTexture(I),Z=I)}function O(I,$,et){et===void 0&&(Z===null?et=a.TEXTURE0+X-1:et=Z);let st=nt[et];st===void 0&&(st={type:void 0,texture:void 0},nt[et]=st),(st.type!==I||st.texture!==$)&&(Z!==et&&(a.activeTexture(et),Z=et),a.bindTexture(I,$||At[I]),st.type=I,st.texture=$)}function ii(){const I=nt[Z];I!==void 0&&I.type!==void 0&&(a.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function fe(){try{a.compressedTexImage2D(...arguments)}catch(I){te("WebGLState:",I)}}function pe(){try{a.compressedTexImage3D(...arguments)}catch(I){te("WebGLState:",I)}}function ot(){try{a.texSubImage2D(...arguments)}catch(I){te("WebGLState:",I)}}function we(){try{a.texSubImage3D(...arguments)}catch(I){te("WebGLState:",I)}}function Pt(){try{a.compressedTexSubImage2D(...arguments)}catch(I){te("WebGLState:",I)}}function Ft(){try{a.compressedTexSubImage3D(...arguments)}catch(I){te("WebGLState:",I)}}function A(){try{a.texStorage2D(...arguments)}catch(I){te("WebGLState:",I)}}function b(){try{a.texStorage3D(...arguments)}catch(I){te("WebGLState:",I)}}function z(){try{a.texImage2D(...arguments)}catch(I){te("WebGLState:",I)}}function tt(){try{a.texImage3D(...arguments)}catch(I){te("WebGLState:",I)}}function j(I){return f[I]!==void 0?f[I]:a.getParameter(I)}function at(I,$){f[I]!==$&&(a.pixelStorei(I,$),f[I]=$)}function lt(I){Y.equals(I)===!1&&(a.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function K(I){_t.equals(I)===!1&&(a.viewport(I.x,I.y,I.z,I.w),_t.copy(I))}function J(I,$){let et=h.get($);et===void 0&&(et=new WeakMap,h.set($,et));let st=et.get(I);st===void 0&&(st=a.getUniformBlockIndex($,I.name),a.uniformBlockBinding($,st,st),et.set(I,st))}function rt(I,$,et){const ut=h.get($).get(I);l[ut]!==et&&(a.bindBufferBase(a.UNIFORM_BUFFER,ut,et),l[ut]=et)}function yt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),c={},f={},Z=null,nt={},u={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,y=null,T=null,x=null,M=null,S=null,_=null,w=new Ot(0,0,0),D=0,P=!1,F=null,R=null,C=null,N=null,B=null,Y.set(0,0,a.canvas.width,a.canvas.height),_t.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:vt,disable:kt,bindFramebuffer:xe,getBoundFramebuffer:Ct,drawBuffers:ie,useProgram:de,setBlending:ge,setMaterial:je,setFlipSided:ue,setCullFace:hi,setLineWidth:Ne,setPolygonOffset:Ye,setScissorTest:ti,activeTexture:ei,bindTexture:O,unbindTexture:ii,compressedTexImage2D:fe,compressedTexImage3D:pe,texImage2D:z,texImage3D:tt,pixelStorei:at,getParameter:j,updateUBOMapping:J,uniformBlockBinding:rt,texStorage2D:A,texStorage3D:b,texSubImage2D:ot,texSubImage3D:we,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ft,scissor:lt,viewport:K,reset:yt}}function Fp(a,t,e,i,n,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Rt,c=new WeakMap,f=new Set;let u;const d=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return g?new OffscreenCanvas(A,b):Ws("canvas")}function y(A,b,z){let tt=1;const j=Ft(A);if((j.width>z||j.height>z)&&(tt=z/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const at=Math.floor(tt*j.width),lt=Math.floor(tt*j.height);u===void 0&&(u=m(at,lt));const K=b?m(at,lt):u;return K.width=at,K.height=lt,K.getContext("2d").drawImage(A,0,0,at,lt),It("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+lt+")."),K}else return"data"in A&&It("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function T(A){return A.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function x(A){a.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?a.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function S(A,b,z,tt,j,at=!1){if(A!==null){if(a[A]!==void 0)return a[A];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===a.RED&&(z===a.FLOAT&&(K=a.R32F),z===a.HALF_FLOAT&&(K=a.R16F),z===a.UNSIGNED_BYTE&&(K=a.R8),z===a.UNSIGNED_SHORT&&lt&&(K=lt.R16_EXT),z===a.SHORT&&lt&&(K=lt.R16_SNORM_EXT)),b===a.RED_INTEGER&&(z===a.UNSIGNED_BYTE&&(K=a.R8UI),z===a.UNSIGNED_SHORT&&(K=a.R16UI),z===a.UNSIGNED_INT&&(K=a.R32UI),z===a.BYTE&&(K=a.R8I),z===a.SHORT&&(K=a.R16I),z===a.INT&&(K=a.R32I)),b===a.RG&&(z===a.FLOAT&&(K=a.RG32F),z===a.HALF_FLOAT&&(K=a.RG16F),z===a.UNSIGNED_BYTE&&(K=a.RG8),z===a.UNSIGNED_SHORT&&lt&&(K=lt.RG16_EXT),z===a.SHORT&&lt&&(K=lt.RG16_SNORM_EXT)),b===a.RG_INTEGER&&(z===a.UNSIGNED_BYTE&&(K=a.RG8UI),z===a.UNSIGNED_SHORT&&(K=a.RG16UI),z===a.UNSIGNED_INT&&(K=a.RG32UI),z===a.BYTE&&(K=a.RG8I),z===a.SHORT&&(K=a.RG16I),z===a.INT&&(K=a.RG32I)),b===a.RGB_INTEGER&&(z===a.UNSIGNED_BYTE&&(K=a.RGB8UI),z===a.UNSIGNED_SHORT&&(K=a.RGB16UI),z===a.UNSIGNED_INT&&(K=a.RGB32UI),z===a.BYTE&&(K=a.RGB8I),z===a.SHORT&&(K=a.RGB16I),z===a.INT&&(K=a.RGB32I)),b===a.RGBA_INTEGER&&(z===a.UNSIGNED_BYTE&&(K=a.RGBA8UI),z===a.UNSIGNED_SHORT&&(K=a.RGBA16UI),z===a.UNSIGNED_INT&&(K=a.RGBA32UI),z===a.BYTE&&(K=a.RGBA8I),z===a.SHORT&&(K=a.RGBA16I),z===a.INT&&(K=a.RGBA32I)),b===a.RGB&&(z===a.UNSIGNED_SHORT&&lt&&(K=lt.RGB16_EXT),z===a.SHORT&&lt&&(K=lt.RGB16_SNORM_EXT),z===a.UNSIGNED_INT_5_9_9_9_REV&&(K=a.RGB9_E5),z===a.UNSIGNED_INT_10F_11F_11F_REV&&(K=a.R11F_G11F_B10F)),b===a.RGBA){const J=at?Vs:Kt.getTransfer(j);z===a.FLOAT&&(K=a.RGBA32F),z===a.HALF_FLOAT&&(K=a.RGBA16F),z===a.UNSIGNED_BYTE&&(K=J===ae?a.SRGB8_ALPHA8:a.RGBA8),z===a.UNSIGNED_SHORT&&lt&&(K=lt.RGBA16_EXT),z===a.SHORT&&lt&&(K=lt.RGBA16_SNORM_EXT),z===a.UNSIGNED_SHORT_4_4_4_4&&(K=a.RGBA4),z===a.UNSIGNED_SHORT_5_5_5_1&&(K=a.RGB5_A1)}return(K===a.R16F||K===a.R32F||K===a.RG16F||K===a.RG32F||K===a.RGBA16F||K===a.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(A,b){let z;return A?b===null||b===Ri||b===n0?z=a.DEPTH24_STENCIL8:b===ai?z=a.DEPTH32F_STENCIL8:b===U0&&(z=a.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ri||b===n0?z=a.DEPTH_COMPONENT24:b===ai?z=a.DEPTH_COMPONENT32F:b===U0&&(z=a.DEPTH_COMPONENT16),z}function w(A,b){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==ve&&A.minFilter!==Ue?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function D(A){const b=new WeakRef(A);i.get(A).__ref=b,p.add(b),v.register(A,b,b)}function P(A){const b=i.get(A).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function F(A){C(A.target)}function R(A){N(A.target)}function C(A){A.removeEventListener("dispose",F),P(A),X(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&f.delete(A)}function N(A){A.removeEventListener("dispose",R),P(A),Q(A)}function B(){for(const A of p){const b=A.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):C(b))}p.clear(),f.clear()}function X(A){const b=i.get(A);if(b.__webglInit===void 0)return;const z=A.source,tt=d.get(z);if(tt){const j=tt[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(A),Object.keys(tt).length===0&&d.delete(z)}i.remove(A)}function H(A){const b=i.get(A);a.deleteTexture(b.__webglTexture);const z=A.source,tt=d.get(z);delete tt[b.__cacheKey],r.memory.textures--}function Q(A){const b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();const z=A.depthTexture;if(z&&z.renderTarget===A&&C(z),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let at=0;at<b.__webglFramebuffer[j].length;at++)a.deleteFramebuffer(b.__webglFramebuffer[j][at]);else a.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)a.deleteFramebuffer(b.__webglFramebuffer[j]);else a.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&a.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&a.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&a.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const tt=A.textures;for(let j=0,at=tt.length;j<at;j++){const lt=i.get(tt[j]);lt.__webglTexture&&(a.deleteTexture(lt.__webglTexture),r.memory.textures--),i.remove(tt[j])}i.remove(A)}let W=0;function Z(){W=0}function nt(){return W}function mt(A){W=A}function Ut(){const A=W;return A>=n.maxTextures&&It("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function Y(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function _t(A,b){const z=i.get(A);if(A.isVideoTexture&&we(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const tt=A.image;if(tt===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(z,A,b);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,z.__webglTexture,a.TEXTURE0+b)}function Mt(A,b){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){ge(z,A,b);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(a.TEXTURE_2D_ARRAY,z.__webglTexture,a.TEXTURE0+b)}function At(A,b){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){ge(z,A,b);return}e.bindTexture(a.TEXTURE_3D,z.__webglTexture,a.TEXTURE0+b)}function vt(A,b){const z=i.get(A);if(A.version>0&&z.__version!==A.version){je(z,A,b);return}e.bindTexture(a.TEXTURE_CUBE_MAP,z.__webglTexture,a.TEXTURE0+b)}const kt={[ks]:a.REPEAT,[Gi]:a.CLAMP_TO_EDGE,[cr]:a.MIRRORED_REPEAT},xe={[ve]:a.NEAREST,[ua]:a.NEAREST_MIPMAP_NEAREST,[ol]:a.NEAREST_MIPMAP_LINEAR,[Ue]:a.LINEAR,[Iu]:a.LINEAR_MIPMAP_NEAREST,[Tn]:a.LINEAR_MIPMAP_LINEAR},Ct={[Ou]:a.NEVER,[ic]:a.ALWAYS,[ku]:a.LESS,[tc]:a.LEQUAL,[Bu]:a.EQUAL,[ec]:a.GEQUAL,[zu]:a.GREATER,[Gu]:a.NOTEQUAL};function ie(A,b){let z=b.magFilter,tt=b.minFilter;if(b.type===ai&&b.format!==$i&&b.format!==Oi&&t.has("OES_texture_float_linear")===!1&&((z!==ve||tt!==ve&&tt!==ua)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ve,tt=tt!==ve&&tt!==Ue&&b.mipmaps.length>0?ua:ve),a.texParameteri(A,a.TEXTURE_WRAP_S,kt[b.wrapS]),a.texParameteri(A,a.TEXTURE_WRAP_T,kt[b.wrapT]),(A===a.TEXTURE_3D||A===a.TEXTURE_2D_ARRAY)&&a.texParameteri(A,a.TEXTURE_WRAP_R,kt[b.wrapR]),a.texParameteri(A,a.TEXTURE_MAG_FILTER,xe[z]),a.texParameteri(A,a.TEXTURE_MIN_FILTER,xe[tt]),b.compareFunction&&(a.texParameteri(A,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(A,a.TEXTURE_COMPARE_FUNC,Ct[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ve||b.minFilter!==ol&&b.minFilter!==Tn||b.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");a.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function de(A,b){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",F),D(b));const tt=b.source;let j=d.get(tt);j===void 0&&(j={},d.set(tt,j));const at=Y(b);if(at!==A.__cacheKey){j[at]===void 0&&(j[at]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,z=!0),j[at].usedTimes++;const lt=j[A.__cacheKey];lt!==void 0&&(j[A.__cacheKey].usedTimes--,lt.usedTimes===0&&H(b)),A.__cacheKey=at,A.__webglTexture=j[at].texture}return z}function qt(A,b,z){return Math.floor(Math.floor(A/z)/b)}function Ie(A,b,z,tt){const at=A.updateRanges;if(at.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,b.width,b.height,z,tt,b.data);else{at.sort((yt,I)=>yt.start-I.start);let lt=0;for(let yt=1;yt<at.length;yt++){const I=at[lt],$=at[yt],et=I.start+I.count,st=qt($.start,b.width,4),ut=qt(I.start,b.width,4);$.start<=et+1&&st===ut&&qt($.start+$.count-1,b.width,4)===st?I.count=Math.max(I.count,$.start+$.count-I.start):(++lt,at[lt]=$)}at.length=lt+1;const K=e.getParameter(a.UNPACK_ROW_LENGTH),J=e.getParameter(a.UNPACK_SKIP_PIXELS),rt=e.getParameter(a.UNPACK_SKIP_ROWS);e.pixelStorei(a.UNPACK_ROW_LENGTH,b.width);for(let yt=0,I=at.length;yt<I;yt++){const $=at[yt],et=Math.floor($.start/4),st=Math.ceil($.count/4),ut=et%b.width,ft=Math.floor(et/b.width),Lt=st,it=1;e.pixelStorei(a.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(a.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(a.TEXTURE_2D,0,ut,ft,Lt,it,z,tt,b.data)}A.clearUpdateRanges(),e.pixelStorei(a.UNPACK_ROW_LENGTH,K),e.pixelStorei(a.UNPACK_SKIP_PIXELS,J),e.pixelStorei(a.UNPACK_SKIP_ROWS,rt)}}function ge(A,b,z){let tt=a.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=a.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=a.TEXTURE_3D);const j=de(A,b),at=b.source;e.bindTexture(tt,A.__webglTexture,a.TEXTURE0+z);const lt=i.get(at);if(at.version!==lt.__version||j===!0){if(e.activeTexture(a.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const it=Kt.getPrimaries(Kt.workingColorSpace),Bt=b.colorSpace===ki?null:Kt.getPrimaries(b.colorSpace),Et=b.colorSpace===ki||it===Bt?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment);let J=y(b.image,!1,n.maxTextureSize);J=Pt(b,J);const rt=s.convert(b.format,b.colorSpace),yt=s.convert(b.type);let I=S(b.internalFormat,rt,yt,b.normalized,b.colorSpace,b.isVideoTexture);ie(tt,b);let $;const et=b.mipmaps,st=b.isVideoTexture!==!0,ut=lt.__version===void 0||j===!0,ft=at.dataReady,Lt=w(b,J);if(b.isDepthTexture)I=_(b.format===Oi,b.type),ut&&(st?e.texStorage2D(a.TEXTURE_2D,1,I,J.width,J.height):e.texImage2D(a.TEXTURE_2D,0,I,J.width,J.height,0,rt,yt,null));else if(b.isDataTexture)if(et.length>0){st&&ut&&e.texStorage2D(a.TEXTURE_2D,Lt,I,et[0].width,et[0].height);for(let it=0,Bt=et.length;it<Bt;it++)$=et[it],st?ft&&e.texSubImage2D(a.TEXTURE_2D,it,0,0,$.width,$.height,rt,yt,$.data):e.texImage2D(a.TEXTURE_2D,it,I,$.width,$.height,0,rt,yt,$.data);b.generateMipmaps=!1}else st?(ut&&e.texStorage2D(a.TEXTURE_2D,Lt,I,J.width,J.height),ft&&Ie(b,J,rt,yt)):e.texImage2D(a.TEXTURE_2D,0,I,J.width,J.height,0,rt,yt,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){st&&ut&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Lt,I,et[0].width,et[0].height,J.depth);for(let it=0,Bt=et.length;it<Bt;it++)if($=et[it],b.format!==Ti)if(rt!==null)if(st){if(ft)if(b.layerUpdates.size>0){const Et=Gl($.width,$.height,b.format,b.type);for(const pt of b.layerUpdates){const Gt=$.data.subarray(pt*Et/$.data.BYTES_PER_ELEMENT,(pt+1)*Et/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,it,0,0,pt,$.width,$.height,1,rt,Gt)}}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,J.depth,rt,$.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,it,I,$.width,$.height,J.depth,0,$.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ft&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,J.depth,rt,yt,$.data):e.texImage3D(a.TEXTURE_2D_ARRAY,it,I,$.width,$.height,J.depth,0,rt,yt,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{st&&ut&&e.texStorage2D(a.TEXTURE_2D,Lt,I,et[0].width,et[0].height);for(let it=0,Bt=et.length;it<Bt;it++)$=et[it],b.format!==Ti?rt!==null?st?ft&&e.compressedTexSubImage2D(a.TEXTURE_2D,it,0,0,$.width,$.height,rt,$.data):e.compressedTexImage2D(a.TEXTURE_2D,it,I,$.width,$.height,0,$.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ft&&e.texSubImage2D(a.TEXTURE_2D,it,0,0,$.width,$.height,rt,yt,$.data):e.texImage2D(a.TEXTURE_2D,it,I,$.width,$.height,0,rt,yt,$.data)}else if(b.isDataArrayTexture)if(st){if(ut&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Lt,I,J.width,J.height,J.depth),ft)if(b.layerUpdates.size>0){const it=Gl(J.width,J.height,b.format,b.type);for(const Bt of b.layerUpdates){const Et=J.data.subarray(Bt*it/J.data.BYTES_PER_ELEMENT,(Bt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Bt,J.width,J.height,1,rt,yt,Et)}b.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,rt,yt,J.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,rt,yt,J.data);else if(b.isData3DTexture)st?(ut&&e.texStorage3D(a.TEXTURE_3D,Lt,I,J.width,J.height,J.depth),ft&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,rt,yt,J.data)):e.texImage3D(a.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,rt,yt,J.data);else if(b.isFramebufferTexture){if(ut)if(st)e.texStorage2D(a.TEXTURE_2D,Lt,I,J.width,J.height);else{let it=J.width,Bt=J.height;for(let Et=0;Et<Lt;Et++)e.texImage2D(a.TEXTURE_2D,Et,I,it,Bt,0,rt,yt,null),it>>=1,Bt>>=1}}else if(b.isHTMLTexture){if(typeof a.texElementSubImage2D=="function"){const it=a.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),f.add(b),it.onpaint=Gt=>{const ye=Gt.changedElements;for(const ci of f)ye.includes(ci.image)&&(ci.needsUpdate=!0)},it.requestPaint();return}let Bt;try{Bt=it.getElementImageDefaultSize(J)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;it.requestPaint();return}const Et=Math.ceil(Bt.width),pt=Math.ceil(Bt.height);if(Et===0||pt===0)return;(ut||A.__width!==Et||A.__height!==pt)&&(e.texImage2D(a.TEXTURE_2D,0,a.RGBA8,Et,pt,0,a.RGBA,a.UNSIGNED_BYTE,null),A.__width=Et,A.__height=pt),a.texElementSubImage2D(a.TEXTURE_2D,0,0,0,J,{width:Et,height:pt}),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ut){const it=Ft(et[0]);e.texStorage2D(a.TEXTURE_2D,Lt,I,it.width,it.height)}for(let it=0,Bt=et.length;it<Bt;it++)$=et[it],st?ft&&e.texSubImage2D(a.TEXTURE_2D,it,0,0,rt,yt,$):e.texImage2D(a.TEXTURE_2D,it,I,rt,yt,$);b.generateMipmaps=!1}else if(st){if(ut){const it=Ft(J);e.texStorage2D(a.TEXTURE_2D,Lt,I,it.width,it.height)}ft&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,rt,yt,J)}else e.texImage2D(a.TEXTURE_2D,0,I,rt,yt,J);T(b)&&b.mipmapsAutoUpdate===!0&&x(tt),lt.__version=at.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function je(A,b,z){if(b.image.length!==6)return;const tt=de(A,b),j=b.source;e.bindTexture(a.TEXTURE_CUBE_MAP,A.__webglTexture,a.TEXTURE0+z);const at=i.get(j);if(j.version!==at.__version||tt===!0){e.activeTexture(a.TEXTURE0+z);const lt=Kt.getPrimaries(Kt.workingColorSpace),K=b.colorSpace===ki?null:Kt.getPrimaries(b.colorSpace),J=b.colorSpace===ki||lt===K?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const rt=b.isCompressedTexture||b.image[0].isCompressedTexture,yt=b.image[0]&&b.image[0].isDataTexture,I=[];for(let pt=0;pt<6;pt++)!rt&&!yt?I[pt]=y(b.image[pt],!0,n.maxCubemapSize):I[pt]=yt?b.image[pt].image:b.image[pt],I[pt]=Pt(b,I[pt]);const $=I[0],et=s.convert(b.format,b.colorSpace),st=s.convert(b.type);let ut=S(b.internalFormat,et,st,b.normalized,b.colorSpace);const ft=b.isVideoTexture!==!0,Lt=at.__version===void 0||tt===!0,it=j.dataReady;let Bt=w(b,$);ie(a.TEXTURE_CUBE_MAP,b);let Et;if(b.isDepthTexture){if(ut=_(b.format===Oi,b.type),Lt)if(ft)e.texStorage2D(a.TEXTURE_CUBE_MAP,1,ut,$.width,$.height);else for(let pt=0;pt<6;pt++)e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,$.width,$.height,0,et,st,null)}else if(rt){ft&&Lt&&e.texStorage2D(a.TEXTURE_CUBE_MAP,Bt,ut,$.width,$.height);for(let pt=0;pt<6;pt++){Et=I[pt].mipmaps;for(let Gt=0;Gt<Et.length;Gt++){const ye=Et[Gt];b.format!==Ti?et!==null?ft?it&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt,0,0,ye.width,ye.height,et,ye.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt,ut,ye.width,ye.height,0,ye.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?it&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt,0,0,ye.width,ye.height,et,st,ye.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt,ut,ye.width,ye.height,0,et,st,ye.data)}}}else{if(Et=b.mipmaps,ft&&Lt){Et.length>0&&Bt++;const pt=Ft(I[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,Bt,ut,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(yt){ft?it&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,I[pt].width,I[pt].height,et,st,I[pt].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,I[pt].width,I[pt].height,0,et,st,I[pt].data);for(let Gt=0;Gt<Et.length;Gt++){const ci=Et[Gt].image[pt].image;ft?it&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt+1,0,0,ci.width,ci.height,et,st,ci.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt+1,ut,ci.width,ci.height,0,et,st,ci.data)}}else{ft?it&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,st,I[pt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,et,st,I[pt]);for(let Gt=0;Gt<Et.length;Gt++){const ye=Et[Gt];ft?it&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt+1,0,0,et,st,ye.image[pt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Gt+1,ut,et,st,ye.image[pt])}}}T(b)&&b.mipmapsAutoUpdate===!0&&x(a.TEXTURE_CUBE_MAP),at.__version=j.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ue(A,b,z,tt,j,at){const lt=s.convert(z.format,z.colorSpace),K=s.convert(z.type),J=S(z.internalFormat,lt,K,z.normalized,z.colorSpace),rt=i.get(b),yt=i.get(z);if(yt.__renderTarget=b,!rt.__hasExternalTextures){const I=Math.max(1,b.width>>at),$=Math.max(1,b.height>>at);j===a.TEXTURE_3D||j===a.TEXTURE_2D_ARRAY?e.texImage3D(j,at,J,I,$,b.depth,0,lt,K,null):e.texImage2D(j,at,J,I,$,0,lt,K,null)}e.bindFramebuffer(a.FRAMEBUFFER,A),ot(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,tt,j,yt.__webglTexture,0,pe(b)):(j===a.TEXTURE_2D||j>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,tt,j,yt.__webglTexture,at),e.bindFramebuffer(a.FRAMEBUFFER,null)}function hi(A,b,z){if(a.bindRenderbuffer(a.RENDERBUFFER,A),b.depthBuffer){const tt=b.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,at=_(b.stencilBuffer,j),lt=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;ot(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,pe(b),at,b.width,b.height):z?a.renderbufferStorageMultisample(a.RENDERBUFFER,pe(b),at,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,at,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,lt,a.RENDERBUFFER,A)}else{const tt=b.textures;for(let j=0;j<tt.length;j++){const at=tt[j],lt=s.convert(at.format,at.colorSpace),K=s.convert(at.type),J=S(at.internalFormat,lt,K,at.normalized,at.colorSpace);ot(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,pe(b),J,b.width,b.height):z?a.renderbufferStorageMultisample(a.RENDERBUFFER,pe(b),J,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,J,b.width,b.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ne(A,b,z){const tt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(a.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(b.depthTexture);j.__renderTarget=b;const at=tt?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||at.width!==b.width||at.height!==b.height)&&(at.width=b.width,at.height=b.height,b.depthTexture.needsUpdate=!0),tt?vt(b.depthTexture,0):_t(b.depthTexture,0);const lt=j.__webglTexture,K=pe(b),J=tt?a.TEXTURE_CUBE_MAP_POSITIVE_X+z:a.TEXTURE_2D,rt=b.depthTexture.format===Oi?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(b.depthTexture.format===$i)ot(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,rt,J,lt,0,K):a.framebufferTexture2D(a.FRAMEBUFFER,rt,J,lt,0);else if(b.depthTexture.format===Oi)ot(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,rt,J,lt,0,K):a.framebufferTexture2D(a.FRAMEBUFFER,rt,J,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(A){const b=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const tt=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){const j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=tt}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)Ne(b.__webglFramebuffer[tt],A,tt);else A.texture.mipmaps.length>0?Ne(b.__webglFramebuffer[0],A,0):Ne(b.__webglFramebuffer,A,0);else if(z){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=a.createRenderbuffer(),hi(b.__webglDepthbuffer[tt],A,!1);else{const j=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[tt];a.bindRenderbuffer(a.RENDERBUFFER,at),a.framebufferRenderbuffer(a.FRAMEBUFFER,j,a.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=a.createRenderbuffer(),hi(b.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,at),a.framebufferRenderbuffer(a.FRAMEBUFFER,j,a.RENDERBUFFER,at)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function ti(A,b,z){const tt=i.get(A);b!==void 0&&ue(tt.__webglFramebuffer,A,A.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),z!==void 0&&Ye(A)}function ei(A){const b=A.texture,z=i.get(A),tt=i.get(b);A.addEventListener("dispose",R),D(A);const j=A.textures,at=A.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=a.createTexture()),tt.__version=b.version,r.memory.textures++),at){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let J=0;J<b.mipmaps.length;J++)z.__webglFramebuffer[K][J]=a.createFramebuffer()}else z.__webglFramebuffer[K]=a.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)z.__webglFramebuffer[K]=a.createFramebuffer()}else z.__webglFramebuffer=a.createFramebuffer();if(lt)for(let K=0,J=j.length;K<J;K++){const rt=i.get(j[K]);rt.__webglTexture===void 0&&(rt.__webglTexture=a.createTexture(),r.memory.textures++)}if(A.samples>0&&ot(A)===!1){z.__webglMultisampledFramebuffer=a.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){const J=j[K];z.__webglColorRenderbuffer[K]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,z.__webglColorRenderbuffer[K]);const rt=s.convert(J.format,J.colorSpace),yt=s.convert(J.type),I=S(J.internalFormat,rt,yt,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),$=pe(A);a.renderbufferStorageMultisample(a.RENDERBUFFER,$,I,A.width,A.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+K,a.RENDERBUFFER,z.__webglColorRenderbuffer[K])}a.bindRenderbuffer(a.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=a.createRenderbuffer(),hi(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(at){e.bindTexture(a.TEXTURE_CUBE_MAP,tt.__webglTexture),ie(a.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ue(z.__webglFramebuffer[K][J],A,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else ue(z.__webglFramebuffer[K],A,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(b)?x(a.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let K=0,J=j.length;K<J;K++){const rt=j[K],yt=i.get(rt);let I=a.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(I,yt.__webglTexture),ie(I,rt),ue(z.__webglFramebuffer,A,rt,a.COLOR_ATTACHMENT0+K,I,0),T(rt)&&x(I)}e.unbindTexture()}else{let K=a.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(K,tt.__webglTexture),ie(K,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ue(z.__webglFramebuffer[J],A,b,a.COLOR_ATTACHMENT0,K,J);else ue(z.__webglFramebuffer,A,b,a.COLOR_ATTACHMENT0,K,0);T(b)?x(K):b.mipmaps.length>0&&a.texParameteri(K,a.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ye(A)}function O(A){const b=A.textures;for(let z=0,tt=b.length;z<tt;z++){const j=b[z];if(T(j)&&j.mipmapsAutoUpdate===!0){const at=M(A),lt=i.get(j).__webglTexture;e.bindTexture(at,lt),x(at),e.unbindTexture()}}}const ii=[];function fe(A){if(A.samples>0){if(ot(A)===!1){const b=A.textures,z=A.width,tt=A.height;let j=a.COLOR_BUFFER_BIT;const at=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,lt=i.get(A),K=b.length>1;if(K)for(let rt=0;rt<b.length;rt++)e.bindFramebuffer(a.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+rt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,lt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+rt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let rt=0;rt<b.length;rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=a.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=a.STENCIL_BUFFER_BIT)),K){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);const yt=i.get(b[rt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,yt,0)}a.blitFramebuffer(0,0,z,tt,0,0,z,tt,j,a.NEAREST),l===!0&&(ii.length=0,ii.push(a.COLOR_ATTACHMENT0+rt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ii.push(at),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,ii))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),K)for(let rt=0;rt<b.length;rt++){e.bindFramebuffer(a.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+rt,a.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);const yt=i.get(b[rt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,lt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+rt,a.TEXTURE_2D,yt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const b=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[b])}}}function pe(A){return Math.min(n.maxSamples,A.samples)}function ot(A){const b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function we(A){const b=r.render.frame;c.get(A)!==b&&(c.set(A,b),A.update())}function Pt(A,b){const z=A.colorSpace,tt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Hs&&z!==ki&&(Kt.getTransfer(z)===ae?(tt!==Ti||j!==Je)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",z)),b}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Ut,this.resetTextureUnits=Z,this.getTextureUnits=nt,this.setTextureUnits=mt,this.setTexture2D=_t,this.setTexture2DArray=Mt,this.setTexture3D=At,this.setTextureCube=vt,this.rebindTextures=ti,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ot,this.dispose=B}function Op(a,t){function e(i,n=ki){let s;const r=Kt.getTransfer(n);if(i===Je)return a.UNSIGNED_BYTE;if(i===no)return a.UNSIGNED_SHORT_4_4_4_4;if(i===so)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Zh)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===Jh)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yh)return a.BYTE;if(i===Kh)return a.SHORT;if(i===U0)return a.UNSIGNED_SHORT;if(i===io)return a.INT;if(i===Ri)return a.UNSIGNED_INT;if(i===ai)return a.FLOAT;if(i===Ci)return a.HALF_FLOAT;if(i===Qh)return a.ALPHA;if(i===jh)return a.RGB;if(i===Ti)return a.RGBA;if(i===$i)return a.DEPTH_COMPONENT;if(i===Oi)return a.DEPTH_STENCIL;if(i===ao)return a.RED;if(i===ro)return a.RED_INTEGER;if(i===An)return a.RG;if(i===oo)return a.RG_INTEGER;if(i===lo)return a.RGBA_INTEGER;if(i===As||i===Rs||i===Cs||i===Ps)if(r===ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===As)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===As)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ps)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dr||i===ur||i===fr||i===pr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===dr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ur)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mr||i===gr||i===_r||i===vr||i===xr||i===Bs||i===yr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===mr||i===gr)return r===ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_r)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===vr)return s.COMPRESSED_R11_EAC;if(i===xr)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Bs)return s.COMPRESSED_RG11_EAC;if(i===yr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mr||i===Sr||i===wr||i===br||i===Er||i===Tr||i===Ar||i===Rr||i===Cr||i===Pr||i===Lr||i===Dr||i===Ir||i===Nr)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Mr)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sr)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wr)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===br)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Er)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tr)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ar)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rr)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cr)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pr)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lr)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dr)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ir)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nr)return r===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ur||i===Fr||i===Or)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ur)return r===ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Or)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kr||i===Br||i===zs||i===zr)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===kr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Br)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===n0?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}const kp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class zp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new dc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new qe({vertexShader:kp,fragmentShader:Bp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gp extends Pn{constructor(t,e){super();const i=this;let n=null,s=1,r=null,o="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new zp,m={},y=e.getContextAttributes();let T=null,x=null;const M=[],S=[],_=new Rt;let w=null,D=null;const P=new gi;P.viewport=new he;const F=new gi;F.viewport=new he;const R=[P,F],C=new Xf;let N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let _t=M[Y];return _t===void 0&&(_t=new Ma,M[Y]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Y){let _t=M[Y];return _t===void 0&&(_t=new Ma,M[Y]=_t),_t.getGripSpace()},this.getHand=function(Y){let _t=M[Y];return _t===void 0&&(_t=new Ma,M[Y]=_t),_t.getHandSpace()};function X(Y){const _t=S.indexOf(Y.inputSource);if(_t===-1)return;const Mt=M[_t];Mt!==void 0&&(Mt.update(Y.inputSource,Y.frame,h||r),Mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<M.length;Y++){const _t=S[Y];_t!==null&&(S[Y]=null,M[Y].disconnect(_t))}N=null,B=null,g.reset();for(const Y in m)delete m[Y];if(t.setRenderTarget(T),d=null,u=null,f=null,n=null,x=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),D!==null){const Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",H),n.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,At=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=y.stencil?Oi:$i,At=y.stencil?n0:Ri);const kt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(kt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Ai(u.textureWidth,u.textureHeight,{format:Ti,type:Je,depthTexture:new s0(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ai(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await n.requestReferenceSpace(o),Ut.setContext(n),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Y){for(let _t=0;_t<Y.removed.length;_t++){const Mt=Y.removed[_t],At=S.indexOf(Mt);At>=0&&(S[At]=null,M[At].disconnect(Mt))}for(let _t=0;_t<Y.added.length;_t++){const Mt=Y.added[_t];let At=S.indexOf(Mt);if(At===-1){for(let kt=0;kt<M.length;kt++)if(kt>=S.length){S.push(Mt),At=kt;break}else if(S[kt]===null){S[kt]=Mt,At=kt;break}if(At===-1)break}const vt=M[At];vt&&vt.connect(Mt)}}function W(Y,_t){_t===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(_t.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let _t=Y.near,Mt=Y.far;g.texture!==null&&(g.depthNear>0&&(_t=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),C.near=F.near=P.near=_t,C.far=F.far=P.far=Mt,(N!==C.near||B!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,B=C.far),C.layers.mask=Y.layers.mask|6,P.layers.mask=C.layers.mask&-5,F.layers.mask=C.layers.mask&-3;const At=Y.parent,vt=C.cameras;W(C,At);for(let kt=0;kt<vt.length;kt++)W(vt[kt],At);C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),Z(Y,C,At)};function Z(Y,_t,Mt){Mt===null?Y.matrix.copy(_t.matrixWorld):(Y.matrix.copy(Mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(_t.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(_t.projectionMatrix),Y.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=O0*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(Y){return m[Y]};let nt=null;function mt(Y,_t){if(c=_t.getViewerPose(h||r),p=_t,c!==null){const Mt=c.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let At=!1;Mt.length!==C.cameras.length&&(C.cameras.length=0,At=!0);for(let Ct=0;Ct<Mt.length;Ct++){const ie=Mt[Ct];let de=null;if(d!==null)de=d.getViewport(ie);else{const Ie=f.getViewSubImage(u,ie);de=Ie.viewport,Ct===0&&(t.setRenderTargetTextures(x,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(x))}let qt=R[Ct];qt===void 0&&(qt=new gi,qt.layers.enable(Ct),qt.viewport=new he,R[Ct]=qt),qt.matrix.fromArray(ie.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(ie.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(de.x,de.y,de.width,de.height),Ct===0&&(C.matrix.copy(qt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),At===!0&&C.cameras.push(qt)}const vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const Ct=f.getDepthInformation(Mt[0]);Ct&&Ct.isValid&&Ct.texture&&g.init(Ct,n.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Ct=0;Ct<Mt.length;Ct++){const ie=Mt[Ct].camera;if(ie){let de=m[ie];de||(de=new dc,m[ie]=de);const qt=f.getCameraImage(ie);de.sourceTexture=qt}}}}for(let Mt=0;Mt<M.length;Mt++){const At=S[Mt],vt=M[Mt];At!==null&&vt!==void 0&&vt.update(At,_t,h||r)}nt&&nt(Y,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),p=null}const Ut=new vc;Ut.setAnimationLoop(mt),this.setAnimationLoop=function(Y){nt=Y},this.dispose=function(){}}}const Hp=new Zt,Cc=new Nt;Cc.set(-1,0,0,0,1,0,0,0,1);function Vp(a,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,pc(a)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,y,T,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),f(g,m)):m.isMeshPhongMaterial?(s(g,m),c(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,T):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),T=y.envMap,x=y.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cc),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Wp(a,t,e,i){let n={},s={};function r(y,T){const x=T.program;i.uniformBlockBinding(y,x,n[y.id])}function o(y,T){let x=n[y.id];x===void 0&&(p(y),x=l(y),n[y.id]=x,y.addEventListener("dispose",g));const M=T.program;i.updateUBOMapping(y,M);const S=t.render.frame;s[y.id]!==S&&(h(y),s[y.id]=S)}function l(y){const T=a.createBuffer(),x=y.__size,M=y.usage;return a.bindBuffer(a.UNIFORM_BUFFER,T),a.bufferData(a.UNIFORM_BUFFER,x,M),a.bindBuffer(a.UNIFORM_BUFFER,null),T}function h(y){const T=n[y.id],x=y.uniforms,M=y.__cache;a.bindBuffer(a.UNIFORM_BUFFER,T);for(let S=0,_=x.length;S<_;S++){const w=x[S];if(Array.isArray(w))for(let D=0,P=w.length;D<P;D++)c(w[D],S,D,M);else c(w,S,0,M)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function c(y,T,x,M){if(u(y,T,x,M)===!0){const S=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let D=0;D<_.length;D++){const P=_[D],F=v(P,!0);f(P,y.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,S,y.__data)}}function f(y,T,x){typeof y=="number"||typeof y=="boolean"?T[x]=y:y.isMatrix3?(T[x]=y.elements[0],T[x+1]=y.elements[1],T[x+2]=y.elements[2],T[x+3]=0,T[x+4]=y.elements[3],T[x+5]=y.elements[4],T[x+6]=y.elements[5],T[x+7]=0,T[x+8]=y.elements[6],T[x+9]=y.elements[7],T[x+10]=y.elements[8],T[x+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-x),x):y.toArray(T,x)}function u(y,T,x,M){const S=y.value,_=T+"_"+x;if(Array.isArray(S)){M[_]===void 0&&(M[_]=[]);const w=M[_];let D=!1;for(let P=0;P<S.length;P++)d(S[P],w,P)===!0&&(D=!0);return D}return d(S,M,_)}function d(y,T,x){if(T[x]===void 0)return typeof y=="number"||typeof y=="boolean"?T[x]=y:ArrayBuffer.isView(y)?T[x]=y.slice():T[x]=y.clone(),!0;{const M=T[x];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return T[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function p(y){const T=y.uniforms;let x=0;const M=16;for(let _=0,w=T.length;_<w;_++){const D=Array.isArray(T[_])?T[_]:[T[_]];for(let P=0,F=D.length;P<F;P++){const R=D[P],C=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(T[_])||Array.isArray(R.value);let B=x;for(let H=0,Q=C.length;H<Q;H++){const W=C[H],Z=v(W,N),nt=x%M,mt=nt%Z.boundary,Ut=nt+mt;x+=mt,Ut!==0&&M-Ut<Z.storage&&(x+=M-Ut),H===0&&(B=x),x+=Z.storage}const X=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new X((x-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}const S=x%M;return S>0&&(x+=M-S),y.__size=x,y.__cache={},this}function v(y,T){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):It("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(y){const T=y.target;T.removeEventListener("dispose",g),a.deleteBuffer(n[T.id]),delete n[T.id],delete s[T.id]}function m(){for(const y in n)a.deleteBuffer(n[y]);n={},s={}}return{bind:r,update:o,dispose:m}}const Xp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Si=null;function qp(){return Si===null&&(Si=new na(Xp,16,16,An,Ci),Si.name="DFG_LUT",Si.minFilter=Ue,Si.magFilter=Ue,Si.wrapS=Gi,Si.wrapT=Gi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}class $p{constructor(t={}){const{canvas:e=Vu(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Je}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const v=d,g=new Set([lo,oo,ro]),m=new Set([Je,Ri,U0,n0,no,so]),y=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]};let M=null,S=null;const _=[],w=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let F=!1,R=null,C=null,N=null,B=null;this._outputColorSpace=Le;let X=0,H=0,Q=null,W=-1,Z=null;const nt=new he,mt=new he;let Ut=null;const Y=new Ot(0);let _t=0,Mt=e.width,At=e.height,vt=1,kt=null,xe=null;const Ct=new he(0,0,Mt,At),ie=new he(0,0,Mt,At);let de=!1;const qt=new k0,Ie=new _o;let ge=!1,je=!1;const ue=new Zt,hi=new k,Ne=new he,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ti=!1;function ei(){return Q===null?vt:1}let O=i;function ii(E,U){return e.getContext(E,U)}let fe,pe,ot,we,Pt,Ft,A,b,z,tt,j,at,lt,K,J,rt,yt,I,$,et,st,ut,ft;try{const E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jr}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",pt,!1),O===null){const U="webgl2";if(O=ii(U,E),O===null)throw ii(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(E){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),te("WebGLRenderer: "+E.message),E}function Lt(){fe=new Z5(O),fe.init(),st=new Op(O,fe),pe=new B5(O,fe,t,st),ot=new Up(O,fe),pe.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),C=O.createFramebuffer(),N=O.createFramebuffer(),B=O.createFramebuffer(),we=new j5(O),Pt=new Mp,Ft=new Fp(O,fe,ot,Pt,pe,st,we),A=new K5(P),b=new Jf(O),ut=new O5(O,b),z=new J5(O,b,we,ut),tt=new e3(O,z,b,ut,we),I=new t3(O,pe,Ft),J=new z5(Pt),j=new yp(P,A,fe,pe,ut,J),at=new Vp(P,Pt),lt=new wp,K=new Cp(fe),yt=new F5(P,A,ot,tt,p,l),rt=new Np(P,tt,pe),ft=new Wp(O,we,pe,ot),$=new k5(O,fe,we),et=new Q5(O,fe,we),we.programs=j.programs,P.capabilities=pe,P.extensions=fe,P.properties=Pt,P.renderLists=lt,P.shadowMap=rt,P.state=ot,P.info=we}v!==Je&&(D=new n3(v,e.width,e.height,o,n,s));const it=new Gp(P,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(E){E===void 0||E===vt||(vt=E,this.setSize(Mt,At,!1))},this.getSize=function(E){return E.set(Mt,At)},this.setSize=function(E,U,q=!0){if(it.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=E,At=U,e.width=Math.floor(E*vt),e.height=Math.floor(U*vt),q===!0&&(e.style.width=E+"px",e.style.height=U+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Mt*vt,At*vt).floor()},this.setDrawingBufferSize=function(E,U,q){Mt=E,At=U,vt=q,e.width=Math.floor(E*q),e.height=Math.floor(U*q),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(v===Je){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(nt)},this.getViewport=function(E){return E.copy(Ct)},this.setViewport=function(E,U,q,G){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,U,q,G),ot.viewport(nt.copy(Ct).multiplyScalar(ei()).round())},this.getScissor=function(E){return E.copy(ie)},this.setScissor=function(E,U,q,G){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,U,q,G),ot.scissor(mt.copy(ie).multiplyScalar(ei()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(E){ot.setScissorTest(de=E)},this.setOpaqueSort=function(E){kt=E},this.setTransparentSort=function(E){xe=E},this.getClearColor=function(E){return E.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,q=!0){let G=0;if(E){let V=!1;if(Q!==null){const ht=Q.texture.format;V=g.has(ht)}if(V){const ht=Q.texture.type,St=m.has(ht),ct=yt.getClearColor(),xt=yt.getClearAlpha(),Tt=ct.r,Dt=ct.g,$t=ct.b;St?(y[0]=Tt,y[1]=Dt,y[2]=$t,y[3]=xt,O.clearBufferuiv(O.COLOR,0,y)):(T[0]=Tt,T[1]=Dt,T[2]=$t,T[3]=xt,O.clearBufferiv(O.COLOR,0,T))}else G|=O.COLOR_BUFFER_BIT}U&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),R=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),D!==null&&D.dispose(),yt.dispose(),lt.dispose(),K.dispose(),Ft.dispose(),Pt.dispose(),A.dispose(),tt.dispose(),z.dispose(),ut.dispose(),ft.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Io),it.removeEventListener("sessionend",No),cn.stop()};function Bt(E){E.preventDefault(),Xs("WebGLRenderer: Context Lost."),F=!0}function Et(){Xs("WebGLRenderer: Context Restored."),F=!1;const E=we.autoReset,U=rt.enabled,q=rt.autoUpdate,G=rt.needsUpdate,V=rt.type;Lt(),we.autoReset=E,rt.enabled=U,rt.autoUpdate=q,rt.needsUpdate=G,rt.type=V}function pt(E){te("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Gt(E){const U=E.target;U.removeEventListener("dispose",Gt),ye(U)}function ye(E){ci(E),Pt.remove(E)}function ci(E){const U=Pt.get(E).programs;U!==void 0&&(U.forEach(function(q){j.releaseProgram(q)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,q,G,V,ht){U===null&&(U=Ye);const St=V.isMesh&&V.matrixWorld.determinantAffine()<0,ct=qc(E,U,q,G,V);ot.setMaterial(G,St);let xt=q.index,Tt=1;if(G.wireframe===!0){if(xt=z.getWireframeAttribute(q),xt===void 0)return;Tt=2}const Dt=q.drawRange,$t=q.attributes.position;let bt=Dt.start*Tt,Vt=(Dt.start+Dt.count)*Tt;ht!==null&&(bt=Math.max(bt,ht.start*Tt),Vt=Math.min(Vt,(ht.start+ht.count)*Tt)),xt!==null?(bt=Math.max(bt,0),Vt=Math.min(Vt,xt.count)):$t!=null&&(bt=Math.max(bt,0),Vt=Math.min(Vt,$t.count));const _e=Vt-bt;if(_e<0||_e===1/0)return;ut.setup(V,G,ct,q,xt);let oe,re=$;if(xt!==null&&(oe=b.get(xt),re=et,re.setIndex(oe)),V.isMesh)G.wireframe===!0?(ot.setLineWidth(G.wireframeLinewidth*ei()),re.setMode(O.LINES)):re.setMode(O.TRIANGLES);else if(V.isLine){let Fe=G.linewidth;Fe===void 0&&(Fe=1),ot.setLineWidth(Fe*ei()),V.isLineSegments?re.setMode(O.LINES):V.isLineLoop?re.setMode(O.LINE_LOOP):re.setMode(O.LINE_STRIP)}else V.isPoints?re.setMode(O.POINTS):V.isSprite&&re.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))re.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Fe=V._multiDrawStarts,wt=V._multiDrawCounts,Ge=V._multiDrawCount,ee=xt?b.get(xt).bytesPerElement:1,dn=Pt.get(G).currentProgram.getUniforms();for(let Oe=0;Oe<Ge;Oe++)dn.setValue(O,"_gl_DrawID",Oe),re.render(Fe[Oe]/ee,wt[Oe])}else if(V.isInstancedMesh)re.renderInstances(bt,_e,V.count);else if(q.isInstancedBufferGeometry){const Fe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,wt=Math.min(q.instanceCount,Fe);re.renderInstances(bt,_e,wt)}else re.render(bt,_e)};function Do(E,U,q,G){R!==null&&E.isNodeMaterial&&R.setObject(G,E),ge===!0&&J.setState(E,q,!1),E.transparent===!0&&E.side===ze&&E.forceSinglePass===!1?(E.side=Xe,E.needsUpdate=!0,d0(E,U,G),E.side=bn,E.needsUpdate=!0,d0(E,U,G),E.side=ze):d0(E,U,G)}this.compile=function(E,U,q=null){q===null&&(q=E),R!==null&&R.renderStart(E,U,q),S=K.get(q),S.init(U),w.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),je=this.localClippingEnabled,ge=J.init(this.clippingPlanes,je),ge===!0&&J.setGlobalState(this.clippingPlanes,U),R!==null&&rt.render(S.state.shadowsArray,q,U);const G=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ht=V.material;if(ht)if(Array.isArray(ht))for(let St=0;St<ht.length;St++){const ct=ht[St];Do(ct,q,U,V),G.add(ct)}else Do(ht,q,U,V),G.add(ht)}),S=w.pop(),R!==null&&R.renderEnd(),G},this.compileAsync=function(E,U,q=null){const G=this.compile(E,U,q);return new Promise(V=>{function ht(){if(G.forEach(function(St){const xt=Pt.get(St).currentProgram;(xt===void 0||xt.isReady())&&G.delete(St)}),G.size===0){V(E);return}setTimeout(ht,10)}fe.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let oa=null;function Wc(E){oa&&oa(E)}function Io(){cn.stop()}function No(){cn.start()}const cn=new vc;cn.setAnimationLoop(Wc),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(E){oa=E,it.setAnimationLoop(E),E===null?cn.stop():cn.start()},it.addEventListener("sessionstart",Io),it.addEventListener("sessionend",No),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;R!==null&&R.renderStart(E,U);const q=it.enabled===!0&&it.isPresenting===!0,G=D!==null&&(Q===null||q)&&D.begin(P,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,U,Q),S=K.get(E,w.length),S.init(U),S.state.textureUnits=Ft.getTextureUnits(),w.push(S),ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ie.setFromArrayCamera(U):qt.setFromProjectionMatrix(ue,vi,U.reversedDepth),je=this.localClippingEnabled,ge=J.init(this.clippingPlanes,je),M=lt.get(E,_.length),M.init(),_.push(M),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){const St=P.xr.getDepthSensingMesh();St!==null&&la(St,U,-1/0,P.sortObjects)}la(E,U,0,P.sortObjects),M.finish(),R!==null&&R.updateLights(S.state.lightsArray),P.sortObjects===!0&&M.sort(kt,xe),ti=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ti&&yt.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),ge===!0&&J.beginShadows();const V=S.state.shadowsArray;if(rt.render(V,E,U),ge===!0&&J.endShadows(),(G&&D.hasRenderPass())===!1){const St=M.opaque,ct=M.transmissive;if(S.setupLights(),U.isArrayCamera){const xt=U.cameras;if(ct.length>0)for(let Tt=0,Dt=xt.length;Tt<Dt;Tt++){const $t=xt[Tt];Fo(St,ct,E,$t)}ti&&yt.render(E);for(let Tt=0,Dt=xt.length;Tt<Dt;Tt++){const $t=xt[Tt];Uo(M,E,$t,$t.viewport)}}else ct.length>0&&Fo(St,ct,E,U),ti&&yt.render(E),Uo(M,E,U)}Q!==null&&H===0&&(Ft.updateMultisampleRenderTarget(Q),Ft.updateRenderTargetMipmap(Q)),G&&D.end(P),E.isScene===!0&&E.onAfterRender(P,E,U),ut.resetDefaultState(),W=-1,Z=null,w.pop(),w.length>0?(S=w[w.length-1],Ft.setTextureUnits(S.state.textureUnits),ge===!0&&J.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,R!==null&&R.renderEnd()};function la(E,U,q,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const St=U.isArrayCamera?Ie:qt;if(!E.frustumCulled||E.intersectsFrustum(St)){G&&Ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ue);const ct=tt.update(E),xt=E.material;xt.visible&&M.push(E,ct,xt,q,Ne.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){const St=U.isArrayCamera?Ie:qt;if(!E.frustumCulled||E.intersectsFrustum(St)){const ct=tt.update(E),xt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ne.copy(E.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ne.copy(ct.boundingSphere.center)),Ne.applyMatrix4(E.matrixWorld).applyMatrix4(ue)),Array.isArray(xt)){const Tt=ct.groups;for(let Dt=0,$t=Tt.length;Dt<$t;Dt++){const bt=Tt[Dt],Vt=xt[bt.materialIndex];Vt&&Vt.visible&&M.push(E,ct,Vt,q,Ne.z,bt,U)}}else xt.visible&&M.push(E,ct,xt,q,Ne.z,null,U)}}}const ht=E.children;for(let St=0,ct=ht.length;St<ct;St++)la(ht[St],U,q,G)}function Uo(E,U,q,G){const{opaque:V,transmissive:ht,transparent:St}=E;S.setupLightsView(q),ge===!0&&J.setGlobalState(P.clippingPlanes,q),G&&ot.viewport(nt.copy(G)),V.length>0&&z0(V,U,q),ht.length>0&&z0(ht,U,q),St.length>0&&z0(St,U,q),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Fo(E,U,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){const bt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Ai(1,1,{generateMipmaps:!0,type:bt?Ci:Je,minFilter:Tn,samples:Math.max(4,pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}const ht=S.state.transmissionRenderTarget[G.id],St=G.viewport||nt;ht.setSize(St.z*P.transmissionResolutionScale,St.w*P.transmissionResolutionScale);const ct=P.getRenderTarget(),xt=P.getActiveCubeFace(),Tt=P.getActiveMipmapLevel();P.setRenderTarget(ht),P.getClearColor(Y),_t=P.getClearAlpha(),_t<1&&P.setClearColor(16777215,.5),P.clear(),ti&&yt.render(q);const Dt=P.toneMapping;P.toneMapping=Wi;const $t=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),ge===!0&&J.setGlobalState(P.clippingPlanes,G),z0(E,q,G),Ft.updateMultisampleRenderTarget(ht),Ft.updateRenderTargetMipmap(ht),fe.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Vt=0,_e=U.length;Vt<_e;Vt++){const oe=U[Vt],{object:re,geometry:Fe,material:wt,group:Ge}=oe;if(wt.side===ze&&re.layers.test(G.layers)){const ee=wt.side;wt.side=Xe,wt.needsUpdate=!0,Oo(re,q,G,Fe,wt,Ge),wt.side=ee,wt.needsUpdate=!0,bt=!0}}bt===!0&&(Ft.updateMultisampleRenderTarget(ht),Ft.updateRenderTargetMipmap(ht))}P.setRenderTarget(ct,xt,Tt),P.setClearColor(Y,_t),$t!==void 0&&(G.viewport=$t),P.toneMapping=Dt}function z0(E,U,q){const G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,ht=E.length;V<ht;V++){const St=E[V],{object:ct,geometry:xt,group:Tt}=St;let Dt=St.material;Dt.allowOverride===!0&&G!==null&&(Dt=G),ct.layers.test(q.layers)&&Oo(ct,U,q,xt,Dt,Tt)}}function Oo(E,U,q,G,V,ht){R!==null&&V.isNodeMaterial&&R.setObject(E,V),E.onBeforeRender(P,U,q,G,V,ht),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(P,U,q,G,E,ht),V.transparent===!0&&V.side===ze&&V.forceSinglePass===!1?(V.side=Xe,V.needsUpdate=!0,P.renderBufferDirect(q,U,G,V,E,ht),V.side=bn,V.needsUpdate=!0,P.renderBufferDirect(q,U,G,V,E,ht),V.side=ze):P.renderBufferDirect(q,U,G,V,E,ht),E.onAfterRender(P,U,q,G,V,ht)}function ko(E){let U=0;for(const q of E)q.texture!==null&&U++;return U}function d0(E,U,q){U.isScene!==!0&&(U=Ye);const G=Pt.get(E),V=S.state.lights,ht=S.state.shadowsArray,St=V.state.version,ct=j.getParameters(E,V.state,ht,U,q,S.state.lightProbeGridArray),xt=j.getProgramCacheKey(ct);let Tt=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;const Dt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=A.get(E.envMap||G.environment,Dt),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Tt===void 0&&(E.addEventListener("dispose",Gt),Tt=new Map,G.programs=Tt,G.programVariants=new Map);let $t=Tt.get(xt);if($t!==void 0){if(G.currentProgram===$t&&G.lightsStateVersion===St)return zo(E,ct),$t}else ct.uniforms=j.getUniforms(E),R!==null&&E.isNodeMaterial&&R.build(E,q,ct),E.onBeforeCompile(ct,P),$t=j.acquireProgram(ct,xt),Tt.set(xt,$t),G.uniforms=ct.uniforms;const bt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(bt.clippingPlanes=J.uniform),zo(E,ct),G.needsLights=Yc(E),G.lightsStateVersion=St,G.needsLights&&(bt.ambientLightColor.value=V.state.ambient,bt.sunLights.value=V.state.sun,bt.sunLightShadows.value=V.state.sunShadow,bt.directionalLights.value=V.state.directional,bt.directionalLightShadows.value=V.state.directionalShadow,bt.spotLights.value=V.state.spot,bt.spotLightShadows.value=V.state.spotShadow,bt.rectAreaLights.value=V.state.rectArea,bt.ltc_1.value=V.state.rectAreaLTC1,bt.ltc_2.value=V.state.rectAreaLTC2,bt.pointLights.value=V.state.point,bt.pointLightShadows.value=V.state.pointShadow,bt.hemisphereLights.value=V.state.hemi,bt.sunShadowMatrix.value=V.state.sunShadowMatrix,bt.sunShadowCascade.value=V.state.sunShadowCascade,bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,bt.spotLightMatrix.value=V.state.spotLightMatrix,bt.spotLightMap.value=V.state.spotLightMap,bt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=ko(S.state.lightProbeGridArray),G.currentProgram=$t,G.uniformsList=null,$t}function Xc(E,U,q,G,V){const ht=Pt.get(E),St=ht.currentProgram.id+","+G+","+V;let ct=ht.programVariants.get(St);return ct===void 0?(ct=d0(E,U,q),ht.programVariants.set(St,ct)):(ht.currentProgram=ct,ht.uniformsList=null,ht.outputColorSpace=G,ht.toneMapping=V),ct}function Bo(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Ls.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function zo(E,U){const q=Pt.get(E);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function qc(E,U,q,G,V){U.isScene!==!0&&(U=Ye),Ft.resetTextureUnits();const ht=U.fog,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,ct=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Kt.workingColorSpace,xt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Tt=A.get(G.envMap||St,xt),Dt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,$t=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),bt=!!q.morphAttributes.position,Vt=!!q.morphAttributes.normal,_e=!!q.morphAttributes.color;let oe=Wi;G.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(oe=P.toneMapping);const re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Fe=re!==void 0?re.length:0,wt=Pt.get(G),Ge=S.state.lights;if(ge===!0&&(je===!0||E!==Z)){const le=E===Z&&G.id===W;J.setState(G,E,le)}let ee=!1,dn=!1;G.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ge.state.version||V.isBatchedMesh&&wt.batching===!1||!V.isBatchedMesh&&wt.batching===!0||V.isBatchedMesh&&wt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&wt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&wt.instancing===!1||!V.isInstancedMesh&&wt.instancing===!0||V.isSkinnedMesh&&wt.skinning===!1||!V.isSkinnedMesh&&wt.skinning===!0||V.isInstancedMesh&&wt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&wt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&wt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&wt.instancingMorph===!1&&V.morphTexture!==null||wt.envMap!==Tt||G.fog===!0&&wt.fog!==ht||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==Dt||wt.vertexTangents!==$t||wt.morphTargets!==bt||wt.morphNormals!==Vt||wt.morphColors!==_e||wt.morphTargetsCount!==Fe||wt.numLightProbeGrids!==ko(S.state.lightProbeGridArray)?ee=!0:(wt.outputColorSpace!==ct||wt.toneMapping!==oe)&&(dn=!0):(ee=!0,wt.__version=G.version);let Oe=wt.currentProgram;(ee===!0||dn===!0)&&(Oe=dn===!0?Xc(G,U,V,ct,oe):d0(G,U,V),R&&G.isNodeMaterial&&R.onUpdateProgram(G,Oe,wt));let G0=!1,Yi=!1,un=!1;const Qt=Oe.getUniforms(),Ce=wt.uniforms;if(ot.useProgram(Oe.program)&&(G0=!0,Yi=!0,un=!0),G.id!==W&&(W=G.id,Yi=!0),G0||Z!==E){ot.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Qt.setValue(O,"projectionMatrix",E.projectionMatrix),Qt.setValue(O,"viewMatrix",E.matrixWorldInverse);const be=Qt.map.cameraPosition;be!==void 0&&be.setValue(O,hi.setFromMatrixPosition(E.matrixWorld)),pe.logarithmicDepthBuffer&&Qt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Qt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,Yi=!0,un=!0)}if(wt.needsLights&&(Ge.state.sunShadowMap.length>0&&Qt.setValue(O,"sunShadowMap",Ge.state.sunShadowMap,Ft),Ge.state.directionalShadowMap.length>0&&Qt.setValue(O,"directionalShadowMap",Ge.state.directionalShadowMap,Ft),Ge.state.spotShadowMap.length>0&&Qt.setValue(O,"spotShadowMap",Ge.state.spotShadowMap,Ft),Ge.state.pointShadowMap.length>0&&Qt.setValue(O,"pointShadowMap",Ge.state.pointShadowMap,Ft)),V.isSkinnedMesh){Qt.setOptional(O,V,"bindMatrix"),Qt.setOptional(O,V,"bindMatrixInverse");const le=V.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),Qt.setValue(O,"boneTexture",le.boneTexture,Ft))}V.isBatchedMesh&&(Qt.setOptional(O,V,"batchingTexture"),Qt.setValue(O,"batchingTexture",V._matricesTexture,Ft),Qt.setOptional(O,V,"batchingIdTexture"),Qt.setValue(O,"batchingIdTexture",V._indirectTexture,Ft),Qt.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&Qt.setValue(O,"batchingColorTexture",V._colorsTexture,Ft));const di=q.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&I.update(V,q,Oe),(Yi||wt.receiveShadow!==V.receiveShadow)&&(wt.receiveShadow=V.receiveShadow,Qt.setValue(O,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Ce.envMapIntensity.value=U.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=qp()),Yi){if(Qt.setValue(O,"toneMappingExposure",P.toneMappingExposure),wt.needsLights&&$c(Ce,un),ht&&G.fog===!0&&at.refreshFogUniforms(Ce,ht),at.refreshMaterialUniforms(Ce,G,vt,At,S.state.transmissionRenderTarget[E.id]),wt.needsLights&&wt.numLightProbeGrids>0){const le=x;let be=0;for(const xi of S.state.lightProbeGridArray)xi.texture!==null&&(le.textures[be]=xi.texture,le.min[be]=xi.boundingBox.min,le.max[be]=xi.boundingBox.max,le.resolution[be]=xi.resolution,le.intensity[be]=xi.intensity,be++);for(const xi in le)le[xi].length=be;Ce.probesSH.value=le.textures,Ce.probesMin.value=le.min,Ce.probesMax.value=le.max,Ce.probesResolution.value=le.resolution,Ce.probesIntensity.value=le.intensity}Ls.upload(O,Bo(wt),Ce,Ft)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ls.upload(O,Bo(wt),Ce,Ft),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Qt.setValue(O,"center",V.center),Qt.setValue(O,"modelViewMatrix",V.modelViewMatrix),Qt.setValue(O,"normalMatrix",V.normalMatrix),Qt.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const le=G.uniformsGroups;for(let be=0,xi=le.length;be<xi;be++){const Ho=le[be];ft.update(Ho,Oe),ft.bind(Ho,Oe)}}return Oe}function $c(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Yc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,U,q){const G=Pt.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Pt.get(E.texture).__webglTexture=U,Pt.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){const q=Pt.get(E);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,q=0){Q=E,X=U,H=q;let G=null,V=!1,ht=!1;if(E){const ct=Pt.get(E);if(ct.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(O.FRAMEBUFFER,ct.__webglFramebuffer),nt.copy(E.viewport),mt.copy(E.scissor),Ut=E.scissorTest,ot.viewport(nt),ot.scissor(mt),ot.setScissorTest(Ut),W=-1;return}else if(ct.__webglFramebuffer===void 0)Ft.setupRenderTarget(E);else if(ct.__hasExternalTextures)Ft.rebindTextures(E,Pt.get(E.texture).__webglTexture,Pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Dt=E.depthTexture;if(ct.__boundDepthTexture!==Dt){if(Dt!==null&&Pt.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(E)}}const xt=E.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ht=!0);const Tt=Pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Tt[U])?G=Tt[U][q]:G=Tt[U],V=!0):E.samples>0&&Ft.useMultisampledRTT(E)===!1?G=Pt.get(E).__webglMultisampledFramebuffer:Array.isArray(Tt)?G=Tt[q]:G=Tt,nt.copy(E.viewport),mt.copy(E.scissor),Ut=E.scissorTest}else nt.copy(Ct).multiplyScalar(vt).round(),mt.copy(ie).multiplyScalar(vt).round(),Ut=de;if(q!==0&&(G=C),ot.bindFramebuffer(O.FRAMEBUFFER,G)&&ot.drawBuffers(E,G),ot.viewport(nt),ot.scissor(mt),ot.setScissorTest(Ut),V){const ct=Pt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,ct.__webglTexture,q)}else if(ht){const ct=U;for(let xt=0;xt<E.textures.length;xt++){const Tt=Pt.get(E.textures[xt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+xt,Tt.__webglTexture,q,ct)}}else if(E!==null&&q!==0){const ct=Pt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ct.__webglTexture,q)}W=-1};function Go(E){const U=Pt.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=pe.textureFormatReadable(E.format),U.__typeReadable=pe.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,q,G,V,ht,St,ct=0){if(!(E&&E.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt){const Tt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,xt);try{const Dt=E.textures[ct],$t=Dt.format,bt=Dt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ct);const Vt=Go(Dt);if(Vt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&q>=0&&q<=E.height-V&&O.readPixels(U,q,G,V,st.convert($t),st.convert(bt),ht)}finally{ot.bindFramebuffer(O.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(E,U,q,G,V,ht,St,ct=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt)if(U>=0&&U<=E.width-G&&q>=0&&q<=E.height-V){const Tt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,xt);const Dt=E.textures[ct],$t=Dt.format,bt=Dt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ct);const Vt=Go(Dt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,_e),O.bufferData(O.PIXEL_PACK_BUFFER,ht.byteLength,O.STREAM_READ),O.readPixels(U,q,G,V,st.convert($t),st.convert(bt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(O.READ_FRAMEBUFFER,Tt);const oe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Wu(O,oe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,_e),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ht),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(_e),O.deleteSync(oe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,q=0){const G=Math.pow(2,-q),V=Math.floor(E.image.width*G),ht=Math.floor(E.image.height*G),St=U!==null?U.x:0,ct=U!==null?U.y:0;Ft.setTexture2D(E,0),ot.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,St,ct,V,ht),ot.unbindTexture()},this.copyTextureToTexture=function(E,U,q=null,G=null,V=0,ht=0){let St,ct,xt,Tt,Dt,$t,bt,Vt,_e;const oe=E.isCompressedTexture?E.mipmaps[ht]:E.image;if(q!==null)St=q.max.x-q.min.x,ct=q.max.y-q.min.y,xt=q.isBox3?q.max.z-q.min.z:1,Tt=q.min.x,Dt=q.min.y,$t=q.isBox3?q.min.z:0;else{const Qt=Math.pow(2,-V);St=Math.floor(E.width*Qt),ct=Math.floor(E.height*Qt),E.isDataArrayTexture?xt=oe.depth:E.isData3DTexture?xt=Math.floor(oe.depth*Qt):xt=1,Tt=0,Dt=0,$t=0}G!==null?(bt=G.x,Vt=G.y,_e=G.z):(bt=0,Vt=0,_e=0);const re=st.convert(U.format),Fe=st.convert(U.type);let wt;U.isData3DTexture?(Ft.setTexture3D(U,0),wt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ft.setTexture2DArray(U,0),wt=O.TEXTURE_2D_ARRAY):(Ft.setTexture2D(U,0),wt=O.TEXTURE_2D),ot.activeTexture(O.TEXTURE0),ot.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ot.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ot.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const Ge=ot.getParameter(O.UNPACK_ROW_LENGTH),ee=ot.getParameter(O.UNPACK_IMAGE_HEIGHT),dn=ot.getParameter(O.UNPACK_SKIP_PIXELS),Oe=ot.getParameter(O.UNPACK_SKIP_ROWS),G0=ot.getParameter(O.UNPACK_SKIP_IMAGES);ot.pixelStorei(O.UNPACK_ROW_LENGTH,oe.width),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,oe.height),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Tt),ot.pixelStorei(O.UNPACK_SKIP_ROWS,Dt),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,$t);const Yi=E.isDataArrayTexture||E.isData3DTexture,un=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const Qt=Pt.get(E),Ce=Pt.get(U),di=Pt.get(Qt.__renderTarget),le=Pt.get(Ce.__renderTarget);ot.bindFramebuffer(O.READ_FRAMEBUFFER,di.__webglFramebuffer),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let be=0;be<xt;be++)Yi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.get(E).__webglTexture,V,$t+be),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.get(U).__webglTexture,ht,_e+be)),O.blitFramebuffer(Tt,Dt,Tt+St,Dt+ct,bt,Vt,bt+St,Vt+ct,O.DEPTH_BUFFER_BIT,O.NEAREST);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Pt.has(E)){const Qt=Pt.get(E),Ce=Pt.get(U);ot.bindFramebuffer(O.READ_FRAMEBUFFER,N),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let di=0;di<xt;di++)Yi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qt.__webglTexture,V,$t+di):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qt.__webglTexture,V),un?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.__webglTexture,ht,_e+di):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ce.__webglTexture,ht),V!==0?O.blitFramebuffer(Tt,Dt,Tt+St,Dt+ct,bt,Vt,bt+St,Vt+ct,O.COLOR_BUFFER_BIT,O.NEAREST):un?O.copyTexSubImage3D(wt,ht,bt,Vt,_e+di,Tt,Dt,St,ct):O.copyTexSubImage2D(wt,ht,bt,Vt,Tt,Dt,St,ct);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else un?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(wt,ht,bt,Vt,_e,St,ct,xt,re,Fe,oe.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(wt,ht,bt,Vt,_e,oe.width,oe.height,xt,re,oe.data):O.texSubImage3D(wt,ht,bt,Vt,_e,St,ct,xt,re,Fe,oe):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ht,bt,Vt,St,ct,re,Fe,oe.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ht,bt,Vt,oe.width,oe.height,re,oe.data):O.texSubImage2D(O.TEXTURE_2D,ht,bt,Vt,St,ct,re,Fe,oe);ot.pixelStorei(O.UNPACK_ROW_LENGTH,Ge),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ee),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,dn),ot.pixelStorei(O.UNPACK_SKIP_ROWS,Oe),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,G0),ht===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(wt),ot.unbindTexture()},this.initRenderTarget=function(E){Pt.get(E).__webglFramebuffer===void 0&&Ft.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ft.setTextureCube(E,0):E.isData3DTexture?Ft.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ft.setTexture2DArray(E,0):Ft.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){X=0,H=0,Q=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const hh="islandColony.showSigns",Yp=3e4;class Kp{constructor(){L(this,"world");L(this,"modeV",{kind:"select"});L(this,"speedV",1);L(this,"sel",null);L(this,"pend",null);L(this,"roadDrag",null);L(this,"cover",null);L(this,"touch",!1);L(this,"showSigns",Cd(hh,!0));L(this,"photoHour",null);L(this,"hud");L(this,"audio",new Pd);L(this,"acc",0);L(this,"turned",null);L(this,"fixing",!1);L(this,"played");L(this,"session");L(this,"hiddenAt",0);L(this,"sinceSave",0);({world:this.world,played:this.played}=Jc()),this.session=u0(this.world)}visit(t,e){this.focus(t,e)}happened(t){}canReal(){return Qc(this.world.s.themeId)}isReal(){return!1}setReal(t){this.save(),jc(t)}get theme(){return Ld[this.world.s.themeId]}mode(){return this.modeV}setMode(t){tr(this.world)&&(t={kind:"select"}),this.modeV=t,this.pend=null,this.fixing=!1,this.roadDrag=null,t.kind!=="select"&&(this.cover=null,this.sel=null),this.hud.refresh()}speed(){return this.speedV}setSpeed(t){this.speedV=t,this.hud.refresh()}selected(){return this.sel}select(t){var e;tr(this.world)&&t&&t.kind!=="building"||(((e=this.pend)==null?void 0:e.kind)==="settle"&&!((t==null?void 0:t.kind)==="ship"&&t.id===this.pend.ship)&&(this.pend=null),this.sel=t,this.hud.refresh())}coverage(){return this.cover}setCoverage(t){t&&(this.sel=null,this.modeV.kind!=="select"&&this.setMode({kind:"select"})),this.cover=t,this.stale(),this.hud.refresh()}signsOn(){return this.showSigns}setSigns(t){this.showSigns=t;try{localStorage.setItem(hh,t?"1":"0")}catch{}this.stale()}sfx(t){this.audio.sfx(t)}audioLevel(t){return this.audio.settings[t]}setAudioLevel(t,e){this.audio.unlock(),this.audio.setLevel(t,e)}setPhoto(t){this.photoHour=t?this.hour():null,t&&(this.select(null),this.setCoverage(null)),this.stale()}studio(){return{can:[],on:[],film:0}}setStudio(t,e){}film(t){t(null)}photoAt(){return this.photoHour??0}setPhotoHour(t){this.photoHour=t}hour(){return this.photoHour??Dd((this.world.s.tick+this.acc*Vo/1e3)/Os)}canTilt(){return!1}tilted(){return!1}toggleTilt(){}run(t){var n;let e=0;const i=this.world;if(this.speedV>0&&!this.hud.waiting&&!i.s.gameOver&&!((n=i.s.campaign)!=null&&n.dialogue)){this.acc+=t*this.speedV;const s=1e3/Vo;let r=0;for(;this.acc>=s&&r<40;)i.tick(),this.acc-=s,r++;r>=40&&(this.acc=0),e=Math.min(.25,t/1e3)*this.speedV}if(i.events.length){for(const s of i.events){this.hud.onEvent(s),this.happened(s);const r=Id(s);r&&this.audio.sfx(r)}i.events=[]}return this.sinceSave+=t,this.sinceSave>Yp&&this.save(),e}save(){if(this.played){Wo(this.world);const t=u0(this.world);H0(this.world)&&t.tick>this.session.tick&&Nd(this.world.s.themeId,{from:this.session,to:t,at:Date.now(),news:this.hud.newsTexts()})}this.sinceSave=0}watchPage(t){window.addEventListener("pagehide",()=>this.save()),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){this.save(),this.hiddenAt=Date.now();return}t();const e=this.played&&H0(this.world)&&this.hiddenAt&&Date.now()-this.hiddenAt>Ud&&!this.hud.titleOpen?Fd(this.world.s.themeId):null;e&&(this.hud.showRecap(e),this.session=u0(this.world)),this.hiddenAt=0})}progress(t){return t!==this.world.s.themeId||!H0(this.world)?td(t):this.played?{day:this.world.day(),population:this.world.population()}:null}newGame(t,e=this.world.s.themeId){this.save(),this.open(ed(t,e))}resumeWeek(t){const e=id(t);return e?(this.save(),this.open(e),!0):!1}switchWorld(t){if(t===this.world.s.themeId&&H0(this.world)){nd(t);return}this.save(),this.open(sd(t)??ad.newGame(rd(),t))}loadSlot(t){const e=od(this.world.s.themeId,t);return!e||e.s.themeId!==this.world.s.themeId?!1:(this.open(e),!0)}growIslands(){if(!Od(this.world))return 0;const t=this.world.s.themeId,e=Array.from({length:ld},(n,s)=>s+1).find(n=>!hd(t,n))??0,i=e&&cd(t,e,this.world)?e:0;return this.open(kd(this.world)),i}open(t){if(this.world=t,this.played=!0,dd(t),!this.shows(t.s.themeId)){this.session=u0(t),Wo(t),this.played=!1,this.reopen();return}this.session=u0(t),this.cover=null,this.sel=null,this.acc=0,this.hud.worldChanged(),this.changed(),this.setMode({kind:"select"}),this.save()}currentIsland(){var r,o;const t=this.world;if(((r=this.sel)==null?void 0:r.kind)==="building"){const l=t.building(this.sel.id);if(l&&l.owner===se)return t.islandOf(l)}if(((o=this.sel)==null?void 0:o.kind)==="ship"){const l=t.ship(this.sel.id),h=l?t.dockedIsland(l):-1;if(h>=0)return h}const e=this.middle(),i=t.islandAt(Math.floor(e.x),Math.floor(e.y));if(i>=0&&t.colony(i))return i;let n=t.s.home,s=1/0;for(const l of t.s.colonies){const h=t.islandCentre(l.island),c=Math.hypot(h.x-e.x,h.y-e.y);c<s&&(s=c,n=l.island)}return n}doFix(t){const e=this.world;if(t.kind==="panel"||t.kind==="locked")return;const i=e.building(t.id);if(!i)return;const n=(r,o)=>{this.focus(r-1,o-1),this.hud.refresh()};if(t.kind==="select"){this.select({kind:"building",id:i.id}),this.focus(i.x,i.y);return}if(t.kind==="move"){this.setMode({kind:"move",id:i.id,type:i.type}),this.focus(i.x,i.y);return}if(t.kind==="road"){const r=e.roadToJoin(i.id);if(!r){this.focus(i.x,i.y),this.hud.toast(e.isConnected(i.id)?"It is joined now.":"A road can’t get there. Try moving the building.");return}this.setMode({kind:"build",type:"road"}),this.pend={kind:"road",...r},this.fixing=!0,n((r.from.x+r.to.x+1)/2,(r.from.y+r.to.y+1)/2);return}const s=Bd(e,t.type,e.islandOf(i),t.id);if(this.setMode({kind:"build",type:t.type}),!s){this.hud.toast("There is no good free spot for it here. Clear some room, or pick a place yourself."),this.focus(i.x,i.y);return}this.planAt(t.type,s.x,s.y),this.fixing=!0,n(s.x+Ee[t.type].w/2,s.y+Ee[t.type].h/2)}planAt(t,e,i,n){const s=n?this.world.building(n):void 0;this.pend={kind:"building",type:t,x:e,y:i,move:n,turn:s?s.facing??0:this.turned??this.facing(t,e,i)}}slidePlan(t){var i,n;if(((i=this.pend)==null?void 0:i.kind)==="layout"){const s=ws(this.pend.layout,t);s.kind==="layout"&&(s.x!==this.pend.x||s.y!==this.pend.y)&&(this.pend=s,this.hud.refresh());return}if(((n=this.pend)==null?void 0:n.kind)!=="building")return;const e=this.world.anchorFor(this.pend.type,t.x,t.y);e.x===this.pend.x&&e.y===this.pend.y||(this.pend={...this.pend,x:e.x,y:e.y,turn:this.pend.move||this.turned!==null?this.pend.turn:this.facing(this.pend.type,e.x,e.y)},this.hud.refresh())}canTurn(){var i;const t=this.pend,e=((i=this.sel)==null?void 0:i.kind)==="building"?this.world.building(this.sel.id):void 0;return this.modeV.kind==="paste"?!0:(t==null?void 0:t.kind)==="building"?this.turnable(t.type,t.move?this.world.building(t.move):void 0):!!e&&e.owner===se&&this.turnable(e.type,e)}turn(){var t,e;if(this.canTurn()){if(this.modeV.kind==="paste"){this.modeV={kind:"paste",layout:zd(this.modeV.layout)},((t=this.pend)==null?void 0:t.kind)==="layout"&&(this.pend=Gd(this.pend)),this.hud.refresh();return}if(((e=this.pend)==null?void 0:e.kind)==="building")this.pend={...this.pend,turn:this.pend.turn+1},this.pend.move||(this.turned=this.pend.turn%4);else if(this.sel){const i=this.world.building(this.sel.id);i.facing=((i.facing??0)+1)%4}this.hud.refresh()}}undo(){const t=this.world.undoable();if(!t||!this.world.undo())return;const e=this.theme.buildings[t.type].name;this.sel=null,this.audio.sfx("demolish"),this.hud.toast(t.layout?`Took all ${t.n} back. You got the full price back.`:t.kind==="move"?`The ${e} is back where it was.`:`Took back the ${e}${t.n>1?` (${t.n})`:""}. You got the full price back.`),this.hud.refresh()}isRoadMode(){return this.modeV.kind==="build"&&this.modeV.type==="road"}draws(){return Hd(this.modeV)}cancelOrExit(){if(this.pend){this.cancelPending();return}this.setMode({kind:"select"}),this.select(null)}insidePending(t){const e=this.pend;if((e==null?void 0:e.kind)==="layout")return Vd(e,t);if(!e||e.kind!=="building")return!1;const i=Ee[e.type],n=i.w===1?.6:.25;return t.x>=e.x-n&&t.x<e.x+i.w+n&&t.y>=e.y-n&&t.y<e.y+i.h+n}runTool(t){const e=Wd(this.world,t);if(this.pend=null,this.audio.sfx(e.ok?"build":"error"),e.say)this.hud.toast(e.say);else if(!e.ok){const i=Ko(this.world,this.theme,t);"reason"in i&&i.reason&&this.hud.toast(i.reason)}e.next?this.setMode(e.next):this.hud.refresh()}endDrag(t,e){const i=bs(this.modeV,t,e);if(i){i.kind==="mark"||this.touch?(this.pend=i,this.hud.refresh()):this.runTool(i);return}this.touch?(this.pend={kind:"road",from:t,to:e},this.hud.refresh()):this.buildRoad(t,e)}buildRoad(t,e){const i=this.world,n=i.roadRoute(t,e);if(!n)return this.hud.toast("A road can’t reach there."),this.audio.sfx("error"),0;let s=0;return i.asOneStep("road",t.x,t.y,()=>{var r;for(const o of n.tiles){if(((r=i.buildingAt(o.x,o.y))==null?void 0:r.type)==="road")continue;const l=i.place("road",o.x,o.y);if(l.ok)s++;else{this.hud.toast(f0(this.theme,l.code,l.good)),this.audio.sfx("error");break}}}),s&&(this.audio.sfx("build"),this.hud.refresh()),s}pending(){const t=this.pend,e=this.world;if(!t)return null;if(er(t))return Ko(e,this.theme,t);if(t.kind==="settle"){const s=e.ship(t.ship);return s?{kind:"settle",ok:!0,island:t.island,ship:s.id}:null}if(t.kind==="road"){const s=e.roadRoute(t.from,t.to),r=((s==null?void 0:s.newTiles)??0)*(Ee.road.cost.gold??0);return{kind:"road",ok:!!s&&s.newTiles>0&&e.s.gold>=r,tiles:(s==null?void 0:s.newTiles)??0,cost:{gold:r},reason:s?e.s.gold<r?`Not enough ${this.theme.gold}.`:void 0:"A road can’t reach there."}}const i=t.move?e.building(t.move):void 0;if(t.move&&!i)return null;const n=i?e.canMove(i.id,t.x,t.y):e.canPlace(t.type,t.x,t.y);return{kind:"building",type:t.type,ok:n.ok,move:!!i,cost:i?{}:Ee[t.type].cost,reason:n.ok?void 0:f0(this.theme,n.code,n.good),efficiency:e.estimateEfficiency(t.type,t.x,t.y,i),homes:Ee[t.type].serviceRadius?e.homesInReach(t.type,t.x,t.y,i==null?void 0:i.level).length:null,island:e.islandAt(t.x,t.y),warn:Zo(e,this.theme,t.type,t.x,t.y,t.move)}}confirmPending(){const t=this.pend,e=this.world;if(t){if(er(t)){this.runTool(t);return}if(t.kind==="settle")this.pend=null,e.settle(t.ship,t.x,t.y)?this.hud.toast(`Setting sail for ${this.hud.islandLabel(t.island)}.`):(this.hud.toast("Your ship can’t land there any more."),this.audio.sfx("error"));else if(t.kind==="road"){if(this.pend=null,this.buildRoad(t.from,t.to),this.fixing){this.setMode({kind:"select"});return}}else if(t.move){const i=e.building(t.move),n=e.move(t.move,t.x,t.y);if(this.audio.sfx(n.ok?"build":"error"),!n.ok){this.hud.toast(f0(this.theme,n.code,n.good));return}i&&(i.facing=t.turn%4),this.setMode({kind:"select"});return}else{const i=e.place(t.type,t.x,t.y);if(this.audio.sfx(i.ok?"build":"error"),!i.ok){this.hud.toast(f0(this.theme,i.code,i.good));return}if(e.building(i.id).facing=t.turn%4,this.pend=null,t.type==="depot"||this.fixing){const n=this.fixing&&Ee[t.type].kind!=="shipyard"&&!e.isConnected(i.id);this.setMode({kind:"select"}),n&&e.roadToJoin(i.id)&&this.doFix({kind:"road",id:i.id});return}}this.hud.refresh()}}askSettle(t,e,i){const n=this.world.settleSpot(t,e,i);return n?(this.pend={kind:"settle",ship:t,x:n.x+.5,y:n.y+.5,island:n.island},this.hud.refresh(),!0):!1}cancelPending(){if(this.pend=null,this.fixing){this.setMode({kind:"select"});return}this.hud.refresh()}tap(t,e){var u,d,p,v,g,m,y,T;const i=this.world,n=this.modeV,s={x:Math.floor(t.x),y:Math.floor(t.y)},r=Xd(n);if(n.kind==="copy"||r){const x=this.pend,M=(x==null?void 0:x.kind)==="line"||(x==null?void 0:x.kind)==="mark"?x.from:s;if(r&&!this.touch){this.runTool(bs(n,s,s));return}this.pend=bs(n,M,s),this.hud.refresh();return}if(n.kind==="paste"){if(!this.touch&&!this.pend){this.runTool(ws(n.layout,t));return}if(this.insidePending(t)){this.confirmPending();return}this.pend=ws(((u=this.pend)==null?void 0:u.kind)==="layout"?this.pend.layout:n.layout,t),this.hud.refresh();return}if(n.kind==="build"){if(n.type==="road"){if(!this.touch){this.buildRoad(s,s);return}const M=this.pend;this.pend=(M==null?void 0:M.kind)==="road"?{kind:"road",from:M.from,to:s}:{kind:"road",from:s,to:s},this.hud.refresh();return}const x=i.anchorFor(n.type,t.x,t.y);if(!this.touch&&!this.pend){const M=Zo(i,this.theme,n.type,x.x,x.y),S=this.turned??this.facing(n.type,x.x,x.y),_=i.place(n.type,x.x,x.y);this.audio.sfx(_.ok?"build":"error"),_.ok&&(i.building(_.id).facing=S),_.ok?M?this.hud.toast(M):n.type==="depot"&&this.setMode({kind:"select"}):this.hud.toast(f0(this.theme,_.code,_.good)),this.hud.refresh();return}if(this.insidePending(t)){this.confirmPending();return}this.planAt(n.type,x.x,x.y),this.hud.refresh();return}if(n.kind==="move"){if(this.insidePending(t)){this.confirmPending();return}const x=i.anchorFor(n.type,t.x,t.y),M=((d=this.pend)==null?void 0:d.kind)==="building"?this.pend.turn:void 0;this.planAt(n.type,x.x,x.y,n.id),M!==void 0&&((p=this.pend)==null?void 0:p.kind)==="building"&&(this.pend.turn=M),this.hud.refresh();return}const o=e??(i.isSeen(s.x,s.y)?i.buildingAt(s.x,s.y):void 0);if(n.kind==="demolish"){if(!o||o.owner!==se)return;if(o.type==="depot"){this.hud.toast("The depot cannot be demolished.");return}const x=()=>{i.demolish(o.id)&&this.audio.sfx("demolish")};o.type==="road"?x():this.hud.askDemolish(o,x);return}const l=i.shipAt(t.x,t.y),h=!l&&qd(i,t);if(h){const x=((v=this.sel)==null?void 0:v.kind)==="ship"?i.ship(this.sel.id):void 0,M=((g=this.theme.ports[h.id-1])==null?void 0:g.name)??"";if((x==null?void 0:x.owner)===se&&!i.battleOf(x)&&i.portNear(x)!==h&&i.moveShip(x.id,h.x,h.y)){this.hud.toast(`Sailing to ${M}.`),this.hud.refresh();return}this.select({kind:"port",id:h.id});return}if(l){const x=((m=this.sel)==null?void 0:m.kind)==="ship"?i.ship(this.sel.id):void 0;if((x==null?void 0:x.owner)===se&&ud(x.type)&&(l.type==="raider"||l.type==="rivalWarship")&&i.moveShip(x.id,Math.round(l.x),Math.round(l.y))){this.hud.toast(l.type==="raider"&&((y=i.s.raider)==null?void 0:y.status)==="demand"?"Sailing up to them. The fight starts once you refuse to pay.":"Sailing in to fight."),this.hud.refresh();return}this.select({kind:"ship",id:l.id});return}const c=((T=this.sel)==null?void 0:T.kind)==="ship"?i.ship(this.sel.id):void 0;if(c&&i.battleOf(c)){this.hud.toast("Its soldiers are fighting ashore. Retreat first to sail away.");return}if(c&&c.owner===se){this.pend=null;const x=(M,S,_)=>i.moveShip(c.id,M,S)?(this.hud.toast(_),this.hud.refresh(),!0):!1;if((o==null?void 0:o.type)==="depot"&&o.owner===se){if(x(o.x,o.y,`Sailing to ${this.hud.islandLabel(i.islandOf(o))}.`))return}else if(!o||o.type==="road"){if(this.askSettle(c.id,t.x,t.y))return;const M=i.isSeen(s.x,s.y)?i.islandAt(s.x,s.y):-1,S=M>=0&&!i.colony(M)&&!i.rivalOn(M);if(x(t.x,t.y,S&&!fd(c.type)?`Sailing there. Only a ${this.theme.ships.trader.name} can settle a new island.`:"Sailing there."))return;if(i.isSea(s.x,s.y)){this.hud.toast("Your ship can’t find a way there.");return}}}if(!o&&!this.sel){const x=Zr(i),M=(_,w)=>!!_&&Math.hypot(_.x+.5-t.x,_.y+.5-t.y)<w,S=M(x.mystery,1.6)?"Something is glowing under the water. Sail a ship there to find out what.":M(kh(i),1.6)?"This is where your clue leads. Sail any ship close by.":M(x.captain.hideout,1.8)?`The raiders’ hideout. Sail a ${this.theme.ships.warship.name} with soldiers next to it and attack.`:x.treasure&&x.treasure.clue>=3&&M(x.treasure,1.4)?"The treasure is buried here. Send any ship close by.":x.finds.some(_=>!_.done&&i.isSeen(_.x,_.y)&&M(_,1.5))?"There is something here. Sail any ship close to this shore to look.":"";if(S){this.hud.toast(S);return}}const f=!o&&!this.sel&&i.isSea(s.x,s.y)?this.nameAt(t):-1;if(f>=0){this.hud.askRename(f);return}this.select(o&&o.type!=="road"?{kind:"building",id:o.id}:null)}}const Pc=4,Zp=.55,Jp=1.5,Lc={rain:0,cloud:0,wet:0},Qp={rain:1,cloud:1,wet:1},M0=(a,t,e)=>{const i=Math.max(0,Math.min(1,(e-a)/(t-a)));return i*i*(3-2*i)},gs=(a,t,e)=>{let i=Math.imul(a^t*374761393,668265263)^Math.imul(e+1,1274126177);return i=Math.imul(i^i>>>13,1103515245),((i^i>>>16)>>>0)/4294967296};function ch(a,t){if(t<1||gs(a,t,0)>Zp)return null;const e=t*Pc+.4+gs(a,t,1)*1.6;return{from:e,to:e+.9+gs(a,t,2)*.7,hard:.45+.55*gs(a,t,3)}}function jp(a,t){const e=Math.floor(a/Pc),i={...Lc};for(const n of[ch(t,e-1),ch(t,e)])n&&(i.rain=Math.max(i.rain,n.hard*M0(n.from,n.from+.12,a)*(1-M0(n.to-.18,n.to,a))),i.cloud=Math.max(i.cloud,M0(n.from-.3,n.from,a)*(1-M0(n.to-.05,n.to+.35,a))),i.wet=Math.max(i.wet,a<n.from?0:a<n.to?M0(n.from,n.from+.35,a):1-(a-n.to)/Jp));return i.wet=Math.max(0,i.wet),i}const dh=15,uh=["video/mp4;codecs=avc1.64002A,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"],t4=12e6,e4=5;let _s="";const Dc=()=>typeof MediaRecorder>"u"?[]:uh.filter((a,t)=>MediaRecorder.isTypeSupported(a)&&!(t===1&&MediaRecorder.isTypeSupported(uh[0]))),Ic=a=>({mimeType:a,videoBitsPerSecond:t4,videoKeyFrameIntervalDuration:1e3}),i4=a=>typeof a.captureStream=="function"&&Dc().length>0;function n4(a,t){return new Promise(e=>{let i=0;const n=new MediaRecorder(a,Ic(t.replace(/,(mp4a|opus).*/,""))),s=o=>{window.clearTimeout(r),n.ondataavailable=n.onerror=null,n.state!=="inactive"&&n.stop(),e(o)},r=window.setTimeout(()=>s(!1),e4*1e3);n.ondataavailable=o=>{i+=o.data.size,i>2500&&s(!0)},n.onerror=()=>s(!1),n.start(200)})}function s4(a){return new Promise(t=>{const e=document.createElement("video"),i=URL.createObjectURL(a),n=s=>{URL.revokeObjectURL(i),t(s)};e.muted=!0,e.preload="metadata",e.onloadedmetadata=()=>n(e.videoWidth>0),e.onerror=()=>n(!1),e.src=i})}class a4{constructor(t,e,i){L(this,"recorder",null);L(this,"parts",[]);L(this,"timer",0);L(this,"from",0);L(this,"over",!1);L(this,"picture");this.sound=e,this.done=i,this.picture=t.captureStream(30),this.begin().catch(()=>this.end(null))}async begin(){var t;for(const e of _s?[_s]:Dc()){const i=await n4(this.picture,e).catch(()=>!1);if(this.over)return;if(!i){_s="";continue}_s=e;const n=this.recorder=new MediaRecorder(new MediaStream([...this.picture.getVideoTracks(),...((t=this.sound)==null?void 0:t.getAudioTracks())??[]]),Ic(e));n.ondataavailable=s=>{s.data.size&&this.parts.push(s.data)},n.onerror=()=>this.end(null),n.onstop=()=>{const s=new Blob(this.parts,{type:e.split(";")[0]});s4(s).then(r=>this.end(r?s:null))},n.start(1e3),this.from=performance.now(),this.timer=window.setTimeout(()=>this.stop(),dh*1e3);return}this.end(null)}get left(){return this.from?Math.max(1,Math.ceil(dh-(performance.now()-this.from)/1e3)):-1}stop(){this.recorder&&this.recorder.state!=="inactive"&&this.recorder.stop()}drop(){this.recorder&&(this.recorder.onstop=null),this.stop(),this.end(null)}end(t){this.over||(this.over=!0,window.clearTimeout(this.timer),this.picture.getTracks().forEach(e=>e.stop()),this.done(t))}}let Eo=0,Vr=0,Nc=0,Wr=0,Zs=0,fh=0;function ph(a,t,e=0){Eo=Vr=0,Wr=a,Zs=t,Nc=e}const mh=()=>{Vr++,Zs&&Bh(fh=Math.max(fh,Math.min(.99,Wr+(Zs-Wr)*(Vr/Math.max(Eo,Nc)))))};function r4(a){return Eo++,a.then(mh,mh),a}function o4(){Zs=0,Bh(1)}const l4={v:7957,i:34221,box:1.5},h4={v:7503,i:40086,box:1.5},c4={v:3473,i:16803,box:1.5},d4={v:4056,i:18483,box:1.5},u4={fountain:l4,garden:h4,lantern:c4,statue:d4},f4=""+new URL("decor-DORLDSMt.bin",import.meta.url).href,p4=""+new URL("kinds-coast-D2KnszJZ.bin",import.meta.url).href,m4={file:"coast_barracks_l1.c5dbf710",w:512,h:640,v:420,high:.75,small:[[-.398,.002,-.688,2,262,68,90,.5,.9009,.4972],[.062,.004,-.636,74,262,71,90,.5,.8969,.4972],[.203,0,.242,2,457,48,34,.5,.8082,.1878],[-.068,0,.619,2,415,59,38,.5,.9737,.2099],[-.488,0,.543,369,262,62,64,.5,.9844,.3536],[.367,0,.43,2,594,22,25,.5,.92,.1381],[.279,.003,-.451,482,561,20,28,.5,.8871,.1547],[.209,0,-.299,28,594,23,25,.5,.8592,.1381],[-.144,.001,-.294,162,356,42,52,.5,.8885,.2873],[.601,.003,.466,452,356,53,40,.5,.822,.221]]},g4={file:"coast_barracks_l2.6681144e",w:640,h:736,v:948,high:.914,small:[[-.398,.002,-.688,369,2,68,90,.5,.9009,.4972],[.062,.004,-.636,441,2,71,90,.5,.8969,.4972],[.203,0,.242,65,473,48,34,.5,.8082,.1878],[-.068,0,.619,2,473,59,38,.5,.9737,.2099],[-.488,0,.543,244,262,62,64,.5,.9844,.3536],[.367,0,.43,163,623,22,25,.5,.92,.1381],[.279,.003,-.451,108,623,20,28,.5,.8871,.1547],[.209,0,-.299,189,623,23,25,.5,.8592,.1381],[-.089,.002,-.301,310,262,34,52,.5,.9069,.2873],[-.194,.004,.108,374,262,38,50,.5,.8936,.2762],[.499,.002,-.714,132,623,27,26,.5,.8462,.1436],[.61,.001,.476,416,262,58,48,.5,.8392,.2652],[.344,.855,-.063,337,333,38,46,.1053,.9783,.2541]]},_4={file:"coast_barracks_l3.0d8900c3",w:640,h:736,v:1062,high:1.097,small:[[-.398,.002,-.688,369,2,68,90,.5,.9009,.4972],[.062,.004,-.636,441,2,71,90,.5,.8969,.4972],[.203,0,.242,2,471,48,34,.5,.8082,.1878],[-.068,0,.619,489,428,59,38,.5,.9737,.2099],[-.488,0,.543,244,262,62,64,.5,.9844,.3536],[.367,0,.43,189,617,22,25,.5,.92,.1381],[.279,.003,-.451,559,581,20,28,.5,.8871,.1547],[.209,0,-.299,215,617,23,25,.5,.8592,.1381],[-.089,.002,-.301,310,262,34,52,.5,.9069,.2873],[-.194,.004,.108,374,262,38,50,.5,.8936,.2762],[.499,.002,-.714,158,617,27,26,.5,.8462,.1436],[.61,.001,.476,416,262,58,48,.5,.8392,.2652],[.648,1.104,-.07,583,581,35,28,.1143,.9643,.1547]]},v4={file:"coast_bathhouse_l1.9908c04f",w:512,h:640,v:654,high:.804,small:[[-.023,.002,-.548,220,332,34,42,.5,.8848,.232],[-.162,.001,-.577,217,547,25,29,.5,.8703,.1602],[-.003,.003,-.404,246,547,20,23,.5,.8626,.1271],[.416,.001,-.53,434,506,49,34,.5,.8047,.1878]]},x4={file:"coast_bathhouse_l2.3d5aab55",w:576,h:672,v:756,high:1.029,small:[[-.159,.002,-.669,304,2,52,81,.5,.9136,.4475],[-.116,.002,-.454,73,597,18,23,.5,.873,.1271],[.377,.004,-.306,366,262,46,50,.5,.8744,.2762],[.641,.001,-.336,223,556,16,24,.5,.8883,.1326],[.767,.004,-.228,416,262,46,50,.5,.8744,.2762],[.588,.001,.095,526,597,25,19,.5,.8021,.105],[.81,0,.252,198,624,16,18,.5,.8511,.0994],[.506,.294,.779,481,597,41,20,.5,.716,.1105],[-.317,0,-.816,95,597,18,21,.5,.861,.116],[.91,.37,-.402,199,556,20,35,.5,.9429,.1933]]},y4={file:"coast_bathhouse_l3.daf6603c",w:640,h:672,v:864,high:1.033,small:[[-.822,0,-.596,132,580,23,26,.5,.8646,.1436],[-.803,.003,-.486,294,610,20,19,.5,.8337,.105],[-.807,.004,-.162,416,468,30,36,.5,.8789,.1989],[-.808,.002,.402,59,468,34,37,.5,.8692,.2044],[-.834,.004,.623,11,468,30,38,.5,.8853,.2099],[.05,.055,-.421,159,580,17,23,.5,.8783,.1271],[.098,.001,-.348,318,610,16,19,.5,.8589,.105],[.188,.002,-.306,568,580,18,21,.5,.861,.116],[.376,.003,.866,97,468,28,37,.5,.8886,.2044],[.508,.001,.859,575,468,24,35,.5,.896,.1933],[.675,.002,.837,82,510,27,31,.5,.871,.1713],[.025,.003,.842,180,580,20,23,.5,.8626,.1271],[.12,.003,.86,590,580,19,21,.5,.8552,.116],[-.55,.001,.863,449,262,42,52,.5,.8885,.2873],[-.226,0,.875,188,362,40,51,.5,.891,.2817],[.672,1.091,-.672,271,547,61,28,.0656,.9643,.1547]]},M4={file:"coast_clinic_l1.919e74f3",w:576,h:672,v:285,high:.887,small:[[-.818,0,-.201,80,568,23,23,.5,.847,.1271],[-.827,.002,-.102,174,568,18,17,.5,.8282,.0939],[-.684,.004,.29,491,512,29,39,.5,.8913,.2154],[.112,0,.002,57,568,19,24,.5,.8733,.1326],[.208,.003,.839,129,568,20,21,.5,.8495,.116],[.563,.002,.851,107,568,18,23,.5,.873,.1271],[-.586,.07,-.098,153,568,17,21,.5,.8667,.116],[-.649,.069,-.097,196,568,15,15,.5,.8293,.0829],[-.086,.069,-.023,354,512,42,40,.5,.855,.221],[-.035,.073,.578,298,450,71,55,.5,.8313,.3038],[.719,.804,-.438,2,568,51,31,.0784,.9677,.1713]]},S4={file:"coast_clinic_l2.451b36d0",w:640,h:736,v:537,high:1.161,small:[[-.826,0,-.193,249,617,23,23,.5,.847,.1271],[-.835,.002,-.095,223,649,18,17,.5,.8282,.0939],[-.688,0,.293,445,568,29,39,.5,.8913,.2154],[.104,0,.009,226,617,19,24,.5,.8733,.1326],[.201,.003,.846,178,649,20,21,.5,.8495,.116],[.556,.002,.859,276,617,18,23,.5,.873,.1271],[-.593,.07,-.09,202,649,17,21,.5,.8667,.116],[-.657,.069,-.089,245,649,15,15,.5,.8293,.0829],[-.094,.069,-.016,308,568,42,40,.5,.855,.221],[-.042,.073,.585,487,450,71,55,.5,.8313,.3038],[-.91,.001,-.387,50,568,58,42,.5,.8162,.232],[.711,.804,-.43,478,568,51,31,.0784,.9677,.1713]]},w4={file:"coast_clinic_l3.aa185f3d",w:640,h:768,v:801,high:1.161,small:[[-.811,0,-.209,527,617,23,23,.5,.847,.1271],[-.819,.002,-.11,574,658,18,17,.5,.8282,.0939],[-.672,0,.277,596,568,29,39,.5,.8913,.2154],[.119,0,-.006,504,617,19,24,.5,.8733,.1326],[.216,.003,.831,410,658,20,21,.5,.8495,.116],[.571,.002,.843,554,617,18,23,.5,.873,.1271],[-.078,.069,-.031,458,568,42,40,.5,.855,.221],[.063,0,.48,487,450,71,55,.5,.8313,.3038],[-.894,.001,-.403,137,568,58,42,.5,.8162,.232],[.727,.804,-.445,149,617,51,30,.0784,.9667,.1657]]},b4={file:"coast_depot_l2.929c0e25",w:640,h:640,v:534,high:1.107,small:[[-.483,.003,.116,312,511,28,31,.5,.8671,.1713],[-.306,.001,.138,124,463,41,42,.5,.8648,.232],[-.055,.004,.122,384,511,21,29,.5,.8869,.1602],[.059,.002,.144,154,511,26,32,.5,.8788,.1768],[.217,.004,.143,120,511,30,33,.5,.8679,.1823],[.437,.115,.141,12,549,18,22,.5,.8673,.1215],[.535,.113,.161,489,511,16,24,.5,.8883,.1326],[.428,.114,.337,509,511,24,24,.5,.8483,.1326],[.538,.115,.556,2,511,34,34,.5,.8576,.1878],[.689,.115,.534,398,463,27,40,.5,.9,.221],[.698,.116,.794,40,511,36,34,.5,.8506,.1878],[.463,.117,.826,184,511,44,32,.5,.8113,.1768],[-.381,.115,.623,537,511,26,24,.5,.8383,.1326],[-.148,.115,.636,334,2,67,103,.5,.9146,.569],[-.102,1.104,-.383,65,408,49,47,.0816,.9787,.2596]]},E4={file:"coast_depot_l3.c3b9e3fa",w:640,h:736,v:903,high:1.462,small:[[.784,.129,.732,262,2,82,117,.5,.9094,.6463],[-.696,.004,-.753,42,640,21,24,.5,.8633,.1326],[-.517,.001,-.792,67,640,17,24,.5,.8833,.1326],[-.733,.004,-.619,82,604,22,27,.5,.8741,.1492],[-.767,.003,-.058,154,640,19,22,.5,.8618,.1215],[-.682,.004,.104,88,640,22,24,.5,.8583,.1326],[-.559,.004,.149,110,553,29,42,.5,.899,.232],[-.549,.004,.268,142,604,22,26,.5,.8692,.1436],[-.498,.001,.369,168,604,25,26,.5,.8554,.1436],[-.158,0,.182,537,553,54,34,.5,.7871,.1878],[-.238,.129,.863,2,604,50,32,.5,.7888,.1768],[.392,.129,.901,263,553,49,40,.5,.834,.221],[.713,.133,.315,197,604,29,25,.5,.8304,.1381],[.703,.133,.508,108,604,30,27,.5,.8385,.1492],[.309,.133,.566,56,604,22,29,.5,.8828,.1602],[.199,1.422,-.441,316,553,39,39,.1026,.9744,.2154]]},T4={file:"coast_farm_l2.96a7da2f",w:640,h:736,v:732,high:1.21,small:[[-.539,.004,.199,82,578,39,40,.5,.864,.221],[-.722,.002,.191,193,624,34,28,.5,.8271,.1547],[.101,.004,.184,330,578,29,33,.5,.8715,.1823],[-.133,.003,.684,289,578,37,34,.5,.8471,.1878],[-.643,0,.701,396,517,71,44,.5,.9773,.2431],[.018,.002,.649,529,360,85,74,.5,.8519,.4088],[-.11,.002,.489,471,517,27,44,.5,.9091,.2431],[-.699,1.014,-.418,502,517,48,43,.9167,.9767,.2375]]},A4={file:"coast_farm_l3.79385731",w:640,h:768,v:870,high:1.238,small:[[-.539,.004,.199,196,542,39,40,.5,.864,.221],[-.758,0,.227,38,626,36,28,.5,.9643,.1547],[.093,.004,.192,391,542,29,34,.5,.8753,.1878],[-.129,0,.68,212,589,37,33,.5,.8424,.1823],[.011,.002,.657,189,461,85,74,.5,.8519,.4088],[-.103,.002,.481,602,461,27,44,.5,.9091,.2431],[.637,.982,-.41,2,542,46,43,.087,.9767,.2375]]},R4={file:"coast_fibreFarm_l2.c4482a58",w:576,h:704,v:522,high:1.171,small:[[-.84,.004,-.757,439,506,29,46,.5,.9078,.2541],[-.803,.003,-.611,499,559,28,32,.5,.8712,.1768],[-.793,.001,-.192,143,600,24,30,.5,.8787,.1657],[-.779,.001,-.085,109,635,17,20,.5,.86,.1105],[-.673,.003,.005,419,600,19,21,.5,.8552,.116],[-.874,.002,.601,443,439,60,52,.5,.8469,.2873],[-.59,.003,.618,45,559,37,36,.5,.8556,.1989],[-.848,.003,.86,528,506,37,39,.5,.8667,.2154],[-.166,.004,.01,365,600,22,24,.5,.8583,.1326],[-.14,.001,.429,391,600,24,23,.5,.8417,.1271],[.549,.001,.447,278,600,25,29,.5,.8703,.1602],[.059,.001,.863,307,600,24,28,.5,.87,.1547],[.204,.002,.866,335,600,26,28,.5,.8614,.1547],[.574,.004,.859,2,559,39,37,.5,.853,.2044],[.819,.003,.872,442,600,19,21,.5,.8552,.116],[-.554,.002,.015,86,559,18,36,.5,.9189,.1989],[-.511,.002,.901,472,506,52,42,.5,.8333,.232],[.058,.003,.22,242,506,69,49,.5,.8155,.2707],[.059,.001,.66,315,506,74,48,.5,.7992,.2652],[.54,.001,.64,393,506,42,47,.5,.8766,.2596]]},C4={file:"coast_fibreFarm_l3.56c067c5",w:640,h:704,v:732,high:1.253,small:[[-.802,.002,-.764,69,350,51,62,.5,.889,.3425],[-.849,.001,-.592,558,524,33,31,.5,.8477,.1713],[-.858,.004,-.4,595,524,30,31,.5,.8594,.1713],[-.836,0,-.203,484,524,32,33,.5,.8606,.1823],[-.656,0,-.508,440,524,40,34,.5,.8365,.1878],[-.616,.002,-.36,379,599,18,22,.5,.8673,.1215],[-.565,.004,-.107,322,599,22,23,.5,.8522,.1271],[-.418,0,-.051,319,420,48,44,.5,.8518,.2431],[-.205,0,-.057,401,599,23,22,.5,.84,.1215],[.148,.003,-.034,570,626,19,19,.5,.84,.105],[.156,.003,.192,329,565,37,25,.5,.792,.1381],[.147,.001,.592,247,524,49,36,.5,.8156,.1989],[.366,.002,.856,348,599,27,23,.5,.8261,.1271],[.527,.004,.875,352,524,39,35,.5,.8446,.1933],[.719,.002,.898,370,565,26,25,.5,.8448,.1381],[-.859,.002,.32,520,524,34,32,.5,.8488,.1768],[-.607,.002,.4,264,420,51,45,.5,.8471,.2486],[-.908,.001,.568,395,524,41,35,.5,.8377,.1933],[-.854,.004,.823,422,420,46,43,.5,.854,.2375],[-.653,.004,.852,371,420,47,44,.5,.8545,.2431],[-.465,.004,.743,2,350,63,66,.5,.8739,.3646],[-.258,0,.875,400,565,32,25,.5,.816,.1381],[.359,1.199,-.5,300,524,48,36,.0833,.9722,.1989]]},P4={file:"coast_fireStation_l1.0e86e874",w:576,h:608,v:486,high:1.533,small:[[.031,.714,-.313,350,432,56,46,.5,.9783,.2541],[-.582,.001,-.45,262,2,66,154,.5,.9436,.8507],[-.699,.004,.242,234,262,97,80,.5,.845,.4419],[-.603,.001,.56,477,432,33,41,.5,.8849,.2265],[-.436,0,-.311,179,500,33,40,.5,.975,.221],[-.426,.005,.703,464,500,31,34,.5,.8682,.1878],[-.225,.003,.718,424,500,36,35,.5,.8549,.1933],[.44,.002,.79,282,353,85,75,.5,.8539,.4143],[-.09,1.518,-.105,410,432,63,46,.0635,.9783,.2541]]},L4={file:"coast_fireStation_l2.b46d3bce",w:576,h:672,v:648,high:1.765,small:[[-.666,.005,-.318,262,2,56,184,.5,.9593,1.0165],[-.297,.005,.066,281,262,31,87,.5,.9485,.4806],[-.604,.003,-.146,340,262,36,84,.5,.9395,.464],[-.25,.004,.129,160,563,21,26,.5,.8738,.1436],[-.349,.001,.376,434,507,25,29,.5,.8703,.1602],[-.161,.079,.329,168,594,19,21,.5,.8552,.116],[-.325,.003,.493,191,594,19,21,.5,.8552,.116],[.485,.001,.507,137,440,66,60,.5,.8553,.3315],[.871,.004,.281,207,440,39,59,.5,.9078,.3259],[.499,.002,.833,56,359,85,74,.5,.8519,.4088],[.291,.542,-.209,551,563,19,23,.5,.9565,.1271],[.375,.542,-.188,318,507,22,34,.5,.9706,.1878],[.5,.542,-.156,408,507,22,31,.5,.9677,.1713],[.098,1.678,-.34,463,507,50,29,.08,.9655,.1602]]},D4={file:"coast_fireStation_l3.95d96c3f",w:640,h:672,v:900,high:1.607,small:[[-.844,.004,.176,2,451,47,43,.5,.8512,.2375],[-.881,.005,.561,540,397,56,44,.5,.83,.2431],[-.881,0,-.608,484,574,15,19,.5,.8653,.105],[-.894,.001,-.356,486,397,50,46,.5,.853,.2541],[.243,.001,.843,134,599,16,18,.5,.8511,.0994],[.326,0,.849,277,599,15,17,.5,.8494,.0939],[.539,.004,.856,315,599,13,16,.5,.855,.0884],[.642,.004,.85,332,599,14,15,.5,.8373,.0829],[-.345,.001,.865,441,536,41,27,.5,.7896,.1492],[-.48,0,-.105,438,574,20,20,.5,.95,.1105],[-.477,0,.023,462,574,18,20,.5,.95,.1105],[-.479,0,.146,290,574,19,21,.5,.9524,.116],[-.48,0,.27,313,574,20,21,.5,.9524,.116],[-.479,0,.381,154,599,19,18,.5,.9444,.0994],[-.169,.002,.29,20,536,59,34,.5,.7694,.1878],[.134,.004,-.049,486,536,30,26,.5,.8323,.1436],[.361,0,-.115,296,599,15,17,.5,.8494,.0939],[.414,.395,-.352,267,536,50,32,.5,.9688,.1768],[-.686,.395,-.592,529,536,21,23,.5,.9565,.1271],[-.563,.395,-.578,554,536,18,23,.5,.9565,.1271],[.541,.395,-.1,53,451,41,42,.5,.9286,.232],[.59,.395,.184,397,451,42,35,.5,.9143,.1933],[.203,.395,-.328,337,574,16,21,.5,.9524,.116],[-.529,.395,-.217,357,574,17,21,.5,.9524,.116],[-.211,1.601,-.414,98,451,49,42,.0816,.9762,.232]]},I4={file:"coast_fishery_l2.65549b09",w:576,h:640,v:594,high:.947,small:[[-.42,.001,-.381,182,403,49,51,.5,.8698,.2817],[-.854,.004,.01,222,459,46,48,.5,.8692,.2652],[-.735,.004,-.637,262,2,97,102,.5,.8784,.5635],[-.881,.004,-.377,432,511,38,29,.5,.8166,.1602],[-.293,.004,-.195,526,459,21,41,.5,.92,.2265],[.248,0,-.041,235,403,23,50,.5,.9296,.2762],[-.175,.003,-.028,514,511,36,28,.5,.8186,.1547],[-.303,.004,-.08,293,555,22,20,.5,.83,.1105],[.46,.003,.466,240,555,19,21,.5,.8552,.116],[.665,.002,.812,2,403,68,52,.5,.8285,.2873],[-.816,.001,.425,376,262,58,61,.5,.8734,.337],[-.865,.004,.623,2,511,64,40,.5,.789,.221],[-.733,.004,.772,72,555,22,24,.5,.8583,.1326],[-.859,.002,.804,263,555,26,21,.5,.8152,.116],[-.183,0,.746,438,341,90,54,.5,.7859,.2983],[.656,.906,-.531,474,511,36,29,.1111,.9655,.1602]]},N4={file:"coast_fishery_l3.b9c8f7f1",w:576,h:672,v:726,high:1.228,small:[[.785,.657,-.34,129,348,58,67,.5,.9104,.3701],[-.829,.002,-.714,492,262,51,75,.5,.9083,.4143],[-.539,.004,-.722,78,348,47,69,.5,.9072,.3812],[-.364,.002,-.686,2,423,35,55,.5,.9098,.3038],[-.756,.004,-.158,408,262,80,76,.5,.8637,.4198],[-.748,.004,.178,2,348,72,71,.5,.8676,.3922],[-.827,.002,.398,388,423,60,44,.5,.8191,.2431],[-.861,.001,.552,297,566,17,21,.5,.8667,.116],[-.799,.003,.768,452,423,62,44,.5,.8136,.2431],[-.522,.004,.78,191,348,80,65,.5,.8406,.3591],[-.099,.001,-.045,476,529,25,25,.5,.8496,.1381],[.06,.003,-.076,318,566,20,21,.5,.8495,.116],[-.079,.004,-.214,538,482,29,34,.5,.8753,.1878],[-.13,.001,-.358,140,423,17,50,.5,.944,.2762],[-.231,.003,-.663,182,566,19,24,.5,.8733,.1326],[.371,.001,-.059,269,566,24,23,.5,.8417,.1271],[.502,.001,-.022,228,529,33,31,.5,.8477,.1713],[.368,.002,.374,390,529,34,28,.5,.8271,.1547],[.545,.001,.396,345,529,41,30,.5,.8107,.1657],[.829,.003,.366,428,529,44,26,.5,.7677,.1436],[.841,.081,.8,275,348,38,62,.5,.9142,.3425],[.527,1.193,-.535,436,566,43,19,.093,.9474,.105]]},U4={file:"coast_grandTemple_l1.c96c1006",w:832,h:960,v:840,high:1.792,small:[[-.044,.002,-.632,558,2,27,150,.5,.9733,.8286],[.028,.002,.722,528,2,26,152,.5,.9745,.8397],[-.194,.003,-.236,94,844,28,29,.5,.8579,.1602],[-.185,.002,.274,126,844,27,29,.5,.8621,.1602],[-.403,.002,-1.116,9,844,27,30,.5,.8667,.1657],[-.253,.003,-1.107,714,801,28,35,.5,.8823,.1933],[-.528,.002,-.85,458,617,93,50,.5,.7616,.2762],[-.504,0,.902,637,617,48,48,.5,.9792,.2652]]},F4={file:"coast_grandTemple_l2.33055dd4",w:896,h:1056,v:834,high:1.968,small:[[-.379,.001,-.543,583,390,24,93,.5,.9609,.5138],[-.397,.003,.389,551,390,28,95,.5,.9566,.5248],[-.079,.129,-.46,546,879,32,41,.5,.8878,.2265],[.067,0,.215,618,879,32,39,.5,.8821,.2154],[.448,.001,.517,642,929,25,26,.5,.8554,.1436],[-1.031,0,.625,582,879,32,40,.5,.975,.221],[-1.006,0,.838,654,879,33,38,.5,.9737,.2099],[-.875,0,1.031,468,929,32,30,.5,.9667,.1657],[-.645,0,1.09,245,657,42,57,.5,.9825,.3149],[-.369,0,1.131,822,513,41,62,.5,.9839,.3425],[.379,1.276,-.465,671,929,54,24,.9259,.9583,.1326]]},O4={file:"coast_grandTemple_l3.457b087d",w:896,h:1120,v:1626,high:1.946,small:[[-1.292,.019,-.462,539,482,17,72,.5,.9611,.3977],[-1.291,.046,.295,132,482,17,73,.5,.9616,.4033],[.154,.004,-.529,634,853,14,42,.5,.9419,.232],[.074,.004,.266,671,853,13,41,.5,.9434,.2265],[-.392,0,.287,652,853,15,42,.5,.939,.232],[.411,.003,-1.021,188,1015,20,28,.5,.8871,.1547],[.468,.003,-.917,212,1015,19,27,.5,.8874,.1492],[.382,.004,.356,379,1015,21,26,.5,.8738,.1436],[.485,.218,-.524,440,1015,24,24,.5,.8483,.1326],[.533,.217,.322,666,1015,23,23,.5,.847,.1271],[.316,.004,-.523,424,853,29,45,.5,.9058,.2486],[.004,0,-.906,487,853,37,44,.5,.8818,.2431],[-.237,.004,-.951,120,946,22,32,.5,.8938,.1768],[.408,.004,.147,768,853,30,39,.5,.8882,.2154],[-.313,0,.656,152,853,38,49,.5,.9796,.2707],[0,0,.656,528,853,36,43,.5,.9767,.2375],[.977,1.952,-.195,654,906,60,34,.0667,.9706,.1878]]},k4={file:"coast_herbGarden_l1.6a4d8c3e",w:512,h:608,v:474,high:1.148,small:[[.258,.415,.258,135,446,22,47,.5,.9787,.2596],[.254,.491,.41,187,446,16,45,.5,.9778,.2486],[.414,.357,.852,161,446,22,46,.5,.9783,.2541],[.547,.319,.859,111,446,20,50,.5,.98,.2762],[.688,.344,.859,207,446,16,44,.5,.9773,.2431],[-.788,.002,-.329,418,446,26,32,.5,.8788,.1768],[-.382,.003,.077,57,535,28,30,.5,.8627,.1657],[-.093,.001,.195,33,446,74,79,.5,.878,.4364],[-.15,.002,.857,366,262,101,89,.5,.8553,.4917],[-.468,.003,.71,346,446,36,36,.5,.8589,.1989],[-.456,.003,.878,386,446,28,35,.5,.8823,.1933],[-.178,.003,.889,298,535,28,20,.5,.794,.1105],[.392,.004,.194,260,446,38,39,.5,.8636,.2154],[.629,0,.215,302,446,40,39,.5,.8574,.2154],[.38,.002,.87,2,535,26,31,.5,.8748,.1713],[.515,.004,.879,273,535,21,28,.5,.8829,.1547],[.609,.004,.707,32,535,21,31,.5,.8942,.1713],[.644,.004,.852,227,446,29,40,.5,.894,.221],[-.246,1.155,-.496,448,446,59,32,.0678,.9688,.1768]]},B4={file:"coast_herbGarden_l2.ead28512",w:576,h:640,v:327,high:1.089,small:[[-.762,.005,-.664,486,2,81,105,.5,.9002,.58],[-.924,.004,-.154,181,368,72,73,.5,.8712,.4033],[-.421,.001,-.383,342,518,42,35,.5,.8343,.1933],[-.374,.002,-.196,207,569,18,21,.5,.861,.116],[-.227,.004,-.003,480,518,29,28,.5,.8486,.1547],[-.06,.002,-.007,513,518,27,28,.5,.8571,.1547],[.096,0,-.006,544,518,23,28,.5,.8743,.1547],[.107,0,.412,2,569,23,27,.5,.8696,.1492],[.12,.003,.517,77,569,19,23,.5,.8678,.1271],[.273,.004,.559,29,569,21,25,.5,.8688,.1381],[.386,.004,.563,100,569,21,23,.5,.8574,.1271],[.237,.003,.79,229,569,19,21,.5,.8552,.116],[.323,.003,.86,252,569,19,21,.5,.8552,.116],[.506,.001,.873,286,456,49,55,.5,.8793,.3038],[-.841,.003,.587,2,368,95,84,.5,.8552,.464],[-.847,.003,.878,440,518,36,31,.5,.8361,.1713],[-.631,0,.791,54,569,19,24,.5,.9583,.1326],[.715,1.04,-.348,388,518,48,34,.0833,.9706,.1878]]},z4={file:"coast_herbGarden_l3.1703b715",w:704,h:800,v:1260,high:1.426,small:[[-.332,0,.652,2,418,64,59,.5,.9831,.3259],[-.325,.003,.102,536,481,53,34,.5,.7906,.1878],[-.623,0,.393,477,528,53,30,.5,.9667,.1657],[-.414,.079,-.226,47,683,14,21,.5,.8838,.116],[-.543,.004,-.132,474,709,21,16,.5,.795,.0884],[-.472,.002,.003,619,683,18,18,.5,.8378,.0994],[.381,.004,.088,606,654,30,24,.5,.8183,.1326],[.211,.035,.097,65,683,17,21,.5,.8667,.116],[.794,.003,.346,506,654,20,25,.5,.8736,.1381],[.314,.198,.862,418,528,27,31,.5,.871,.1713],[.661,0,.667,449,528,24,31,.5,.8826,.1713],[.619,.194,.849,441,563,24,27,.5,.8652,.1492],[.176,.001,.949,530,654,16,25,.5,.8928,.1381],[.27,.002,.948,86,683,18,21,.5,.861,.116],[-.398,.002,.937,641,683,18,18,.5,.8378,.0994],[-.312,.001,.945,2,683,16,22,.5,.8782,.1215],[-.784,.002,-.138,108,683,18,21,.5,.861,.116],[-.883,.196,-.656,666,654,20,23,.5,.8626,.1271],[-.903,.198,-.5,22,683,21,22,.5,.8509,.1215],[-.891,.196,-.39,535,683,16,20,.5,.866,.1105],[-.879,.196,-.281,499,709,23,16,.5,.78,.0884],[-.547,.004,-.464,130,683,21,21,.5,.8438,.116],[-.572,.004,-.256,640,654,22,24,.5,.8583,.1326],[.631,.005,.213,322,418,56,58,.5,.871,.3204],[.496,1.263,-.488,389,563,48,29,.0833,.9655,.1602]]},G4={file:"coast_house_t3.99bdfb5f",w:704,h:832,v:858,high:1.6,small:[[-.982,.287,-.475,187,741,23,23,.5,.847,.1271],[-.54,.002,-.753,182,569,27,39,.5,.8974,.2154],[.268,.352,.962,270,741,25,22,.5,.8291,.1215],[.46,.288,.919,2,741,25,29,.5,.8703,.1602],[.526,.287,.986,299,741,23,21,.5,.8324,.116]]},H4={file:"coast_house_t4.78262274",w:640,h:704,v:465,high:1.238,small:[[-.606,0,-.758,108,604,33,31,.5,.8477,.1713],[-.596,0,-.541,49,639,23,21,.5,.8324,.116],[.055,.002,-.079,424,566,26,33,.5,.8824,.1823],[.091,.002,.019,76,639,18,18,.5,.8378,.0994],[-.556,0,.415,413,604,26,25,.5,.8448,.1381],[-.338,0,.588,223,510,50,48,.5,.8592,.2652],[.03,0,.68,410,377,72,69,.5,.8638,.3812],[.449,1.18,.637,277,510,44,46,.0909,.9783,.2541]]},V4={file:"coast_house_t5.910a353d",w:704,h:832,v:870,high:1.582,small:[[-.849,.262,-.464,575,712,22,21,.5,.8381,.116],[-.848,.262,-.359,601,712,17,21,.5,.8667,.116],[.072,.003,-.033,504,712,20,27,.5,.883,.1492],[-.006,.004,-.064,366,750,14,14,.5,.8257,.0773],[.247,.07,-.094,211,750,17,20,.5,.86,.1105],[.078,0,.465,528,712,21,26,.5,.8738,.1436],[.126,.002,.694,553,712,18,23,.5,.873,.1271],[.5,1.588,-.5,551,554,64,45,.0625,.9778,.2486]]},W4={file:"coast_inn_l1.06f4b465",w:576,h:704,v:276,high:1.324,small:[[-.788,.002,-.704,335,594,26,29,.5,.8662,.1602],[-.498,.053,-.588,244,594,52,42,.5,.8333,.232],[-.408,0,-.369,110,594,73,48,.5,.8017,.2652],[-.581,.059,.437,187,594,53,44,.5,.8382,.2431],[-.053,.004,.827,440,502,54,60,.5,.8793,.3315],[.262,.005,.797,300,594,31,30,.5,.8507,.1657],[.471,.005,.818,498,502,56,60,.5,.8753,.3315]]},X4={file:"coast_inn_l2.6001af74",w:640,h:800,v:648,high:1.542,small:[[-.781,.002,-.712,505,666,26,29,.5,.8662,.1602],[-.49,.053,-.596,454,615,52,42,.5,.8333,.232],[-.4,0,-.377,513,560,73,48,.5,.8017,.2652],[-.573,.059,.429,397,615,53,44,.5,.8382,.2431],[-.045,.004,.819,226,470,54,60,.5,.8793,.3315],[.269,.005,.789,470,666,31,30,.5,.8507,.1657],[.478,.005,.811,284,470,56,60,.5,.8753,.3315]]},q4={file:"coast_inn_l3.e6583b07",w:704,h:800,v:828,high:1.765,small:[[-.781,.002,-.712,344,696,26,29,.5,.8662,.1602],[-.49,.053,-.596,170,649,52,42,.5,.8333,.232],[-.4,0,-.377,549,544,73,48,.5,.8017,.2652],[-.573,.059,.429,156,599,53,44,.5,.8382,.2431],[-.045,.004,.819,216,475,54,60,.5,.8793,.3315],[.269,.005,.789,309,696,31,30,.5,.8507,.1657],[.478,.005,.811,274,475,56,60,.5,.8753,.3315],[.145,1.754,-.137,374,696,56,29,.0714,.9655,.1602]]},$4={file:"coast_landmark_l0.9cb31889",w:960,h:1152,v:348,high:.217,small:[]},Y4={file:"coast_landmark_l1.79ffe5f4",w:960,h:1120,v:228,high:.344,small:[]},K4={file:"coast_landmark_l2.7e593774",w:1024,h:1152,v:1332,high:.765,small:[]},Z4={file:"coast_landmark_l3.996d6218",w:1088,h:1248,v:1410,high:1.084,small:[]},J4={file:"coast_landmark_l4.6e122e50",w:1152,h:1280,v:2064,high:1.684,small:[]},Q4={file:"coast_landmark_l5.544e6aaf",w:1152,h:1312,v:2268,high:1.684,small:[[.5,1.659,0,1042,1018,54,64,.07407407407407407,1,.3536],[-1.08,1.129,-1.22,2,1097,54,64,.07407407407407407,1,.3536],[1.2,1.129,1.2,60,1097,54,64,.07407407407407407,1,.3536],[-1.14,1.129,1.16,118,1097,54,64,.07407407407407407,1,.3536]]},j4={file:"coast_market_l2.8dab18f1",w:768,h:960,v:1902,high:.651,small:[[.479,.002,-.889,687,510,59,39,.5,.799,.2154],[1.108,.001,-1.166,576,455,49,45,.5,.8524,.2486],[1.248,0,-1.104,359,820,23,24,.5,.8533,.1326],[1.085,.003,-1.05,217,848,19,21,.5,.8552,.116],[1.095,.002,-.946,240,848,18,21,.5,.861,.116],[.773,.004,-.91,416,820,21,23,.5,.8574,.1271],[.915,.002,-.485,170,557,60,37,.5,.7849,.2044],[.123,.001,-.869,611,557,49,36,.5,.8156,.1989],[-.195,.005,-.832,262,848,31,21,.5,.7867,.116],[-.459,.004,-.892,2,557,54,38,.5,.8095,.2099],[-.746,0,-1.281,158,705,37,27,.5,.8074,.1492],[-1.278,.194,-1.038,448,705,27,25,.5,.84,.1381],[-.92,0,-1.259,210,873,16,17,.5,.8424,.0939],[-1.386,.001,-.285,479,705,24,25,.5,.8544,.1381],[-1.369,.001,-.174,297,848,17,21,.5,.8667,.116],[-1.373,.004,.475,318,848,22,21,.5,.8381,.116],[.834,.004,-.256,703,848,22,20,.5,.83,.1105],[.823,.001,-.124,344,848,25,21,.5,.821,.116],[.927,.002,-.13,386,820,26,24,.5,.8383,.1326],[.87,.002,.142,373,848,35,21,.5,.7638,.116],[.812,.003,.317,729,848,19,20,.5,.848,.1105],[.902,0,.496,60,557,52,38,.5,.8158,.2099],[1.262,0,.785,711,599,40,31,.5,.8206,.1713],[1.031,.196,1.27,436,672,39,28,.5,.8057,.1547],[-.789,0,.898,597,820,22,22,.5,.9545,.1215],[-.764,0,1.018,230,873,25,17,.5,.9412,.0939],[-1.057,0,.912,412,848,23,21,.5,.9524,.116],[-.99,0,1.025,259,873,19,17,.5,.9412,.0939],[-.008,.651,.008,507,705,42,25,.0952,.96,.1381]]},t8={file:"coast_market_l3.ca116833",w:896,h:1024,v:2682,high:1.014,small:[[-.015,.137,-.219,462,816,40,28,.5,.8014,.1547],[-.038,.003,-.392,282,849,28,24,.5,.8283,.1326],[-.279,.001,-.272,632,816,25,27,.5,.8607,.1492],[-.324,.001,-.051,584,742,42,32,.5,.8187,.1768],[-.309,.004,.102,537,905,21,20,.5,.836,.1105],[.229,.138,-.026,133,878,26,23,.5,.8313,.1271],[.376,.003,-.009,661,816,28,27,.5,.8474,.1492],[.303,0,.139,314,849,23,24,.5,.8533,.1326],[.3,.004,.274,786,905,21,19,.5,.8274,.105],[-.111,.001,.271,61,905,25,21,.5,.821,.116],[.044,.001,.3,238,742,42,34,.5,.8294,.1878],[-.247,.002,-.741,90,905,27,21,.5,.8095,.116],[-.039,.004,-.738,121,905,21,21,.5,.8438,.116],[.085,.003,-.753,163,878,19,23,.5,.8678,.1271],[-.449,.004,-.867,538,781,39,30,.5,.8187,.1657],[.482,.004,-.748,186,878,22,23,.5,.8522,.1271],[.588,.001,-.749,811,905,17,19,.5,.8526,.105],[.74,.004,-.349,693,816,22,27,.5,.8741,.1492],[.755,.003,-.255,538,878,20,22,.5,.8564,.1215],[.773,.004,-.097,832,905,21,19,.5,.8274,.105],[.752,.004,.131,719,816,30,27,.5,.8385,.1492],[.275,.004,.983,146,905,22,21,.5,.8381,.116],[.264,.001,1.162,172,905,25,21,.5,.821,.116],[.273,.004,1.309,2,849,29,25,.5,.8304,.1381],[-1.11,.003,-.167,212,878,19,23,.5,.8678,.1271],[-.912,.213,1.291,235,878,21,23,.5,.8574,.1271],[-.895,0,1.059,201,905,42,21,.5,.9524,.116],[1.105,.95,-1.098,581,781,49,30,.0816,.9667,.1657]]},e8={file:"coast_mine_l1.4ca0e9a5",w:512,h:576,v:474,high:1.086,small:[[-.788,.003,-.564,424,472,36,38,.5,.8663,.2099],[-.798,.003,-.308,295,472,53,40,.5,.822,.221],[-.765,.001,.163,71,526,42,33,.5,.8242,.1823],[-.418,.004,.336,385,349,55,55,.5,.8662,.3038],[-.733,.003,.444,317,526,44,26,.5,.7677,.1436],[-.513,.002,.556,176,526,43,29,.5,.7959,.1602],[.047,.001,.351,365,526,24,21,.5,.8267,.116],[-.085,.002,.78,352,472,68,40,.5,.777,.221],[.482,.004,.502,115,472,130,50,.5,.6728,.2762],[.232,0,.74,112,414,73,52,.5,.8169,.2873],[.661,0,.042,148,526,24,31,.5,.8826,.1713],[.727,.001,.203,255,526,58,28,.5,.7243,.1547],[.073,.002,-.171,117,526,27,32,.5,.875,.1768],[-.527,.001,-.067,249,472,42,47,.5,.8766,.2596],[.621,.995,-.238,2,526,65,36,.0615,.9722,.1989]]},i8={file:"coast_mine_l2.324832ed",w:512,h:640,v:774,high:.906,small:[[-.668,.004,-.07,222,565,21,21,.5,.8438,.116],[-.541,0,-.08,80,565,23,28,.5,.8743,.1547],[-.811,.003,-.181,182,469,36,44,.5,.8845,.2431],[-.85,.003,-.595,190,565,28,22,.5,.8127,.1215],[-.732,.001,-.6,107,565,25,27,.5,.8607,.1492],[-.173,.001,.13,310,262,67,71,.5,.8761,.3922],[-.165,.003,.419,381,262,69,71,.5,.8727,.3922],[-.878,.003,.628,302,410,70,51,.5,.8204,.2817],[-.607,.001,.65,136,565,25,26,.5,.8554,.1436],[-.628,.002,.925,376,410,60,48,.5,.8342,.2652],[-.877,.004,.877,346,519,38,30,.5,.8227,.1657],[.203,.004,.551,165,565,21,23,.5,.8574,.1271],[.348,0,.59,228,519,40,31,.5,.8206,.1713],[.196,.001,.89,272,519,24,31,.5,.8826,.1713],[.031,.005,.879,388,519,31,30,.5,.8507,.1657],[.411,.001,.871,300,519,42,31,.5,.8129,.1713],[.68,.001,.796,182,519,42,32,.5,.8187,.1768],[-.637,.842,-.559,440,410,50,47,.08,.9787,.2596]]},n8={file:"coast_mine_l3.6804c5d4",w:640,h:768,v:1350,high:1.249,small:[[.475,.593,.584,334,349,69,82,.5,.9268,.453],[.326,.593,-.08,429,349,31,57,.5,.9825,.3149],[-.829,.002,.489,346,2,101,132,.5,.9024,.7292],[-.797,0,.43,347,586,40,34,.5,.8365,.1878],[-.393,.004,.565,256,544,54,37,.5,.8043,.2044],[-.826,0,.853,494,494,57,39,.5,.8051,.2154],[-.489,.004,.907,519,435,63,47,.5,.823,.2596],[-.534,.003,-.185,519,625,20,24,.5,.8683,.1326],[-.781,0,-.211,424,494,40,44,.5,.8736,.2431],[-.869,.004,-.443,485,625,30,25,.5,.8256,.1381],[-.846,.004,-.654,314,544,38,37,.5,.8562,.2044],[.22,.003,.819,356,544,44,36,.5,.8322,.1989],[.472,.003,.821,58,625,45,32,.5,.8075,.1768],[.687,.003,.817,298,586,45,35,.5,.824,.1933],[.112,.002,.462,404,544,43,36,.5,.8356,.1989],[.185,.004,.596,468,494,22,41,.5,.9171,.2265],[.039,0,-.141,391,586,40,33,.5,.8315,.1823],[.072,.003,-.001,543,625,28,22,.5,.8127,.1215],[.402,1.199,-.395,107,625,46,29,.087,.9655,.1602]]},s8={file:"coast_pestControl_l1.c4b92a2d",w:576,h:640,v:1398,high:1.199,small:[[-.658,0,-.373,477,404,42,46,.5,.8739,.2541],[-.345,0,-.405,86,496,42,33,.5,.8242,.1823],[-.654,0,-.096,427,404,46,47,.5,.8664,.2596],[-.403,0,-.078,523,404,37,44,.5,.8818,.2431],[-.69,.004,.143,157,496,30,31,.5,.8594,.1713],[-.559,.004,.258,262,2,55,115,.5,.936,.6353],[-.033,.004,.268,170,455,30,37,.5,.8822,.2044],[-.035,0,.426,241,496,32,29,.5,.8414,.1602],[.172,.001,-.149,406,533,24,27,.5,.8652,.1492],[.211,0,-.028,132,496,21,33,.5,.9006,.1823],[.492,0,.765,191,496,32,31,.5,.8516,.1713],[.652,.005,.719,277,496,31,28,.5,.84,.1547],[-.059,.004,.633,453,2,39,78,.5,.9303,.4309]]},a8={file:"coast_pestControl_l2.7fe9f001",w:576,h:704,v:1590,high:1.199,small:[[-.658,0,-.373,2,455,42,46,.5,.8739,.2541],[-.345,0,-.405,170,505,42,33,.5,.8242,.1823],[-.654,0,-.096,512,404,46,47,.5,.8664,.2596],[-.403,0,-.078,48,455,37,44,.5,.8818,.2431],[-.69,.004,.143,255,505,30,31,.5,.8594,.1713],[-.559,.004,.258,262,2,55,115,.5,.936,.6353],[-.033,.004,.268,257,455,30,37,.5,.8822,.2044],[-.035,0,.426,429,505,32,29,.5,.8414,.1602],[.172,.001,-.149,22,573,24,27,.5,.8652,.1492],[.211,0,-.028,216,505,21,33,.5,.9006,.1823],[.492,0,.765,289,505,32,31,.5,.8516,.1713],[.652,.005,.719,465,505,31,28,.5,.84,.1547],[-.059,.004,.633,453,2,39,78,.5,.9303,.4309]]},r8={file:"coast_pestControl_l3.96f62bf0",w:704,h:800,v:2820,high:1.352,small:[[-.666,0,-.366,120,457,42,46,.5,.8739,.2541],[-.353,0,-.397,547,508,42,33,.5,.8242,.1823],[-.662,0,-.088,70,457,46,47,.5,.8664,.2596],[-.411,0,-.07,180,457,37,44,.5,.8818,.2431],[-.698,.004,.151,20,550,30,31,.5,.8594,.1713],[-.567,.004,.266,262,2,55,115,.5,.936,.6353],[-.041,.004,.276,215,508,30,37,.5,.8822,.2044],[-.043,0,.433,557,550,32,29,.5,.8414,.1602],[.164,.001,-.141,128,617,24,27,.5,.8652,.1492],[.203,0,-.02,593,508,21,33,.5,.9006,.1823],[-.021,.001,.627,54,550,33,31,.5,.8477,.1713],[.11,.001,.773,91,550,24,31,.5,.8826,.1713],[.692,0,.808,133,550,32,30,.5,.8467,.1657],[.85,0,.732,593,550,23,29,.5,.8786,.1602],[-.678,.004,-.846,318,617,22,25,.5,.864,.1381],[-.773,.001,-.797,162,675,16,21,.5,.8724,.116],[-.774,.003,-.706,182,675,19,21,.5,.8552,.116],[-.642,0,-.729,344,617,23,25,.5,.8592,.1381],[.531,1.104,.438,218,585,43,28,.093,.9643,.1547]]},o8={file:"coast_plantation1_l1.d58e6fef",w:512,h:608,v:234,high:.935,small:[[-.799,.004,-.341,302,511,38,36,.5,.8522,.1989],[-.592,.004,-.384,344,511,30,33,.5,.8679,.1823],[-.274,.004,-.425,470,511,21,27,.5,.8785,.1492],[-.314,.001,.068,257,511,41,37,.5,.8465,.2044],[-.313,.004,.223,67,565,21,21,.5,.8438,.116],[-.142,.001,.318,2,565,33,26,.5,.8185,.1436],[.075,.001,.378,203,511,50,46,.5,.853,.2541],[-.571,.002,.872,74,440,85,61,.5,.8203,.337],[-.878,.002,.409,163,440,84,61,.5,.8223,.337],[-.74,0,-.514,2,262,123,92,.5,.8313,.5082],[.525,.004,.873,378,511,38,31,.5,.8284,.1713],[.703,.001,.883,39,565,24,25,.5,.8544,.1381],[.522,0,.389,443,511,23,29,.5,.8786,.1602],[.347,.003,.415,420,511,19,31,.5,.9019,.1713]]},l8={file:"coast_plantation1_l2.2b160e45",w:576,h:704,v:312,high:1.091,small:[[-.799,.004,-.341,382,584,38,36,.5,.8522,.1989],[-.592,.004,-.384,424,584,30,33,.5,.8679,.1823],[-.274,.004,-.425,226,637,21,27,.5,.8785,.1492],[-.314,.001,.068,337,584,41,37,.5,.8465,.2044],[-.313,.004,.223,323,637,21,21,.5,.8438,.116],[-.142,.001,.318,286,637,33,26,.5,.8185,.1436],[.075,.001,.378,176,584,50,46,.5,.853,.2541],[-.571,.002,.872,448,454,85,61,.5,.8203,.337],[-.74,0,-.514,135,262,123,92,.5,.8313,.5082],[-.895,.005,-.609,251,637,31,27,.5,.8341,.1492],[-.899,.002,.435,359,454,85,63,.5,.826,.348],[-.872,.003,.712,458,584,37,31,.5,.8323,.1713],[.038,.003,.778,230,584,53,42,.5,.8305,.232],[.255,.004,.791,287,584,46,41,.5,.8468,.2265],[.525,.004,.873,527,584,38,29,.5,.8166,.1602],[.703,.001,.883,499,584,24,30,.5,.8787,.1657],[.66,.005,.523,200,524,81,52,.5,.7985,.2873]]},h8={file:"coast_plantation1_l3.b99a2386",w:576,h:704,v:426,high:1.182,small:[[-.791,.004,-.349,111,585,38,36,.5,.8522,.1989],[-.584,.004,-.392,207,585,30,33,.5,.8679,.1823],[-.266,.004,-.433,514,585,21,27,.5,.8785,.1492],[-.306,.001,.06,20,585,41,37,.5,.8465,.2044],[-.305,.004,.215,323,627,21,21,.5,.8438,.116],[-.134,.001,.31,44,627,33,26,.5,.8185,.1436],[.083,.001,.371,313,532,50,46,.5,.853,.2541],[-.564,.002,.864,412,387,85,61,.5,.8203,.337],[-.87,.002,.402,2,467,84,61,.5,.8223,.337],[-.74,0,-.514,262,2,123,127,.5,.8778,.7016],[-.886,.001,.73,65,585,42,37,.5,.8432,.2044],[-.859,.002,.898,81,627,34,26,.5,.8138,.1436],[.138,.003,.706,2,532,70,49,.5,.8131,.2707],[.075,.001,.878,468,585,42,28,.5,.7929,.1547],[.287,.001,.888,119,627,41,26,.5,.7815,.1436],[.533,.004,.866,2,627,38,27,.5,.803,.1492],[.711,.001,.875,241,585,24,31,.5,.8826,.1713],[.826,.004,.893,164,627,22,25,.5,.864,.1381],[.608,0,.631,476,467,65,54,.5,.8415,.2983],[.082,1.148,-.277,153,585,36,35,.1111,.9714,.1933]]},c8={file:"coast_plantation2_l1.65943b65",w:512,h:576,v:222,high:1.266,small:[[.169,.002,.128,81,437,84,57,.5,.8098,.3149],[-.607,.51,-.607,185,501,27,45,.5,.9778,.2486],[-.807,0,-.486,47,358,73,71,.5,.8659,.3922],[-.262,.004,-.554,216,501,47,44,.5,.8545,.2431],[-.697,.001,-.018,2,358,41,75,.5,.9243,.4143],[-.706,.004,.346,169,437,54,49,.5,.8522,.2707],[.374,.003,.567,227,437,53,48,.5,.8517,.2652],[.71,.002,.544,130,501,51,46,.5,.8504,.2541],[.418,0,.832,267,501,40,40,.5,.861,.221],[.638,.004,.83,311,501,38,40,.5,.867,.221],[-.34,0,.902,124,358,98,61,.5,.7948,.337]]},d8={file:"coast_plantation2_l2.f85273df",w:640,h:736,v:534,high:1.346,small:[[-.836,.004,-.801,442,572,39,43,.5,.8735,.2375],[-.882,.003,-.595,485,572,44,40,.5,.849,.221],[-.887,.003,-.382,235,630,37,33,.5,.8424,.1823],[-.653,.002,-.601,204,630,27,34,.5,.8824,.1878],[-.464,.003,-.505,428,630,28,30,.5,.8627,.1657],[-.292,.002,-.505,92,671,26,28,.5,.8614,.1547],[-.375,.001,-.617,87,353,74,84,.5,.8852,.464],[-.462,.001,.06,122,671,25,24,.5,.8433,.1326],[.281,.005,.473,2,353,81,85,.5,.8767,.4696],[.271,.003,.667,460,630,44,30,.5,.7987,.1657],[.586,.004,.918,237,442,89,58,.5,.8028,.3204],[-.53,.004,.709,165,353,80,82,.5,.8737,.453],[-.877,.004,.362,90,630,38,35,.5,.848,.1933],[-.645,.003,.407,508,630,37,29,.5,.8207,.1602],[-.875,.004,.582,276,630,39,32,.5,.83,.1768],[-.63,.002,.892,319,630,51,32,.5,.785,.1768],[-.355,.001,.886,374,630,50,32,.5,.7888,.1768]]},u8={file:"coast_plantation2_l3.2a69db30",w:640,h:736,v:660,high:1.295,small:[[.712,.231,.171,188,589,34,35,.5,.8617,.1933],[.72,.234,.412,226,540,38,44,.5,.8791,.2431],[.306,.002,.077,463,477,68,49,.5,.818,.2707],[.817,.001,.542,314,540,42,40,.5,.855,.221],[.688,.002,.898,330,408,84,62,.5,.8252,.3425],[.202,.001,.865,235,408,91,64,.5,.8175,.3536],[-.441,0,.879,109,262,82,69,.5,.8464,.3812],[-.628,.003,.659,70,631,36,29,.5,.8248,.1602],[-.704,.004,.895,110,631,29,29,.5,.8538,.1602],[-.872,.004,.868,143,631,29,29,.5,.8538,.1602],[-.868,.004,.7,360,540,29,40,.5,.894,.221],[-.108,.004,.209,24,477,64,53,.5,.8408,.2928],[-.642,0,.224,262,2,107,104,.5,.8692,.5745],[-.947,.004,-.506,527,2,72,75,.5,.8747,.4143],[-.897,.003,-.876,475,589,20,30,.5,.8947,.1657],[-.415,.009,-.452,268,540,42,42,.5,.8619,.232],[-.9,0,-.143,92,477,57,51,.5,.851,.2817],[.52,1.097,-.277,226,589,37,33,.1081,.9697,.1823]]},f8={file:"coast_quarry_l1.209c148c",w:576,h:640,v:420,high:.785,small:[[.48,.128,.371,120,262,76,85,.5,.8118,.4696],[-.66,.001,.378,246,262,42,67,.5,.9134,.3701],[.122,.001,.847,200,262,42,70,.5,.9171,.3867],[.071,.13,-.189,449,386,36,38,.5,.8663,.2099],[.43,.129,-.282,366,262,92,57,.5,.793,.3149],[.527,.132,.969,462,262,81,54,.5,.8059,.2983],[-.342,.001,.744,388,432,49,25,.5,.7344,.1381],[-.497,.004,.915,279,472,29,22,.5,.8073,.1215],[-.628,.003,.878,368,500,20,17,.5,.8141,.0939],[-.995,.11,-.603,293,432,29,29,.5,.8538,.1602],[-.996,.101,-.352,396,386,49,40,.5,.834,.221],[-.774,.13,-.112,110,432,27,34,.5,.8824,.1878],[-.23,.129,-.427,358,432,26,26,.5,.8508,.1436],[-.249,.131,-.259,326,432,28,28,.5,.8529,.1547],[-.137,.702,-.434,489,386,39,38,.1026,.9737,.2099]]},p8={file:"coast_quarry_l2.796b37ce",w:576,h:640,v:300,high:.78,small:[[.48,.128,.371,120,262,76,85,.5,.8118,.4696],[-.66,.001,.378,80,386,42,67,.5,.9134,.3701],[.122,.001,.847,508,262,42,70,.5,.9171,.3867],[.071,.13,-.189,61,460,36,38,.5,.8663,.2099],[-.994,.108,.431,2,386,74,70,.5,.8623,.3867],[-.994,.073,.741,2,460,55,39,.5,.8113,.2154],[-.608,.002,.913,412,386,60,47,.5,.8306,.2596],[-.932,.132,-.287,232,503,22,21,.5,.8381,.116],[-.305,.131,-.128,316,503,21,20,.5,.836,.1105],[.334,.128,-.611,258,503,23,21,.5,.8324,.116],[.539,.128,.969,318,386,90,57,.5,.7972,.3149],[.274,.055,.987,285,503,27,21,.5,.8095,.116],[.408,.059,.987,199,503,29,23,.5,.8157,.1271],[-.993,.074,-.53,356,460,44,34,.5,.8224,.1878],[.43,.129,-.282,412,262,92,77,.5,.8468,.4254],[-.137,.702,-.434,101,460,39,38,.1026,.9737,.2099]]},m8={file:"coast_quarry_l3.b86b2aa9",w:576,h:672,v:426,high:1.008,small:[[.473,.128,.379,120,262,76,85,.5,.8118,.4696],[-.667,.001,.386,183,386,42,67,.5,.9134,.3701],[.114,.001,.855,59,386,42,70,.5,.9171,.3867],[-1.002,.108,.439,105,386,74,70,.5,.8623,.3867],[-1.002,.073,.748,251,463,55,39,.5,.8113,.2154],[-.616,.002,.921,2,463,60,47,.5,.8306,.2596],[-.94,.132,-.279,510,514,22,21,.5,.8381,.116],[-.313,.131,-.121,83,547,21,20,.5,.836,.1105],[.326,.128,-.604,536,514,23,21,.5,.8324,.116],[.531,.128,.976,318,386,90,57,.5,.7972,.3149],[.267,.055,.995,2,547,27,21,.5,.8095,.116],[.4,.059,.995,451,514,29,23,.5,.8157,.1271],[-1.001,.074,-.523,390,463,44,34,.5,.8224,.1878],[.248,.523,-.111,229,386,85,63,.5,.9841,.348],[.586,.132,.621,355,463,31,37,.5,.8789,.2044],[.029,.132,-.154,108,547,22,20,.5,.83,.1105],[-.434,.97,-.434,310,463,41,38,.0976,.9737,.2099]]},g8={file:"coast_shipyard_l2.afd7531b",w:512,h:576,v:666,high:.772,small:[[-.512,0,.215,363,2,90,65,.5,.8222,.3591],[.304,.003,.325,125,262,69,52,.5,.8262,.2873],[-.936,.003,.194,397,329,70,43,.5,.787,.2375],[.716,.003,.3,214,329,78,48,.5,.7892,.2652],[.773,.004,-.144,185,473,21,25,.5,.8688,.1381],[-.887,.004,-.742,210,473,21,25,.5,.8688,.1381],[-.866,.003,-.626,303,510,28,21,.5,.8038,.116],[-.894,.001,.519,235,473,24,25,.5,.8544,.1381],[-.863,.001,.644,335,510,24,21,.5,.8267,.116],[.211,.005,-.144,299,473,31,22,.5,.7964,.1215],[.424,0,-.209,471,510,15,18,.5,.8578,.0994],[-.69,.004,.846,110,384,54,42,.5,.8276,.232],[.52,.504,-.621,126,473,55,27,.0727,.963,.1492]]},_8={file:"coast_shipyard_l3.7c4d5aee",w:576,h:640,v:876,high:.979,small:[[-.072,.005,.182,262,2,106,114,.5,.8818,.6298],[-.019,.002,.347,163,262,110,69,.5,.7977,.3812],[-.801,0,.394,277,262,98,64,.5,.8044,.3536],[-.537,0,.346,308,391,65,44,.5,.8055,.2431],[-.524,.004,.043,379,529,21,24,.5,.8633,.1326],[-.939,0,-.026,372,443,57,39,.5,.8051,.2154],[-.84,0,-.567,283,529,40,29,.5,.8083,.1602],[-.81,0,-.428,480,529,15,19,.5,.8653,.105],[-.652,.001,-.317,38,566,16,18,.5,.8511,.0994],[-.77,.003,-.843,437,529,19,23,.5,.8678,.1271],[-.363,.001,-.278,58,566,24,18,.5,.7978,.0994],[-.247,.004,-.242,404,529,29,24,.5,.8233,.1326],[-.918,.004,.43,86,566,21,18,.5,.8178,.0994],[-.163,.003,.421,111,566,20,18,.5,.8244,.0994],[.469,.001,.039,460,529,16,21,.5,.8724,.116],[.502,0,-.209,319,566,15,15,.5,.8293,.0829],[.406,.004,.348,2,529,47,33,.5,.8061,.1823],[.704,.003,.741,298,443,70,40,.5,.771,.221],[-.121,.012,-.352,226,487,15,38,.5,.9326,.2099],[-.328,.957,-.547,226,338,41,49,.0976,.9796,.2707]]},v8={file:"coast_shrine_l2.1070fdb3",w:576,h:704,v:588,high:1.269,small:[[-.215,.004,.774,533,262,21,73,.5,.9551,.4033],[.15,.004,.764,310,356,22,70,.5,.9514,.3867],[-.422,0,.078,129,431,14,54,.5,.9815,.2983],[-.203,0,.422,154,587,14,34,.5,.9706,.1878],[.529,.003,.065,50,491,12,46,.5,.9522,.2541],[.379,.001,.074,406,626,24,27,.5,.8652,.1492],[.374,.004,.254,434,626,29,21,.5,.7981,.116],[.378,.003,.399,22,659,19,15,.5,.7973,.0829],[-.232,.001,.009,467,626,17,21,.5,.8667,.116],[-.136,.002,.011,488,626,18,21,.5,.861,.116],[.539,.004,.262,78,431,47,56,.5,.8857,.3094]]},x8={file:"coast_shrine_l3.54920fb9",w:640,h:672,v:804,high:1.269,small:[[-.215,.004,.774,394,262,21,73,.5,.9551,.4033],[.15,.004,.764,156,345,22,70,.5,.9514,.3867],[-.422,0,.078,515,345,14,54,.5,.9815,.2983],[-.203,0,.422,554,520,14,34,.5,.9706,.1878],[.529,.003,.065,390,420,12,46,.5,.9522,.2541],[.379,.001,.074,485,596,24,27,.5,.8652,.1492],[.374,.004,.254,513,596,29,21,.5,.7981,.116],[.378,.003,.399,42,629,19,15,.5,.7973,.0829],[-.232,.001,.009,546,596,17,21,.5,.8667,.116],[-.136,.002,.011,567,596,18,21,.5,.861,.116],[.539,.004,.262,464,345,47,56,.5,.8857,.3094],[.191,1.263,-.496,144,596,29,29,.1379,.9655,.1602]]},y8={file:"coast_smithy_l1.44cd77ff",w:576,h:640,v:480,high:1.241,small:[[-.736,.001,-.338,2,444,75,61,.5,.84,.337],[-.67,.005,.287,513,262,56,76,.5,.9016,.4198],[-.45,.004,.68,481,371,79,63,.5,.8375,.348],[.032,.002,.679,407,262,102,85,.5,.8471,.4696],[.52,.001,-.129,236,562,58,36,.5,.7856,.1989],[.014,0,-.291,74,562,23,38,.5,.9074,.2099],[.637,.004,.656,2,262,89,105,.5,.891,.58]]},M8={file:"coast_smithy_l2.59a54d6b",w:576,h:704,v:690,high:1.403,small:[[-.843,.001,-.758,2,438,50,63,.5,.8927,.348],[-.58,.015,-.678,197,639,32,26,.5,.8231,.1436],[-.683,.001,-.52,524,602,42,30,.5,.8067,.1657],[-.791,.004,-.287,32,639,46,28,.5,.7757,.1547],[-.512,.004,-.132,334,505,63,50,.5,.8336,.2762],[-.895,.004,.485,425,362,79,66,.5,.8448,.3646],[-.393,.004,.393,56,438,46,62,.5,.8987,.3425],[.087,.002,.249,337,559,34,36,.5,.8656,.1989],[-.244,.001,.841,296,438,67,54,.5,.837,.2983],[.165,.003,.843,2,362,86,72,.5,.8461,.3977],[.721,0,.791,306,262,73,85,.5,.888,.4696],[.669,.002,.315,281,559,52,38,.5,.8158,.2099],[.39,.004,-.105,82,639,21,28,.5,.8829,.1547]]},S8={file:"coast_smithy_l3.e9588c29",w:640,h:800,v:972,high:1.99,small:[[-.843,.001,-.758,145,436,50,63,.5,.8927,.348],[-.58,.015,-.678,329,693,32,26,.5,.8231,.1436],[-.683,.001,-.52,34,693,42,30,.5,.8067,.1657],[-.791,.004,-.287,110,693,46,28,.5,.7757,.1547],[-.512,.004,-.132,2,562,63,50,.5,.8336,.2762],[-.895,.004,.485,2,436,79,66,.5,.8448,.3646],[-.393,.004,.393,199,436,46,62,.5,.8987,.3425],[.087,.002,.249,354,616,34,36,.5,.8656,.1989],[-.244,.001,.841,515,436,67,54,.5,.837,.2983],[.165,.003,.843,478,262,86,72,.5,.8461,.3977],[.721,0,.791,232,262,73,85,.5,.888,.4696],[.669,.002,.315,365,562,52,38,.5,.8158,.2099],[.39,.004,-.105,160,693,21,28,.5,.8829,.1547],[-.803,.004,.858,299,436,72,57,.5,.8351,.3149],[-.54,.004,.934,365,693,29,24,.5,.8233,.1326],[.394,.005,.305,392,616,31,36,.5,.8756,.1989],[.137,1.926,-.285,237,506,69,51,.058,.9804,.2817]]},w8={file:"coast_theatre_l1.f8bd224a",w:768,h:960,v:774,high:1.274,small:[[.26,.001,-.764,546,493,33,57,.5,.9172,.3149],[.224,.003,-.583,612,793,28,39,.5,.8944,.2154],[.681,.004,.623,712,609,30,45,.5,.9031,.2486],[.86,0,.664,583,493,32,55,.5,.9164,.3038],[.337,.003,.249,264,836,28,33,.5,.8752,.1823],[.346,.001,.384,564,877,25,22,.5,.8291,.1215],[.561,0,.521,327,836,23,30,.5,.8827,.1657],[.508,.196,-.535,385,836,31,26,.5,.8277,.1436],[.769,.196,-.148,130,836,47,36,.5,.8222,.1989],[.519,.194,.259,354,836,27,28,.5,.8571,.1547],[-.958,.001,-1.202,161,877,25,24,.5,.8433,.1326],[-.837,.002,-1.175,296,836,27,33,.5,.8788,.1823],[-.648,.002,-.876,483,390,34,59,.5,.918,.3259],[-.474,.001,-.702,619,493,33,53,.5,.9109,.2928],[-.974,0,-.404,180,493,65,58,.5,.8524,.3204],[-.713,0,-.33,2,555,57,50,.5,.848,.2762],[-.879,.004,.485,611,609,97,46,.5,.7304,.2541],[-.616,.003,.358,644,793,78,38,.5,.7337,.2099],[-.258,.004,.715,181,836,79,36,.5,.7156,.1989],[-.413,.001,.937,2,662,92,41,.5,.7122,.2265],[.243,.002,.906,63,555,76,50,.5,.8024,.2762],[.623,.005,-1.092,364,390,56,69,.5,.8916,.3812],[1.176,.004,.821,424,390,55,67,.5,.8901,.3701]]},b8={file:"coast_theatre_l2.76011e02",w:832,h:928,v:1152,high:1.084,small:[[-.977,0,-1.164,573,2,80,92,.5,.9348,.5082],[-.859,0,.859,592,390,112,54,.5,.9815,.2983],[-.215,.001,-.379,451,786,24,29,.5,.8745,.1602],[-.083,.002,-.343,390,786,27,34,.5,.8824,.1878],[.033,.004,-.259,2,742,30,40,.5,.891,.221],[-.018,.003,.378,440,506,44,49,.5,.8767,.2707],[-.191,.005,.375,479,786,31,29,.5,.8455,.1602],[-.299,.003,.362,242,854,20,20,.5,.842,.1105],[-.382,.002,.296,360,824,18,23,.5,.873,.1271],[-.393,0,-.354,247,824,23,25,.5,.8592,.1381],[.403,.002,-.325,382,824,26,23,.5,.8313,.1271],[.401,.001,.22,274,824,25,24,.5,.8433,.1326],[.423,.002,.366,421,786,26,34,.5,.8859,.1878],[.9,.004,.639,303,824,22,24,.5,.8583,.1326],[.562,.002,-1.229,329,824,27,24,.5,.8333,.1326],[.581,.001,-1.1,769,824,25,21,.5,.821,.116],[.739,.168,-.364,377,854,18,16,.5,.8175,.0884],[.501,.145,.448,266,854,19,18,.5,.8311,.0994],[.812,.168,.442,412,824,19,22,.5,.8618,.1215],[.653,.168,.081,708,390,44,54,.5,.8881,.2983],[.018,.001,.009,708,697,49,41,.5,.838,.2265],[.424,.004,-.431,290,506,30,52,.5,.9162,.2873],[.918,1.065,.027,606,742,41,37,.0976,.973,.2044]]},E8={file:"coast_theatre_l3.9a763f35",w:896,h:1056,v:2274,high:.954,small:[[-.194,.004,-.33,596,717,22,32,.5,.8938,.1768],[.301,.001,-.364,846,717,24,31,.5,.8826,.1713],[.263,.004,.19,622,717,22,32,.5,.8938,.1768],[-.186,.004,.162,544,717,22,33,.5,.897,.1823],[.678,.09,-.424,808,883,15,23,.5,.8887,.1271],[.721,.094,-.26,346,789,22,28,.5,.8786,.1547],[.747,.091,-.059,178,883,34,24,.5,.7983,.1326],[.758,.09,.093,147,911,16,20,.5,.866,.1105],[.778,.091,.331,216,883,18,24,.5,.8783,.1326],[.69,.09,.322,344,937,15,18,.5,.8578,.0994],[.845,.002,-.977,238,883,18,24,.5,.8783,.1326],[.784,.003,-.851,475,911,19,19,.5,.84,.105],[.696,.002,-.72,167,911,18,20,.5,.854,.1105],[.071,.003,-.392,94,853,36,26,.5,.8046,.1436],[.013,.004,.237,372,789,38,28,.5,.81,.1547],[1.191,.874,-.059,642,671,41,37,.0976,.973,.2044]]},T8={file:"coast_watchtower_l1.76bb1037",w:320,h:384,v:276,high:1.525,small:[[-.293,1.014,.098,153,134,20,40,.5,.8,.221],[-.113,.002,.331,274,266,26,27,.5,.8563,.1492],[-.199,.001,.293,22,309,16,18,.5,.8511,.0994],[.254,.001,.23,42,309,16,18,.5,.8511,.0994],[-.234,.001,-.258,2,309,16,21,.5,.8724,.116],[-.287,0,.174,63,134,23,65,.5,.9458,.3591]]},A8={file:"coast_watchtower_l2.a010c7b7",w:384,h:384,v:564,high:1.525,small:[[-.293,1.014,.098,100,203,20,40,.5,.8,.221],[-.113,.002,.331,272,258,26,27,.5,.8563,.1492],[-.199,.001,.293,106,296,16,18,.5,.8511,.0994],[.231,.02,.253,126,296,16,18,.5,.8511,.0994],[-.257,.02,-.235,60,296,16,21,.5,.8724,.116],[-.287,0,.174,2,134,23,65,.5,.9458,.3591],[.041,.004,.311,80,296,22,19,.5,.8211,.105]]},R8={file:"coast_watchtower_l3.8b2b8eea",w:384,h:416,v:612,high:1.633,small:[[-.293,1.014,.098,100,203,20,40,.5,.8,.221],[-.113,.002,.331,171,258,26,27,.5,.8563,.1492],[-.199,.001,.293,290,294,16,18,.5,.8511,.0994],[.231,.02,.253,310,294,16,18,.5,.8511,.0994],[-.257,.02,-.235,244,294,16,21,.5,.8724,.116],[-.287,0,.174,2,134,23,65,.5,.9458,.3591],[.041,.004,.311,264,294,22,19,.5,.8211,.105]]},C8={file:"coast_weaver_l2.8a46741d",w:640,h:672,v:324,high:1.482,small:[[.613,.125,.664,372,2,113,111,.5,.871,.6132],[.071,.122,.375,142,592,24,36,.5,.8989,.1989],[.231,.123,.363,170,592,26,34,.5,.8859,.1878],[.427,.123,.323,366,592,26,28,.5,.8614,.1547],[.291,.125,.545,2,592,30,40,.5,.891,.221],[.069,.122,.732,60,592,33,38,.5,.8758,.2099],[.291,.125,.748,200,592,30,34,.5,.8718,.1878],[.413,.123,.794,482,592,17,20,.5,.86,.1105],[.188,.122,.789,462,636,16,16,.5,.8325,.0884],[.079,.124,.585,436,592,20,21,.5,.8495,.116],[-.128,.124,.706,396,592,36,28,.5,.8186,.1547],[-.085,.123,.28,460,592,18,21,.5,.861,.116],[-.322,.001,.466,97,592,41,37,.5,.8465,.2044],[-.333,.003,.735,402,531,45,42,.5,.8533,.232],[-.698,.002,-.458,263,365,110,77,.5,.8187,.4254],[-.339,.001,-.27,158,451,58,63,.5,.8775,.348],[.012,.002,-.403,328,592,34,30,.5,.8387,.1657],[.035,.031,-.164,503,592,15,20,.5,.872,.1105],[.457,1.34,.254,344,531,54,50,.0741,.98,.2762]]},P8={file:"coast_weaver_l3.655984da",w:704,h:800,v:618,high:1.729,small:[[.648,.123,.633,262,2,112,159,.5,.9107,.8784],[.08,.121,.365,308,640,24,33,.5,.8897,.1823],[.225,.121,.368,429,640,26,32,.5,.8788,.1768],[.421,.121,.329,459,640,26,27,.5,.8563,.1492],[.308,.124,.528,617,592,30,39,.5,.8882,.2154],[.062,.122,.739,651,592,33,39,.5,.879,.2154],[.292,.124,.747,336,640,30,33,.5,.8679,.1823],[.406,.122,.801,182,711,17,20,.5,.86,.1105],[.181,.121,.796,318,735,16,16,.5,.8325,.0884],[.081,.123,.584,296,683,20,23,.5,.8626,.1271],[-.135,.124,.713,489,640,36,27,.5,.8119,.1492],[-.084,.122,.279,203,711,18,20,.5,.854,.1105],[-.322,.001,.466,75,640,41,36,.5,.8422,.1989],[-.309,.003,.712,2,640,45,39,.5,.8421,.2154],[-.698,.002,-.458,2,455,110,72,.5,.8061,.3977],[-.355,.001,-.223,544,531,66,53,.5,.8362,.2928],[.038,.056,-.406,225,711,28,20,.5,.794,.1105],[.035,.018,-.164,257,711,15,19,.5,.8653,.105],[.25,1.799,.016,370,640,55,33,.0727,.9697,.1823]]},L8={file:"coast_woodcutter_l2.e89b5670",w:576,h:640,v:510,high:1.218,small:[[.569,.002,.544,2,350,85,71,.5,.8456,.3922],[.649,.003,.874,368,350,94,59,.5,.7959,.3259],[.245,.003,.329,169,581,19,24,.5,.8733,.1326],[.198,.002,.595,108,581,27,28,.5,.8571,.1547],[.208,.002,.792,139,581,26,26,.5,.8508,.1436],[-.163,.003,.874,451,540,44,33,.5,.817,.1823],[.194,.002,.935,241,581,27,17,.5,.7647,.0939],[-.175,.001,.644,212,425,50,55,.5,.8771,.3038],[-.729,.004,.682,376,262,72,75,.5,.8747,.4143],[-.741,.003,.014,91,350,28,62,.5,.9335,.3425],[-.902,.001,-.364,123,350,74,62,.5,.8445,.3425],[-.431,0,.076,112,540,23,35,.5,.8994,.1933],[-.249,0,-.11,369,425,86,50,.5,.7784,.2762],[.327,.002,-.011,201,350,85,62,.5,.8232,.3425],[-.676,1.174,-.285,290,350,74,60,.0541,.9833,.3315]]},D8={file:"coast_woodcutter_l3.31c775ee",w:640,h:640,v:792,high:1.544,small:[[.569,.002,.544,502,262,85,71,.5,.8456,.3922],[.649,.003,.874,169,354,94,59,.5,.7959,.3259],[.245,.003,.329,513,565,19,24,.5,.8733,.1326],[.198,.002,.595,102,565,27,28,.5,.8571,.1547],[.208,.002,.792,133,565,26,26,.5,.8508,.1436],[-.163,.003,.874,460,524,44,33,.5,.817,.1823],[.194,.002,.935,2,600,27,17,.5,.7647,.0939],[-.175,.001,.644,50,420,50,55,.5,.8771,.3038],[-.729,.004,.682,426,262,72,75,.5,.8747,.4143],[-.741,.003,.014,605,262,28,62,.5,.9335,.3425],[-.902,.001,-.364,2,354,74,62,.5,.8445,.3425],[-.431,0,.076,121,524,23,35,.5,.8994,.1933],[-.249,0,-.11,104,420,86,50,.5,.7784,.2762],[.327,.002,-.011,80,354,85,62,.5,.8232,.3425],[.875,0,.453,470,2,106,100,.5,.99,.5524],[-.016,1.531,-.234,57,524,60,36,.0667,.9722,.1989]]},I8={coast_barracks_l1:m4,coast_barracks_l2:g4,coast_barracks_l3:_4,coast_bathhouse_l1:v4,coast_bathhouse_l2:x4,coast_bathhouse_l3:y4,coast_clinic_l1:M4,coast_clinic_l2:S4,coast_clinic_l3:w4,coast_depot_l2:b4,coast_depot_l3:E4,coast_farm_l2:T4,coast_farm_l3:A4,coast_fibreFarm_l2:R4,coast_fibreFarm_l3:C4,coast_fireStation_l1:P4,coast_fireStation_l2:L4,coast_fireStation_l3:D4,coast_fishery_l2:I4,coast_fishery_l3:N4,coast_grandTemple_l1:U4,coast_grandTemple_l2:F4,coast_grandTemple_l3:O4,coast_herbGarden_l1:k4,coast_herbGarden_l2:B4,coast_herbGarden_l3:z4,coast_house_t3:G4,coast_house_t4:H4,coast_house_t5:V4,coast_inn_l1:W4,coast_inn_l2:X4,coast_inn_l3:q4,coast_landmark_l0:$4,coast_landmark_l1:Y4,coast_landmark_l2:K4,coast_landmark_l3:Z4,coast_landmark_l4:J4,coast_landmark_l5:Q4,coast_market_l2:j4,coast_market_l3:t8,coast_mine_l1:e8,coast_mine_l2:i8,coast_mine_l3:n8,coast_pestControl_l1:s8,coast_pestControl_l2:a8,coast_pestControl_l3:r8,coast_plantation1_l1:o8,coast_plantation1_l2:l8,coast_plantation1_l3:h8,coast_plantation2_l1:c8,coast_plantation2_l2:d8,coast_plantation2_l3:u8,coast_quarry_l1:f8,coast_quarry_l2:p8,coast_quarry_l3:m8,coast_shipyard_l2:g8,coast_shipyard_l3:_8,coast_shrine_l2:v8,coast_shrine_l3:x8,coast_smithy_l1:y8,coast_smithy_l2:M8,coast_smithy_l3:S8,coast_theatre_l1:w8,coast_theatre_l2:b8,coast_theatre_l3:E8,coast_watchtower_l1:T8,coast_watchtower_l2:A8,coast_watchtower_l3:R8,coast_weaver_l2:C8,coast_weaver_l3:P8,coast_woodcutter_l2:L8,coast_woodcutter_l3:D8},N8=""+new URL("kinds-sail-kfMH5Oqh.bin",import.meta.url).href,U8={file:"sail_barracks_l1.70e9a271",w:512,h:640,v:210,high:1.059,small:[[-.734,.005,-.652,139,262,81,92,.5,.8861,.5082],[-.776,.004,-.255,156,473,46,55,.5,.8858,.3038],[-.862,.003,.393,82,549,36,46,.5,.8896,.2541],[-.854,.003,.682,122,549,36,46,.5,.8896,.2541],[-.675,.003,.846,229,549,28,34,.5,.8788,.1878],[-.523,.002,.859,261,549,26,33,.5,.8824,.1823],[.58,.004,.522,162,549,30,37,.5,.8822,.2044],[.738,.004,.586,196,549,29,35,.5,.8789,.1933],[-.057,.004,.541,2,473,88,72,.5,.8428,.3977],[-.32,.848,-.195,94,473,58,70,.069,.9857,.3867]]},F8={file:"sail_barracks_l2.90b58a01",w:576,h:640,v:618,high:1.295,small:[[.506,1.241,-.244,107,576,21,20,.5,.625,.1105],[-.808,.002,-.724,350,262,60,82,.5,.9029,.453],[-.433,.002,-.692,414,262,60,81,.5,.9017,.4475],[-.881,.004,-.377,436,479,30,45,.5,.9031,.2486],[-.662,.004,-.33,470,479,30,45,.5,.9031,.2486],[-.822,.001,.873,158,479,83,51,.5,.7898,.2817],[-.358,.003,.85,530,479,28,41,.5,.8995,.2265],[-.166,.004,.401,61,537,30,31,.5,.8594,.1713],[.007,.004,.403,124,537,21,28,.5,.8829,.1547],[.091,.002,.534,245,479,34,51,.5,.9051,.2817],[.198,.001,.673,95,537,25,29,.5,.8703,.1602],[.637,.002,.628,398,479,34,46,.5,.8948,.2541],[-.289,1.212,-.148,346,479,48,47,.0833,.9787,.2596]]},O8={file:"sail_barracks_l3.8df84b4e",w:640,h:704,v:1059,high:1.582,small:[[-.879,.004,-.781,249,262,47,57,.5,.8877,.3149],[-.863,.001,-.45,512,262,50,54,.5,.8748,.2983],[-.64,.001,-.196,477,537,16,23,.5,.8835,.1271],[-.634,.001,-.096,497,537,17,23,.5,.8783,.1271],[.111,.003,.788,431,537,20,26,.5,.8785,.1436],[.208,.002,.808,455,537,18,25,.5,.8832,.1381],[.364,.002,.792,218,578,26,21,.5,.8152,.116],[.609,.004,.973,2,262,71,66,.5,.8594,.3646],[-.295,0,.635,608,492,15,38,.5,.9326,.2099],[-.37,.131,.893,160,537,16,32,.5,.9162,.1768],[-.322,.004,.463,43,537,22,37,.5,.9081,.2044],[-.623,0,.588,69,537,23,37,.5,.9049,.2044],[-.554,0,.769,244,537,13,31,.5,.9252,.1713],[-.769,0,.308,313,537,28,29,.5,.8579,.1602],[-.784,0,.542,345,537,28,27,.5,.8474,.1492],[-.813,0,.126,560,537,18,22,.5,.8673,.1215],[.219,1.569,-.219,377,537,50,27,.08,.963,.1492]]},k8={file:"sail_bathhouse_l1.1e29915a",w:576,h:608,v:564,high:1.247,small:[[-.245,.004,.479,67,527,54,43,.5,.8316,.2375],[-.535,.005,.406,162,527,31,40,.5,.888,.221],[-.002,.001,.459,125,527,33,41,.5,.8849,.2265],[.17,.001,.599,197,527,25,29,.5,.8703,.1602],[-.578,1.167,-.281,194,463,59,53,.8983,.9811,.2928]]},B8={file:"sail_bathhouse_l2.7c6923b1",w:576,h:672,v:801,high:1.422,small:[[-.506,.004,-.611,370,491,54,46,.5,.8426,.2541],[-.542,.002,-.848,336,549,34,31,.5,.8439,.1713],[-.504,.092,-.3,83,595,22,24,.5,.8583,.1326],[-.554,.003,.39,288,549,44,32,.5,.8112,.1768],[-.363,.002,.456,200,549,26,34,.5,.8859,.1878],[-.371,.001,.605,55,595,24,26,.5,.86,.1436],[.249,.002,.646,374,549,27,29,.5,.8621,.1602],[-.44,.091,.19,109,595,26,23,.5,.8313,.1271],[-.32,1.352,-.211,155,549,41,36,.122,.9722,.1989]]},z8={file:"sail_bathhouse_l3.d8882a7c",w:704,h:768,v:1359,high:1.948,small:[[-.381,1.126,-.693,152,715,23,15,.5,.7,.0829],[.15,1.171,.463,264,686,21,18,.5,.8611,.0994],[-.681,.001,-.518,202,648,41,33,.5,.8279,.1823],[-.698,.002,-.739,186,686,18,19,.5,.8463,.105],[-.674,.004,-.326,160,686,22,20,.5,.83,.1105],[-.547,.004,.348,549,648,39,30,.5,.8187,.1657],[-.402,0,.543,158,648,40,34,.5,.8365,.1878],[-.041,.001,.779,247,648,41,33,.5,.8279,.1823],[.201,0,.771,678,648,23,26,.5,.8646,.1436],[.349,.004,.729,652,648,22,28,.5,.8786,.1547],[-.042,1.935,.042,292,648,45,32,.0889,.9688,.1768]]},G8={file:"sail_clinic_l1.f4ffa686",w:576,h:544,v:300,high:1.175,small:[[.396,.004,.588,108,442,30,38,.5,.8853,.2099],[.532,.001,.633,179,442,24,26,.5,.86,.1436],[-.698,.004,.026,2,360,96,78,.5,.8426,.4309],[-.4,.001,.56,142,442,33,31,.5,.8477,.1713],[-.22,.002,.583,2,442,51,58,.5,.8814,.3204],[-.522,.676,-.227,57,442,47,58,.1745,.4638,.3204]]},H8={file:"sail_clinic_l2.af41037c",w:576,h:544,v:414,high:1.175,small:[[.396,.004,.588,208,432,30,38,.5,.8853,.2099],[.532,.001,.633,502,432,24,26,.5,.86,.1436],[-.683,.001,-.161,115,432,58,43,.5,.8205,.2375],[-.675,.001,.144,53,432,58,44,.5,.8245,.2431],[-.495,.002,-.458,530,432,26,25,.5,.8448,.1381],[-.547,.004,.301,273,432,29,35,.5,.8789,.1933],[-.458,.002,.736,477,360,93,60,.5,.8013,.3315],[-.522,.676,-.227,2,432,47,58,.1745,.4638,.3204]]},V8={file:"sail_clinic_l3.53fa2a34",w:640,h:704,v:744,high:1.896,small:[[-.535,.721,-.27,275,512,68,40,.5,.875,.221],[-.436,.004,.428,347,413,64,56,.5,.8493,.3094],[.014,.002,.458,382,512,51,38,.5,.8189,.2099],[-.393,.003,.847,249,413,94,60,.5,.7993,.3315],[.575,.003,.534,2,566,28,33,.5,.8752,.1823],[.838,.004,.545,196,512,30,49,.5,.911,.2707],[.633,.005,.699,347,512,31,39,.5,.8851,.2154],[-.248,1.18,-.418,230,512,41,41,.0902,.5402,.2265]]},W8={file:"sail_depot_l1.e7131049",w:512,h:544,v:300,high:1.037,small:[[-.674,.004,-.482,151,360,80,73,.5,.8581,.4033],[-.604,.004,.291,141,437,38,40,.5,.867,.221],[-.512,.004,.43,237,437,29,37,.5,.8854,.2044],[-.296,.003,.46,270,437,28,36,.5,.8856,.1989],[.852,.97,-.258,75,437,62,49,.0645,.9796,.2707]]},X8={file:"sail_depot_l2.ca54762d",w:640,h:800,v:483,high:1.636,small:[[-.887,.003,-.57,554,565,53,61,.5,.8833,.337],[-.867,0,-.328,81,698,40,34,.5,.8365,.1878],[-.402,.005,-.039,453,636,31,36,.5,.8756,.1989],[-.354,.004,.119,419,636,30,38,.5,.8853,.2099],[-.143,.004,.284,125,698,38,34,.5,.8435,.1878],[-.871,0,.84,108,488,82,71,.5,.8507,.3922],[-.308,.064,.917,2,636,74,58,.5,.8338,.3204],[.616,.003,.356,326,401,69,76,.5,.8811,.4198],[.699,.004,.844,262,2,121,160,.5,.9045,.8839],[.273,1.563,.195,218,636,47,55,.1064,.9818,.3038]]},q8={file:"sail_depot_l3.3eebe72e",w:768,h:832,v:882,high:1.486,small:[[-.752,0,.1,730,658,23,32,.5,.89,.1768],[-.619,0,.107,254,711,23,29,.5,.8786,.1602],[-.524,.002,.216,223,711,27,30,.5,.8667,.1657],[-.196,.002,.185,409,711,27,25,.5,.84,.1381],[-.887,.004,-.039,2,711,39,32,.5,.83,.1768],[-.645,.003,.626,681,658,45,42,.5,.8533,.232],[-.865,.005,.576,621,658,56,44,.5,.83,.2431],[-.86,.003,-.636,337,598,53,56,.5,.8729,.3094],[-.069,.004,.326,512,711,22,24,.5,.8583,.1326],[.719,.001,.617,45,711,24,32,.5,.8863,.1768],[.302,.004,.932,262,2,138,165,.5,.895,.9115],[1.063,1.072,-.344,573,658,44,46,.1136,.9783,.2541]]},$8={file:"sail_farm_l1.003e389a",w:576,h:640,v:309,high:1.4,small:[[-.664,.001,-.532,490,480,24,35,.5,.896,.1933],[-.698,.002,-.38,518,480,26,35,.5,.8891,.1933],[-.551,.003,-.703,449,480,37,50,.5,.896,.2762],[-.03,.004,.788,461,374,96,72,.5,.8294,.3977],[.47,.002,.773,233,480,60,60,.5,.8673,.3315],[-.486,.001,.49,56,480,25,70,.5,.9463,.3867],[-.586,1.25,-.102,185,480,44,65,.0909,.9846,.3591]]},Y8={file:"sail_farm_l2.eda85696",w:640,h:672,v:681,high:1.4,small:[[-.664,.001,-.532,240,556,24,35,.5,.896,.1933],[-.698,.002,-.38,268,556,26,35,.5,.8891,.1933],[-.551,.003,-.703,564,480,37,50,.5,.896,.2762],[-.03,.004,.788,2,480,96,72,.5,.8294,.3977],[.47,.002,.773,342,480,60,60,.5,.8673,.3315],[-.486,.001,.49,165,480,25,70,.5,.9463,.3867],[-.027,.002,.417,605,480,18,49,.5,.9404,.2707],[.723,.002,.808,210,556,26,37,.5,.8951,.2044],[-.586,1.25,-.102,294,480,44,65,.0909,.9846,.3591]]},K8={file:"sail_farm_l3.c0dcef7c",w:640,h:704,v:861,high:1.4,small:[[-.238,1.174,-.785,2,611,28,34,.5,.9706,.1878],[-.664,.001,-.532,271,556,24,35,.5,.896,.1933],[-.698,.002,-.38,299,556,26,35,.5,.8891,.1933],[-.551,.003,-.703,166,556,37,50,.5,.896,.2762],[-.03,.004,.788,2,480,96,72,.5,.8294,.3977],[.47,.002,.773,342,480,60,60,.5,.8673,.3315],[-.486,.001,.49,165,480,25,70,.5,.9463,.3867],[-.027,.002,.417,207,556,18,49,.5,.9404,.2707],[.876,.003,.46,507,611,28,23,.5,.8209,.1271],[.723,.002,.808,241,556,26,37,.5,.8951,.2044],[-.586,1.25,-.102,294,480,44,65,.0909,.9846,.3591]]},Z8={file:"sail_fibreFarm_l1.2f41c0a0",w:512,h:608,v:450,high:1.021,small:[[.001,.002,.116,194,431,60,54,.5,.8526,.2983],[.057,0,.724,384,431,46,35,.5,.8206,.1933],[.407,.002,.288,162,349,68,64,.5,.8606,.3536],[.67,.001,.521,304,431,33,41,.5,.8849,.2265],[.72,0,.666,341,431,39,36,.5,.8489,.1989],[-.289,.976,-.492,258,431,42,52,.0952,.9808,.2873]]},J8={file:"sail_fibreFarm_l2.877ff34d",w:576,h:640,v:501,high:1.132,small:[[.248,.306,.061,249,516,39,32,.5,.9688,.1768],[-.318,.002,.126,386,447,59,42,.5,.8133,.232],[-.846,.003,-.497,106,447,62,60,.5,.8633,.3315],[-.695,0,-.047,67,516,40,36,.5,.8456,.1989],[-.736,.005,.689,146,356,106,70,.5,.8074,.3867],[-.429,0,.719,292,516,32,32,.5,.8562,.1768],[-.39,0,.867,376,516,32,30,.5,.8467,.1657],[.044,.004,.784,328,447,54,47,.5,.846,.2596],[-.574,1.091,-.402,280,447,44,50,.0909,.98,.2762]]},Q8={file:"sail_fibreFarm_l3.bd79a3df",w:640,h:704,v:1236,high:1.67,small:[[-.701,.472,-.154,80,560,31,27,.5,.963,.1492],[.266,.004,.473,508,262,89,83,.5,.8622,.4585],[.56,.004,.877,2,379,64,70,.5,.8794,.3867],[-.415,.002,-.175,419,453,51,42,.5,.8362,.232],[-.293,.004,-.023,467,515,21,29,.5,.8869,.1602],[.189,.004,.115,115,560,22,27,.5,.8741,.1492],[.353,1.667,-.361,83,515,44,37,.0909,.973,.2044]]},j8={file:"sail_fireStation_l1.030dccbf",w:576,h:640,v:294,high:1.781,small:[[-.58,0,-.564,28,262,65,108,.5,.9444,.5966],[-.374,.001,-.243,428,394,100,82,.5,.8444,.453],[-.631,.004,.483,2,262,22,128,.5,.9734,.7071],[-.493,.004,.528,97,262,29,107,.5,.9604,.5911],[-.381,.004,.748,386,394,38,90,.5,.9409,.4972],[-.577,.002,.757,271,570,34,35,.5,.8617,.1933],[-.188,.005,.785,309,570,31,35,.5,.872,.1933],[-.786,.002,.423,400,497,43,38,.5,.8442,.2099],[.205,1.772,.357,346,497,50,53,.08,.9811,.2928]]},tm={file:"sail_fireStation_l2.47097bd9",w:768,h:800,v:669,high:2.233,small:[[-.648,0,-.695,398,454,38,76,.5,.9474,.4198],[-.746,.001,-.52,2,371,100,79,.5,.8385,.4364],[-.629,.003,-.062,618,271,37,82,.5,.9366,.453],[-.698,.002,-.161,677,271,10,80,.5,.9755,.4419],[-.79,.002,.263,106,371,77,78,.5,.8718,.4309],[-.686,.004,.522,659,271,14,82,.5,.9702,.453],[-.28,.004,.756,664,454,54,68,.5,.8935,.3757],[-.505,.002,.72,128,665,27,33,.5,.8788,.1823],[.731,.001,.676,398,665,24,29,.5,.8745,.1602],[.834,.001,.779,159,665,25,33,.5,.8861,.1823],[.531,.004,.723,634,665,29,27,.5,.843,.1492],[-.007,.001,.75,511,710,16,22,.5,.8782,.1215],[.223,2.226,.191,2,665,42,41,.0952,.9756,.2265]]},em={file:"sail_fireStation_l3.4f288f86",w:704,h:864,v:840,high:2.137,small:[[-.761,.003,-.802,572,262,78,87,.5,.8837,.4806],[-.893,.004,-.638,106,729,46,41,.5,.8468,.2265],[-.766,.003,-.261,481,262,87,88,.5,.8727,.4861],[-.484,.005,-.543,268,366,31,80,.5,.944,.4419],[-.813,.004,.223,342,535,71,60,.5,.8453,.3315],[-.429,.002,-.141,304,535,34,70,.5,.9309,.3867],[-.517,.001,.333,303,366,17,76,.5,.9632,.4198],[-.289,0,.516,263,729,40,37,.5,.8497,.2044],[-.05,.002,.472,70,366,26,81,.5,.9521,.4475],[-.008,.001,.625,477,774,24,23,.5,.8417,.1271],[-.756,-.023,.994,388,262,89,89,.5,.8715,.4917],[-1,0,.68,408,672,56,49,.5,.8473,.2707],[-.248,-.004,.998,209,729,50,38,.5,.8221,.2099],[.598,.004,.633,518,672,39,44,.5,.8764,.2431],[.526,.001,.939,156,729,49,40,.5,.834,.221],[.779,.004,.893,2,366,64,87,.5,.903,.4806],[.531,2.131,.063,561,672,34,44,.1176,.9773,.2431]]},im={file:"sail_fishery_l1.a0e7e925",w:512,h:640,v:510,high:.946,small:[[-.901,.003,-.443,2,262,86,116,.5,.9045,.6408],[-.846,.003,.128,314,382,70,73,.5,.8745,.4033],[-.284,.003,-.154,206,530,28,33,.5,.8752,.1823],[-.053,.003,.124,289,530,28,32,.5,.8712,.1768],[.118,.001,.187,160,530,42,34,.5,.8294,.1878],[.354,.002,.173,129,530,27,35,.5,.8857,.1933],[.73,.004,.329,238,530,29,33,.5,.8715,.1823],[-.397,.004,.748,183,462,72,55,.5,.8291,.3038],[.294,0,.757,132,462,47,59,.5,.8915,.3259],[-.199,.816,-.402,388,382,49,66,.0816,.9848,.3646]]},nm={file:"sail_fishery_l2.5b0303d9",w:576,h:576,v:615,high:.946,small:[[-.901,.003,-.443,472,2,86,116,.5,.9045,.6408],[-.846,.003,.128,158,342,70,73,.5,.8745,.4033],[-.284,.003,-.154,506,422,28,33,.5,.8752,.1823],[-.053,.003,.124,20,480,28,32,.5,.8712,.1768],[.118,.001,.187,460,422,42,34,.5,.8294,.1878],[.357,0,.17,429,422,27,35,.5,.8857,.1933],[.73,.004,.329,538,422,29,33,.5,.8715,.1823],[-.397,.004,.748,466,342,72,55,.5,.8291,.3038],[.294,0,.757,415,342,47,59,.5,.8915,.3259],[-.199,.816,-.402,232,342,49,66,.0816,.9848,.3646]]},sm={file:"sail_fishery_l3.05497ee4",w:576,h:608,v:759,high:.946,small:[[-.901,.003,-.443,472,2,86,116,.5,.9045,.6408],[-.846,.003,.128,158,342,70,73,.5,.8745,.4033],[-.284,.003,-.154,526,422,28,33,.5,.8752,.1823],[-.053,.003,.124,2,481,28,32,.5,.8712,.1768],[.118,.001,.187,480,422,42,34,.5,.8294,.1878],[.417,.002,.11,153,481,27,27,.5,.8519,.1492],[.794,.002,.472,34,481,34,32,.5,.8487,.1768],[.661,.001,.918,466,342,58,56,.5,.8621,.3094],[.373,0,.912,128,517,23,20,.5,.824,.1105],[-.909,.003,.097,304,481,36,23,.5,.7791,.1271],[.502,.004,.428,404,422,72,51,.5,.8157,.2817],[-.397,.004,.748,2,422,72,55,.5,.8291,.3038],[.294,0,.757,415,342,47,59,.5,.8915,.3259],[-.199,.816,-.402,232,342,49,66,.0816,.9848,.3646]]},am={file:"sail_fountain_l1.1fe5d23d",w:512,h:576,v:678,high:1.001,small:[[0,1.001,0,330,416,22,31,.5,.8387,.1713],[-.81,.002,-.788,440,262,51,63,.5,.8908,.348],[.802,.002,.808,2,416,52,62,.5,.8871,.3425],[0,.153,0,2,262,200,150,.5,1,.8286],[0,.715,0,206,262,130,110,.5,1,.6077]]},rm={file:"sail_garden_l1.aa99ba3a",w:320,h:320,v:246,high:.287,small:[[-.199,0,-.262,2,134,52,54,.5,.963,.2983],[-.127,0,.107,58,134,69,45,.5,.9778,.2486],[.252,0,.189,245,2,51,61,.5,.9508,.337],[.17,0,-.096,148,2,93,81,.5,.9877,.4475]]},om={file:"sail_grandTemple_l1.6ed9f636",w:768,h:928,v:300,high:2.731,small:[[-1.017,.002,-.401,512,822,59,49,.5,.84,.2707],[-1.026,.004,.51,454,822,54,55,.5,.8684,.3038],[-1.087,.001,-.737,2,729,33,89,.5,.947,.4917],[-1.004,0,.785,708,599,32,90,.5,.9489,.4972],[-.476,.002,.827,575,822,52,39,.5,.8205,.2154],[.106,.002,.815,631,822,52,39,.5,.8205,.2154],[.651,.002,.861,320,822,59,61,.5,.8715,.337],[-.482,2.725,-.01,383,822,67,59,.0597,.9831,.3259]]},lm={file:"sail_grandTemple_l2.b9e08755",w:896,h:1056,v:1134,high:2.712,small:[[-1.017,.002,-.401,134,882,59,49,.5,.84,.2707],[-1.026,.004,.51,2,882,54,55,.5,.8684,.3038],[-1.087,.001,-.737,822,585,33,89,.5,.947,.4917],[-1.004,0,.785,786,585,32,90,.5,.9489,.4972],[-.476,.002,.827,223,882,52,39,.5,.8205,.2154],[.106,.002,.815,279,882,52,39,.5,.8205,.2154],[.651,.002,.861,348,807,59,61,.5,.8715,.337],[-.734,.935,-.742,64,807,24,67,.5,.9851,.3701],[-.734,.989,.641,102,807,24,66,.5,.9848,.3646],[-.172,1.001,.672,60,882,22,51,.5,.9804,.2817],[.391,1.206,.672,197,882,22,43,.5,.9767,.2375],[.992,1.062,.672,482,807,22,58,.5,.9828,.3204],[-.482,2.725,-.01,411,807,67,59,.0597,.9831,.3259]]},hm={file:"sail_grandTemple_l3.092a8141",w:896,h:1056,v:1134,high:2.712,small:[[-1.017,.002,-.401,132,883,59,49,.5,.84,.2707],[-1.026,.004,.51,2,883,54,55,.5,.8684,.3038],[-1.087,.001,-.737,2,715,33,89,.5,.947,.4917],[-1.004,0,.785,846,585,32,90,.5,.9489,.4972],[-.476,.002,.827,247,883,52,39,.5,.8205,.2154],[.106,.002,.815,303,883,52,39,.5,.8205,.2154],[.651,.002,.861,354,808,59,61,.5,.8715,.337],[-.734,.97,-.734,816,585,26,94,.5,.9894,.5193],[-.734,1.314,-.406,60,883,20,50,.5,.98,.2762],[-.734,1.001,.641,484,585,26,100,.5,.99,.5524],[-.164,1.1,.672,221,883,22,48,.5,.9792,.2652],[.391,1.218,.672,488,808,22,58,.5,.9828,.3204],[.969,1.199,.672,195,883,22,49,.5,.9796,.2707],[-.482,2.725,-.01,417,808,67,59,.0597,.9831,.3259]]},cm={file:"sail_herbGarden_l1.cfbaf4b5",w:512,h:608,v:228,high:1.175,small:[[-.24,.004,.608,150,509,72,61,.5,.8459,.337],[.212,.002,.624,78,509,68,66,.5,.8648,.3646],[.635,.001,.455,291,509,33,34,.5,.8612,.1878],[.544,.002,.675,328,509,26,28,.5,.8614,.1547],[-.522,.676,-.227,226,509,47,58,.1745,.4638,.3204]]},dm={file:"sail_herbGarden_l2.ca9362cb",w:576,h:576,v:363,high:1.175,small:[[-.24,.004,.608,2,436,72,61,.5,.8459,.337],[.212,.002,.624,432,360,68,66,.5,.8648,.3646],[.635,.001,.455,485,436,33,34,.5,.8612,.1878],[.544,.002,.675,136,501,26,28,.5,.8614,.1547],[-.602,.004,-.285,201,436,47,48,.5,.8667,.2652],[-.594,.004,.348,252,436,47,45,.5,.8578,.2486],[-.435,.002,-.757,58,501,35,29,.5,.829,.1602],[.194,.002,.778,97,501,35,29,.5,.829,.1602],[-.522,.676,-.227,78,436,47,58,.1745,.4638,.3204]]},um={file:"sail_herbGarden_l3.42324edb",w:576,h:672,v:615,high:1.412,small:[[-.09,1.08,-.64,371,589,23,22,.5,.7045,.1215],[.346,1.196,-.717,449,589,21,21,.5,.7857,.116],[-.817,.004,-.578,400,465,79,55,.5,.8138,.3038],[-.902,.001,-.317,2,540,42,45,.5,.8711,.2486],[-.638,.003,.071,156,376,61,85,.5,.9049,.4696],[-.58,.004,.237,492,540,22,28,.5,.8786,.1547],[-.618,.004,.59,265,465,79,65,.5,.8425,.3591],[-.244,.001,.669,56,465,75,70,.5,.8606,.3867],[.695,.004,.778,135,465,63,70,.5,.8811,.3867],[.548,.002,.804,518,540,18,27,.5,.8919,.1492],[.246,1.18,.402,48,540,46,43,.087,.9767,.2375]]},fm={file:"sail_house_t1.f1163f90",w:512,h:544,v:240,high:1.238,small:[[.23,.003,.532,127,448,37,41,.5,.8732,.2265],[.489,.001,.542,73,448,50,45,.5,.8498,.2486],[-.859,0,-.844,180,355,63,75,.1746,.9867,.4143]]},pm={file:"sail_house_t2.ff29da40",w:640,h:704,v:579,high:1.751,small:[[-.581,.003,-.497,181,561,44,45,.5,.8658,.2486],[-.489,.002,-.218,440,561,27,31,.5,.871,.1713],[-.423,.002,-.104,409,561,27,32,.5,.875,.1768],[.188,1.595,.5,2,561,61,56,.082,.9821,.3094]]},mm={file:"sail_house_t3.926ebc91",w:640,h:768,v:594,high:1.805,small:[[-.746,.005,-.555,598,542,31,44,.5,.8982,.2431],[-.73,.002,-.27,534,542,60,50,.5,.8408,.2762],[-.829,.002,.896,313,542,35,74,.5,.933,.4088],[.758,.989,.32,510,713,42,6,.0952,.8333,.0331]]},gm={file:"sail_house_t4.ec34cbf5",w:704,h:768,v:903,high:1.852,small:[[-.437,1.821,-.063,329,702,28,22,.5,.4773,.1215],[.503,1.833,-.085,195,702,29,24,.5,.5417,.1326],[-.763,.002,.118,104,627,27,36,.5,.8889,.1989],[-.799,.004,.315,566,554,30,42,.5,.8962,.232],[-.613,.001,.504,135,627,24,36,.5,.8989,.1989],[-.857,.002,.931,625,262,35,94,.5,.9472,.5193],[.735,.002,.476,561,702,34,17,.5,.7153,.0939],[-.642,.002,-.683,597,627,27,30,.5,.8667,.1657],[.75,1.531,-.094,202,472,56,70,.1071,.9857,.3867]]},_m={file:"sail_house_t5.c0d9fb4f",w:640,h:800,v:1281,high:1.775,small:[[-.431,1.468,-.272,538,676,26,21,.5,.7143,.116],[.908,1.423,-.244,422,676,26,22,.5,.7386,.1215],[-.924,.23,-.221,567,480,19,37,.5,.8919,.2044],[.229,.23,.932,590,480,19,37,.5,.8919,.2044],[-.893,.176,-.626,568,676,23,21,.5,.8324,.116],[-.709,0,-.67,595,676,23,21,.5,.8324,.116],[-.563,.002,-.308,479,586,27,26,.5,.8462,.1436],[-.789,.176,.207,333,545,43,34,.5,.8259,.1878],[-.388,.002,.306,46,545,43,36,.5,.8356,.1989],[-.156,.001,.304,180,586,24,30,.5,.8787,.1657],[-.752,.181,.814,285,586,62,28,.5,.7071,.1547],[.807,0,.33,208,586,23,30,.5,.8827,.1657],[.758,0,.609,2,545,40,37,.5,.8497,.2044],[.654,.004,.315,510,586,30,26,.5,.8323,.1436],[.182,1.769,-.189,346,480,51,45,.0784,.9778,.2486]]},vm={file:"sail_inn_l1.491ae566",w:576,h:576,v:363,high:1.099,small:[[-.604,.002,-.255,257,446,52,42,.5,.8333,.232],[-.195,.001,.718,140,358,100,66,.5,.8067,.3646],[.21,.004,.512,435,446,29,35,.5,.8789,.1933],[.474,.004,.698,313,446,38,40,.5,.867,.221],[-.394,.002,-.684,468,446,18,35,.5,.9166,.1933],[-.514,.606,-.258,80,446,48,52,.1917,.3538,.2873]]},xm={file:"sail_inn_l2.c4165321",w:576,h:640,v:432,high:1.416,small:[[.451,1.397,-.283,83,594,17,20,.5,.95,.1105],[-.453,.236,-.75,262,424,46,63,.5,.9841,.348],[-.603,.001,-.627,531,493,25,35,.5,.8926,.1933],[-.36,.004,-.746,124,555,21,29,.5,.8869,.1602],[-.596,.004,-.482,90,555,30,31,.5,.8594,.1713],[-.414,0,.391,373,493,40,47,.5,.8817,.2596],[-.476,.002,.64,2,555,26,35,.5,.8891,.1933],[-.256,.004,.655,156,493,80,54,.5,.8081,.2983],[.253,.003,.618,282,493,87,48,.5,.7667,.2652],[.608,0,.61,32,555,26,35,.5,.8891,.1933],[.641,.001,.742,62,555,24,33,.5,.8897,.1823],[-.522,.003,.046,483,493,44,36,.5,.8322,.1989],[-.561,.931,-.301,240,493,38,53,.15,.484,.2928]]},ym={file:"sail_inn_l3.f17bf793",w:576,h:672,v:582,high:1.416,small:[[.451,1.397,-.283,327,594,17,20,.5,.95,.1105],[-.453,.236,-.75,262,424,46,63,.5,.9841,.348],[-.603,.001,-.627,547,493,25,35,.5,.8926,.1933],[-.36,.004,-.746,218,555,21,29,.5,.8869,.1602],[-.596,.004,-.482,184,555,30,31,.5,.8594,.1713],[-.414,0,.391,437,493,40,47,.5,.8817,.2596],[-.476,.002,.64,2,555,26,35,.5,.8891,.1933],[-.256,.004,.655,156,493,80,54,.5,.8081,.2983],[.253,.003,.618,346,493,87,48,.5,.7667,.2652],[.608,0,.61,32,555,26,35,.5,.8891,.1933],[.641,.001,.742,156,555,24,33,.5,.8897,.1823],[-.314,1.314,-.471,394,594,17,19,.5,.7368,.105],[-.515,.002,.163,126,555,26,34,.5,.8859,.1878],[-.89,.002,.335,282,493,60,52,.5,.8469,.2873],[-.561,.931,-.301,240,493,38,53,.15,.484,.2928]]},Mm={file:"sail_landmark_l0.0e7b904d",w:960,h:1152,v:378,high:.23,small:[]},Sm={file:"sail_landmark_l1.d0379d33",w:1024,h:1088,v:1650,high:.523,small:[]},wm={file:"sail_landmark_l2.ad83fd67",w:1024,h:1216,v:2340,high:.919,small:[]},bm={file:"sail_landmark_l3.def46265",w:1024,h:1280,v:2340,high:1.365,small:[]},Em={file:"sail_landmark_l4.21b14b5f",w:1088,h:1280,v:3048,high:2.124,small:[]},Tm={file:"sail_landmark_l5.ffdc9cb1",w:1088,h:1312,v:3198,high:2.347,small:[[0,2.328,0,146,992,54,64,.07407407407407407,1,.3536],[-1.24,.816,-1.24,204,992,54,64,.07407407407407407,1,.3536],[1.24,.816,1.24,262,992,54,64,.07407407407407407,1,.3536]]},Am={file:"sail_lantern_l1.2f2664b8",w:256,h:256,v:162,high:.121,small:[[0,.089,0,2,2,84,184,.5,.9837,1.0165]]},Rm={file:"sail_market_l1.80412910",w:832,h:992,v:738,high:2.268,small:[[-.764,.166,.729,644,390,81,103,.5,.8983,.569],[.902,.091,.731,729,390,78,101,.5,.8998,.558],[-1.096,.003,-.685,91,850,28,40,.5,.897,.221],[-1.309,.003,-.194,288,785,61,53,.5,.8475,.2928],[-1.265,0,.601,55,850,32,42,.5,.8905,.232],[-1.045,.001,.869,2,850,49,44,.5,.8491,.2431],[-.59,.004,1.024,555,710,79,67,.5,.8472,.3701],[.459,.001,.951,366,850,33,33,.5,.857,.1823],[.676,.001,1.011,483,785,58,50,.5,.8456,.2762],[1.008,.001,1.015,123,850,42,40,.5,.855,.221],[-.989,.003,-1.046,545,785,53,46,.5,.8452,.2541],[-1.144,.2,-.149,2,710,57,71,.5,.893,.3922],[-1.131,.214,.405,78,785,62,60,.5,.8633,.3315],[.232,.215,.721,2,785,72,61,.5,.8459,.337],[.709,.211,.342,313,850,49,35,.5,.8103,.1933],[.242,.95,.834,638,710,44,67,.7909,.4164,.3701]]},Cm={file:"sail_market_l2.3bacb569",w:896,h:1088,v:891,high:2.597,small:[[-.764,.166,.729,2,513,81,103,.5,.8983,.569],[.902,.091,.731,87,513,78,101,.5,.8998,.558],[-1.096,.003,-.685,707,867,28,40,.5,.897,.221],[-1.309,.003,-.194,68,867,61,53,.5,.8475,.2928],[-1.265,0,.601,671,867,32,42,.5,.8905,.232],[-1.045,.001,.869,583,867,49,44,.5,.8491,.2431],[-.59,.004,1.024,156,794,79,67,.5,.8472,.3701],[.459,.001,.951,236,931,33,33,.5,.857,.1823],[.676,.001,1.011,133,867,58,50,.5,.8456,.2762],[1.008,.001,1.015,739,867,42,40,.5,.855,.221],[-.989,.003,-1.046,303,867,53,46,.5,.8452,.2541],[-1.144,.2,-.149,378,715,57,71,.5,.893,.3922],[-1.131,.214,.405,2,867,62,60,.5,.8633,.3315],[.232,.215,.721,627,794,72,61,.5,.8459,.337],[.709,.211,.342,183,931,49,35,.5,.8103,.1933],[.242,.95,.834,239,794,44,67,.7909,.4164,.3701]]},Pm={file:"sail_market_l3.e127526a",w:896,h:1056,v:867,high:2.61,small:[[-.748,.166,.713,2,513,81,103,.5,.8983,.569],[.917,.091,.716,87,513,78,101,.5,.8998,.558],[-1.081,.003,-.7,421,865,28,40,.5,.897,.221],[-1.294,.003,-.21,760,794,61,53,.5,.8475,.2928],[-1.25,0,.586,243,865,32,42,.5,.8905,.232],[-1.029,.001,.853,190,865,49,44,.5,.8491,.2431],[-.575,.004,1.008,269,794,79,67,.5,.8472,.3701],[.475,.001,.935,210,915,33,33,.5,.857,.1823],[.692,.001,.996,825,794,58,50,.5,.8456,.2762],[1.024,.001,.999,453,865,42,40,.5,.855,.221],[-.973,.003,-1.062,2,865,53,46,.5,.8452,.2541],[-1.129,.2,-.164,172,715,57,71,.5,.893,.3922],[-1.116,.214,.389,550,794,62,60,.5,.8633,.3315],[.248,.215,.705,474,794,72,61,.5,.8459,.337],[.725,.211,.326,795,865,49,35,.5,.8103,.1933],[.172,1.148,.719,248,620,58,87,.069,.9885,.4806]]},Lm={file:"sail_mine_l1.86e24c5e",w:512,h:640,v:294,high:.867,small:[[-.346,.004,.284,405,434,54,52,.5,.8608,.2873],[-.84,.001,.215,254,507,74,49,.5,.8033,.2707],[.084,.004,-.052,132,560,30,35,.5,.8754,.1933],[.242,0,.891,332,507,40,39,.5,.8574,.2154],[.036,.002,.62,283,560,26,25,.5,.8448,.1381],[.602,.001,.843,226,560,24,31,.5,.8826,.1713],[.764,.001,.849,254,560,25,31,.5,.8787,.1713],[.16,.81,.363,294,434,57,63,.0702,.9841,.348]]},Dm={file:"sail_mine_l2.16f76984",w:640,h:704,v:459,high:1.308,small:[[-.188,0,-.406,262,2,146,206,.5,.9903,1.138],[-.566,.001,.113,214,535,50,46,.5,.853,.2541],[-.57,0,.437,268,535,48,45,.5,.8551,.2486],[-.162,.004,-.205,83,634,30,29,.5,.8497,.1602],[-.172,0,.023,501,589,40,38,.5,.8537,.2099],[-.754,.001,-.746,474,473,74,57,.5,.8309,.3149],[-.014,.004,.631,2,634,22,31,.5,.8903,.1713],[-.01,0,.764,590,589,23,32,.5,.89,.1768],[.873,0,.818,117,634,23,29,.5,.8786,.1602],[-.147,.004,.467,183,634,22,22,.5,.8455,.1215],[-.051,.925,.184,545,589,41,38,.0976,.9737,.2099]]},Im={file:"sail_mine_l3.6814c35c",w:576,h:640,v:453,high:1.18,small:[[.039,.395,-.414,262,2,110,147,.5,.966,.8121],[-.515,.001,.164,376,2,108,123,.5,.8885,.6795],[-.919,.002,-.132,141,552,35,32,.5,.845,.1768],[-.726,0,.094,180,552,32,32,.5,.8562,.1768],[-.721,.004,.283,274,552,30,30,.5,.8547,.1657],[-.417,.002,-.63,308,552,34,30,.5,.8387,.1657],[-.55,.002,-.309,52,552,34,33,.5,.8533,.1823],[-.42,.004,.819,242,453,80,50,.5,.7928,.2762],[.039,.001,.875,326,453,66,45,.5,.8071,.2486],[.476,.004,.903,90,552,47,33,.5,.8061,.1823],[-.764,.004,-.838,160,508,64,38,.5,.7779,.2099],[.256,.004,.604,420,552,30,27,.5,.8385,.1492],[.787,.004,.87,216,552,54,32,.5,.7737,.1768],[.52,1.174,.098,454,552,35,27,.1143,.963,.1492]]},Nm={file:"sail_pestControl_l1.c4e52937",w:512,h:640,v:228,high:1.182,small:[[-.632,.002,.28,313,506,60,54,.5,.8526,.2983],[-.382,.002,.562,2,581,26,30,.5,.8707,.1657],[-.173,.001,.646,242,506,67,58,.5,.8483,.3204],[.419,.001,.691,286,412,92,85,.5,.8612,.4696],[-.5,0,-.664,440,506,32,45,.5,.8978,.2486],[-.617,0,-.438,32,581,32,24,.5,.8083,.1326],[-.496,1.072,-.105,377,506,59,48,.8983,.9792,.2652]]},Um={file:"sail_pestControl_l2.6d896d90",w:576,h:576,v:333,high:1.175,small:[[-.489,.003,.719,2,360,87,72,.5,.8444,.3977],[-.56,.001,.337,289,436,33,33,.5,.857,.1823],[-.617,.004,-.285,203,436,47,41,.5,.8439,.2265],[-.465,.005,-.555,254,436,31,37,.5,.8789,.2044],[.163,0,.634,397,360,76,64,.5,.8456,.3536],[.467,.004,.69,135,436,30,45,.5,.9031,.2486],[-.522,.676,-.227,84,436,47,58,.1745,.4638,.3204]]},Fm={file:"sail_pestControl_l3.80d0aa3d",w:512,h:608,v:258,high:1.568,small:[[-.396,.472,-.396,154,429,55,56,.5,.9643,.3094],[-.645,.004,.297,262,490,39,53,.5,.8974,.2928],[-.465,.004,.493,355,490,29,46,.5,.9078,.2541],[-.151,.003,.417,437,262,62,85,.5,.9035,.4696],[.22,.004,.444,305,490,46,51,.5,.8769,.2817],[.473,0,.449,388,490,40,46,.5,.8791,.2541],[.503,.003,.79,2,262,95,96,.5,.8733,.5303],[-.444,.004,-.596,432,490,22,33,.5,.897,.1823],[.759,.003,.296,282,548,20,26,.5,.8785,.1436],[.166,1.562,-.166,306,548,46,25,.087,.96,.1381]]},Om={file:"sail_plantation1_l1.cc8834a1",w:576,h:608,v:282,high:1.326,small:[[-.659,.002,-.731,145,518,34,32,.5,.8487,.1768],[-.627,.004,-.513,521,452,38,39,.5,.8636,.2154],[-.577,.004,.147,69,518,38,37,.5,.8562,.2044],[-.524,.004,.34,308,518,29,26,.5,.8369,.1436],[-.421,.002,-.837,183,518,26,32,.5,.8788,.1768],[-.228,0,.42,2,452,73,62,.5,.8465,.3425],[.078,.004,.411,2,518,29,39,.5,.8913,.2154],[-.79,.002,.919,314,358,85,73,.5,.8499,.4033],[-.401,.004,.916,111,518,30,34,.5,.8718,.1878],[.834,.004,.791,35,518,30,39,.5,.8882,.2154],[.663,.002,.81,277,518,27,27,.5,.8519,.1492],[.505,.002,.527,192,358,118,80,.5,.8135,.4419],[-.418,1.059,-.324,383,452,48,56,.0833,.9821,.3094]]},km={file:"sail_plantation1_l2.fe163c7a",w:512,h:640,v:321,high:1.462,small:[[-.591,.002,-.429,148,457,43,62,.5,.9045,.3425],[-.563,.004,-.292,471,526,29,27,.5,.843,.1492],[-.54,.002,.263,264,526,27,28,.5,.8571,.1547],[-.53,.003,.413,2,573,20,25,.5,.8736,.1381],[-.469,.003,.645,2,526,45,43,.5,.8567,.2375],[.121,0,.598,154,363,148,81,.5,.7714,.4475],[-.015,.001,.758,236,526,24,29,.5,.8745,.1602],[.247,.002,.753,136,573,26,22,.5,.8236,.1215],[.443,.004,.76,110,573,22,23,.5,.8522,.1271],[.65,.004,.733,82,526,22,30,.5,.8867,.1657],[-.53,.689,-.211,195,457,44,62,.1864,.4742,.3425]]},Bm={file:"sail_plantation1_l3.34bcc01b",w:640,h:768,v:534,high:1.959,small:[[-.955,.005,-.701,64,576,56,49,.5,.8473,.2707],[-.765,.001,-.727,229,576,50,47,.5,.8562,.2596],[-.792,.002,-.458,330,669,26,21,.5,.8152,.116],[-.688,.004,.098,70,629,21,33,.5,.9006,.1823],[-.678,0,.221,95,629,23,33,.5,.8933,.1823],[-.947,.004,.713,555,509,64,60,.5,.8593,.3315],[-.8,.002,.941,450,629,26,27,.5,.8563,.1492],[-.984,.001,.992,584,629,24,25,.5,.8544,.1381],[-.409,.004,.924,505,418,88,64,.5,.8231,.3536],[.082,.004,.868,124,576,63,49,.5,.8302,.2707],[.609,.004,.973,300,418,71,72,.5,.8711,.3977],[.147,1.963,-.139,571,576,48,40,.0833,.975,.221]]},zm={file:"sail_plantation2_l1.ca144d78",w:576,h:608,v:420,high:1.139,small:[[-.726,.003,-.298,2,262,94,111,.5,.8915,.6132],[-.343,.002,.257,166,377,84,77,.5,.8592,.4254],[-.479,.004,.604,278,464,72,58,.5,.8379,.3204],[.396,.004,.573,527,464,30,33,.5,.8679,.1823],[.592,.001,.568,2,527,33,31,.5,.8477,.1713],[.413,.002,.716,170,527,27,25,.5,.84,.1381],[.764,.002,.552,466,377,43,64,.5,.9075,.3536],[-.808,.001,-.535,299,527,24,24,.5,.8483,.1326],[-.806,.001,-.237,39,527,25,26,.5,.8554,.1436],[-.644,.002,.019,418,464,52,37,.5,.8108,.2044],[.324,1.084,.449,354,464,60,38,.0667,.9737,.2099]]},Gm={file:"sail_plantation2_l2.4ea9df27",w:576,h:608,v:414,high:1.175,small:[[-.79,.002,.013,2,360,101,91,.5,.8585,.5027],[-.789,.001,.687,118,455,74,59,.5,.8366,.3259],[-.268,.004,.643,411,360,72,67,.5,.8597,.3701],[-.334,.004,.826,94,519,30,26,.5,.8323,.1436],[-.086,.004,.778,383,455,29,30,.5,.8587,.1657],[.393,.066,.584,512,455,28,28,.5,.8529,.1547],[.564,.004,.678,306,455,38,33,.5,.8388,.1823],[.648,.005,.434,348,455,31,31,.5,.8555,.1713],[-.533,0,.35,128,519,23,25,.5,.8592,.1381],[-.522,.676,-.227,196,455,47,58,.1745,.4638,.3204]]},Hm={file:"sail_plantation2_l3.7b9fd0f5",w:576,h:640,v:678,high:1.352,small:[[-.718,.003,-.306,2,262,94,111,.5,.8915,.6132],[-.335,.002,.249,166,377,84,77,.5,.8592,.4254],[-.471,.004,.596,278,464,72,58,.5,.8379,.3204],[.404,.004,.565,527,464,30,33,.5,.8679,.1823],[.6,.001,.56,2,527,33,31,.5,.8477,.1713],[.421,.002,.708,170,527,27,25,.5,.84,.1381],[.772,.002,.544,490,377,43,64,.5,.9075,.3536],[-.801,.001,-.543,355,527,24,24,.5,.8483,.1326],[-.798,.001,-.245,39,527,25,26,.5,.8554,.1436],[-.636,.002,.011,418,464,52,37,.5,.8108,.2044],[.332,1.084,.441,354,464,60,38,.0667,.9737,.2099]]},Vm={file:"sail_quarry_l1.6c5dc7ea",w:512,h:640,v:258,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,296,362,92,67,.5,.8239,.3701],[-.825,.003,.743,392,362,95,65,.5,.8129,.3591],[-.321,.004,.918,416,438,71,47,.5,.8026,.2596],[-.042,.004,.495,40,503,54,44,.5,.8355,.2431],[-.111,.001,.13,274,438,75,54,.5,.8193,.2983],[-.094,0,-.211,155,552,32,35,.5,.8686,.1933],[.6,.001,.81,277,552,25,31,.5,.8787,.1713],[.749,.001,.802,306,552,25,31,.5,.8787,.1713],[.602,.434,.772,2,503,34,45,.8765,.4644,.2486]]},Wm={file:"sail_quarry_l2.35bc4ccc",w:512,h:640,v:258,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,296,362,92,67,.5,.8239,.3701],[-.825,.003,.743,392,362,95,65,.5,.8129,.3591],[-.321,.004,.918,416,438,71,47,.5,.8026,.2596],[-.042,.004,.495,40,503,54,44,.5,.8355,.2431],[-.111,.001,.13,274,438,75,54,.5,.8193,.2983],[-.094,0,-.211,155,552,32,35,.5,.8686,.1933],[.6,.001,.81,277,552,25,31,.5,.8787,.1713],[.749,.001,.802,306,552,25,31,.5,.8787,.1713],[.602,.434,.772,2,503,34,45,.8765,.4644,.2486]]},Xm={file:"sail_quarry_l3.25ffe9e1",w:576,h:608,v:513,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,120,339,92,67,.5,.8239,.3701],[-.825,.003,.743,216,339,95,65,.5,.8129,.3591],[-.321,.004,.918,280,410,71,47,.5,.8026,.2596],[-.042,.004,.495,393,410,54,44,.5,.8355,.2431],[-.111,.001,.13,138,410,75,54,.5,.8193,.2983],[-.094,0,-.211,443,475,32,35,.5,.8686,.1933],[.6,.001,.81,31,520,25,31,.5,.8787,.1713],[.749,.001,.802,60,520,25,31,.5,.8787,.1713],[.602,.434,.772,355,410,34,45,.8765,.4644,.2486]]},qm={file:"sail_shipyard_l1.2c6241b9",w:512,h:512,v:396,high:.794,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,356,82,50,.5,.788,.2762],[.723,.001,-.192,435,356,66,47,.5,.8153,.2596],[-.585,.003,-.329,472,421,28,29,.5,.8579,.1602],[-.287,.005,-.111,286,421,56,42,.5,.8219,.232],[-.856,.004,.305,368,356,63,50,.5,.8336,.2762],[-.714,.003,.511,402,421,28,32,.5,.8712,.1768],[-.683,.002,-.63,434,421,34,31,.5,.8439,.1713],[-.014,0,.744,2,262,123,90,.5,.8276,.4972],[.543,.663,-.566,346,421,52,35,.0962,.9714,.1933]]},$m={file:"sail_shipyard_l2.8e147ce6",w:512,h:576,v:570,high:.794,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,363,82,50,.5,.788,.2762],[.723,.001,-.192,435,363,66,47,.5,.8153,.2596],[-.585,.003,-.329,149,475,28,29,.5,.8579,.1602],[-.287,.005,-.111,334,428,56,42,.5,.8219,.232],[-.856,.004,.305,368,363,63,50,.5,.8336,.2762],[-.714,.003,.511,91,475,28,32,.5,.8712,.1768],[-.784,.004,-.544,394,428,54,38,.5,.8095,.2099],[-.219,0,.844,340,2,150,100,.5,.98,.5524],[.543,.663,-.566,452,428,52,35,.0962,.9714,.1933]]},Ym={file:"sail_shipyard_l3.82d79070",w:576,h:576,v:672,high:1.026,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,363,82,50,.5,.788,.2762],[.723,.001,-.192,435,363,66,47,.5,.8153,.2596],[-.585,.003,-.329,499,428,28,29,.5,.8579,.1602],[-.287,.005,-.111,233,428,56,42,.5,.8219,.232],[-.856,.004,.305,368,363,63,50,.5,.8336,.2762],[-.714,.003,.511,441,428,28,32,.5,.8712,.1768],[-.784,.004,-.544,293,428,54,38,.5,.8095,.2099],[-.188,0,.938,340,2,186,111,.5,.982,.6132],[.543,.663,-.566,351,428,52,35,.0962,.9714,.1933]]},Km={file:"sail_shrine_l1.9dce47c8",w:512,h:640,v:588,high:1.602,small:[[-.323,1.135,-.059,442,524,22,27,.5,.8889,.1492],[-.625,.001,-.321,272,524,24,33,.5,.8897,.1823],[-.577,.002,.335,300,524,26,33,.5,.8824,.1823],[-.246,.004,.586,232,451,55,54,.5,.8637,.2983],[-.284,1.594,-.02,359,451,59,45,.0847,.9778,.2486]]},Zm={file:"sail_shrine_l2.bd5e2100",w:576,h:640,v:699,high:1.624,small:[[-.33,1.187,-.049,193,558,21,27,.5,.6667,.1492],[-.718,.002,-.743,283,452,52,48,.5,.8542,.2652],[-.63,.002,-.327,436,516,27,32,.5,.875,.1768],[-.575,.002,.337,467,516,27,32,.5,.875,.1768],[-.262,.003,.587,158,452,53,50,.5,.8576,.2762],[-.297,1.627,-.015,339,452,55,45,.0727,.9778,.2486]]},Jm={file:"sail_shrine_l3.b2c8dbd4",w:576,h:704,v:702,high:1.81,small:[[-.322,1.258,-.069,2,621,22,27,.5,.2222,.1492],[-.984,.153,-.375,140,621,18,22,.5,.8182,.1215],[-.986,.153,.514,162,621,17,22,.5,.8182,.1215],[-.702,.004,-.759,338,454,54,53,.5,.8634,.2928],[-.619,.001,-.331,428,581,25,32,.5,.8825,.1768],[-.567,.002,.329,457,581,27,32,.5,.875,.1768],[-.25,.004,.598,396,454,55,53,.5,.8611,.2928],[.581,.001,.603,488,581,25,32,.5,.8825,.1768],[-.279,1.794,-.026,517,581,47,31,.1064,.9677,.1713]]},Qm={file:"sail_smithy_l1.09d288a2",w:576,h:640,v:360,high:1.182,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,521,454,38,48,.5,.8892,.2652],[.208,.003,.807,438,531,28,33,.5,.8752,.1823],[.446,.002,.905,282,454,52,62,.5,.8871,.3425],[.809,.001,.488,2,531,50,46,.5,.853,.2541],[.701,.004,.315,536,531,22,25,.5,.864,.1381],[.816,.004,.743,2,581,21,25,.5,.8688,.1381],[-.876,.003,-.667,338,454,69,54,.5,.8326,.2983],[-.558,.002,-.833,214,531,26,37,.5,.8951,.2044],[-.531,0,-.68,56,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,470,531,44,33,.5,.817,.1823],[-.191,.001,.253,459,454,58,50,.5,.8456,.2762],[-.522,.689,-.563,411,454,44,54,.1636,.4333,.2983]]},jm={file:"sail_smithy_l2.8506abb8",w:576,h:672,v:417,high:1.182,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,106,531,38,48,.5,.8892,.2652],[.208,.003,.807,96,589,28,33,.5,.8752,.1823],[.446,.002,.905,354,454,52,62,.5,.8871,.3425],[.809,.001,.488,179,531,50,46,.5,.853,.2541],[.701,.004,.315,535,589,22,25,.5,.864,.1381],[.816,.004,.743,2,627,21,25,.5,.8688,.1381],[-.876,.003,-.667,488,454,69,54,.5,.8326,.2983],[-.558,.002,-.833,391,531,26,37,.5,.8951,.2044],[-.531,0,-.68,233,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,128,589,44,33,.5,.817,.1823],[-.386,.001,.152,489,589,24,27,.5,.8652,.1492],[-.209,0,.283,324,361,65,82,.5,.8956,.453],[-.894,.001,.426,410,454,74,60,.5,.8393,.3315],[-.86,.003,.692,176,589,45,33,.5,.8133,.1823],[-.554,.002,.843,2,531,52,54,.5,.8704,.2983],[-.522,.689,-.563,58,531,44,54,.1636,.4333,.2983]]},t6={file:"sail_smithy_l3.6c9383e0",w:576,h:704,v:495,high:1.333,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,131,531,38,48,.5,.8892,.2652],[.208,.003,.807,96,589,28,33,.5,.8752,.1823],[.446,.002,.905,414,454,52,62,.5,.8871,.3425],[.809,.001,.488,204,531,50,46,.5,.853,.2541],[.701,.004,.315,80,627,22,25,.5,.864,.1381],[.816,.004,.743,106,627,21,25,.5,.8688,.1381],[-.876,.003,-.667,2,531,69,54,.5,.8326,.2983],[-.558,.002,-.833,416,531,26,37,.5,.8951,.2044],[-.531,0,-.68,258,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,128,589,44,33,.5,.817,.1823],[-.386,.001,.152,541,589,24,27,.5,.8652,.1492],[-.209,0,.283,324,361,65,82,.5,.8956,.453],[-.894,.001,.426,470,454,74,60,.5,.8393,.3315],[-.86,.003,.692,176,589,45,33,.5,.8133,.1823],[-.554,.002,.843,75,531,52,54,.5,.8704,.2983],[-.449,1.123,-.434,354,454,56,63,.0714,.9841,.348]]},e6={file:"sail_statue_l1.4df79f3e",w:320,h:352,v:144,high:.517,small:[[.006,.517,.1,2,2,115,164,.5,.9573,.906]]},i6={file:"sail_theatre_l1.70a1db8b",w:704,h:864,v:393,high:.785,small:[[-1.293,.004,.555,2,390,29,83,.5,.9489,.4585],[-1.28,.004,-.431,35,390,30,80,.5,.9455,.4419],[-1.366,.003,-.579,2,618,44,56,.5,.8921,.3094],[-.884,.002,-.987,2,733,51,49,.5,.8596,.2707],[.715,0,1.098,632,554,40,60,.5,.9073,.3315],[-.968,.003,.772,136,618,86,54,.5,.7948,.2983],[-.898,0,1.187,50,618,82,56,.5,.8107,.3094],[-1.12,.466,-.207,111,733,43,48,.1442,.425,.2652]]},n6={file:"sail_theatre_l2.240a3020",w:704,h:864,v:411,high:.785,small:[[-1.293,.004,.555,2,390,29,83,.5,.9489,.4585],[-1.28,.004,-.431,35,390,30,80,.5,.9455,.4419],[-1.366,.003,-.579,2,618,44,56,.5,.8921,.3094],[-.884,.002,-.987,2,733,51,49,.5,.8596,.2707],[.715,0,1.098,632,554,40,60,.5,.9073,.3315],[-.968,.003,.772,136,618,86,54,.5,.7948,.2983],[-.898,0,1.187,50,618,82,56,.5,.8107,.3094],[-1.12,.466,-.207,57,733,43,48,.1442,.425,.2652]]},s6={file:"sail_theatre_l3.da64b9ac",w:768,h:800,v:651,high:1.027,small:[[-1.293,.004,.555,680,2,29,83,.5,.9489,.4585],[-1.28,.004,-.431,713,2,30,80,.5,.9455,.4419],[-1.366,.003,-.579,424,536,44,56,.5,.8921,.3094],[-.884,.002,-.987,395,655,51,49,.5,.8596,.2707],[.715,0,1.098,380,536,40,60,.5,.9073,.3315],[-.968,.003,.772,558,536,86,54,.5,.7948,.2983],[-.898,0,1.187,472,536,82,56,.5,.8107,.3094],[-1.12,.466,-.207,450,655,43,48,.1442,.425,.2652]]},a6={file:"sail_watchtower_l1.d8cc94fe",w:384,h:448,v:324,high:1.684,small:[[.203,.001,.304,230,328,24,33,.5,.8897,.1823],[-.006,0,.26,2,2,43,186,.5,.9839,1.0275],[.047,1.671,-.047,258,328,53,31,.0755,.9677,.1713]]},r6={file:"sail_watchtower_l2.007db83b",w:384,h:352,v:324,high:1.684,small:[[.203,.001,.304,230,245,24,33,.5,.8897,.1823],[.058,.002,.282,315,245,27,30,.5,.8667,.1657],[.047,1.671,-.047,258,245,53,31,.0755,.9677,.1713]]},o6={file:"sail_watchtower_l3.9b9a8d39",w:384,h:352,v:294,high:1.684,small:[[.059,.002,.284,168,247,26,28,.5,.8614,.1547],[.203,.001,.304,140,247,24,31,.5,.8826,.1713],[.055,1.671,-.055,83,247,53,32,.0755,.9688,.1768]]},l6={file:"sail_weaver_l1.b81461e4",w:576,h:608,v:288,high:1.193,small:[[.77,0,.785,359,359,44,79,.5,.9235,.4364],[-.643,.004,-.654,41,527,30,33,.5,.8679,.1823],[-.317,.004,.188,266,452,55,64,.5,.885,.3536],[-.165,.002,.403,2,527,35,35,.5,.8583,.1933],[-.862,.004,.502,376,452,46,58,.5,.8917,.3204],[-.828,.004,.801,325,452,47,61,.5,.8951,.337],[-.556,.002,.857,501,452,43,40,.5,.852,.221],[.507,.003,.387,196,359,87,84,.5,.8667,.464],[-.5,1.123,-.406,426,452,51,46,.0784,.9783,.2541]]},h6={file:"sail_weaver_l2.3201e3c9",w:576,h:672,v:489,high:1.212,small:[[.77,0,.785,433,359,44,79,.5,.9235,.4364],[-.643,.004,-.654,529,533,30,33,.5,.8679,.1823],[-.317,.004,.188,396,452,55,64,.5,.885,.3536],[-.165,.002,.403,490,533,35,35,.5,.8583,.1933],[-.862,.004,.502,506,452,46,58,.5,.8917,.3204],[-.828,.004,.801,455,452,47,61,.5,.8951,.337],[-.556,.002,.857,369,533,43,40,.5,.852,.221],[.507,.003,.387,270,359,87,84,.5,.8667,.464],[-.811,.003,-.79,196,359,70,85,.5,.8922,.4696],[-.162,.004,.873,2,533,72,58,.5,.8379,.3204],[-.5,1.123,-.406,160,533,51,46,.0784,.9783,.2541]]},c6={file:"sail_weaver_l3.2a42da26",w:640,h:672,v:753,high:1.492,small:[[.778,0,.777,433,359,44,79,.5,.9235,.4364],[-.635,.004,-.662,323,527,30,33,.5,.8679,.1823],[-.309,.004,.18,266,452,55,64,.5,.885,.3536],[-.157,.002,.396,284,527,35,35,.5,.8583,.1933],[-.854,.004,.495,376,452,46,58,.5,.8917,.3204],[-.821,.004,.793,325,452,47,61,.5,.8951,.337],[-.548,.002,.849,108,527,43,40,.5,.852,.221],[.515,.003,.379,270,359,87,84,.5,.8667,.464],[-.803,.003,-.798,196,359,70,85,.5,.8922,.4696],[-.154,.004,.865,426,452,72,58,.5,.8379,.3204],[.196,1.489,-.345,229,527,51,37,.098,.973,.2044]]},d6={file:"sail_woodcutter_l1.8475f471",w:512,h:608,v:186,high:1.091,small:[[-.754,.004,-.531,356,357,105,74,.5,.8195,.4088],[-.18,0,.266,68,516,40,40,.5,.861,.221],[.031,.005,.254,112,516,31,38,.5,.8821,.2099],[-.759,.003,.559,42,444,69,66,.5,.863,.3646],[-.25,.004,.817,395,444,89,58,.5,.8028,.3204],[.407,.001,.585,260,357,92,76,.5,.8447,.4198],[-.328,.957,-.359,2,516,62,58,.0806,.9828,.3204]]},u6={file:"sail_woodcutter_l2.b5c83d3d",w:576,h:640,v:381,high:1.091,small:[[-.818,.001,-.608,356,357,99,71,.5,.822,.3922],[-.546,.002,-.54,126,514,68,49,.5,.818,.2707],[-.318,.001,-.905,238,572,33,25,.5,.8112,.1381],[-.836,0,-.109,198,514,48,44,.5,.8518,.2431],[-.831,.004,.284,475,514,46,32,.5,.8038,.1768],[-.759,.003,.559,2,444,69,66,.5,.863,.3646],[-.23,0,.793,421,444,90,58,.5,.8007,.3204],[-.169,.003,.29,250,514,37,41,.5,.8732,.2265],[.035,.005,.258,384,514,31,39,.5,.8851,.2154],[.414,0,.203,291,514,48,41,.5,.841,.2265],[.415,.001,.593,260,357,92,72,.5,.8361,.3977],[.563,.002,.866,2,514,76,54,.5,.817,.2983],[-.328,.97,-.359,75,444,62,59,.0806,.9831,.3259]]},f6={file:"sail_woodcutter_l3.2ae291c3",w:576,h:640,v:507,high:1.088,small:[[-.849,.001,-.576,166,357,99,70,.5,.8194,.3867],[-.577,.002,-.509,2,507,68,46,.5,.8061,.2541],[-.334,.001,-.889,85,557,33,27,.5,.8252,.1492],[-.844,.004,-.105,114,507,47,42,.5,.8476,.232],[-.854,.004,.291,300,507,46,32,.5,.8038,.1768],[-.774,.003,.575,349,357,69,66,.5,.863,.3646],[-.246,0,.808,68,443,90,58,.5,.8007,.3204],[-.19,.004,.299,258,507,38,39,.5,.8636,.2154],[.018,.001,.275,221,507,33,40,.5,.882,.221],[.369,0,.53,422,357,116,66,.5,.7776,.3646],[.532,.002,.898,482,443,76,50,.5,.8024,.2762],[-.391,1.008,-.297,2,443,62,60,.0806,.9833,.3315]]},p6={sail_barracks_l1:U8,sail_barracks_l2:F8,sail_barracks_l3:O8,sail_bathhouse_l1:k8,sail_bathhouse_l2:B8,sail_bathhouse_l3:z8,sail_clinic_l1:G8,sail_clinic_l2:H8,sail_clinic_l3:V8,sail_depot_l1:W8,sail_depot_l2:X8,sail_depot_l3:q8,sail_farm_l1:$8,sail_farm_l2:Y8,sail_farm_l3:K8,sail_fibreFarm_l1:Z8,sail_fibreFarm_l2:J8,sail_fibreFarm_l3:Q8,sail_fireStation_l1:j8,sail_fireStation_l2:tm,sail_fireStation_l3:em,sail_fishery_l1:im,sail_fishery_l2:nm,sail_fishery_l3:sm,sail_fountain_l1:am,sail_garden_l1:rm,sail_grandTemple_l1:om,sail_grandTemple_l2:lm,sail_grandTemple_l3:hm,sail_herbGarden_l1:cm,sail_herbGarden_l2:dm,sail_herbGarden_l3:um,sail_house_t1:fm,sail_house_t2:pm,sail_house_t3:mm,sail_house_t4:gm,sail_house_t5:_m,sail_inn_l1:vm,sail_inn_l2:xm,sail_inn_l3:ym,sail_landmark_l0:Mm,sail_landmark_l1:Sm,sail_landmark_l2:wm,sail_landmark_l3:bm,sail_landmark_l4:Em,sail_landmark_l5:Tm,sail_lantern_l1:Am,sail_market_l1:Rm,sail_market_l2:Cm,sail_market_l3:Pm,sail_mine_l1:Lm,sail_mine_l2:Dm,sail_mine_l3:Im,sail_pestControl_l1:Nm,sail_pestControl_l2:Um,sail_pestControl_l3:Fm,sail_plantation1_l1:Om,sail_plantation1_l2:km,sail_plantation1_l3:Bm,sail_plantation2_l1:zm,sail_plantation2_l2:Gm,sail_plantation2_l3:Hm,sail_quarry_l1:Vm,sail_quarry_l2:Wm,sail_quarry_l3:Xm,sail_shipyard_l1:qm,sail_shipyard_l2:$m,sail_shipyard_l3:Ym,sail_shrine_l1:Km,sail_shrine_l2:Zm,sail_shrine_l3:Jm,sail_smithy_l1:Qm,sail_smithy_l2:jm,sail_smithy_l3:t6,sail_statue_l1:e6,sail_theatre_l1:i6,sail_theatre_l2:n6,sail_theatre_l3:s6,sail_watchtower_l1:a6,sail_watchtower_l2:r6,sail_watchtower_l3:o6,sail_weaver_l1:l6,sail_weaver_l2:h6,sail_weaver_l3:c6,sail_woodcutter_l1:d6,sail_woodcutter_l2:u6,sail_woodcutter_l3:f6},m6=""+new URL("kinds-sky-CTfXxGVE.bin",import.meta.url).href,g6={file:"sky_barracks_l1.f744845b",w:576,h:672,v:639,high:1.239,small:[[-.849,.001,-.53,2,568,49,40,.5,.834,.221],[-.84,.004,-.164,158,568,47,35,.5,.8171,.1933],[-.099,.001,.189,458,568,33,27,.5,.8252,.1492],[.157,.003,.179,113,509,44,46,.5,.8687,.2541],[.016,0,.711,314,369,48,72,.5,.9094,.3977],[.252,.004,.819,116,568,38,39,.5,.8636,.2154],[.574,.001,.879,238,568,24,29,.5,.8745,.1602],[.725,.001,.888,209,568,25,30,.5,.8747,.1657],[-.334,.882,.014,55,568,57,40,.0702,.975,.221]]},_6={file:"sky_barracks_l2.bf999904",w:640,h:768,v:1392,high:1.564,small:[[.259,.003,.093,227,549,44,40,.5,.849,.221],[.029,0,.053,176,549,23,41,.5,.9141,.2265],[.523,.004,.168,275,549,29,40,.5,.894,.221],[.507,.002,.45,137,596,35,31,.5,.84,.1713],[.862,.001,.853,422,596,25,28,.5,.8657,.1547],[.661,.001,.792,47,596,50,34,.5,.8012,.1878],[-.277,0,.105,176,596,32,29,.5,.8414,.1602],[-.033,1.526,-.264,513,479,59,44,.0678,.9773,.2431]]},v6={file:"sky_barracks_l3.ecaac93f",w:704,h:832,v:1656,high:1.588,small:[[.188,1.371,-.609,2,699,18,21,.5,.9524,.116],[.408,1.371,-.389,22,670,15,24,.5,.9583,.1326],[-.675,.001,.347,536,582,42,39,.5,.8513,.2154],[.171,.001,.833,251,670,17,23,.5,.8783,.1271],[.285,.001,.84,24,699,24,21,.5,.8267,.116],[.435,.004,.862,420,496,30,52,.5,.9162,.2873],[.658,0,.838,114,699,23,20,.5,.824,.1105],[.76,.005,.826,272,670,24,23,.5,.8417,.1271],[.153,.244,.175,396,582,34,43,.5,.8874,.2375],[-.231,.197,.153,52,699,22,21,.5,.8381,.116],[-.533,.234,.424,78,699,14,21,.5,.8838,.116],[-.053,.234,.92,626,670,14,22,.5,.8891,.1215],[.097,.245,.524,670,633,27,27,.5,.8519,.1492],[.281,1.55,-.484,602,582,53,38,.0755,.9737,.2099]]},x6={file:"sky_bathhouse_l1.cfe653af",w:512,h:544,v:576,high:.954,small:[[-.648,0,-.797,238,430,48,49,.5,.8669,.2707],[-.807,.004,-.115,304,357,54,58,.5,.8752,.3204],[-.855,.001,.386,362,357,74,52,.5,.8146,.2873],[-.334,0,-.17,447,430,23,32,.5,.89,.1768],[-.101,.002,-.11,290,430,60,45,.5,.8231,.2486],[.302,.004,-.099,440,357,46,51,.5,.8769,.2817],[.681,.003,-.126,474,430,20,27,.5,.883,.1492],[.548,.003,.475,415,430,28,36,.5,.8856,.1989],[-.383,.887,-.617,354,430,57,42,.9298,.9762,.232]]},y6={file:"sky_bathhouse_l2.7bc2d7b8",w:512,h:608,v:729,high:.957,small:[[-.845,.002,.833,162,474,27,35,.5,.8857,.1933],[.829,.003,.663,193,474,28,35,.5,.8823,.1933],[.88,0,.081,225,474,20,32,.5,.9013,.1768],[-.648,0,-.797,288,419,48,49,.5,.8669,.2707],[-.807,.004,-.115,329,346,54,58,.5,.8752,.3204],[-.855,.001,.386,429,346,74,52,.5,.8146,.2873],[-.334,0,-.17,249,474,23,32,.5,.89,.1768],[-.101,.002,-.11,340,419,60,45,.5,.8231,.2486],[.302,.004,-.099,2,419,46,51,.5,.8769,.2817],[.681,.003,-.126,418,474,20,27,.5,.883,.1492],[.548,.003,.475,130,474,28,36,.5,.8856,.1989],[-.383,.887,-.617,69,474,57,42,.9298,.9762,.232]]},M6={file:"sky_bathhouse_l3.7bddd749",w:640,h:736,v:2115,high:1.308,small:[[.639,.976,.415,536,581,10,16,.5,.875,.0884],[.134,.003,.077,416,519,28,26,.5,.8415,.1436],[.123,.004,.877,588,417,30,44,.5,.9009,.2431],[-.849,.001,-.905,502,262,17,75,.5,.9627,.4143],[.903,.002,.878,480,262,18,76,.5,.9616,.4198],[-.549,.004,-.826,300,474,30,36,.5,.8789,.1989],[-.717,.004,-.806,212,519,30,29,.5,.8497,.1602],[-.342,0,-.162,561,417,23,45,.5,.9218,.2486],[-.102,.004,-.097,494,417,63,47,.5,.823,.2596],[-.807,.004,-.115,396,353,54,59,.5,.8773,.3259],[-.863,.001,.394,454,353,74,54,.5,.8215,.2983],[-.828,.005,.816,81,519,31,32,.5,.86,.1768],[.305,0,-.109,532,353,48,54,.5,.8793,.2983],[.652,.128,.855,380,519,32,27,.5,.963,.1492],[.172,1.308,-.57,584,519,46,24,.087,.9583,.1326]]},S6={file:"sky_clinic_l1.7d912521",w:576,h:640,v:288,high:1.356,small:[[.09,1.046,.465,131,573,30,24,.5,.9583,.1326],[.078,.459,.563,266,503,62,50,.5,.98,.2762],[-.147,.002,.53,152,503,52,66,.5,.8939,.3646],[.29,.003,.593,332,503,36,48,.5,.8942,.2652],[-.513,.001,.462,2,573,25,33,.5,.8861,.1823],[-.353,.001,.482,474,503,33,35,.5,.8651,.1933],[-.664,.004,.199,511,503,39,35,.5,.8446,.1933],[.641,.002,.679,101,573,26,31,.5,.8748,.1713],[.516,.005,.52,31,573,31,33,.5,.8642,.1823],[.676,.004,.539,431,503,39,40,.5,.864,.221],[-.668,.005,-.367,66,573,31,32,.5,.86,.1768],[-.57,1.32,-.133,208,503,54,60,.0741,.9833,.3315]]},w6={file:"sky_clinic_l2.5c0bb675",w:576,h:704,v:459,high:1.372,small:[[.184,1.046,.371,438,615,30,24,.5,.4583,.1326],[.078,.459,.563,318,503,62,50,.5,.98,.2762],[-.147,.002,.53,152,503,52,66,.5,.8939,.3646],[.29,.003,.593,384,503,36,48,.5,.8942,.2652],[-.513,.001,.462,375,573,25,33,.5,.8861,.1823],[-.353,.001,.482,290,573,33,35,.5,.8651,.1933],[.641,.002,.679,37,615,26,31,.5,.8748,.1713],[.516,.005,.52,404,573,31,33,.5,.8642,.1823],[.676,.004,.539,533,503,39,40,.5,.864,.221],[-.668,.005,-.367,2,615,31,32,.5,.86,.1768],[-.668,.004,-.523,131,615,29,30,.5,.8587,.1657],[-.663,.003,.186,327,573,44,34,.5,.8224,.1878],[-.643,.004,.346,92,651,22,20,.5,.83,.1105],[.516,.002,.632,486,615,18,21,.5,.861,.116],[-.57,1.32,-.133,208,503,54,60,.0741,.9833,.3315]]},b6={file:"sky_clinic_l3.1972571d",w:576,h:704,v:861,high:1.658,small:[[.34,1.046,.215,291,614,30,24,.5,-.3333,.1326],[-.14,.002,.522,152,503,52,66,.5,.8939,.3646],[.298,.003,.585,314,503,36,48,.5,.8942,.2652],[-.505,.001,.455,321,573,25,33,.5,.8861,.1823],[-.345,.001,.474,111,573,33,35,.5,.8651,.1933],[-.656,.004,.192,148,573,39,35,.5,.8446,.1933],[.649,.002,.671,516,573,26,31,.5,.8748,.1713],[.523,.005,.512,350,573,31,33,.5,.8642,.1823],[.683,.004,.531,413,503,39,40,.5,.864,.221],[-.66,.005,-.375,385,573,31,32,.5,.86,.1768],[.032,1.626,-.032,456,503,50,39,.5,.9744,.2154],[-.566,.836,-.629,325,614,14,24,.5,.9583,.1326],[-.535,.861,.371,254,614,14,25,.5,.96,.1381],[.842,.804,.357,272,614,15,25,.5,.96,.1381],[-.652,.001,-.535,343,614,24,24,.5,.8483,.1326],[-.647,.004,.342,413,614,22,23,.5,.8522,.1271],[-.563,1.32,-.141,208,503,54,60,.0741,.9833,.3315]]},E6={file:"sky_depot_l1.f9a4c805",w:512,h:544,v:108,high:.971,small:[[.523,.765,-.227,115,262,58,85,.5,.9412,.4696],[-.812,.001,-.54,262,2,92,130,.5,.9092,.7182],[-.355,.002,-.552,280,466,26,37,.5,.8951,.2044],[-.16,.004,.5,186,466,47,38,.5,.8316,.2099],[.423,.002,.538,294,385,60,66,.5,.8794,.3646],[.683,.002,.548,374,466,27,34,.5,.8824,.1878],[-.852,.004,.684,237,466,39,38,.5,.8568,.2099],[-.831,.003,.846,310,466,28,35,.5,.8823,.1933],[-.682,.003,.854,342,466,28,35,.5,.8823,.1933],[-.586,.001,.953,425,466,16,29,.5,.9076,.1602],[-.359,.001,.961,405,466,16,30,.5,.9107,.1657],[.342,.004,.955,463,466,14,27,.5,.9096,.1492],[.576,.004,.955,445,466,14,29,.5,.9159,.1602],[-.281,.928,-.102,140,466,42,44,.0952,.9773,.2431]]},T6={file:"sky_depot_l2.0ff8b7be",w:512,h:640,v:558,high:1.556,small:[[-.508,.447,-.398,194,262,114,102,.5,.8922,.5635],[.059,1.556,-.02,53,453,44,52,.5,.9038,.2873],[.879,0,.082,446,262,40,82,.5,.9634,.453],[-.504,.001,.894,348,453,16,35,.5,.9234,.1933],[-.206,.002,.909,304,453,18,37,.5,.9211,.2044],[.157,.002,.913,326,453,18,36,.5,.9189,.1989],[.524,.001,.89,368,453,16,34,.5,.9212,.1878],[-.625,.001,-.586,27,510,24,25,.5,.8544,.1381],[-.618,.004,.231,2,510,21,26,.5,.8738,.1436],[-.424,.004,.268,101,453,46,52,.5,.8792,.2873],[-.088,.004,.276,55,510,22,25,.5,.864,.1381],[-.02,.005,.391,81,510,31,25,.5,.8208,.1381],[.301,.001,.34,116,510,24,21,.5,.8267,.116],[.39,.004,.364,424,453,29,30,.5,.8587,.1657],[.789,0,.312,457,453,32,29,.5,.8414,.1602],[.402,.919,-.02,2,453,47,53,.0851,.9811,.2928]]},A6={file:"sky_depot_l3.bc86cf31",w:576,h:640,v:1602,high:1.818,small:[[-.109,.293,-.453,153,424,58,38,.5,.9737,.2099],[-.475,.004,-.705,262,2,96,146,.5,.9159,.8065],[.631,0,.087,398,351,42,56,.5,.8964,.3094],[.792,.002,.267,444,351,9,52,.5,.9646,.2873],[-.824,.001,-.723,457,351,50,42,.5,.839,.232],[-.912,.001,-.624,422,534,17,18,.5,.8444,.0994],[-.893,.004,-.513,34,534,22,20,.5,.83,.1105],[-.928,0,-.373,160,534,15,19,.5,.8653,.105],[-.92,0,.244,443,534,15,18,.5,.8578,.0994],[-.908,0,.912,179,534,15,19,.5,.8653,.105],[.748,.004,.924,462,534,14,17,.5,.8565,.0939],[-.632,.001,-.344,431,504,16,22,.5,.8782,.1215],[-.908,.001,.459,456,466,33,30,.5,.8427,.1657],[-.894,0,.676,412,466,40,31,.5,.8206,.1713],[-.588,0,.185,60,534,15,20,.5,.872,.1105],[-.499,.003,.225,451,504,20,21,.5,.8495,.116],[.79,.002,.64,511,351,52,40,.5,.825,.221],[.718,0,.227,475,504,22,21,.5,.8381,.116],[-.316,.002,.941,289,504,34,23,.5,.7896,.1271],[-.601,0,.906,86,504,32,25,.5,.816,.1381],[.448,.002,.954,122,504,35,25,.5,.8016,.1381],[.021,.004,.979,499,534,14,15,.5,.8373,.0829],[.283,0,.978,480,534,15,16,.5,.84,.0884],[.406,.982,-.219,2,601,63,6,.0635,.8333,.0331]]},R6={file:"sky_farm_l1.a2d0f59d",w:512,h:608,v:1638,high:.989,small:[[-.456,.001,.175,228,262,42,74,.5,.9216,.4088],[-.147,.003,.796,131,346,44,62,.5,.9026,.3425],[.024,.003,.874,42,467,44,41,.5,.8527,.2265],[-.546,.003,-.712,2,467,36,42,.5,.879,.232],[-.789,0,-.703,172,417,48,46,.5,.8583,.2541],[.469,.173,.726,183,467,32,28,.5,.8357,.1547],[.333,.002,.855,145,467,34,32,.5,.8488,.1768],[.44,.834,-.44,90,467,51,40,.0784,.975,.221]]},C6={file:"sky_farm_l2.5db36e84",w:640,h:736,v:3660,high:1.158,small:[[-.411,.59,-.136,192,262,30,73,.5,.8767,.4033],[.734,.663,.719,2,558,38,16,.5,.9375,.0884],[-.074,.561,.566,157,521,32,32,.5,.9063,.1768],[.102,.002,.765,114,358,76,58,.5,.8297,.3204],[-.72,.002,-.808,94,521,27,33,.5,.8788,.1823],[-.82,.002,-.579,474,480,34,34,.5,.8576,.1878],[-.557,.003,.073,125,521,28,33,.5,.8752,.1823],[-.409,.002,.097,193,521,26,31,.5,.8748,.1713],[-.227,.003,.122,463,425,45,40,.5,.846,.221],[-.87,.003,.698,512,480,28,34,.5,.8788,.1878],[-.862,.004,.877,556,425,38,38,.5,.86,.2099],[-.672,0,.867,512,425,40,39,.5,.8574,.2154],[.864,1.093,-.755,223,521,45,17,.0889,.9412,.0939]]},P6={file:"sky_farm_l3.08b67f79",w:640,h:768,v:4164,high:1.588,small:[[.043,1.512,-.488,79,530,36,25,.5,.96,.1381],[-.668,.447,-.371,58,434,72,48,.5,.9792,.2652],[.477,.836,-.211,268,262,74,88,.5,.9886,.4861],[.309,.74,.699,152,530,24,24,.5,.9583,.1326],[.637,.74,.652,130,488,40,34,.5,.9118,.1878],[-.176,.395,.152,2,434,52,50,.5,.98,.2762],[-.441,.089,.012,557,262,28,68,.5,.9559,.3757],[-.613,.005,.266,57,488,31,35,.5,.872,.1933],[-.469,0,.461,416,434,32,45,.5,.8978,.2486],[.566,0,.176,346,262,24,88,.5,.9545,.4861],[.436,.166,-.124,134,434,26,46,.5,.9157,.2541],[.607,.004,.096,366,530,22,18,.5,.8111,.0994],[.348,.002,.855,237,373,26,56,.5,.9307,.3094],[.769,.004,.852,267,373,21,54,.5,.9393,.2983],[-.751,.001,.037,383,488,25,31,.5,.8787,.1713],[-.603,0,.045,412,488,23,31,.5,.8865,.1713],[-.653,.004,.868,119,530,29,25,.5,.8304,.1381],[-.505,.002,.892,174,488,35,34,.5,.8541,.1878],[-.339,.002,.902,92,488,34,35,.5,.8617,.1933],[-.169,.001,.884,439,488,33,31,.5,.8477,.1713],[.457,1.183,-.535,2,488,51,38,.0784,.9737,.2099]]},L6={file:"sky_fibreFarm_l1.3fe3b50a",w:512,h:608,v:285,high:.982,small:[[-.34,0,-.817,403,502,32,39,.5,.8821,.2154],[-.754,.001,-.746,353,262,74,80,.5,.8795,.4419],[-.409,.003,.815,130,432,94,66,.5,.8176,.3646],[-.855,.191,-.059,439,502,38,30,.5,.8,.1657],[-.834,.191,.166,202,557,29,23,.5,.7391,.1271],[-.839,.001,.558,262,432,58,52,.5,.8515,.2873],[-.089,.003,-.083,355,502,44,40,.5,.849,.221],[-.319,.606,-.73,319,502,32,51,.1156,.5029,.2817]]},D6={file:"sky_fibreFarm_l2.38fdf20a",w:576,h:608,v:372,high:.982,small:[[.549,.936,-.361,300,485,26,33,.5,.9697,.1823],[-.34,0,-.817,72,485,32,39,.5,.8821,.2154],[-.754,.001,-.746,258,262,74,80,.5,.8795,.4419],[-.409,.003,.815,408,353,94,66,.5,.8176,.3646],[-.895,.242,.559,506,353,52,52,.5,.75,.2873],[-.835,.003,.733,212,485,28,35,.5,.8823,.1933],[.601,.004,.918,145,485,29,37,.5,.8854,.2044],[.779,.004,.908,178,485,30,36,.5,.8789,.1989],[.248,.004,.908,44,540,30,31,.5,.8594,.1713],[.416,0,.924,273,485,23,34,.5,.8965,.1878],[.457,.708,.535,2,429,52,52,.5,.8846,.2873],[-.313,.191,-.922,38,485,30,50,.5,.82,.2762],[-.196,.003,-.081,330,485,37,33,.5,.8424,.1823],[.089,.002,-.233,371,485,35,33,.5,.8497,.1823],[-.039,0,.015,410,485,32,33,.5,.8606,.1823],[-.319,.606,-.73,2,485,32,51,.1156,.5029,.2817]]},I6={file:"sky_fibreFarm_l3.9cab2627",w:576,h:640,v:888,high:1.375,small:[[.547,1.064,-.363,435,485,27,29,.5,.931,.1602],[.307,.872,-.494,506,353,30,58,.5,.9138,.3204],[-.34,0,-.817,500,429,32,39,.5,.8821,.2154],[-.754,.001,-.746,258,262,74,80,.5,.8795,.4419],[-.409,.003,.815,408,353,94,66,.5,.8176,.3646],[-.895,.242,.559,2,429,52,52,.5,.75,.2873],[-.835,.003,.733,69,485,28,35,.5,.8823,.1933],[.601,.004,.918,2,485,29,37,.5,.8854,.2044],[.779,.004,.908,35,485,30,36,.5,.8789,.1989],[.248,.004,.908,401,485,30,31,.5,.8594,.1713],[.416,0,.924,130,485,23,34,.5,.8965,.1878],[.457,.708,.535,58,429,52,52,.5,.8846,.2873],[-.313,.191,-.922,394,429,30,50,.5,.82,.2762],[-.155,.002,-.087,336,262,52,80,.5,.9125,.4419],[-.015,0,-.008,157,485,32,33,.5,.8606,.1823],[-.312,.001,-.274,466,485,24,26,.5,.86,.1436],[-.319,.606,-.73,358,429,32,51,.1156,.5029,.2817],[-.039,1.362,-.484,193,485,46,33,.087,.9697,.1823]]},N6={file:"sky_fireStation_l1.e17191a2",w:576,h:672,v:837,high:1.175,small:[[-.007,.002,.827,2,262,76,120,.5,.9177,.6629],[.67,.004,.83,80,555,38,39,.5,.8636,.2154],[.52,.002,.808,404,555,34,29,.5,.8331,.1602],[.318,.004,.323,366,386,38,96,.5,.9446,.5303],[-.565,.004,.362,75,600,22,25,.5,.864,.1381],[-.428,.004,.326,101,600,22,25,.5,.864,.1381],[-.253,.001,.456,332,487,42,54,.5,.8926,.2983],[-.497,1.098,-.339,378,487,50,52,.08,.9808,.2873]]},U6={file:"sky_fireStation_l2.e0be4ba0",w:576,h:704,v:1017,high:1.446,small:[[.098,1.121,-.25,346,600,21,20,.5,.95,.1105],[.001,.002,.82,2,262,76,120,.5,.9177,.6629],[.677,.004,.823,124,555,38,39,.5,.8636,.2154],[.528,.002,.8,2,600,34,29,.5,.8331,.1602],[.326,.004,.315,366,386,38,96,.5,.9446,.5303],[-.557,.004,.354,186,600,22,25,.5,.864,.1381],[-.42,.004,.319,212,600,22,25,.5,.864,.1381],[-.246,.001,.449,238,487,42,56,.5,.8964,.3094],[.044,.001,.425,432,487,42,50,.5,.884,.2762],[-.489,1.098,-.347,378,487,50,52,.08,.9808,.2873]]},F6={file:"sky_fireStation_l3.5561ab64",w:640,h:672,v:951,high:1.508,small:[[.062,1.154,-.222,310,565,25,23,.5,.9565,.1271],[-.007,.002,.827,522,2,76,120,.5,.9177,.6629],[.67,.004,.83,515,464,38,39,.5,.8636,.2154],[.52,.002,.808,420,527,34,29,.5,.8331,.1602],[.318,.004,.323,184,363,38,96,.5,.9446,.5303],[-.565,.004,.362,2,565,22,25,.5,.864,.1381],[-.428,.004,.326,28,565,22,25,.5,.864,.1381],[-.253,.001,.456,112,464,42,56,.5,.8964,.3094],[.036,.001,.433,252,464,42,50,.5,.884,.2762],[-.558,.001,.808,42,464,66,58,.5,.8503,.3204],[-.588,.004,-.802,226,363,46,66,.5,.9048,.3646],[-.71,.002,-.594,489,565,26,21,.5,.8152,.116],[.302,.002,.839,519,565,26,20,.5,.806,.1105],[.115,1.492,-.279,557,464,46,35,.087,.9714,.1933]]},O6={file:"sky_fishery_l1.e38bc348",w:512,h:640,v:180,high:1.033,small:[[-.457,0,-.598,262,2,130,180,.5,.8833,.9944],[-.805,0,-.672,350,393,90,74,.5,.8438,.4088],[-.839,.002,-.192,2,480,68,64,.5,.8606,.3536],[-.176,.004,-.374,76,548,29,41,.5,.8966,.2265],[-.145,.005,-.219,145,548,31,40,.5,.888,.221],[-.112,.003,.378,180,548,36,36,.5,.8589,.1989],[.172,0,.523,109,548,32,41,.5,.8878,.2265],[.36,0,.546,384,548,28,29,.5,.8579,.1602],[.538,.003,.575,262,548,37,34,.5,.8471,.1878],[-.854,.004,.229,220,548,38,36,.5,.8522,.1989],[-.885,.004,.666,422,262,88,90,.5,.8742,.4972],[-.651,.003,.948,460,548,44,25,.5,.7584,.1381],[.535,0,.949,416,548,40,29,.5,.8083,.1602],[-.233,-.014,.995,303,548,37,32,.5,.8375,.1768],[.237,-.008,.997,344,548,36,31,.5,.8361,.1713],[.458,.984,.385,2,548,70,54,.0571,.9815,.2983]]},k6={file:"sky_fishery_l2.d3d0fd25",w:640,h:768,v:456,high:1.413,small:[[.189,1.348,-.354,250,670,30,27,.5,.963,.1492],[-.449,0,-.605,262,2,130,212,.5,.9009,1.1711],[-.046,.001,-.555,2,462,58,80,.5,.9035,.4419],[-.805,0,-.672,146,462,90,74,.5,.8438,.4088],[-.835,.003,-.204,64,462,78,76,.5,.8668,.4198],[-.176,.004,-.374,275,616,29,41,.5,.8966,.2265],[-.145,.005,-.219,308,616,31,40,.5,.888,.221],[-.651,.003,.948,284,670,44,25,.5,.7584,.1381],[.535,0,.949,2,670,40,29,.5,.8083,.1602],[-.233,-.014,.995,536,616,37,32,.5,.8375,.1768],[.237,-.008,.997,577,616,36,31,.5,.8361,.1713],[-.12,.003,.386,438,616,36,36,.5,.8589,.1989],[-.028,.002,.524,343,616,27,37,.5,.8919,.2044],[.154,.004,.565,210,703,22,20,.5,.83,.1105],[.349,.004,.713,102,546,80,64,.5,.8381,.3536],[.273,.05,.453,572,546,38,52,.5,.8977,.2873],[-.776,.004,.213,2,546,96,66,.5,.8139,.3646],[-.503,.003,.362,374,616,28,37,.5,.8886,.2044],[-.874,.003,.741,406,616,28,37,.5,.8886,.2044],[-.874,.002,.851,94,703,18,21,.5,.861,.116],[-.786,.004,.844,332,670,21,23,.5,.8574,.1271],[.221,1.367,.443,2,616,61,50,.0656,.98,.2762]]},B6={file:"sky_fishery_l3.c4efe282",w:576,h:704,v:483,high:1.409,small:[[-.262,.37,-.871,179,262,96,126,.5,.9921,.6961],[-.582,.001,-.809,109,262,66,128,.5,.9322,.7071],[-.417,.863,-.177,2,599,26,32,.5,.8788,.1768],[-.88,.002,-.78,405,549,27,34,.5,.8824,.1878],[-.762,0,-.082,304,407,82,72,.5,.8528,.3977],[-.628,.002,.316,436,549,34,34,.5,.8576,.1878],[-.448,.003,.307,474,549,28,34,.5,.8788,.1878],[-.878,.003,.737,275,549,28,36,.5,.8856,.1989],[-.862,.004,.487,32,599,30,24,.5,.8183,.1326],[-.367,0,.808,101,599,17,23,.5,.8783,.1271],[.323,.003,.845,188,599,19,22,.5,.8618,.1215],[.822,0,.842,211,599,16,21,.5,.8724,.116],[-.76,0,.874,506,549,39,34,.5,.84,.1878],[-.89,.001,.851,249,599,16,20,.5,.866,.1105],[.384,.002,.515,121,485,76,58,.5,.8297,.3204],[.326,.004,.221,201,485,38,58,.5,.9083,.3204],[.094,.002,.32,307,549,26,36,.5,.8922,.1989],[.133,.001,.453,66,599,24,24,.5,.8483,.1326],[.665,0,.897,377,262,70,106,.5,.9136,.5856],[.513,1.304,.128,2,549,61,46,.0656,.9783,.2541]]},z6={file:"sky_fountain_l1.16de4440",w:512,h:576,v:738,high:.625,small:[[-.711,.293,.289,432,504,14,22,.5,.9545,.1215],[-.289,.293,.711,450,504,14,22,.5,.9545,.1215],[-.734,.293,-.281,468,504,14,22,.5,.9545,.1215],[.281,.293,.734,486,504,14,22,.5,.9545,.1215],[-.258,.293,-.758,2,535,14,22,.5,.9545,.1215],[.758,.293,.258,20,535,14,22,.5,.9545,.1215],[.016,.625,-.016,2,262,118,155,.5,.8194,.8563],[-.816,.002,-.762,431,262,34,59,.5,.918,.3259],[.762,.002,.816,469,262,34,59,.5,.918,.3259],[.016,.166,-.016,124,262,230,150,.5,1,.8286]]},G6={file:"sky_garden_l1.9271d9e3",w:320,h:320,v:222,high:.255,small:[[-.084,0,.072,62,134,59,70,.5,.9714,.3867],[-.098,0,-.223,214,2,56,84,.5,.9762,.464],[.23,0,.105,2,134,56,82,.5,.9756,.453],[.328,0,-.328,148,2,62,85,.5,.9765,.4696],[-.081,.002,-.028,41,220,18,22,.5,.8673,.1215],[.017,.003,.132,125,134,20,34,.5,.9071,.1878]]},H6={file:"sky_grandTemple_l1.0b42dd32",w:896,h:1024,v:1839,high:2.08,small:[[-1.408,.159,-.377,666,806,21,41,.5,.9512,.2265],[-1.404,.159,.393,691,806,17,40,.5,.95,.221],[-.436,.159,1.377,430,806,27,44,.5,.9318,.2431],[-.492,.159,-1.242,780,750,26,48,.5,.9375,.2652],[-.934,.004,-.445,480,856,21,29,.5,.8869,.1602],[-.928,.004,.342,779,856,22,28,.5,.8786,.1547],[-1.029,.001,1.025,461,806,41,43,.5,.8679,.2375],[-.633,1.773,-.57,602,806,60,42,.0667,.9762,.232]]},V6={file:"sky_grandTemple_l2.ba80358f",w:960,h:1184,v:2241,high:2.577,small:[[-.668,2.641,.082,188,968,14,34,.5,.9412,.1878],[-.27,.606,.246,528,704,36,87,.5,.9885,.4806],[-.047,.606,.375,104,704,58,97,.5,.9897,.5359],[.078,.606,.594,568,704,36,87,.5,.9885,.4806],[.105,.606,.84,608,704,36,87,.5,.9885,.4806],[-.789,.077,.789,823,806,34,50,.5,.8,.2762],[-1.398,.153,-1.305,48,968,16,37,.5,.973,.2044],[-1.402,.153,-.777,68,968,16,37,.5,.973,.2044],[-1.402,.153,.191,88,968,16,37,.5,.973,.2044],[-1.391,.153,1.391,108,968,16,37,.5,.973,.2044],[-.184,.153,1.41,128,968,16,37,.5,.973,.2044],[.805,.153,1.398,148,968,16,37,.5,.973,.2044],[1.305,.153,1.398,168,968,16,37,.5,.973,.2044],[-1.01,.004,-.803,683,968,22,26,.5,.8692,.1436],[-.995,.003,.104,380,968,20,27,.5,.883,.1492],[-1.385,.153,.615,856,968,19,23,.5,.913,.1271],[-.605,.153,1.395,879,968,20,23,.5,.913,.1271],[.222,.004,.914,709,968,21,26,.5,.8738,.1436],[.997,.003,.956,274,968,20,28,.5,.8871,.1547],[-.078,.001,.398,206,968,24,30,.5,.8787,.1657],[-.69,.004,.409,404,968,38,27,.5,.803,.1492],[-.307,.004,.791,446,968,38,27,.5,.803,.1492],[-.68,2.552,-.836,861,806,68,50,.0588,.98,.2762]]},W6={file:"sky_grandTemple_l3.560c2921",w:1024,h:1248,v:2709,high:3.024,small:[[-.352,.689,.242,738,719,36,83,.5,.988,.4585],[-.129,.689,.246,898,719,36,77,.5,.987,.4254],[.105,.689,.324,420,719,58,89,.5,.9888,.4917],[.188,.689,.594,818,719,36,81,.5,.9877,.4475],[.18,.689,.867,778,719,36,83,.5,.988,.4585],[-.945,.089,.945,938,719,38,72,.5,.8333,.3977],[-1.512,.134,-1.402,110,943,22,46,.5,.9783,.2541],[-.762,.134,-1.371,136,943,22,46,.5,.9783,.2541],[-1.5,.134,-.766,162,943,22,46,.5,.9783,.2541],[-1.512,.134,.598,188,943,22,46,.5,.9783,.2541],[-1.496,.134,1.488,214,943,22,46,.5,.9783,.2541],[-.621,.134,1.52,240,943,22,46,.5,.9783,.2541],[.105,.134,1.496,266,943,22,46,.5,.9783,.2541],[.781,.134,1.484,292,943,22,46,.5,.9783,.2541],[1.395,.134,1.504,318,943,22,46,.5,.9783,.2541],[-1.023,.001,-.969,511,1040,16,24,.5,.8883,.1326],[-.973,0,.153,901,1040,18,23,.5,.873,.1271],[-1.075,.004,.414,831,993,21,28,.5,.8829,.1547],[-.096,.003,.534,782,993,20,29,.5,.891,.1602],[.191,.004,1.039,806,993,21,29,.5,.8869,.1602],[.933,.004,1.094,126,1040,21,27,.5,.8785,.1492],[-1.058,.002,-1.301,531,1040,34,24,.5,.7983,.1326],[-.253,.002,.503,123,1071,34,20,.5,.758,.1105],[-.108,.003,.772,367,1040,36,25,.5,.7968,.1381],[1.306,.003,1.061,569,1040,36,24,.5,.7883,.1326],[-.672,2.756,-.766,348,993,52,34,.0769,.9706,.1878]]},X6={file:"sky_herbGarden_l1.b1f37448",w:576,h:704,v:375,high:1.15,small:[[.328,1.107,-.219,212,629,26,23,.5,.9565,.1271],[-.902,.102,-.465,2,522,84,57,.5,.8596,.3149],[-.786,.002,-.155,158,583,35,33,.5,.8497,.1823],[.172,.004,.801,281,583,39,29,.5,.8124,.1602],[.764,.001,.849,536,522,33,43,.5,.8902,.2375],[-.597,.003,.05,118,583,36,34,.5,.8506,.1878],[.026,.002,.095,79,583,35,35,.5,.8583,.1933],[-.043,.004,.524,2,448,71,70,.5,.8674,.3867],[.416,.004,.858,400,363,72,78,.5,.8795,.4309],[-.615,.077,.729,2,583,73,42,.5,.9286,.232],[-.873,.077,.721,131,448,75,62,.5,.9194,.3425],[-.618,1.094,-.499,282,522,58,49,.069,.9796,.2707]]},q6={file:"sky_herbGarden_l2.a2386e7b",w:640,h:736,v:1044,high:1.15,small:[[.328,1.107,-.219,206,606,26,23,.5,.9565,.1271],[-.889,.003,-.806,485,519,28,39,.5,.8944,.2154],[.029,.003,.831,64,519,62,48,.5,.8292,.2652],[.613,.37,.863,437,519,44,41,.5,.9512,.2265],[-.597,.003,.05,556,519,36,34,.5,.8506,.1878],[.026,.002,.095,517,519,35,35,.5,.8583,.1933],[-.043,.004,.524,564,363,71,70,.5,.8674,.3867],[.416,.004,.858,400,363,72,78,.5,.8795,.4309],[-.615,.077,.729,360,519,73,42,.5,.9286,.232],[-.873,.077,.721,62,448,75,62,.5,.9194,.3425],[-.618,1.094,-.499,2,519,58,49,.069,.9796,.2707]]},$6={file:"sky_herbGarden_l3.25b25232",w:640,h:800,v:2148,high:1.557,small:[[.32,1.107,-.211,497,609,26,23,.5,.9565,.1271],[-.897,.003,-.798,532,519,28,39,.5,.8944,.2154],[.021,.003,.838,2,519,62,48,.5,.8292,.2652],[.605,.37,.871,421,519,44,41,.5,.9512,.2265],[-.381,.004,.873,199,571,30,30,.5,.8547,.1657],[-.604,.003,.057,2,571,36,34,.5,.8506,.1878],[.018,.002,.103,564,519,35,35,.5,.8583,.1933],[-.051,.004,.532,564,363,71,70,.5,.8674,.3867],[.408,.004,.865,400,363,72,78,.5,.8795,.4309],[-.623,.077,.736,298,519,73,42,.5,.9286,.232],[-.881,.077,.729,62,448,75,62,.5,.9194,.3425],[.797,.587,.422,375,519,42,42,.5,.9286,.232],[-.306,1.532,-.366,469,519,59,40,.0678,.975,.221]]},Y6={file:"sky_house_t1.e41878ed",w:512,h:608,v:330,high:1.291,small:[[.226,.003,.528,324,494,45,41,.5,.8498,.2265],[.482,.004,.612,373,494,38,29,.5,.8166,.1602],[-.39,.523,-.231,269,494,51,54,.5,.8726,.2983],[-.358,.003,-.915,415,494,20,22,.5,.8564,.1215],[.919,.003,.362,439,494,20,22,.5,.8564,.1215],[-.948,.003,-.333,463,494,20,22,.5,.8564,.1215],[.333,.003,.948,487,494,20,22,.5,.8564,.1215],[-.944,.003,.342,2,554,20,22,.5,.8564,.1215],[-.342,.003,.944,26,554,20,22,.5,.8564,.1215],[-.887,0,.879,296,397,54,61,.0741,.9836,.337]]},K6={file:"sky_house_t2.29c84db8",w:640,h:704,v:1293,high:1.774,small:[[.525,1.217,-.072,565,262,58,48,.5,.6875,.2652],[-.41,1.207,-.063,360,262,75,67,.5,.9104,.3701],[.438,0,.554,46,362,32,40,.5,.885,.221],[.631,.001,.56,82,362,33,40,.5,.882,.221],[-.784,0,-.771,246,550,20,21,.5,.8495,.116],[.772,0,.787,270,550,19,21,.5,.8552,.116],[-.75,0,.75,439,262,68,65,.0588,.9846,.3591]]},Z6={file:"sky_house_t3.c2eb5499",w:768,h:832,v:2118,high:1.997,small:[[-.197,1.525,-.229,473,453,105,55,.5,.9818,.3038],[.469,1.336,.055,161,453,70,64,.5,.9844,.3536],[-.798,.003,-.073,334,525,53,42,.5,.8305,.232],[-.66,.001,.675,643,525,50,30,.5,.7747,.1657],[-.293,.001,.324,697,525,24,28,.5,.87,.1547],[.481,.002,.581,725,525,26,27,.5,.8563,.1492],[.62,.001,.595,2,579,25,27,.5,.8607,.1492],[-.996,.587,-.387,583,525,20,33,.5,.9697,.1823],[-.125,.281,.547,391,525,22,38,.5,.9737,.2099],[.855,.255,.527,559,525,20,34,.5,.9706,.1878],[.464,0,-.792,471,579,30,23,.5,.8104,.1271]]},J6={file:"sky_house_t4.f9fd64d7",w:768,h:800,v:2232,high:1.859,small:[[.656,1.167,-.188,503,262,70,62,.5,.9839,.3425],[-.021,.587,-.943,433,262,45,74,.5,.9865,.4088],[.893,.663,.174,362,262,43,98,.5,.898,.5414],[-.313,.447,-.703,577,262,54,62,.5,.9839,.3425],[-.038,1.188,-.575,666,458,15,31,.5,.9174,.1713],[.177,.903,.456,580,395,24,48,.5,.9242,.2652],[.806,.532,.405,610,458,36,35,.5,.8549,.1933],[-.824,.167,-.762,487,395,28,53,.5,.9223,.2928],[-.559,.004,-.679,685,458,29,31,.5,.8632,.1713],[-.419,.001,.275,594,506,25,29,.5,.8703,.1602],[-.263,.001,.337,718,458,25,31,.5,.8787,.1713],[-.436,0,.643,226,571,35,26,.5,.8092,.1436],[.514,0,.521,613,571,23,23,.5,.847,.1271],[.718,.004,.583,580,571,29,24,.5,.8233,.1326],[-.545,0,.103,396,678,15,18,.5,.8578,.0994],[-.9,.234,-.241,62,602,14,22,.5,.8891,.1215],[-.888,.234,.209,80,602,14,22,.5,.8891,.1215],[-.216,.234,.881,98,602,14,22,.5,.8891,.1215],[.244,.234,.904,116,602,14,22,.5,.8891,.1215],[-.515,1.355,-.079,134,602,14,22,.5,.8891,.1215],[.55,1.037,.02,152,602,14,22,.5,.8891,.1215],[.111,1.354,-.557,519,395,50,49,.08,.9796,.2707]]},Q6={file:"sky_house_t5.4188e7fa",w:768,h:864,v:2874,high:1.746,small:[[.051,1.11,-.668,130,262,98,82,.5,.9878,.453],[-.455,1.025,-.412,355,422,42,46,.5,.9783,.2541],[.174,1.092,.225,614,482,30,34,.5,.9706,.1878],[.672,1.186,-.078,449,422,42,44,.5,.9773,.2431],[-.581,.003,.018,131,563,20,25,.5,.8736,.1381],[-.34,.005,.195,688,527,31,28,.5,.84,.1547],[-.169,.002,.196,100,563,27,26,.5,.8462,.1436],[-.807,.17,.635,214,527,38,29,.5,.8166,.1602],[.748,.001,.474,155,563,33,25,.5,.8112,.1381],[.62,.168,.829,211,563,35,24,.5,.7933,.1326],[-.119,.166,.193,723,527,17,27,.5,.963,.1492],[-.492,.123,-.152,192,563,15,25,.5,.8976,.1381],[-.877,.221,-.873,230,643,14,20,.5,.878,.1105],[-.877,.221,.158,248,643,14,20,.5,.878,.1105],[-.877,.221,.877,266,643,14,20,.5,.878,.1105],[-.147,.221,.873,284,643,14,20,.5,.878,.1105],[.244,.221,.873,302,643,14,20,.5,.878,.1105],[.865,.221,.885,320,643,14,20,.5,.878,.1105],[.297,1.607,-.297,292,422,59,48,.0678,.9792,.2652]]},j6={file:"sky_inn_l1.b57cda05",w:576,h:672,v:357,high:1.325,small:[[-.546,.003,.35,309,554,28,35,.5,.8823,.1933],[-.499,.002,.57,423,554,26,26,.5,.8508,.1436],[-.257,.002,.718,453,554,26,26,.5,.8508,.1436],[-.233,0,.53,173,554,62,40,.5,.795,.221],[-.296,.002,.335,476,476,52,54,.5,.8704,.2983],[.28,.001,.349,2,554,49,46,.5,.8557,.2541],[.274,.002,.64,55,554,60,46,.5,.827,.2541],[.122,.002,.597,513,554,26,25,.5,.8448,.1381],[.302,.002,.839,483,554,26,26,.5,.8508,.1436],[.518,.002,.634,363,476,59,58,.5,.8648,.3204],[.797,0,.445,387,554,32,27,.5,.8296,.1492],[.758,.001,.797,341,554,24,30,.5,.8787,.1657],[-.698,.816,-.379,426,476,46,56,.1565,.5429,.3094]]},tg={file:"sky_inn_l2.86b93d1a",w:640,h:704,v:1209,high:1.571,small:[[-.449,.134,.504,413,478,44,44,.5,.8409,.2431],[-.521,.002,.251,59,550,27,36,.5,.8889,.1989],[-.389,.003,.757,207,550,28,34,.5,.8788,.1878],[-.1,.004,.451,90,550,64,36,.5,.7656,.1989],[-.219,.004,.661,270,593,21,21,.5,.8438,.116],[-.065,.004,.674,593,550,22,23,.5,.8522,.1271],[.33,0,.279,486,478,46,42,.5,.8505,.232],[.361,.004,.506,536,478,64,42,.5,.799,.232],[.655,.001,.271,428,550,25,29,.5,.8703,.1602],[.662,.004,.432,353,550,30,31,.5,.8594,.1713],[.742,.003,.653,387,550,37,31,.5,.8323,.1713],[.328,0,.773,220,478,48,48,.5,.8642,.2652],[.107,.004,.783,269,550,22,32,.5,.8938,.1768],[.625,.001,.804,295,550,24,32,.5,.8863,.1768],[.087,1.546,-.22,158,550,45,35,.0889,.9714,.1933]]},eg={file:"sky_inn_l3.07a3e271",w:640,h:704,v:1203,high:1.571,small:[[-.25,1.177,-.398,363,619,22,16,.5,.8125,.0884],[-.457,.134,.512,413,478,44,44,.5,.8409,.2431],[-.528,.002,.259,59,550,27,36,.5,.8889,.1989],[-.397,.003,.764,207,550,28,34,.5,.8788,.1878],[-.108,.004,.459,90,550,64,36,.5,.7656,.1989],[-.227,.004,.668,257,593,21,21,.5,.8438,.116],[-.072,.004,.682,593,550,22,23,.5,.8522,.1271],[.322,0,.287,486,478,46,42,.5,.8505,.232],[.353,.004,.514,536,478,64,42,.5,.799,.232],[.647,.001,.279,428,550,25,29,.5,.8703,.1602],[.654,.004,.44,353,550,30,31,.5,.8594,.1713],[.734,.003,.661,387,550,37,31,.5,.8323,.1713],[.32,0,.781,220,478,48,48,.5,.8642,.2652],[.099,.004,.791,269,550,22,32,.5,.8938,.1768],[.617,.001,.812,295,550,24,32,.5,.8863,.1768],[.08,1.546,-.212,158,550,45,36,.0889,.9722,.1989]]},ig={file:"sky_landmark_l0.353afd54",w:1024,h:928,v:486,high:.23,small:[]},ng={file:"sky_landmark_l1.bb3b991d",w:1024,h:1056,v:966,high:.651,small:[]},sg={file:"sky_landmark_l2.5a1b3591",w:1024,h:1184,v:2886,high:1.181,small:[]},ag={file:"sky_landmark_l3.714ea604",w:1024,h:1280,v:3276,high:1.773,small:[]},rg={file:"sky_landmark_l4.71c568cb",w:1088,h:1344,v:5940,high:2.558,small:[]},og={file:"sky_landmark_l5.f26a48de",w:1216,h:1344,v:5454,high:2.207,small:[[0,2.143,0,600,518,252,210,.5,1,1.1601],[-1.34,1.057,-1.34,470,965,54,64,.07407407407407407,1,.3536],[1.34,1.057,1.34,528,965,54,64,.07407407407407407,1,.3536],[1.34,1.133,-1.34,586,965,54,64,.07407407407407407,1,.3536],[-1.34,.942,1.34,644,965,54,64,.07407407407407407,1,.3536]]},lg={file:"sky_lantern_l1.b64929b3",w:256,h:256,v:102,high:.067,small:[[-.006,.064,.01,2,2,75,187,.5,.9198,1.033]]},hg={file:"sky_market_l1.0d292acd",w:704,h:832,v:597,high:1.31,small:[[-.844,.172,.516,185,607,54,52,.5,.9808,.2873],[-.92,.004,.084,117,607,64,59,.5,.8569,.3259],[-.428,.004,.905,250,518,96,74,.5,.8341,.4088],[.013,.003,.471,243,607,78,50,.5,.7976,.2762],[.314,.004,.162,458,681,38,33,.5,.8388,.1823],[.619,0,.592,416,607,50,46,.5,.853,.2541],[.05,.003,1.071,579,607,37,43,.5,.8791,.2375],[.328,0,1.086,470,607,48,46,.5,.8583,.2541],[.628,.002,1.072,325,607,51,49,.5,.8596,.2707],[.878,.003,1.087,620,607,37,43,.5,.8791,.2375],[-.19,.003,-1.044,661,607,36,43,.5,.8819,.2375],[-1.088,.262,-.947,28,607,85,69,.5,.9855,.3812],[-1.074,.262,-.824,79,518,82,78,.5,.9231,.4309],[-1.096,.262,-.643,522,607,53,44,.5,.8864,.2431],[-.801,.262,-.66,2,681,34,40,.5,.875,.221],[-.156,1.193,-.469,165,518,81,75,.0494,.9867,.4143]]},cg={file:"sky_market_l2.42872c9b",w:768,h:832,v:684,high:1.498,small:[[-.133,1.19,-.499,374,677,40,36,.5,.9444,.1989],[-.844,.172,.516,2,621,54,52,.5,.9808,.2873],[-.92,.004,.084,517,524,64,59,.5,.8569,.3259],[-.428,.004,.905,127,524,96,74,.5,.8341,.4088],[.013,.003,.471,60,621,78,50,.5,.7976,.2762],[.314,.004,.162,418,677,38,33,.5,.8388,.1823],[.619,0,.592,282,621,50,46,.5,.853,.2541],[.05,.003,1.071,445,621,37,43,.5,.8791,.2375],[.328,0,1.086,336,621,48,46,.5,.8583,.2541],[.628,.002,1.072,142,621,51,49,.5,.8596,.2707],[.878,.003,1.087,486,621,37,43,.5,.8791,.2375],[-.19,.003,-1.044,527,621,36,43,.5,.8819,.2375],[.477,.746,.68,390,2,122,158,.5,.9937,.8728],[.729,.97,.869,492,390,81,112,.5,.9911,.6187],[.434,.67,.84,567,621,72,42,.5,.881,.232],[-1.069,.004,-.83,35,524,88,84,.5,.8652,.464],[-1.087,.003,-.628,388,621,53,44,.5,.8382,.2431],[-.801,.003,-.624,643,621,37,42,.5,.8762,.232],[-.24,.001,-.827,494,677,33,29,.5,.8372,.1602],[-1.314,0,1.037,664,524,73,56,.5,.83,.3094],[-.716,.001,1.322,585,524,75,58,.5,.8317,.3204],[.298,1.466,-.439,197,621,81,49,.0494,.9796,.2707]]},dg={file:"sky_market_l3.f8b6acc5",w:896,h:1056,v:1617,high:2.337,small:[[-.435,1.538,-.62,273,835,40,36,.5,.9444,.1989],[-.883,.172,.555,2,779,54,52,.5,.9808,.2873],[-.959,.004,.123,496,701,64,59,.5,.8569,.3259],[-.467,.004,.944,2,701,96,74,.5,.8341,.4088],[-.026,.003,.511,196,779,78,50,.5,.7976,.2762],[.275,.004,.202,573,835,38,33,.5,.8388,.1823],[.488,1.199,.629,184,390,122,158,.5,.9937,.8728],[.693,1.422,.85,239,567,81,112,.5,.9911,.6187],[.871,.721,1.105,310,390,122,158,.5,.9937,.8728],[1.17,.855,1.232,324,567,81,112,.5,.9911,.6187],[.176,.395,1.035,700,390,64,135,.5,.9926,.7458],[.422,1.123,.797,120,835,66,40,.5,.875,.221],[-1.222,.003,-1.028,707,567,86,82,.5,.8649,.453],[-1.241,.002,-.829,413,779,52,43,.5,.8372,.2375],[-.975,.003,-.814,331,779,36,44,.5,.8845,.2431],[-.563,.003,-1.324,469,779,37,43,.5,.8791,.2375],[-.583,.003,-1.14,510,779,37,43,.5,.8791,.2375],[-.607,.001,-.928,30,879,33,28,.5,.8314,.1547],[-.006,.004,1.092,551,779,38,42,.5,.8733,.232],[.687,.004,1.238,593,779,47,42,.5,.8476,.232],[.967,.001,1.24,278,779,49,48,.5,.8617,.2652],[1.205,.004,1.256,371,779,38,44,.5,.8791,.2431],[-1.338,0,1.076,775,701,73,56,.5,.83,.3094],[-.748,.001,1.337,564,701,75,58,.5,.8317,.3204],[.325,2.26,-.606,190,835,79,38,.0506,.9737,.2099]]},ug={file:"sky_mine_l1.8db1d7bd",w:512,h:640,v:777,high:1.371,small:[[.447,.491,.182,455,503,23,31,.5,.9032,.1713],[.332,.001,.511,2,449,58,50,.5,.8456,.2762],[-.144,.001,.316,109,449,58,48,.5,.8392,.2652],[-.03,.088,.077,171,449,26,48,.5,.9192,.2652],[-.336,.001,.281,2,551,24,27,.5,.8652,.1492],[-.721,.004,-.669,148,503,46,44,.5,.8573,.2431],[-.491,.004,-.658,387,503,30,38,.5,.8853,.2099],[-.435,.002,.024,482,503,27,31,.5,.871,.1713],[-.83,0,.209,198,503,65,44,.5,.8055,.2431],[-.838,0,.545,275,449,65,46,.5,.8139,.2541],[-.331,.003,.831,201,449,70,48,.5,.8092,.2652],[.693,.004,.291,421,503,30,35,.5,.8754,.1933],[.681,.002,.796,390,367,60,54,.5,.8526,.2983],[-.397,.644,-.484,64,449,41,50,.1268,.548,.2762]]},fg={file:"sky_mine_l2.6f855934",w:640,h:704,v:852,high:1.563,small:[[.538,.841,-.042,550,392,19,63,.5,.9524,.348],[.348,.128,.363,94,465,36,58,.5,.9828,.3204],[.262,.001,.113,398,262,58,98,.5,.9212,.5414],[.621,.051,.418,573,392,56,62,.5,.8871,.3425],[.002,.005,.053,326,528,56,40,.5,.813,.221],[-.708,.003,-.828,34,578,37,37,.5,.8595,.2044],[-.883,0,-.813,110,578,32,30,.5,.8467,.1657],[-.632,.001,-.703,190,619,16,20,.5,.866,.1105],[-.363,.001,-.012,386,528,42,40,.5,.855,.221],[-.838,.003,.167,214,528,62,44,.5,.8136,.2431],[-.615,.001,.189,467,578,33,27,.5,.8252,.1492],[-.331,.004,.409,362,465,54,48,.5,.8492,.2652],[-.592,.004,.881,420,465,64,48,.5,.8242,.2652],[-.256,.005,.889,100,528,56,46,.5,.8374,.2541],[.09,.005,.75,75,578,31,32,.5,.86,.1768],[.364,.001,.933,280,528,42,44,.5,.8682,.2431],[.68,.001,.906,146,578,24,29,.5,.8745,.1602],[.824,.001,.91,174,578,24,29,.5,.8745,.1602],[-.103,1.239,-.553,160,528,50,46,.08,.9783,.2541]]},pg={file:"sky_mine_l3.a5772a96",w:640,h:736,v:2115,high:1.336,small:[[.211,.447,-.086,435,560,26,28,.5,.9643,.1547],[-.124,.002,-.009,374,409,52,72,.5,.9028,.3977],[-.929,.002,-.829,202,409,60,88,.5,.9095,.4861],[-.875,0,-.508,362,560,32,29,.5,.8414,.1602],[-.884,.001,-.268,398,560,33,29,.5,.8372,.1602],[-.865,.001,-.061,487,560,33,27,.5,.8252,.1492],[-.716,.001,-.772,380,601,25,20,.5,.812,.1105],[-.701,.004,-.494,409,601,22,20,.5,.83,.1105],[-.663,.003,-.017,170,560,36,34,.5,.8506,.1878],[-.428,.003,-.017,222,601,28,21,.5,.8038,.116],[-.627,.001,.271,524,560,33,27,.5,.8252,.1492],[-.441,0,.269,561,560,32,27,.5,.8296,.1492],[-.272,.003,.608,435,601,28,20,.5,.794,.1105],[-.284,.003,.815,169,601,28,22,.5,.8127,.1215],[-.07,.005,.902,134,601,31,25,.5,.8208,.1381],[.191,.003,.899,597,560,37,27,.5,.8074,.1492],[.497,.002,.925,254,601,18,21,.5,.861,.116],[.6,.001,.919,201,601,17,22,.5,.8727,.1215],[.696,.002,.905,276,601,18,21,.5,.861,.116],[-.532,.003,.536,234,512,53,44,.5,.8382,.2431],[-.864,.003,.579,291,512,53,44,.5,.8382,.2431],[-.571,.003,.872,348,512,53,44,.5,.8382,.2431],[-.856,.003,.868,405,512,53,44,.5,.8382,.2431],[.429,1.289,-.429,2,560,47,37,.0851,.973,.2044]]},mg={file:"sky_pestControl_l1.a6b5d2e2",w:640,h:672,v:1380,high:1.792,small:[[.309,1.186,.715,76,533,44,44,.5,.9773,.2431],[.375,0,.692,172,533,33,42,.5,.8876,.232],[.115,.004,.776,257,533,38,39,.5,.8636,.2154],[-.328,.001,.132,442,533,42,35,.5,.8343,.1933],[.637,.319,.73,2,533,28,50,.5,.98,.2762],[-.046,.003,.366,448,464,36,61,.5,.9167,.337],[-.069,.004,.561,34,533,38,48,.5,.8892,.2652],[-.101,.003,.14,209,533,44,42,.5,.8562,.232],[-.847,0,.66,280,377,82,74,.5,.8568,.4088],[-.597,.003,.831,124,533,44,44,.5,.8627,.2431],[-.429,1.058,-.493,548,464,66,52,.0606,.9808,.2873]]},gg={file:"sky_pestControl_l2.cf72f51d",w:640,h:736,v:1785,high:1.792,small:[[.309,1.186,.715,174,533,44,44,.5,.9773,.2431],[.531,1.091,.703,378,593,30,26,.5,.9615,.1436],[.644,.002,.821,146,262,27,96,.5,.9583,.5303],[-.326,.001,.119,532,533,49,37,.5,.8205,.2044],[.134,.003,.733,488,464,36,60,.5,.9153,.3315],[.373,.001,.693,270,533,33,42,.5,.8876,.232],[.34,1.512,.762,528,464,72,60,.5,.9167,.3315],[-.046,.003,.366,448,464,36,61,.5,.9167,.337],[-.069,.004,.561,132,533,38,48,.5,.8892,.2652],[-.101,.003,.14,307,533,44,42,.5,.8562,.232],[-.847,0,.66,250,377,82,74,.5,.8568,.4088],[-.597,.003,.831,222,533,44,44,.5,.8627,.2431],[-.429,1.058,-.493,62,533,66,52,.0606,.9808,.2873]]},_g={file:"sky_pestControl_l3.a72455a7",w:640,h:800,v:2454,high:1.792,small:[[.309,1.186,.715,363,533,44,44,.5,.9773,.2431],[.531,1.091,.703,251,643,30,26,.5,.9615,.1436],[.644,.002,.821,146,262,27,96,.5,.9583,.5303],[-.326,.001,.119,242,598,49,37,.5,.8205,.2044],[.134,.003,.733,42,533,36,60,.5,.9153,.3315],[.373,.001,.693,507,533,33,42,.5,.8876,.232],[.34,1.512,.762,82,533,72,60,.5,.9167,.3315],[-.046,.003,.366,2,533,36,61,.5,.9167,.337],[-.069,.004,.561,321,533,38,48,.5,.8892,.2652],[-.101,.003,.14,544,533,44,42,.5,.8562,.232],[-.847,0,.66,406,377,82,74,.5,.8568,.4088],[-.597,.003,.831,411,533,44,44,.5,.8627,.2431],[-.733,.004,-.666,465,262,72,86,.5,.8907,.4751],[-.261,.003,.854,459,533,44,44,.5,.8627,.2431],[-.845,.002,.208,258,533,59,54,.5,.8548,.2983],[-.299,.004,.424,89,643,38,27,.5,.803,.1492],[-.547,.001,-.086,285,643,24,25,.5,.8544,.1381],[.629,1.595,.473,158,533,36,59,.5,.9831,.3259],[.17,1.595,.045,64,598,31,39,.5,.9744,.2154],[.529,.004,.721,295,598,22,32,.5,.8938,.1768],[-.155,1.419,-.431,2,598,58,41,.069,.9756,.2265]]},vg={file:"sky_plantation1_l1.4c07d4a9",w:512,h:576,v:378,high:.869,small:[[-.879,.115,.559,298,341,64,58,.5,.7759,.3204],[-.559,.115,.879,442,341,64,56,.5,.8036,.3094],[-.895,.128,-.488,156,404,68,54,.5,.7963,.2983],[.441,.115,.848,228,404,60,54,.5,.7222,.2983],[-.412,.004,.373,366,341,72,58,.5,.8379,.3204],[.224,.003,.417,331,262,86,68,.5,.8371,.3757],[.244,.004,-.158,316,462,22,23,.5,.8522,.1271],[.372,.002,-.184,189,462,26,28,.5,.8614,.1547],[-.226,.001,-.172,161,462,24,29,.5,.8745,.1602],[-.52,.004,-.312,219,462,29,25,.5,.8304,.1381],[-.541,.004,-.662,50,462,38,39,.5,.8636,.2154],[-.527,.002,-.458,123,462,34,32,.5,.8487,.1768],[.395,.185,-.34,92,462,27,38,.1481,.9737,.2099]]},xg={file:"sky_plantation1_l2.9b9b3635",w:640,h:800,v:642,high:1.464,small:[[-.323,1.351,-.747,72,630,36,39,.5,.9231,.2154],[.059,.153,.637,88,564,80,60,.5,.9833,.3315],[.106,0,.441,172,564,82,58,.5,.8172,.3204],[-.246,0,.621,2,564,82,62,.5,.829,.3425],[.021,.003,.932,562,564,62,50,.5,.836,.2762],[-.158,.004,.877,246,630,30,31,.5,.8594,.1713],[.493,.002,.952,365,262,84,102,.5,.8937,.5635],[.048,.003,.053,182,630,28,33,.5,.8752,.1823],[-.514,.003,-.103,214,630,28,33,.5,.8752,.1823],[-.645,.004,-.265,598,630,29,25,.5,.8304,.1381],[-.265,.002,-.055,478,414,84,66,.5,.8358,.3646],[-.803,.004,.483,378,414,96,68,.5,.8194,.3757],[-.561,1.135,-.895,518,564,40,51,.1925,.4441,.2817]]},yg={file:"sky_plantation1_l3.3dad7fa8",w:640,h:800,v:1614,high:1.538,small:[[.122,.001,.16,566,262,58,74,.5,.8957,.4088],[.051,.002,.386,168,638,34,28,.5,.8271,.1547],[-.846,.004,-.81,211,484,46,48,.5,.8692,.2652],[-.749,.003,-.149,233,590,44,40,.5,.849,.221],[-.737,.004,-.373,348,638,22,25,.5,.864,.1381],[-.635,.004,.01,292,638,22,27,.5,.8741,.1492],[-.269,.001,.05,302,590,42,36,.5,.8389,.1989],[-.164,0,.297,443,590,48,32,.5,.7963,.1768],[-.144,.002,.472,482,638,18,20,.5,.854,.1105],[.056,.003,.514,458,638,20,21,.5,.8495,.116],[.157,.001,.554,46,673,16,18,.5,.8511,.0994],[.306,.003,.593,79,590,44,44,.5,.8627,.2431],[.353,.002,.937,261,484,52,48,.5,.8542,.2652],[.728,.002,.905,127,590,52,44,.5,.8409,.2431],[.106,.002,.863,318,638,26,27,.5,.8563,.1492],[-.883,.001,.218,430,638,24,22,.5,.8345,.1215],[-.917,.002,.386,90,638,34,31,.5,.8439,.1713],[-.906,0,.648,450,409,48,56,.5,.8836,.3094],[-.889,.003,.882,128,638,36,31,.5,.8361,.1713],[-.666,.004,.901,502,409,46,52,.5,.8792,.2873],[-.284,.004,.909,183,590,46,42,.5,.8505,.232],[.073,1.513,-.425,495,590,50,32,.08,.9688,.1768]]},Mg={file:"sky_plantation2_l1.35b220ed",w:512,h:544,v:372,high:.871,small:[[-.562,.001,-.493,86,334,92,60,.5,.8033,.3315],[-.383,.004,-.129,152,401,39,34,.5,.84,.1878],[-.769,.002,.159,219,401,34,29,.5,.8331,.1602],[-.761,.002,.355,450,401,34,27,.5,.8207,.1492],[-.538,.002,.39,56,401,52,38,.5,.8158,.2099],[-.246,.005,.383,80,445,31,25,.5,.8208,.1381],[-.528,.002,.79,257,401,43,29,.5,.7959,.1602],[-.3,.002,.753,304,401,34,29,.5,.8331,.1602],[.798,.002,.226,342,401,34,29,.5,.8331,.1602],[.733,.077,.502,2,445,34,27,.5,.8207,.1492],[.466,.077,.518,2,401,50,40,.5,.831,.221],[.564,.003,-.009,195,401,20,31,.5,.8981,.1713],[-.741,.003,.749,40,445,36,27,.5,.8119,.1492],[.254,.683,.108,112,401,36,37,.9528,-.1446,.2044]]},Sg={file:"sky_plantation2_l2.a75748df",w:576,h:576,v:633,high:.892,small:[[-.163,.003,.077,113,478,20,23,.5,.8626,.1271],[-.011,.002,.042,181,478,18,17,.5,.8282,.0939],[.407,.003,.116,505,442,36,27,.5,.8119,.1492],[.747,.002,.784,108,442,26,31,.5,.8748,.1713],[.795,.004,.908,155,478,22,20,.5,.83,.1105],[-.818,.005,.795,2,398,56,40,.5,.813,.221],[.419,.004,.815,62,398,54,40,.5,.819,.221],[-.562,.001,-.493,2,334,92,60,.5,.8033,.3315],[-.383,.004,-.129,420,398,39,34,.5,.84,.1878],[-.767,0,.158,162,442,34,29,.5,.8331,.1602],[-.759,0,.353,2,478,34,27,.5,.8207,.1492],[-.535,0,.387,324,398,52,38,.5,.8158,.2099],[-.24,0,.377,78,478,31,25,.5,.8208,.1381],[-.528,.002,.79,200,442,43,29,.5,.7959,.1602],[-.3,.002,.753,247,442,34,29,.5,.8331,.1602],[.798,.002,.226,285,442,34,29,.5,.8331,.1602],[.827,0,.407,40,478,34,27,.5,.8207,.1492],[.561,0,.424,120,398,50,40,.5,.831,.221],[.564,.003,-.009,138,442,20,31,.5,.8981,.1713],[.254,.683,.108,380,398,36,37,.9528,-.1446,.2044]]},wg={file:"sky_plantation2_l3.8641bf5f",w:576,h:608,v:813,high:1.119,small:[[-.1,.843,-.673,353,478,24,21,.5,.5833,.116],[-.155,.003,.069,329,478,20,23,.5,.8626,.1271],[-.003,.002,.034,452,478,18,17,.5,.8282,.0939],[.415,.003,.108,2,478,36,27,.5,.8119,.1492],[.755,.002,.777,168,442,26,31,.5,.8748,.1713],[.803,.004,.901,399,478,22,20,.5,.83,.1105],[-.811,.005,.787,2,398,56,40,.5,.813,.221],[.427,.004,.807,62,398,54,40,.5,.819,.221],[-.554,.001,-.501,2,334,92,60,.5,.8033,.3315],[-.375,.004,-.137,512,398,39,34,.5,.84,.1878],[-.759,0,.15,222,442,34,29,.5,.8331,.1602],[-.751,0,.345,42,478,34,27,.5,.8207,.1492],[-.527,0,.379,374,398,52,38,.5,.8158,.2099],[-.233,0,.369,260,478,31,25,.5,.8208,.1381],[-.521,.002,.782,260,442,43,29,.5,.7959,.1602],[-.292,.002,.745,307,442,34,29,.5,.8331,.1602],[.805,.002,.218,345,442,34,29,.5,.8331,.1602],[.835,0,.4,80,478,34,27,.5,.8207,.1492],[.568,0,.416,120,398,50,40,.5,.831,.221],[.572,.003,-.017,198,442,20,31,.5,.8981,.1713],[.082,1.132,-.285,295,478,30,25,.5,.96,.1381],[-.876,.004,-.808,430,398,29,37,.5,.8854,.2044],[-.901,.004,-.552,174,398,46,40,.5,.843,.221],[-.861,0,-.416,425,478,23,20,.5,.824,.1105],[.15,.844,.014,463,398,45,35,.0889,.9714,.1933]]},bg={file:"sky_quarry_l1.27475cc3",w:640,h:704,v:903,high:.934,small:[[-.07,.004,.309,262,2,89,180,.5,.9364,.9944],[.234,.261,.509,355,2,80,150,.5,.9309,.8286],[-.198,.004,-.349,2,326,54,46,.5,.8426,.2541],[-.604,.004,-.209,230,326,30,42,.5,.8962,.232],[-.868,.002,-.581,454,459,35,33,.5,.8497,.1823],[-.862,.004,-.42,28,567,22,26,.5,.8692,.1436],[-.828,.005,.348,439,2,81,62,.5,.831,.3425],[-.229,.003,.807,68,262,70,58,.5,.8421,.3204],[-.576,.005,.834,60,326,56,46,.5,.8374,.2541],[.326,.004,.846,147,326,46,44,.5,.8573,.2431],[.193,.004,.697,2,624,22,20,.5,.83,.1105],[.672,.001,.789,26,597,24,23,.5,.8417,.1271],[-.78,.666,-.462,168,419,48,36,.0833,.9722,.1989]]},Eg={file:"sky_quarry_l2.d3b2e143",w:640,h:800,v:1020,high:1.04,small:[[-.07,.004,.309,262,2,89,180,.5,.9364,.9944],[.234,.261,.509,355,2,80,150,.5,.9309,.8286],[-.168,.383,-.012,2,344,68,52,.5,.8654,.2873],[-.198,.004,-.349,566,344,54,46,.5,.8426,.2541],[-.604,.004,-.209,465,400,30,42,.5,.8962,.232],[-.868,.002,-.581,550,535,35,33,.5,.8497,.1823],[-.862,.004,-.42,2,643,22,26,.5,.8692,.1436],[-.828,.005,.348,98,262,81,62,.5,.831,.3425],[-.229,.003,.807,183,262,70,58,.5,.8421,.3204],[-.576,.005,.834,2,400,56,46,.5,.8374,.2541],[.326,.004,.846,89,400,46,44,.5,.8573,.2431],[.193,.004,.697,616,673,22,20,.5,.83,.1105],[.672,.001,.789,2,673,24,23,.5,.8417,.1271],[.482,.234,.698,2,262,92,78,.5,.8487,.4309],[.138,.004,.846,2,700,30,20,.5,.782,.1105],[-.55,.002,.394,291,494,34,36,.5,.8656,.1989],[-.783,.996,-.467,139,400,49,44,.0816,.9773,.2431]]},Tg={file:"sky_quarry_l3.4296d04e",w:704,h:768,v:1335,high:1.219,small:[[-.078,.004,.317,262,2,89,180,.5,.9364,.9944],[.267,.256,.522,355,2,92,152,.5,.9224,.8397],[.281,.756,-.172,91,262,122,91,.5,.8308,.5027],[-.711,.925,-.398,505,547,14,31,.5,.9677,.1713],[-.264,.925,-.357,32,547,13,33,.5,.9697,.1823],[-.197,.004,.057,217,262,14,78,.5,.9687,.4309],[-.881,0,.596,401,618,23,24,.5,.8533,.1326],[-.186,.003,-.165,629,618,20,23,.5,.8626,.1271],[-.132,.003,.936,429,647,28,21,.5,.8038,.116],[.844,0,.836,653,618,32,23,.5,.8,.1271],[-.924,.004,-.56,332,467,38,37,.5,.8562,.2044],[-.648,0,-.156,174,362,32,52,.5,.9115,.2873],[-.836,.005,.356,357,262,81,62,.5,.831,.3425],[-.237,.003,.815,442,262,70,58,.5,.8421,.3204],[-.584,.005,.842,561,362,56,46,.5,.8374,.2541],[.318,.004,.854,648,362,46,44,.5,.8573,.2431],[.185,.004,.705,628,647,22,20,.5,.83,.1105],[.664,.001,.797,2,647,24,23,.5,.8417,.1271],[.474,.234,.706,235,262,92,78,.5,.8487,.4309],[.131,.004,.854,654,647,30,20,.5,.782,.1105],[-.558,.002,.402,540,467,34,36,.5,.8656,.1989],[-.457,1.206,-.425,523,547,48,31,.0833,.9677,.1713]]},Ag={file:"sky_shipyard_l1.bac03a34",w:576,h:640,v:1134,high:.785,small:[[.305,.778,.148,150,262,74,83,.5,.9639,.4585],[-.113,.002,.331,342,418,34,29,.5,.8331,.1602],[.032,.001,.461,64,418,24,31,.5,.8826,.1713],[.431,.003,.467,92,418,20,31,.5,.8981,.1713],[-.905,.002,.335,342,357,60,42,.5,.8105,.232],[-.899,.004,.793,424,418,21,28,.5,.8829,.1547],[-.788,.003,.905,495,357,36,35,.5,.8549,.1933],[-.929,.001,.937,182,455,16,26,.5,.8969,.1436],[-.651,.003,.963,491,418,12,27,.5,.9185,.1492],[-.336,.001,.953,507,418,16,27,.5,.9007,.1492],[.256,.004,.963,527,418,14,27,.5,.9096,.1492],[.546,.003,.973,545,418,11,27,.5,.923,.1492],[.86,.001,.945,202,455,16,26,.5,.8969,.1436],[-.018,.004,.643,442,486,22,18,.5,.8111,.0994],[.15,.003,.764,523,455,28,23,.5,.8209,.1271],[.658,.003,.757,336,486,20,20,.5,.842,.1105],[.771,.004,.744,2,455,22,27,.5,.8741,.1492],[.904,.004,.549,555,455,14,23,.5,.8939,.1271],[.524,0,.687,116,418,32,31,.5,.8516,.1713],[.387,.002,-.481,152,418,34,31,.5,.8439,.1713],[-.139,.612,.225,28,455,24,27,.5,.8652,.1492],[-.085,.003,-.173,56,455,20,27,.5,.883,.1492],[-.177,-.011,.997,369,455,28,24,.5,.8283,.1326],[-.774,.004,-.285,222,455,29,26,.5,.8369,.1436],[-.914,0,.656,190,418,32,31,.5,.8516,.1713],[.099,.004,-.255,445,357,46,38,.5,.8347,.2099],[-.401,.704,-.224,535,357,38,34,.1053,.9706,.1878]]},Rg={file:"sky_shipyard_l2.43b00422",w:576,h:672,v:1257,high:.785,small:[[-.42,.714,-.514,211,459,19,27,.5,.8889,.1492],[.305,.778,.148,150,262,74,83,.5,.9639,.4585],[-.113,.002,.331,2,459,34,29,.5,.8331,.1602],[.032,.001,.461,300,418,24,31,.5,.8826,.1713],[.431,.003,.467,328,418,20,31,.5,.8981,.1713],[.578,0,.429,457,357,32,39,.5,.8821,.2154],[-.905,.002,.335,298,357,60,42,.5,.8105,.232],[-.899,.004,.793,144,459,21,28,.5,.8829,.1547],[-.788,.003,.905,66,418,36,35,.5,.8549,.1933],[-.929,.001,.937,550,459,16,26,.5,.8969,.1436],[-.651,.003,.963,234,459,12,27,.5,.9185,.1492],[-.336,.001,.953,250,459,16,27,.5,.9007,.1492],[.256,.004,.963,270,459,14,27,.5,.9096,.1492],[.546,.003,.973,288,459,11,27,.5,.923,.1492],[.86,.001,.945,2,492,16,26,.5,.8969,.1436],[-.018,.004,.643,480,522,22,18,.5,.8111,.0994],[.15,.003,.764,290,492,28,23,.5,.8209,.1271],[.658,.003,.757,270,522,20,20,.5,.842,.1105],[.771,.004,.744,303,459,22,27,.5,.8741,.1492],[.904,.004,.549,322,492,14,23,.5,.8939,.1271],[.524,0,.687,352,418,32,31,.5,.8516,.1713],[.389,0,-.483,388,418,34,31,.5,.8439,.1713],[-.139,.612,.225,329,459,24,27,.5,.8652,.1492],[-.085,.003,-.173,357,459,20,27,.5,.883,.1492],[-.177,-.011,.997,136,492,28,24,.5,.8283,.1326],[-.91,0,.004,381,459,32,27,.5,.8296,.1492],[-.671,.002,.366,401,357,52,40,.5,.825,.221],[-.932,.004,.651,40,459,30,29,.5,.8497,.1602],[-.866,.003,-.829,417,459,20,27,.5,.883,.1492],[-.401,.704,-.224,106,418,38,34,.1053,.9706,.1878]]},Cg={file:"sky_shipyard_l3.4e8d10c3",w:576,h:704,v:1926,high:1.074,small:[[-.478,.649,-.764,546,357,16,39,.5,.9744,.2154],[.305,.778,.148,150,262,74,83,.5,.9639,.4585],[-.113,.002,.331,84,461,34,29,.5,.8331,.1602],[.032,.001,.461,370,418,24,31,.5,.8826,.1713],[.431,.003,.467,398,418,20,31,.5,.8981,.1713],[.578,0,.429,2,418,32,39,.5,.8821,.2154],[-.905,.002,.335,387,357,60,42,.5,.8105,.232],[-.899,.004,.793,251,461,21,28,.5,.8829,.1547],[-.788,.003,.905,204,418,36,35,.5,.8549,.1933],[-.929,.001,.937,70,494,16,26,.5,.8969,.1436],[-.651,.003,.963,318,461,12,27,.5,.9185,.1492],[-.336,.001,.953,334,461,16,27,.5,.9007,.1492],[.256,.004,.963,354,461,14,27,.5,.9096,.1492],[.546,.003,.973,372,461,11,27,.5,.923,.1492],[.86,.001,.945,90,494,16,26,.5,.8969,.1436],[-.018,.004,.643,152,550,22,18,.5,.8111,.0994],[.15,.003,.764,421,494,28,23,.5,.8209,.1271],[.658,.003,.757,457,524,20,20,.5,.842,.1105],[.771,.004,.744,387,461,22,27,.5,.8741,.1492],[.904,.004,.549,453,494,14,23,.5,.8939,.1271],[.524,0,.687,422,418,32,31,.5,.8516,.1713],[.389,0,-.483,458,418,34,31,.5,.8439,.1713],[-.139,.612,.225,413,461,24,27,.5,.8652,.1492],[-.085,.003,-.173,441,461,20,27,.5,.883,.1492],[-.177,-.011,.997,267,494,28,24,.5,.8283,.1326],[-.91,0,.004,465,461,32,27,.5,.8296,.1492],[-.671,.002,.366,490,357,52,40,.5,.825,.221],[-.932,.004,.651,122,461,30,29,.5,.8497,.1602],[-.866,.003,-.829,501,461,20,27,.5,.883,.1492],[-.476,.003,.671,38,418,44,38,.5,.8411,.2099],[-.218,.001,.679,471,494,24,23,.5,.8417,.1271],[-.763,.003,-.226,212,524,19,21,.5,.8552,.116],[-.647,.003,-.111,481,524,20,20,.5,.842,.1105],[-.233,.003,-.103,235,524,20,21,.5,.8495,.116],[-.219,.004,.192,156,461,21,29,.5,.8869,.1602],[-.456,1.023,-.481,110,494,39,26,.1026,.9615,.1436]]},Pg={file:"sky_shrine_l1.fd3919b5",w:512,h:576,v:270,high:1.836,small:[[.016,1.831,-.016,2,505,34,30,.5,.9333,.1657],[-.596,.004,.643,310,262,30,80,.5,.9455,.4419],[-.363,0,.613,351,441,48,36,.5,.8189,.1989],[.032,.003,.538,403,441,36,31,.5,.8361,.1713],[.572,1.057,.006,291,441,56,47,.0714,.9787,.2596]]},Lg={file:"sky_shrine_l2.67c3f4eb",w:640,h:736,v:807,high:1.977,small:[[.059,1.952,-.051,316,624,36,24,.5,.9583,.1326],[-.767,.001,-.307,570,375,17,65,.5,.9569,.3591],[-.732,.001,.322,316,456,17,62,.5,.9548,.3425],[-.671,.003,.475,37,624,36,32,.5,.8413,.1768],[-.669,.001,.728,77,624,33,32,.5,.8525,.1768],[.715,1.004,-.028,114,624,42,32,.0952,.9688,.1768]]},Dg={file:"sky_shrine_l3.d404a650",w:640,h:768,v:1218,high:2.449,small:[[-.357,.357,.408,280,472,59,58,.5,.9655,.3204],[-.624,.003,-.603,428,544,28,44,.5,.9064,.2431],[-.407,.004,.676,460,544,29,44,.5,.9036,.2431],[.474,.038,.67,493,544,31,44,.5,.8982,.2431],[-.784,.003,-.294,106,679,20,21,.5,.8495,.116],[-.743,.003,.372,68,679,19,23,.5,.8678,.1271],[-.643,.003,-.732,176,640,12,26,.5,.9154,.1436],[.271,.003,.745,354,640,12,24,.5,.9083,.1326],[.646,.003,.651,370,640,12,24,.5,.9083,.1326],[-.212,.003,.747,91,679,11,23,.5,.9096,.1271],[-.55,.002,.659,537,679,26,20,.5,.806,.1105],[-.412,.001,.814,130,679,25,21,.5,.821,.116],[.487,.001,.775,567,679,25,20,.5,.812,.1105],[.148,1.646,.117,194,706,29,13,.1379,.9231,.0718]]},Ig={file:"sky_smithy_l1.9190c818",w:576,h:672,v:468,high:1.41,small:[[.238,0,.355,309,382,82,96,.5,.8896,.5303],[.102,0,.851,386,488,78,70,.5,.8554,.3867],[.603,.004,.748,2,488,72,88,.5,.8932,.4861],[-.26,.003,.807,2,580,62,44,.5,.8136,.2431],[-.479,.003,.854,145,580,36,34,.5,.8506,.1878],[-.356,.004,.195,68,580,39,39,.5,.8605,.2154],[-.17,.004,.209,111,580,30,39,.5,.8882,.2154],[-.587,.002,-.097,257,580,35,27,.5,.8163,.1492],[-.58,.957,-.613,468,488,45,54,.0933,.2389,.2983]]},Ng={file:"sky_smithy_l2.d251e437",w:576,h:672,v:633,high:1.177,small:[[.224,.002,.386,2,452,102,68,.5,.8088,.3757],[.259,.002,.843,300,365,76,74,.5,.8665,.4088],[.782,.002,.413,261,524,52,32,.5,.7813,.1768],[-.221,.004,.752,447,452,38,48,.5,.8892,.2652],[-.361,.001,.256,98,524,41,39,.5,.8544,.2154],[-.152,0,.246,143,524,32,38,.5,.8789,.2099],[-.682,.004,-.74,179,524,38,37,.5,.8562,.2044],[-.655,.003,-.556,221,524,36,37,.5,.8627,.2044],[-.423,.001,-.854,86,570,17,28,.5,.9,.1547],[-.89,.002,.647,489,452,52,44,.5,.8409,.2431],[-.838,.004,.87,317,524,46,31,.5,.7974,.1713],[-.582,0,.894,46,524,48,40,.5,.837,.221],[.728,.003,.827,231,570,20,25,.5,.8736,.1381],[-.6,.734,-.422,108,452,43,59,.1674,.5322,.3259]]},Ug={file:"sky_smithy_l3.76138690",w:640,h:672,v:1170,high:1.497,small:[[.449,1.158,-.465,523,508,34,32,.5,.9688,.1768],[.455,1.238,-.103,443,554,24,27,.5,.75,.1492],[.224,.002,.386,534,365,102,68,.5,.8088,.3757],[.259,.002,.843,300,365,76,74,.5,.8665,.4088],[.782,.002,.413,561,508,52,32,.5,.7813,.1768],[-.221,.004,.752,338,452,38,48,.5,.8892,.2652],[-.361,.001,.256,214,508,41,39,.5,.8544,.2154],[-.152,0,.246,259,508,32,38,.5,.8789,.2099],[-.682,.004,-.74,295,508,38,37,.5,.8562,.2044],[-.655,.003,-.556,337,508,36,37,.5,.8627,.2044],[-.423,.001,-.854,298,554,17,28,.5,.9,.1547],[-.89,.002,.647,418,452,52,44,.5,.8409,.2431],[-.838,.004,.87,2,554,46,31,.5,.7974,.1713],[-.582,0,.894,60,508,48,40,.5,.837,.221],[.728,.003,.827,2,589,20,25,.5,.8736,.1381],[-.87,.004,-.771,2,508,54,42,.5,.8276,.232],[-.359,0,.476,112,508,40,40,.5,.861,.221],[-.014,0,.885,100,589,23,20,.5,.824,.1105],[.82,0,.812,294,452,40,52,.5,.8931,.2873],[-.197,1.471,-.28,156,508,54,40,.9259,.975,.221]]},Fg={file:"sky_statue_l1.d1b2a05c",w:256,h:320,v:342,high:.488,small:[[-.059,.485,-.027,2,2,112,136,.5,.9044,.7513]]},Og={file:"sky_theatre_l1.339fb8be",w:768,h:928,v:1836,high:1.024,small:[[.109,.14,-.109,681,486,42,63,.5,.8889,.348],[-1.373,.004,-.259,116,619,38,41,.5,.8702,.2265],[-1.192,.004,.688,127,390,29,81,.5,.9477,.4475],[1.239,.002,-.755,89,390,34,84,.5,.9424,.464],[-.972,.001,.894,559,741,66,25,.5,.6528,.1381],[.657,.003,1.335,68,619,44,42,.5,.8562,.232],[-1.306,.001,.544,507,706,33,31,.5,.8477,.1713],[-1.27,.004,.657,666,774,21,21,.5,.8438,.116],[-.505,.097,-1.034,367,666,36,33,.5,.8461,.1823],[-.455,.062,-.908,331,741,25,27,.5,.8607,.1492],[.946,0,-.797,205,666,32,34,.5,.8647,.1878],[1.079,.003,1.069,703,741,28,23,.5,.8209,.1271],[.199,1.024,-1.23,649,556,59,44,.0678,.9773,.2431]]},kg={file:"sky_theatre_l2.167952d9",w:896,h:1120,v:2232,high:1.818,small:[[.26,.089,-.256,2,536,89,110,.5,.9364,.6077],[-1.167,.002,-1.02,818,822,34,42,.5,.8848,.232],[-1.248,.024,-.834,822,881,21,29,.5,.8869,.1602],[-1.15,0,.764,847,881,23,29,.5,.8786,.1602],[-1.039,0,.953,724,822,48,51,.5,.8722,.2817],[-.837,.002,1.091,148,926,43,28,.5,.7886,.1547],[.963,0,1.189,277,926,23,27,.5,.8696,.1492],[.801,.005,1.273,2,926,31,29,.5,.8455,.1602],[1.48,1.767,-.332,2,881,58,41,.069,.9756,.2265]]},Bg={file:"sky_theatre_l3.665bc7fd",w:960,h:1184,v:4791,high:2.743,small:[[.141,.166,-.141,738,2,94,136,.5,.9485,.7513],[-1.077,.003,-1.056,905,529,44,92,.5,.9343,.5082],[1.01,0,1.193,2,648,38,92,.5,.9422,.5082],[-.936,.005,.85,44,648,56,68,.5,.89,.3757],[-1.408,.004,-.607,456,744,14,46,.5,.947,.2541],[-1.346,.004,-.264,200,744,14,48,.5,.9492,.2652],[-1.318,0,.158,474,744,15,46,.5,.9443,.2541],[-1.324,0,.492,182,803,17,38,.5,.9263,.2099],[-.955,.004,.549,395,803,22,36,.5,.9056,.1989],[-.515,.001,1.133,421,803,24,35,.5,.896,.1933],[-.232,.001,1.087,172,909,33,26,.5,.8185,.1436],[-1.221,0,-1.22,449,803,35,35,.5,.8583,.1933],[-1.143,.004,1.143,488,803,38,35,.5,.848,.1933],[.696,.001,1,367,803,24,37,.5,.9016,.2044],[.423,.004,1.116,209,909,38,26,.5,.7954,.1436],[-.922,.001,-.789,427,878,16,27,.5,.9007,.1492],[-.398,.001,1.234,750,968,16,21,.5,.8724,.116],[.781,0,1.219,173,996,18,19,.5,.8463,.105],[.164,2.679,-.148,845,803,60,30,.0833,.9667,.1657]]},zg={file:"sky_watchtower_l1.a7093e66",w:384,h:384,v:342,high:1.442,small:[[-.07,1.346,-.039,2,134,66,90,.5,.9667,.4972],[.16,1.346,.004,72,134,36,90,.5,.9889,.4972],[-.276,.003,.339,299,273,28,28,.5,.8529,.1547],[-.151,.004,.354,273,273,22,29,.5,.8828,.1602],[.008,0,.328,167,134,32,45,.5,.8978,.2486],[-.305,.287,-.164,139,310,18,21,.5,.8571,.116],[.17,.287,.311,161,310,15,21,.5,.8571,.116],[.188,1.346,.156,112,134,51,53,.0784,.9811,.2928]]},Gg={file:"sky_watchtower_l2.2aacdb98",w:384,h:448,v:486,high:1.442,small:[[-.07,1.346,-.039,134,2,66,90,.5,.9667,.4972],[.16,1.346,.004,204,2,36,90,.5,.9889,.4972],[-.276,.003,.339,313,288,28,28,.5,.8529,.1547],[-.151,.004,.354,287,288,22,29,.5,.8828,.1602],[.008,0,.328,155,134,32,45,.5,.8978,.2486],[-.305,.287,-.164,341,325,18,21,.5,.8571,.116],[.17,.287,.311,363,325,15,21,.5,.8571,.116],[-.289,.001,-.219,113,325,24,27,.5,.8652,.1492],[.188,1.346,.156,100,134,51,53,.0784,.9811,.2928]]},Hg={file:"sky_watchtower_l3.97e3f3a1",w:384,h:448,v:534,high:1.442,small:[[-.086,1.346,-.055,134,2,82,119,.5,.9748,.6574],[.189,1.346,.033,220,2,29,78,.5,.9872,.4309],[-.186,1.129,-.186,150,325,27,27,.5,.963,.1492],[.188,1.129,.188,297,288,26,29,.5,.9655,.1602],[-.276,.003,.339,353,288,28,28,.5,.8529,.1547],[-.151,.004,.354,327,288,22,29,.5,.8828,.1602],[.008,0,.328,155,134,32,45,.5,.8978,.2486],[-.305,.287,-.164,152,356,18,21,.5,.8571,.116],[.17,.287,.311,174,356,15,21,.5,.8571,.116],[-.289,.001,-.219,181,325,24,27,.5,.8652,.1492],[.188,1.346,.156,100,134,51,53,.0784,.9811,.2928]]},Vg={file:"sky_weaver_l1.64413608",w:512,h:640,v:342,high:1.169,small:[[.506,1.123,-.689,65,587,19,20,.5,.95,.1105],[.207,.004,.039,339,531,47,46,.5,.8609,.2541],[-.432,.003,.854,204,463,78,58,.5,.8255,.3204],[.567,.002,.37,2,262,102,108,.5,.8796,.5966],[-.77,.003,-.687,2,531,53,52,.5,.8631,.2873],[-.738,.001,-.45,215,531,50,49,.5,.862,.2707],[-.694,.003,-.235,390,531,44,40,.5,.849,.221],[-.83,.001,.599,438,531,49,40,.5,.834,.221],[-.85,.004,.311,286,463,80,56,.5,.815,.3094],[-.514,1.125,-.54,151,531,60,51,.0667,.9804,.2817]]},Wg={file:"sky_weaver_l2.7afd834c",w:576,h:704,v:456,high:1.169,small:[[.506,1.123,-.689,214,587,19,27,.5,.963,.1492],[.789,0,.875,515,463,48,53,.5,.877,.2928],[.182,.001,.908,451,587,33,23,.5,.7948,.1271],[-.789,0,.812,516,531,40,31,.5,.8206,.1713],[-.423,.003,.442,352,463,69,55,.5,.8356,.3038],[-.398,.002,.89,204,463,60,64,.5,.8756,.3536],[.271,.003,.042,428,374,70,76,.5,.8795,.4198],[.567,.002,.37,2,262,102,108,.5,.8796,.5966],[-.77,.003,-.687,2,531,53,52,.5,.8631,.2873],[-.738,.001,-.45,215,531,50,49,.5,.862,.2707],[-.694,.003,-.235,339,531,44,40,.5,.849,.221],[-.83,.001,.599,387,531,49,40,.5,.834,.221],[-.85,.004,.311,268,463,80,56,.5,.815,.3094],[-.514,1.125,-.54,151,531,60,51,.0667,.9804,.2817]]},Xg={file:"sky_weaver_l3.6453c646",w:640,h:704,v:912,high:1.479,small:[[.789,0,.875,447,467,48,53,.5,.877,.2928],[.182,.001,.908,492,590,33,23,.5,.7948,.1271],[-.789,0,.812,2,590,40,31,.5,.8206,.1713],[-.423,.003,.442,284,467,69,55,.5,.8356,.3038],[-.398,.002,.89,136,467,60,64,.5,.8756,.3536],[.271,.003,.042,428,378,70,76,.5,.8795,.4198],[-.131,1.222,-.686,11,625,23,21,.5,.9524,.116],[.922,1.193,-.203,218,535,42,40,.5,.975,.221],[-.892,.002,-.823,583,535,27,33,.5,.8788,.1823],[.438,.002,.929,46,590,34,29,.5,.8331,.1602],[.721,.293,.486,2,262,95,112,.5,.9732,.6187],[.567,.002,.37,101,262,102,108,.5,.8796,.5966],[-.77,.003,-.687,499,467,53,52,.5,.8631,.2873],[-.738,.001,-.45,94,535,50,49,.5,.862,.2707],[-.694,.003,-.235,264,535,44,40,.5,.849,.221],[-.83,.001,.599,312,535,49,40,.5,.834,.221],[-.85,.004,.311,200,467,80,56,.5,.815,.3094],[.18,1.454,-.462,365,535,58,40,.069,.975,.221]]},qg={file:"sky_woodcutter_l1.30687f3a",w:512,h:512,v:180,high:.882,small:[[.46,.806,.403,295,422,25,39,.5,.9231,.2154],[-.481,0,.012,2,262,122,84,.5,.8167,.464],[-.784,.003,-.2,304,350,94,64,.5,.8119,.3536],[-.221,.003,.753,173,422,70,44,.5,.7918,.2431],[.028,.003,-.122,421,422,36,33,.5,.8461,.1823],[.243,.003,.655,381,422,36,34,.5,.8506,.1878],[.524,.003,.671,247,422,44,42,.5,.8562,.232],[.399,.822,-.399,324,422,53,37,.0755,.973,.2044]]},$g={file:"sky_woodcutter_l2.d46b2857",w:640,h:672,v:537,high:1.433,small:[[.425,1.414,-.191,42,586,30,31,.5,.6452,.1713],[.619,1.242,.553,580,524,46,36,.5,.9167,.1989],[-.59,.153,-.418,354,458,124,60,.5,.85,.3315],[-.835,.003,-.345,76,586,36,31,.5,.8361,.1713],[-.418,0,.105,206,381,98,66,.5,.8103,.3646],[-.874,.002,.304,308,381,84,64,.5,.8306,.3536],[-.48,0,.84,396,381,90,64,.5,.8194,.3536],[-.878,.003,-.747,210,622,28,25,.5,.8352,.1381],[-.042,.002,-.13,328,586,26,27,.5,.8563,.1492],[.084,.004,.088,530,524,46,38,.5,.8347,.2099],[.144,.004,.571,242,622,21,21,.5,.8438,.116],[.22,.003,.741,2,586,36,32,.5,.8413,.1768],[.497,.003,.815,2,524,94,58,.5,.7924,.3204],[.762,1.148,.639,276,524,36,49,.8694,-.099,.2707]]},Yg={file:"sky_woodcutter_l3.6dd4d612",w:640,h:736,v:972,high:1.727,small:[[.256,1.131,.119,563,537,26,42,.5,.9286,.232],[.445,1.346,.461,172,262,78,88,.5,.9886,.4861],[-.691,.37,-.66,2,593,96,42,.5,.9762,.232],[-.847,.001,-.59,418,406,50,64,.5,.8944,.3536],[-.768,.003,-.185,556,406,78,58,.5,.8255,.3204],[-.484,.001,.351,2,406,108,66,.5,.7921,.3646],[-.05,.002,.331,102,593,34,36,.5,.8656,.1989],[-.043,.004,.102,363,593,29,27,.5,.843,.1492],[-.773,.001,.062,456,593,24,25,.5,.8544,.1381],[-.866,.004,.498,472,406,80,60,.5,.8273,.3315],[-.428,.004,.889,278,537,72,52,.5,.8192,.2873],[.252,0,.619,56,639,15,21,.5,.8781,.116],[.694,.001,.654,75,639,25,21,.5,.821,.116],[.763,.004,.846,140,593,46,34,.5,.8153,.1878],[.92,.408,.514,242,593,21,32,.5,.9063,.1768],[.28,1.714,-.116,190,593,48,34,.0833,.9706,.1878]]},Kg={sky_barracks_l1:g6,sky_barracks_l2:_6,sky_barracks_l3:v6,sky_bathhouse_l1:x6,sky_bathhouse_l2:y6,sky_bathhouse_l3:M6,sky_clinic_l1:S6,sky_clinic_l2:w6,sky_clinic_l3:b6,sky_depot_l1:E6,sky_depot_l2:T6,sky_depot_l3:A6,sky_farm_l1:R6,sky_farm_l2:C6,sky_farm_l3:P6,sky_fibreFarm_l1:L6,sky_fibreFarm_l2:D6,sky_fibreFarm_l3:I6,sky_fireStation_l1:N6,sky_fireStation_l2:U6,sky_fireStation_l3:F6,sky_fishery_l1:O6,sky_fishery_l2:k6,sky_fishery_l3:B6,sky_fountain_l1:z6,sky_garden_l1:G6,sky_grandTemple_l1:H6,sky_grandTemple_l2:V6,sky_grandTemple_l3:W6,sky_herbGarden_l1:X6,sky_herbGarden_l2:q6,sky_herbGarden_l3:$6,sky_house_t1:Y6,sky_house_t2:K6,sky_house_t3:Z6,sky_house_t4:J6,sky_house_t5:Q6,sky_inn_l1:j6,sky_inn_l2:tg,sky_inn_l3:eg,sky_landmark_l0:ig,sky_landmark_l1:ng,sky_landmark_l2:sg,sky_landmark_l3:ag,sky_landmark_l4:rg,sky_landmark_l5:og,sky_lantern_l1:lg,sky_market_l1:hg,sky_market_l2:cg,sky_market_l3:dg,sky_mine_l1:ug,sky_mine_l2:fg,sky_mine_l3:pg,sky_pestControl_l1:mg,sky_pestControl_l2:gg,sky_pestControl_l3:_g,sky_plantation1_l1:vg,sky_plantation1_l2:xg,sky_plantation1_l3:yg,sky_plantation2_l1:Mg,sky_plantation2_l2:Sg,sky_plantation2_l3:wg,sky_quarry_l1:bg,sky_quarry_l2:Eg,sky_quarry_l3:Tg,sky_shipyard_l1:Ag,sky_shipyard_l2:Rg,sky_shipyard_l3:Cg,sky_shrine_l1:Pg,sky_shrine_l2:Lg,sky_shrine_l3:Dg,sky_smithy_l1:Ig,sky_smithy_l2:Ng,sky_smithy_l3:Ug,sky_statue_l1:Fg,sky_theatre_l1:Og,sky_theatre_l2:kg,sky_theatre_l3:Bg,sky_watchtower_l1:zg,sky_watchtower_l2:Gg,sky_watchtower_l3:Hg,sky_weaver_l1:Vg,sky_weaver_l2:Wg,sky_weaver_l3:Xg,sky_woodcutter_l1:qg,sky_woodcutter_l2:$g,sky_woodcutter_l3:Yg},Zg=2048,Jg=2048,Qg={traders:{v:342,small:[[.806,.004,.388],[.499,.258,.832],[-.367,.004,.013],[-.903,.243,.927]]},market:{v:630,small:[[-.342,.048,-.168],[.171,.054,.329],[.327,0,1.178],[-1.188,.004,-.308],[-1.031,.002,-.322],[-1.069,.322,1.373],[-.92,.003,.648],[-.076,.719,.076]]},fishers:{v:168,small:[[-.782,.001,-.385],[.068,.002,.246],[-.325,.002,.041],[-.206,.002,.206],[.872,.883,-.356]]},timber:{v:336,small:[[-.167,.004,.682],[-.641,1.12,-.32]]},shrine:{v:348,small:[[.102,.36,.732]]},compound:{v:156,small:[[-.644,0,.442],[-.605,.002,.604],[.724,.002,.823]]},farm:{v:138,small:[[.01,.003,.719],[-.604,.004,.26],[-.761,.004,.228],[-.184,.003,.728],[.062,.004,.222],[-.726,.994,-.368]]},weaving:{v:258,small:[[-.034,0,.551],[-.059,.002,.025],[.092,.001,.818],[-.15,.005,.822]]},wharf:{v:138,small:[[.56,.129,.707],[.168,.129,.534],[-.23,.13,.463],[-.751,.002,-.495],[-.593,.001,-.321],[-.573,.003,.15],[-.579,.002,.286],[-.444,1.029,-.204]]},canoes:{v:258,small:[[-.841,0,.058],[-.463,.004,-.739],[-.803,.001,-.499],[-.207,.005,-.829]]},cottonfarm:{v:276,small:[[-.678,.004,-.455],[-.659,.002,-.309],[-.652,.001,.34],[-.649,.002,.481],[-.42,.004,.647],[-.465,.1,.305],[-.317,.099,.454],[-.517,.097,-.233],[-.287,.096,-.076],[.346,.004,.678]]}},jg={traders0:[751,1867,22,29,.4932,.8865,.1602],traders1:[1611,1823,19,34,.4947,.9089,.1878],traders2:[949,1867,19,26,.5053,.8734,.1436],traders3:[499,1607,52,54,.0962,.9815,.2983],market0:[291,1867,25,31,.51,.8548,.1713],market1:[812,1867,24,28,.5,.8431,.1547],market2:[1032,1461,31,63,.5048,.927,.348],market3:[349,1541,35,59,.5,.9103,.3259],market4:[265,1867,20,32,.4925,.9061,.1768],market5:[799,1724,60,41,.4992,.8,.2265],market6:[1324,1777,68,40,.5015,.7726,.221],market7:[1068,1823,53,36,.0755,.9722,.1989],fishers0:[77,1724,59,46,.5017,.8327,.2541],fishers1:[865,1724,63,41,.4952,.7829,.2265],fishers2:[1162,1823,36,35,.4903,.8573,.1933],fishers3:[1194,1867,36,23,.5,.7823,.1271],fishers4:[3,1724,68,47,.0735,.9787,.2596],timber0:[142,1724,40,46,.4987,.863,.2541],timber1:[883,1461,73,66,.0685,.9848,.3646],shrine0:[453,1607,40,55,.4938,.8909,.3038],compound0:[931,1823,34,38,.5029,.8528,.2099],compound1:[1236,1867,24,20,.4937,.8048,.1105],compound2:[1113,1177,65,91,.0462,.989,.5027],farm0:[1110,1607,70,53,.5036,.8283,.2928],farm1:[297,1724,36,45,.5014,.88,.2486],farm2:[842,1867,36,28,.4958,.8071,.1547],farm3:[163,1867,36,33,.4903,.8425,.1823],farm4:[1029,1823,33,37,.4939,.8541,.2044],farm5:[1698,1668,51,48,.9216,.9792,.2652],weaving0:[1755,1668,40,48,.5037,.8833,.2652],weaving1:[188,1724,38,46,.4921,.8717,.2541],weaving2:[934,1724,37,41,.5,.8608,.2265],weaving3:[1204,1823,44,35,.5,.8145,.1933],wharf0:[1387,935,70,110,.5036,.91,.6077],wharf1:[629,1607,58,54,.4966,.8556,.2983],wharf2:[971,1823,52,38,.4981,.8131,.2099],wharf3:[1069,1461,71,63,.5,.8411,.348],wharf4:[322,1867,20,31,.5,.8777,.1713],wharf5:[205,1867,26,33,.4942,.8727,.1823],wharf6:[884,1867,25,28,.498,.8571,.1547],wharf7:[1186,1607,59,52,.0847,.9808,.2873],canoes0:[1251,1607,74,52,.4966,.8172,.2873],canoes1:[915,1867,28,28,.5036,.8464,.1547],canoes2:[348,1867,41,31,.4963,.813,.1713],canoes3:[232,1724,59,46,.4983,.8153,.2541],cottonfarm0:[237,1867,22,33,.5,.897,.1823],cottonfarm1:[425,1867,34,30,.5,.8387,.1657],cottonfarm2:[395,1867,24,31,.5,.8826,.1713],cottonfarm3:[779,1867,27,29,.5,.8621,.1602],cottonfarm4:[1254,1823,38,35,.5,.848,.1933],cottonfarm5:[1298,1823,31,35,.5,.872,.1933],cottonfarm6:[1127,1823,29,36,.5,.8822,.1989],cottonfarm7:[457,1541,44,59,.5,.8976,.3259],cottonfarm8:[1446,1461,57,63,.5,.8794,.348],cottonfarm9:[962,1461,64,65,.5,.8702,.3591]},Xn={w:Zg,h:Jg,kinds:Qg,frames:jg},zi=2048,Ha=8,Js="uniform highp sampler2DArray uSkins;",Sn=(navigator.deviceMemory??8)<=4?.5:1,nn=a=>Math.ceil(a*Sn),Uc=a=>createImageBitmap(a,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none",...Sn<1?{resizeWidth:nn(a.width),resizeHeight:nn(a.height),resizeQuality:"high"}:{}});class t7{constructor(t){L(this,"map",{value:null});L(this,"rows",[]);L(this,"free",[]);L(this,"kept",new Map);this.renderer=t,t.domElement.addEventListener("webglcontextrestored",()=>{if(!this.map.value)return;if(this.map.value=this.stack(this.sheets),Sn===1){this.fill([...this.kept.values()].map(n=>()=>this.lay(n.img,n.slot)));return}const e=[...this.kept.values()],i=this.map.value;Promise.all(e.map(n=>Uc(n.img))).then(n=>{this.map.value===i&&this.fill(e.map((s,r)=>()=>this.lay(n[r],s.slot))),n.forEach(s=>s.close())})})}slot(t){var e;return(e=this.kept.get(t))==null?void 0:e.slot}get sheets(){var t;return((t=this.map.value)==null?void 0:t.image.depth)??0}add(t){const e=(o,l)=>l.img.height-o.img.height||l.img.width-o.img.width,i=t.filter(o=>!this.kept.has(o.name)).sort(e),n=this.map.value;if(!i.length)return!1;for(const{name:o,img:l}of i)this.kept.set(o,{img:l,slot:this.place(nn(l.width),nn(l.height))});if(n&&n.image.depth>=this.rows.length)return this.fill(i.map(o=>()=>this.lay(o.bits,this.slot(o.name)))),!1;const s=new Map([...this.kept].map(([o,l])=>[o,l.slot])),r=new Map(i.map(o=>[o.name,o.bits]));this.rows=[],this.free=[];for(const o of[...this.kept.values()].sort(e))o.slot=this.place(nn(o.img.width),nn(o.img.height));return this.map.value=this.stack(this.rows.length+1),this.fill([...this.kept].map(([o,l])=>()=>{const h=r.get(o),c=s.get(o);h?this.lay(h,l.slot):this.renderer.copyTextureToTexture(n,this.map.value,new ln(new k(c.x,c.y,c.layer),new k(c.x+c.w,c.y+c.h,c.layer+1)),new k(l.slot.x,l.slot.y,l.slot.layer))})),n==null||n.dispose(),!0}drop(t){const e=this.kept.get(t);e&&(this.free.push(e.slot),this.kept.delete(t))}place(t,e){var n;const i=this.free.filter(s=>s.w>=t&&s.h>=e).sort((s,r)=>s.w*s.h-r.w*r.h)[0];if(i)return this.free.splice(this.free.indexOf(i),1),i;for(let s=0;;s++){const r=(n=this.rows)[s]??(n[s]=[]),o=r.find(c=>c.h>=e&&c.x+t<=zi);if(o){const c=o.x;return o.x+=t+Ha,{x:c,y:o.y,w:t,h:e,layer:s}}const l=r.at(-1),h=l?l.y+l.h+Ha:0;if(h+e<=zi)return r.push({y:h,h:e,x:t+Ha}),{x:0,y:h,w:t,h:e,layer:s}}}stack(t){const e=new po(null,zi,zi,t);return e.source.dataReady=!1,e.colorSpace=Le,e.flipY=!0,e.unpackAlignment=4,e.anisotropy=8,e.magFilter=Ue,e.minFilter=Tn,e.generateMipmaps=!0,e.needsUpdate=!0,e}fill(t){const e=this.map.value;this.renderer.initTexture(e),t.forEach((i,n)=>{e.generateMipmaps=n===t.length-1,i()}),e.generateMipmaps=!0}lay(t,e){this.renderer.copyTextureToTexture(new Te(t),this.map.value,null,new k(e.x,e.y,e.layer))}}const e7=""+new URL("solid-Bh1Gps66.bin",import.meta.url).href,i7=""+new URL("solid-_RUwRSaq.webp",import.meta.url).href,ne=(a,t,e)=>Math.max(t,Math.min(e,a)),Wt=(a,t,e)=>a+(t-a)*e,Pe=(a,t,e)=>{const i=ne((a-t)/(e-t),0,1);return i*i*(3-2*i)},R0=(a,t)=>{const e=Math.sin(a*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Va=(a,t)=>{const e=Math.floor(a),i=Math.floor(t),n=a-e,s=t-i,r=n*n*(3-2*n),o=s*s*(3-2*s);return Wt(Wt(R0(e,i),R0(e+1,i),r),Wt(R0(e,i+1),R0(e+1,i+1),r),o)},Qs=(a,t)=>Va(a,t)*.55+Va(a*2.1+5,t*2.1)*.3+Va(a*4.3,t*4.3+9)*.15,Xt=(a,t,e)=>R0(a*1.31+e*7.7,t*1.73+e*3.1),jt=4,gh=.34,Xr=-2.9;function _h(a,t,e){const n=new Float32Array(t*e),s=Math.max(t,e),r=new Float32Array(s),o=new Int32Array(s),l=new Float32Array(s+1);for(let c=0;c<n.length;c++)n[c]=a[c]?0:1e9;const h=(c,f,u)=>{for(let p=0;p<u;p++)r[p]=n[c+p*f];let d=0;o[0]=0,l[0]=-1e9,l[1]=1e9;for(let p=1;p<u;p++){let v=(r[p]+p*p-r[o[d]]-o[d]*o[d])/(2*p-2*o[d]);for(;v<=l[d];)d--,v=(r[p]+p*p-r[o[d]]-o[d]*o[d])/(2*p-2*o[d]);d++,o[d]=p,l[d]=v,l[d+1]=1e9}d=0;for(let p=0;p<u;p++){for(;l[d+1]<p;)d++;const v=p-o[d];n[c+p*f]=v*v+r[o[d]]}};for(let c=0;c<t;c++)h(c,t,e);for(let c=0;c<e;c++)h(c*t,1,t);for(let c=0;c<n.length;c++)n[c]=Math.sqrt(n[c]);return n}function vh(a,t,e){const i=t*jt,n=e*jt,s=new Uint8Array(i*n),r=new Uint8Array(i*n);for(let h=0;h<n;h++)for(let c=0;c<i;c++){const f=a((h>>2)*t+(c>>2));s[h*i+c]=f?1:0,r[h*i+c]=f?0:1}const o=_h(s,i,n),l=_h(r,i,n);for(let h=0;h<o.length;h++)o[h]=(s[h]?l[h]-.5:.5-o[h])/jt;return o}function xh(a,t,e,i){const n=new Float32Array(a.length),s=(r,o,l,h,c,f)=>{for(let u=0;u<c;u++){const d=u*f;let p=r[d]*(i+1);for(let v=0;v<i;v++)p+=r[d+Math.min(h-1,v)*l];for(let v=0;v<h;v++)p+=r[d+Math.min(h-1,v+i)*l]-r[d+Math.max(0,v-i-1)*l],o[d+v*l]=p/(2*i+1)}};for(let r=0;r<2;r++)s(a,n,1,t,e,t),s(n,a,t,e,t,1)}class n7{constructor(t,e,i,n=!1){L(this,"W");L(this,"H");L(this,"raw");L(this,"table");this.w=e,this.h=i;const s=this.W=e*jt,r=this.H=i*jt,o=vh(c=>t[c]!=="sea",e,i),l=vh(c=>t[c]==="rock"||t[c]==="ore",e,i);xh(o,s,r,1),xh(l,s,r,1);const h=this.raw=new Float32Array(s*r);for(let c=0;c<r;c++)for(let f=0;f<s;f++){const u=c*s+f;let d=o[u];if(d<(n?-1.6:-9)){h[u]=n?Xr:-2.65;continue}const p=f/jt,v=c/jt;d<1.4&&(d+=(Qs(p*.7+20,v*.7)-.5)*.42);let g=n?Wt(Xr,gh,Pe(d,-.62,.02)*.93+.07*Pe(d,-.1,.5)):gh*Pe(d,-.32,.8)-2.35*Pe(-d,.22,6.5)-.3*Pe(-d,-.05,.42);const m=l[u];m>-.35&&(g+=(.62*Pe(m,-.3,.9)+.75*Pe(m,.7,3))*(.55+Qs(p*1.1,v*1.1)*.95)),h[u]=g}this.table=h.slice()}at(t,e){const i=ne(t*jt-.5,0,this.W-1.001),n=ne(e*jt-.5,0,this.H-1.001),s=Math.floor(i),r=Math.floor(n),o=i-s,l=n-r,h=r*this.W+s,c=this.table;return(c[h]*(1-o)+c[h+1]*o)*(1-l)+(c[h+this.W]*(1-o)+c[h+this.W+1]*o)*l}level(t){let e=0,i=0;for(let n=Math.floor(t.y*jt);n<(t.y+t.size)*jt;n++)for(let s=Math.floor(t.x*jt);s<(t.x+t.size)*jt;s++)e+=this.raw[n*this.W+s]??0,i++;return ne(e/Math.max(1,i),.24,.42)}lay(t,e={x0:0,y0:0,x1:this.W,y1:this.H}){const{W:i,raw:n,table:s}=this;for(let r=e.y0;r<e.y1;r++)s.set(n.subarray(r*i+e.x0,r*i+e.x1),r*i+e.x0);for(const r of t){const o=r.x+r.size,l=r.y+r.size,h=Math.max(e.x0,(r.x-1)*jt),c=Math.min(e.x1,(o+1)*jt),f=Math.max(e.y0,(r.y-1)*jt),u=Math.min(e.y1,(l+1)*jt);if(h>=c||f>=u)continue;const d=this.level(r);for(let p=f;p<u;p++)for(let v=h;v<c;v++){const g=(v+.5)/jt,m=(p+.5)/jt,y=Math.max(r.x-g,g-o,r.y-m,m-l),T=p*i+v,x=s[T];s[T]=Wt(d,x,Pe(y,.02,.6))}}}}class Wa{constructor(t,e){L(this,"d");L(this,"was",new Map);this.w=t,this.h=e,this.d=new Float32Array(t*jt*e*jt).fill(1)}mark(t){const e=this.w*jt,i=this.h*jt,n=new Map(t.map(l=>[(l.y*this.w+l.x)*16+l.size,l])),s=this.was,r={x0:e,y0:i,x1:0,y1:0},o=({x:l,y:h,size:c})=>{r.x0=Math.max(0,Math.min(r.x0,(l-1)*jt)),r.y0=Math.max(0,Math.min(r.y0,(h-1)*jt)),r.x1=Math.min(e,Math.max(r.x1,(l+c+1)*jt)),r.y1=Math.min(i,Math.max(r.y1,(h+c+1)*jt))};for(const[l,h]of n)s.has(l)||o(h);for(const[l,h]of s)n.has(l)||o(h);if(this.was=n,r.x0>=r.x1)return null;for(let l=r.y0;l<r.y1;l++)this.d.fill(1,l*e+r.x0,l*e+r.x1);for(const{x:l,y:h,size:c}of n.values())for(let f=Math.max(r.y0,(h-1)*jt);f<Math.min(r.y1,(h+c+1)*jt);f++)for(let u=Math.max(r.x0,(l-1)*jt);u<Math.min(r.x1,(l+c+1)*jt);u++){const d=(u+.5)/jt,p=(f+.5)/jt,v=Math.max(l-d,d-l-c,h-p,p-h-c),g=f*e+u;v<this.d[g]&&(this.d[g]=v)}return r}}const dt={time:{value:0},night:{value:0},hour:{value:12},rain:{value:0},cloud:{value:0},wet:{value:0},round:{value:Array.from({length:8},()=>new k(-1e4,-1e4,0))},sun:{value:new k(0,1,0)},top:{value:new Ot},horizon:{value:new Ot},glow:{value:new Ot},noise:{value:null},tiles:{value:null},mapSize:{value:new Rt(1,1)},mist:{value:new Ot},trees:{value:1}};{const t=new Uint8Array(65536),e=new Uint8Array(256*256*4);let i=7;for(let s=0;s<256*256;s++)i=Math.imul(i,1103515245)+12345&2147483647,t[s]=i>>12&255;for(let s=0;s<256;s++)for(let r=0;r<256;r++)e.set([t[s*256+r],t[(s+17&255)*256+(r+37&255)],0,255],(s*256+r)*4);const n=new na(e,256,256);n.wrapS=n.wrapT=ks,n.minFilter=n.magFilter=Ue,n.needsUpdate=!0,dt.noise.value=n}const wn=`
uniform sampler2D uNoise;
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec2 t=texture2D(uNoise,((i.xy+vec2(37.,17.)*i.z)+f.xy+.5)/256.).rg; return mix(t.x,t.y,f.z); }`;function s7(){const a=new an({vertexColors:!0,side:ze});return a.onBeforeCompile=t=>{t.uniforms.uTime=dt.time,t.uniforms.uNight=dt.night,t.uniforms.uNoise=dt.noise,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aLoc; attribute float aTex; varying vec3 vLoc, vWp; varying float vTex; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLoc = aLoc; vTex = aTex; vec4 wp0 = vec4(position,1.);
#ifdef USE_INSTANCING
wp0 = instanceMatrix*wp0;
#endif
vWp = (modelMatrix*wp0).xyz;
if (aTex > 4.5 && aTex < 5.5) { float k = position.y*position.y*.018; transformed.x += sin(uTime*1.3+vWp.x*.7+vWp.z*.5)*k + sin(uTime*3.7+vWp.x*5.)*.004; transformed.z += cos(uTime*1.1+vWp.z*.8)*k; }`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLoc, vWp; varying float vTex; uniform float uNight; ${wn}`).replace("#include <color_fragment>",`#include <color_fragment>
int tx = int(vTex+.5); vec3 q = vLoc; vec3 dc = diffuseColor.rgb;
if (tx==1) dc *= .93 + vn(vWp*4.3)*.13 + (vn(vWp*31.)-.5)*.13;
else if (tx==2) { float g = vn(vec3(q.x*70.,q.y*6.,q.z*70.)); dc *= .95+(g-.5)*.42 - smoothstep(.64,.74,g)*.14; }
else if (tx==5) dc *= .9+vn(vWp*4.3)*.2;
diffuseColor.rgb = dc;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
if (tx==5) normal = normalize(vNormal); // leaves are lit by the way they grow, not by which side shows`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (tx==5) totalEmissiveRadiance += diffuseColor.rgb*.16*(1.-uNight);`)},a}const S0=[[5,8,"#8fa6d8",.7,"#16264a","#4d587d",.5,.95,.85],[6.6,13,"#ffb27a",2.5,"#5f8fc0","#f3c6a0",.9,.95,.12],[9,38,"#ffe6c2",3.5,"#4b94cf","#cfe4e6",1.15,.92,0],[12.5,62,"#fff3df",3.8,"#3f8dcf","#c9e3ec",1.25,.88,0],[16,36,"#ffdcae",3.7,"#3f8fd6","#b9d8e6",1.15,.92,0],[18,14,"#ffb273",3.3,"#5f86b8","#f6c49a",1.25,1,.18],[19,9,"#e58a78",1.2,"#3a4f8a","#cf8b9a",1.15,1.02,.65],[20.2,40,"#86a6ff",1.5,"#182a58","#3d5b96",1.35,1.12,1],[22,50,"#86a6ff",1.6,"#142450","#38548c",1.4,1.12,1],[28,40,"#86a6ff",1.5,"#162754","#3a5690",1.35,1.12,1],[29,8,"#8fa6d8",.7,"#16264a","#4d587d",.5,.95,.85]],a7=new Ot,vs=new Ot,Xa=2048;class r7{constructor(t,e){L(this,"sun",new Wf("#fff",3));L(this,"fill",new Gf("#fff","#a57a55",1));this.scene=t,this.renderer=e,t.add(this.sun,this.sun.target,this.fill),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(Xa,Xa),this.sun.shadow.bias=-6e-4,this.sun.shadow.radius=2.2}set(t,e){dt.hour.value=(t%24+24)%24;let i=t<5?t+24:t,n=0;for(i=Math.min(i,29);n<S0.length-2&&S0[n+1][0]<i;)n++;const s=S0[n],r=S0[n+1],o=ne((i-s[0])/(r[0]-s[0]),0,1),l=S0[3],h=Wt(s[8],r[8],o);e*=h;const c=p=>Wt(Wt(s[p],r[p],o),l[p],e),f=(p,v)=>p.copy(a7.set(s[v])).lerp(vs.set(r[v]),o).lerp(vs.set(l[v]),e),u=c(1)*Math.PI/180,d=i>28?Wt(2.5,-.59,i-28):i>19.6?2.5:Wt(-.35,2.75,(i-6)/13);dt.sun.value.set(Math.cos(d)*Math.cos(u),Math.sin(u),Math.sin(d)*Math.cos(u)*.75+.16).normalize(),f(this.sun.color,2),f(dt.top.value,4),f(dt.horizon.value,5),this.sun.intensity=c(3),dt.night.value=c(8),this.fill.color.copy(dt.top.value).lerp(dt.horizon.value,.55).lerp(vs.set("#ffffff"),.35),this.fill.groundColor.set("#a57a55").lerp(vs.set("#1d2c55"),dt.night.value),this.fill.intensity=c(6)*1.25,this.renderer.toneMappingExposure=c(7),dt.glow.value.copy(this.sun.color)}aim(t,e,i){const n=this.sun.shadow.camera,s=i*2/Xa,r=60+i*2;n.right!==i&&(n.left=n.bottom=-i,n.right=n.top=i,n.near=1,n.far=r*2,n.updateProjectionMatrix()),this.sun.target.position.set(Math.round(t/s)*s,0,Math.round(e/s)*s),this.sun.position.copy(this.sun.target.position).addScaledVector(dt.sun.value,r),this.sun.shadow.normalBias=s*1.6}}const Fc="vec3 normal = normalize((viewMatrix*vec4(normalize(uSunDir*vec3(.6,0.,.6)+vec3(0.,1.,0.)),0.)).xyz); vec3 nonPerturbedNormal = normal;",yh=`
uniform vec3 uSunDir; attribute vec4 aAt; attribute vec4 aRect; attribute vec4 aSize; attribute vec4 aLook; attribute vec4 aSpin; varying vec2 vCard; varying float vSheet; varying vec4 vLook; uniform float uFade; // aSize: width, height, foot x, foot y. aLook: tint, then how solid. aSpin: turn, tiles towards the viewer, shift
vec2 cardOff() { vec2 o = vec2((uv.x-aSize.z)*aSize.x, (uv.y-1.+aSize.w)*aSize.y)*abs(aAt.w); float c = cos(aSpin.x), s = sin(aSpin.x); return vec2(o.x*c+o.y*s, o.y*c-o.x*s)+aSpin.zw; }
void cardUv() { vSheet = aSpin.w; vCard = aRect.xy+vec2(aAt.w<0. ? 1.-uv.x : uv.x,uv.y)*aRect.zw; vLook = vec4(aLook.rgb,aLook.a*uFade); }`,Oc="float cl = max(0.,min(diffuseColor.r,diffuseColor.b)-diffuseColor.g); diffuseColor.rgb += (vCloth-vec3(1.,0.,1.))*cl;",kc="vec3 clothOf(float c) { vec3 s = vec3(floor(c/65536.),floor(mod(c,65536.)/256.),mod(c,256.))/255.; return s*s*(s*.31+.69); }",xs=new li(1,1),Mh=["aAt","aRect","aSize","aLook","aSpin"];function o7(a,t,e){const i=!!e,n=i?"texture(uSkins, vec3(vCard, vSheet))":"texture2D(map, vCard)",s=l=>i?l.replace("+aSpin.zw; }","; }"):l,r=new an({map:a,alphaTest:.45,alphaToCoverage:!0});r.onBeforeCompile=l=>{l.uniforms.uSunDir=dt.sun,l.uniforms.uFade=t,e&&(l.uniforms.uSkins=e),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${s(yh)}${i?`varying vec3 vCloth; ${kc}`:""}`).replace("#include <project_vertex>",`cardUv(); ${i?"vCloth = clothOf(aSpin.z);":""} vec4 foot = viewMatrix*vec4(aAt.xyz,1.); vec2 off = cardOff(); vec4 mvPosition = foot+vec4(off,0.,0.); gl_Position = projectionMatrix*mvPosition;
vec3 up = (viewMatrix*vec4(0.,1.,0.,0.)).xyz; vec4 dq = projectionMatrix*vec4(mvPosition.xy, foot.z+up.z*max(off.y,0.)/max(up.y,.25)+max(-off.y,0.)*up.y/max(up.z,.2)+.04+aSpin.y, 1.); gl_Position.z = dq.z/dq.w*gl_Position.w;`).replace("#include <worldpos_vertex>","vec4 worldPosition = vec4(aAt.xyz+vec3(0.,max(off.y,0.),0.)+uSunDir*.3,1.); // a little towards the sun, out of its own shadow"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vCard; varying vec4 vLook; uniform vec3 uSunDir;${i?` varying vec3 vCloth; varying float vSheet; ${Js}`:""}`).replace("#include <map_fragment>",`diffuseColor *= ${n}; ${i?Oc:""} diffuseColor.rgb *= vLook.rgb;`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
diffuseColor.a *= vLook.a; // the screen mixes in as much of what is behind`).replace("#include <normal_fragment_begin>",Fc)};const o=new So({map:a,alphaTest:.45,side:ze});return o.onBeforeCompile=l=>{l.uniforms.uFade=t,l.uniforms.uSunDir=dt.sun,e&&(l.uniforms.uSkins=e),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${s(yh)}`).replace("#include <project_vertex>","cardUv(); vec2 off = cardOff(); vec3 rt = normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); vec4 mvPosition = viewMatrix*vec4(aAt.xyz+rt*off.x+vec3(0.,off.y*1.1,0.),1.); gl_Position = projectionMatrix*mvPosition;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vCard; varying vec4 vLook; ${i?`varying float vSheet; ${Js}`:""}`).replace("#include <map_fragment>",`if (vLook.a < .5) discard; diffuseColor *= ${n};`)},r.customProgramCacheKey=()=>`card${i}`,o.customProgramCacheKey=()=>`card shade${i}`,{face:r,shade:o}}class _i{constructor(t,e,i={}){L(this,"mesh");L(this,"n",0);L(this,"room",0);L(this,"at");L(this,"rect");L(this,"size");L(this,"look");L(this,"spin");L(this,"mats");this.sheet=t,this.opts=i,this.mats=o7(t.map,i.fade??{value:1},i.skins),this.mesh=new Se(new Cn,this.mats.face),this.mesh.customDepthMaterial=this.mats.shade,this.mesh.castShadow=i.cast??!0,this.mesh.receiveShadow=i.shaded??!0,this.mesh.frustumCulled=!1,this.grow(e)}get count(){return this.n}has(t){return t in this.sheet.frames}grow(t){const e=this.mesh.geometry,i=new Cn,n=[this.at,this.rect,this.size,this.look,this.spin];i.index=xs.index,i.setAttribute("position",xs.attributes.position),i.setAttribute("uv",xs.attributes.uv),i.setAttribute("normal",xs.attributes.normal);const s=Mh.map((r,o)=>{const l=new Float32Array(t*4);return n[o]&&l.set(n[o]),i.setAttribute(r,new oi(l,4).setUsage(sn)),l});[this.at,this.rect,this.size,this.look,this.spin]=s,i.instanceCount=0,this.mesh.geometry=i,this.room=t,e==null||e.dispose()}begin(){return this.n=0,this}add(t,e,i,n,s={}){const r=this.sheet.frames[t];if(!r)return!1;this.n>=this.room&&this.grow(this.room*2);const o=this.n++*4,{w:l,h}=this.sheet,c=s.part??1,f=r[3]*c,u=r[6]*c,d=s.tint??16777215,p=v=>{const g=(d>>v&255)/255;return g*g*(g*.31+.69)};return this.at[o]=e,this.at[o+1]=i,this.at[o+2]=n,this.at[o+3]=(s.scale??1)*(s.flip?-1:1),this.rect[o]=r[0]/l,this.rect[o+1]=1-(r[1]+r[3])/h,this.rect[o+2]=r[2]/l,this.rect[o+3]=f/h,this.size[o]=r[6]*r[2]/r[3],this.size[o+1]=u,this.size[o+2]=s.flip?1-r[4]:r[4],this.size[o+3]=1-(1-r[5])/c,this.look[o]=p(16),this.look[o+1]=p(8),this.look[o+2]=p(0),this.look[o+3]=s.fade??1,this.spin[o]=s.angle??0,this.spin[o+1]=s.near??0,this.spin[o+2]=this.opts.skins?s.cloth??0:s.dx??0,this.spin[o+3]=this.opts.skins?s.sheet??0:s.dy??0,!0}end(){const t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(const e of Mh){const i=t.attributes[e];i.clearUpdateRanges(),i.addUpdateRange(0,this.n*4),i.needsUpdate=!0}}dispose(){this.mesh.geometry.dispose(),this.mats.face.dispose(),this.mats.shade.dispose()}}function tn(a,t,e){return{back:a*Math.sin(e)+t*Math.cos(e)<-.01,left:a*Math.cos(e)-t*Math.sin(e)<-.01}}const l7=""+new URL("wider-coast-Gjgmwr4B.bin",import.meta.url).href,h7={v:2369,i:4164,high:1.49},c7={v:3502,i:6396,high:1.75},d7={v:3503,i:6192,high:2.21},u7={v:8823,i:17424,high:.99},f7={v:2594,i:5760,high:1.37},p7={v:1517,i:4290,high:1.96},m7={v:4472,i:8592,high:3},g7={v:229,i:918,high:.28},_7={v:2142,i:4110,high:1.2},v7={v:1619,i:3678,high:1.88},x7={v:2149,i:3990,high:1.29},y7={v:72,i:108,high:.01},M7={v:208,i:474,high:1.02},S7={v:228,i:504,high:.7},w7={v:466,i:1596,high:.51},b7={v:456,i:1440,high:.36},E7={v:320,i:576,high:1.16},T7={v:4800,i:10119,high:1.44},A7={house_t6:h7,house_t7:c7,house_t8:d7,dyeFarm_l1:u7,dyeworks_l1:f7,teahouse_l1:p7,folkHall_l1:m7,bench_l1:g7,park_l1:_7,pavilion_l1:v7,battery_l1:x7,paving_l1:y7,wall_post:M7,wall_arm:S7,hedge_post:w7,hedge_arm:b7,gate_whole:E7,harbour_whole:T7},R7=""+new URL("wider-sail-DAstTwD0.bin",import.meta.url).href,C7={v:1531,i:5688,high:1.06},P7={v:2602,i:9336,high:1.7},L7={v:3146,i:9996,high:1.99},D7={v:6825,i:18750,high:.99},I7={v:1975,i:6648,high:1.23},N7={v:2482,i:6732,high:1.16},U7={v:3797,i:10536,high:2.49},F7={v:725,i:2400,high:.48},O7={v:2598,i:8436,high:1.14},k7={v:1960,i:3552,high:1.74},B7={v:2456,i:4230,high:1.29},z7={v:44,i:66,high:.01},G7={v:168,i:252,high:.9},H7={v:408,i:612,high:.67},V7={v:274,i:1392,high:.51},W7={v:264,i:1236,high:.37},X7={v:1042,i:1656,high:1.11},q7={v:4489,i:9165,high:1.78},$7={house_t6:C7,house_t7:P7,house_t8:L7,dyeFarm_l1:D7,dyeworks_l1:I7,teahouse_l1:N7,folkHall_l1:U7,bench_l1:F7,park_l1:O7,pavilion_l1:k7,battery_l1:B7,paving_l1:z7,wall_post:G7,wall_arm:H7,hedge_post:V7,hedge_arm:W7,gate_whole:X7,harbour_whole:q7},Y7=""+new URL("wider-sky-CgLBhxzx.bin",import.meta.url).href,K7={v:1419,i:2940,high:1.36},Z7={v:1841,i:3876,high:1.86},J7={v:2047,i:4614,high:2.06},Q7={v:8273,i:11388,high:1.66},j7={v:1723,i:3687,high:1.96},t9={v:3986,i:18120,high:1.86},e9={v:2686,i:6927,high:2.65},i9={v:352,i:1032,high:.48},n9={v:2568,i:8064,high:1.14},s9={v:1850,i:4236,high:1.84},a9={v:1742,i:3570,high:1.29},r9={v:44,i:66,high:.01},o9={v:170,i:270,high:1.17},l9={v:384,i:570,high:.75},h9={v:466,i:1596,high:.51},c9={v:456,i:1440,high:.36},d9={v:778,i:1242,high:1.34},u9={v:3817,i:7677,high:1.56},f9={house_t6:K7,house_t7:Z7,house_t8:J7,dyeFarm_l1:Q7,dyeworks_l1:j7,teahouse_l1:t9,folkHall_l1:e9,bench_l1:i9,park_l1:n9,pavilion_l1:s9,battery_l1:a9,paving_l1:r9,wall_post:o9,wall_arm:l9,hedge_post:h9,hedge_arm:c9,gate_whole:d9,harbour_whole:u9},To={sail:{info:$7,bin:R7},coast:{info:A7,bin:l7},sky:{info:f9,bin:Y7}},p9=5,m9=Math.PI/2,g9=new Zt,_9=new k,v9=[[1,2],[2,1],[4,0],[8,3]];function r0(a,t){if(t.type==="wall"||t.type==="hedge"){const i=t.joins??0,n=v9.filter(([s])=>i&s).map(([,s])=>({name:`${t.type}_arm`,turn:s}));return i===5||i===10?n:[{name:`${t.type}_post`,turn:0},...n]}if(t.type==="harbour")return[{name:"harbour_whole",turn:0}];if(t.type==="gate")return[{name:"gate_whole",turn:t.joins??0}];const e=t.type==="house"?`house_t${t.variant+1}`:`${t.type}_l1`;return e in To[a].info?[{name:e,turn:0}]:null}const qr=a=>a!=="wall"&&a!=="hedge"&&a!=="gate"&&a!=="paving";function x9(a,t){const e=r0(a,t);return e&&Math.max(...e.map(i=>To[a].info[i.name].high))}function y9(){const a=new an({side:ze,alphaToCoverage:!0});return a.onBeforeCompile=t=>{t.uniforms.uNight=dt.night,t.uniforms.uNoise=dt.noise,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aHue; attribute float aKind; attribute vec4 aLook; attribute vec3 aCloth; varying vec4 vLook; varying vec3 vHue, vWp; varying float vKind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKind = aKind; vHue = aKind > .9 ? aCloth : aHue; vLook = aLook; vec4 wp0 = vec4(position,1.);
#ifdef USE_INSTANCING
wp0 = instanceMatrix*wp0;
#endif
vWp = (modelMatrix*wp0).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vLook; varying vec3 vHue, vWp; varying float vKind; uniform float uNight; ${wn}`).replace("#include <map_fragment>","vec3 hue = pow(vHue, vec3(2.2)); if (vKind > .3 && vKind < .7) hue *= .94 + vn(vWp*4.3)*.12 + (vn(vWp*31.)-.5)*.12; diffuseColor.rgb = hue*vLook.rgb; diffuseColor.a = vLook.a;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (vHue.r > .98 && vHue.g > .8 && vHue.g < .87 && vHue.b < .56) totalEmissiveRadiance += vec3(1.,.55,.18)*uNight*.9;`)},a}class Sh{constructor(t,e,i){L(this,"mesh");L(this,"ids",[]);L(this,"spots",[]);L(this,"room",0);L(this,"look");L(this,"cloth");this.geo=t,this.mat=e,this.group=i,this.grow(8)}grow(t){const e=this.mesh,i=new ce;i.index=this.geo.index;for(const n of["position","normal","aHue","aKind"])i.setAttribute(n,this.geo.attributes[n]);this.look=new oi(new Float32Array(t*4),4),this.cloth=new oi(new Float32Array(t*3),3),i.setAttribute("aLook",this.look),i.setAttribute("aCloth",this.cloth),this.mesh=new i0(i,this.mat,t),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0,this.room=t,this.group.add(this.mesh),e&&(this.group.remove(e),e.geometry.dispose(),e.dispose())}begin(t){this.ids=[],this.spots=[],t>this.room&&this.grow(t*2)}add(t,e){const i=this.ids.length,n=s=>((t.tint>>s&255)/255)**2;this.ids.push(t.id),this.spots.push(t.x+t.size/2,t.y+t.size/2),this.mesh.setMatrixAt(i,g9.makeRotationY((t.turn+e)*m9).scale(_9.set(1,t.part,1)).setPosition(t.x+t.size/2,t.height+.012,t.y+t.size/2)),this.look.setXYZW(i,n(16),n(8),n(0),t.fade),this.cloth.setXYZ(i,(t.cloth>>16&255)/255,(t.cloth>>8&255)/255,(t.cloth&255)/255)}end(){this.mesh.count=this.ids.length,this.mesh.visible=this.ids.length>0,this.mesh.boundingSphere=null,this.mesh.instanceMatrix.needsUpdate=this.look.needsUpdate=this.cloth.needsUpdate=!0}cull(t){let e=!1;for(let i=0;i<this.spots.length&&!e;i+=2)e=t(this.spots[i],this.spots[i+1]);this.mesh.visible=e}dispose(){this.group.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose()}}class M9{constructor(t,e){L(this,"shapes",new Map);L(this,"pieces",new Map);L(this,"mat",y9());this.theme=t,this.group=e}async load(){const t=To[this.theme],e=await fetch(t.bin);if(!e.ok)throw new Error("could not load the shapes");const i=await e.arrayBuffer();let n=0;const s=(r,o)=>{const l=new r(i,n,o);return n+=Math.ceil(o*r.BYTES_PER_ELEMENT/4)*4,l};for(const[r,{v:o,i:l}]of Object.entries(t.info)){const h=s(Int16Array,o*3),c=s(Uint16Array,l),f=s(Int8Array,o*3),u=s(Uint8Array,o*4),d=new ce,p=new Af(u,4);d.setAttribute("position",new Jt(Float32Array.from(h,v=>v/32767*p9),3)),d.setAttribute("normal",new me(f,3,!0)),d.setIndex(new me(c,1)),d.setAttribute("aHue",new $s(p,3,0,!0)),d.setAttribute("aKind",new $s(p,1,3,!0)),this.shapes.set(r,d)}}show(t){const e=new Map;for(const i of t)for(const n of r0(this.theme,i)??[]){const s=e.get(n.name);s?s.push([i,n.turn]):e.set(n.name,[[i,n.turn]])}for(const i of e.keys())!this.pieces.has(i)&&this.shapes.has(i)&&this.pieces.set(i,new Sh(this.shapes.get(i),this.mat,this.group));for(const[i,n]of this.pieces){const s=e.get(i)??[];n.begin(s.length);for(const[r,o]of s)n.add(qr(r.type)?r:{...r,turn:0},o);n.end()}}ghost(t,e){for(const i of r0(this.theme,t)??[]){const n=this.shapes.get(i.name);if(!n)continue;const s=new Sh(n,this.mat,e);s.begin(1),s.add(qr(t.type)?t:{...t,turn:0},i.turn),s.end(),s.mesh.castShadow=!1;const r=s.mesh;r.userData.done=()=>{r.geometry.dispose(),r.dispose()}}}shape(t){return this.shapes.get(t)}material(){return this.mat}*all(){yield*this.pieces.values()}}const Yt=(a,t,e)=>new k(a,t,e),wh={none:0,earth:1,wood:2,thatch:3,cloth:4,leaf:5,lit:6,weave:7},Bc=Math.PI*2;let Ds=11;const S9=a=>{Ds=a},qi=()=>(Ds=Ds*1103515245+12345&2147483647,Ds/2147483647),Qe=a=>(qi()-.5)*2*a,hn={wall:["#bd6a49","earth"],wallLight:["#cc8b66","earth"],wallDark:["#8f4c36","earth"],relief:["#e0a97c","earth"],yard:["#c07a50","earth"],wood:["#80553a","wood"],woodDark:["#5c3b28","wood"],woodLight:["#a87a50","wood"],mat:["#c7a263","weave"],basket:["#b98d4f","weave"],clay:["#b3603a","earth"],clayDark:["#7d4229","earth"],sack:["#d3c19a","cloth"],dark:["#2c1c15","none"],lit:["#4a3020","lit"],indigo:["#34479b","cloth"],ochre:["#e0a530","cloth"],cream:["#efe3c8","cloth"],crimson:["#b5342f","cloth"],teal:["#2f8a83","cloth"],team:["#2f7fe0","cloth"],stone:["#a79684","earth"],leaf:["#6f9f3f","leaf"],leafDark:["#4f8236","leaf"],leafGold:["#8fa445","leaf"],palm:["#7aa845","leaf"],trunk:["#8d7359","wood"],skin:["#6b4029","none"],skinDark:["#4e2d1e","none"],fish:["#aab7bd","none"],yam:["#8a5a38","earth"],soil:["#7c482e","earth"]};class w9{constructor(){L(this,"pos",[]);L(this,"nor",[]);L(this,"col",[]);L(this,"loc",[]);L(this,"tex",[]);L(this,"stack",[new Zt])}at(t,e,i,n,s){this.stack.push(this.stack.at(-1).clone().multiply(new Zt().makeRotationY(n).setPosition(t,e,i))),s(),this.stack.pop()}put(t,e,{m:i,vary:n=.06,smooth:s=!1,tint:r}={}){const[o,l]=hn[e],h=t.index?t.toNonIndexed():t;s||h.computeVertexNormals();const c=new Ot(r??o),f=1+Qe(n),u=wh[l],d=this.stack.at(-1).clone();i&&d.multiply(i);const p=new Nt().getNormalMatrix(d),v=h.attributes.position,g=h.attributes.normal,m=h.attributes.loc,y=Yt(),T=Yt();h.computeBoundingBox();const x=h.boundingBox.getSize(Yt()),M=x.x>=x.y&&x.x>=x.z?0:x.z>=x.y?2:1,S=qi()*9;for(let _=0;_<v.count;_++){if(y.fromBufferAttribute(v,_),T.fromBufferAttribute(g,_).applyMatrix3(p).normalize(),m)this.loc.push(m.getX(_),m.getY(_),m.getZ(_));else{const D=[y.x,y.y,y.z];this.loc.push(D[(M+1)%3]+S,D[M],D[(M+2)%3]+S)}y.applyMatrix4(d);const w=u===wh.leaf?1:.7+.3*lf.smoothstep(y.y,-.02,.22);this.pos.push(y.x,y.y,y.z),this.nor.push(T.x,T.y,T.z),this.col.push(c.r*f*w,c.g*f*w,c.b*f*w),this.tex.push(u)}}box(t,e,i,n,s,r,o,{taper:l=0,ry:h=0,rx:c=0,rz:f=0,...u}={}){const d=new l0(n,s,r).translate(0,s/2,0);if(l){const p=d.attributes.position;for(let v=0;v<p.count;v++)p.getY(v)>s/2&&(p.setX(v,p.getX(v)-Math.sign(p.getX(v))*l),p.setZ(v,p.getZ(v)-Math.sign(p.getZ(v))*l))}this.put(d,o,{...u,m:new Zt().makeRotationFromEuler(new Pi(c,h,f,"YXZ")).setPosition(t,e,i)})}rod(t,e,i,n,{seg:s=6,r2:r=i,...o}={}){const l=e.clone().sub(t),h=l.length();this.put(new sa(r,i,h,s).translate(0,h/2,0),n,{smooth:!0,...o,m:new Zt().compose(t,new Ln().setFromUnitVectors(Yt(0,1,0),l.normalize()),Yt(1,1,1))})}post(t,e,i,n,s=.028,r="wood"){this.rod(Yt(t+Qe(.006),e,i+Qe(.006)),Yt(t,e+n,i),s,r,{r2:s*.88})}lathe(t,e,i,n,s,r={}){this.put(new Mo(n.map(([o,l])=>new Rt(o,l)),r.seg??12).translate(t,e,i),s,{smooth:!0,...r})}ball(t,e,i,n,s,r={}){this.put(new yo(n,r.detail??1).scale(r.sx??1,r.sy??1,r.sz??1).translate(t,e,i),s,{smooth:!0,...r})}logs(t,e,i,n,s=3,r=.045,o=0){this.at(t,e,i,o,()=>{for(let l=0;l<s;l++)for(let h=0;h<s-l;h++)this.rod(Yt(-n/2+Qe(.03),r+l*r*1.75,(h-(s-l-1)/2)*r*2.02),Yt(n/2+Qe(.03),r+l*r*1.75,(h-(s-l-1)/2)*r*2.02),r,"woodLight",{seg:7,vary:.12})})}build(){const t=new ce;for(const[e,i,n]of[["position",this.pos,3],["normal",this.nor,3],["color",this.col,3],["aLoc",this.loc,3],["aTex",this.tex,1]])t.setAttribute(e,new Jt(i,n));return t}}const wi=(a,t)=>{S9(a);const e=new w9;return t(e),e.build()};function I0(a,t,e,i,n,s=1){const r=Yt(Qe(1),Qe(1),Qe(1)).cross(e).normalize(),o=e.clone().cross(r),l=t.clone().addScaledVector(r,i).addScaledVector(e,i*.25),h=t.clone().addScaledVector(r,-i),c=t.clone().addScaledVector(o,i*.6),f=t.clone().addScaledVector(o,-i*.6),u=new ce;u.setAttribute("position",new Jt([h,c,l,h,l,f].flatMap(d=>[d.x,d.y,d.z]),3)),u.setAttribute("normal",new Jt(Array(6).fill([e.x,e.y,e.z]).flat(),3)),a.put(u,n,{smooth:!0,vary:.16,tint:"#"+new Ot(hn[n][0]).multiplyScalar(s).getHexString()})}function b9(a,t,e,i,n,s=.12){a.ball(t.x,t.y,t.z,e*.8,"leafDark",{detail:1,tint:"#476f30",vary:.03});for(let r=0;r<i;r++){const o=1-(r+.5)/i*1.75,l=r*2.39996,h=Math.sqrt(Math.max(0,1-o*o)),c=Yt(Math.cos(l)*h,o,Math.sin(l)*h);I0(a,t.clone().addScaledVector(c,e*(.86+qi()*.2)),c.clone().add(Yt(0,.35,0)).normalize(),s*(.8+qi()*.5),n,.72+.34*(o+1)/2)}}const vn=(a,t,e)=>{for(let i=0;i<t;i++)for(let n=0;n<a;n++)e(-.5+(n+.5)/a+Qe(.02),-.5+(i+.5)/t+Qe(.02))},ys=(a,t,e,i,n,s,r,o,l=7)=>{a.ball(t,i*.75,e,i*.85,n,{detail:0});for(let h=0;h<l;h++){const c=h*2.4+Qe(.4),f=.3+.7*(h/l),u=Math.sqrt(1-f*f*.7);I0(a,Yt(t+Math.cos(c)*i*u,i*(.35+f),e+Math.sin(c)*i*u),Yt(Math.cos(c),.7,Math.sin(c)).normalize(),i*.55,n==="leafDark"?"leaf":n)}for(let h=0;h<r;h++){const c=qi()*Bc,f=qi();a.ball(t+Math.cos(c)*i*.95,i*(.4+f*.9),e+Math.sin(c)*i*.95,o,s,{detail:0})}};hn.cocoa=["#b8622c","earth"];hn.indigoBud=["#5a74d6","earth"];hn.starBud=["#c4a4f6","earth"];hn.crocusBud=["#7d62d2","earth"];hn.gold=["#d9a730","earth"];hn.herb=["#5d9c4a","leaf"];const Is={scaffold:()=>wi(97,a=>{for(const t of[-.86,0,.86])for(const e of[-.86,.86])a.post(t,0,e,1.75,.026,"woodLight");for(const t of[-.86,.86])a.post(t,0,0,1.75,.026,"woodLight");for(const t of[.62,1.25])for(const e of[-1,1])a.box(0,t,e*.86,1.86,.025,.17,"wood"),a.box(e*.86,t,0,.17,.025,1.86,"wood");for(const t of[-1,1])a.rod(Yt(-.86,.05,t*.88),Yt(0,1.2,t*.88),.016,"wood"),a.rod(Yt(.86,.05,t*.88),Yt(0,1.2,t*.88),.016,"wood"),a.rod(Yt(t*.88,.05,-.86),Yt(t*.88,1.2,0),.016,"wood");for(const t of[.3,.46])a.rod(Yt(t,0,1.12),Yt(t,1.3,.9),.014,"woodLight");for(let t=0;t<7;t++)a.rod(Yt(.3,.14+t*.17,1.1-t*.029),Yt(.46,.14+t*.17,1.1-t*.029),.01,"woodLight");a.logs(-.45,0,1.05,.6)}),bush:()=>wi(67,a=>{for(const[t,e,i]of[[0,0,.17],[.14,.06,.12],[-.1,.1,.11]])b9(a,Yt(t,i*.7,e),i,26,"leaf",.075)}),grass:()=>wi(73,a=>{for(let t=0;t<9;t++){const e=qi()*Bc,i=qi()*.08,n=.07+qi()*.09,s=Math.cos(e)*i,r=Math.sin(e)*i,o=.011,l=new ce;l.setAttribute("position",new Jt([s-o*Math.sin(e),0,r+o*Math.cos(e),s+o*Math.sin(e),0,r-o*Math.cos(e),s+Math.cos(e)*n*.5,n,r+Math.sin(e)*n*.5],3)),l.setAttribute("normal",new Jt([0,1,0,0,1,0,0,1,0],3)),a.put(l,"palm",{smooth:!0,vary:.2,tint:"#93a148"})}}),goat:()=>wi(83,a=>{a.ball(0,.13,0,.065,"cream",{sz:1.6}),a.ball(0,.19,.12,.034,"cream",{sz:1.4});for(const t of[-1,1]){for(const e of[-1,1])a.rod(Yt(t*.03,0,e*.06),Yt(t*.03,.1,e*.055),.01,"wallLight",{seg:4});a.rod(Yt(t*.015,.21,.1),Yt(t*.03,.25,.07),.006,"woodDark",{seg:4})}}),farm:()=>wi(41,a=>vn(2,2,(t,e)=>{a.lathe(t,-.02,e,[[.17,0],[.13,.07],[.05,.12],[0,.125]],"soil",{seg:7,vary:.1}),a.post(t,.08,e,.36,.009,"woodLight");for(let i=0;i<6;i++){const n=i*2.4,s=.14+i*.045;I0(a,Yt(t+Math.cos(n)*.05,s,e+Math.sin(n)*.05),Yt(Math.cos(n),.5,Math.sin(n)).normalize(),.055,i%3?"leaf":"palm")}})),fibreFarm:()=>wi(43,a=>vn(3,2,(t,e)=>ys(a,t,e,.115,"leafDark","cream",5,.028,5))),herbGarden:()=>wi(45,a=>vn(3,3,(t,e)=>{for(let i=0;i<6;i++){const n=i*1.05+Qe(.3);I0(a,Yt(t+Math.cos(n)*.05,.06+i%2*.04,e+Math.sin(n)*.05),Yt(Math.cos(n),1,Math.sin(n)).normalize(),.075,i%2?"herb":"leafDark")}})),plantation1:()=>wi(47,a=>vn(2,2,(t,e)=>ys(a,t,e,.16,"leafDark","cocoa",5,.034))),dyeFarm:a=>wi(51,t=>a==="coast"?vn(2,2,(e,i)=>ys(t,e,i,.15,"leafDark","indigoBud",6,.026)):vn(4,3,(e,i)=>{const n=a==="sky"?.17:.09;t.post(e,0,i,n,.008,"herb");for(let s=0;s<3;s++){const r=s*2.1+Qe(.4);I0(t,Yt(e+Math.cos(r)*.035,.05,i+Math.sin(r)*.035),Yt(Math.cos(r),1,Math.sin(r)).normalize(),.05,"herb")}for(let s=0;s<4;s++){const r=s*1.57+.4;t.ball(e+Math.cos(r)*.026,n+.012,i+Math.sin(r)*.026,.027,a==="sky"?"starBud":"crocusBud",{detail:0})}t.ball(e,n+.034,i,.014,"gold",{detail:0})})),plantation2:()=>wi(49,a=>vn(2,2,(t,e)=>ys(a,t,e,.16,"leaf","gold",5,.03)))},Vi=$d,zc="./assets/buildings/",bh=256/Math.SQRT2,$r={coast_house_t1:"compound",coast_house_t2:"traders",coast_depot_l1:"wharf",coast_market_l1:"market",coast_farm_l1:"farm",coast_fishery_l1:"fishers",coast_woodcutter_l1:"timber",coast_shrine_l1:"shrine",coast_weaver_l1:"weaving",coast_shipyard_l1:"canoes",coast_fibreFarm_l1:"cottonfarm"},Yr={coast:{info:I8,bin:p4},sail:{info:p6,bin:N8},sky:{info:Kg,bin:m6}},si=Object.assign({},...Object.values(Yr).map(a=>a.info)),E9="./assets/solid/",Eh=["fountain","garden","statue","lantern"],T9={fountain:.8,garden:.66,statue:.6,lantern:.62},Th=42,A9=new Set(["garden","statue","fountain","watchtower","hedge","wall","paving","bench","park","dyeFarm"]),Qn=Math.PI/2,w0=new Zt;function Ao(a,t,e){if(t==="house"){const n=`${a}_house_t${e+1}`;return Vi[n]?n:null}if(t==="landmark"){const n=`${a}_landmark_l${e}`;return Vi[n]?n:null}const i=Math.max(1,e);for(let n=i;n>=1;n--)if(Vi[`${a}_${t}_l${n}`])return`${a}_${t}_l${n}`;for(let n=i+1;n<=pd;n++)if(Vi[`${a}_${t}_l${n}`])return`${a}_${t}_l${n}`;return null}const Gc=a=>`${zc}${Vi[a].file}.webp`,Ns=(a,t,e)=>{const i=`${a}_landmark_l${Math.min(5,e)}`;return t==="landmark"&&i in si?i:Ao(a,t,e)},R9=(a,t,e)=>{const i=Ns(a,t,e);return r0(a,{type:t,variant:e})?qr(t):!!i&&(i in $r||i in si)},Us=a=>r4(new Promise((t,e)=>{const i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error(`could not load ${a}`)),i.src=a})),qa=async a=>{const t=await fetch(a);if(!t.ok)throw new Error(`could not load ${a}`);return t.arrayBuffer()};async function Hc(a){const t=new Te(await Us(a));return t.colorSpace=Le,t.anisotropy=8,t.needsUpdate=!0,t}function $a(a){let t=0;return(e,i)=>{const n=new e(a,t,i);return t+=Math.ceil(i*e.BYTES_PER_ELEMENT/4)*4,n}}function Ah(a,t){const e=new an({map:t?null:a,alphaTest:.45,alphaToCoverage:!0,shadowSide:ze});return e.onBeforeCompile=i=>{i.uniforms.uSunDir=dt.sun,t&&(i.uniforms.uSkins=t.map),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aLook; attribute vec2 aCloth; varying vec4 vLook; varying vec3 vCloth, vSkin; ${kc}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLook = aLook; vCloth = clothOf(aCloth.x); vSkin = vec3(uv, aCloth.y);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDir; varying vec4 vLook; varying vec3 vCloth, vSkin; ${t?Js:""}`).replace("#include <map_fragment>",`${t?"diffuseColor *= texture(uSkins, vSkin);":"#include <map_fragment>"}
${Oc} diffuseColor.rgb *= vLook.rgb;`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
diffuseColor.a *= vLook.a;`).replace("#include <normal_fragment_begin>",Fc)},e.customProgramCacheKey=()=>`skin${!!t}`,e}function C9(a){const t=new So({alphaTest:.45,side:ze});return t.onBeforeCompile=e=>{e.uniforms.uSkins=a.map,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCloth; varying vec3 vSkin;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSkin = vec3(uv, aCloth.y);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSkin; ${Js}`).replace("#include <map_fragment>","diffuseColor *= texture(uSkins, vSkin);")},t.customProgramCacheKey=()=>"skin shade",t}function Rh(a,t,e){const i=new ce,n=a.length/3;return i.setAttribute("position",new Jt(Float32Array.from(a,s=>s/32767*e),3)),i.setAttribute("normal",new me(new Int8Array(n*4).fill(90),4,!0)),i.setAttribute("uv",new me(t,2,!0)),i}class Ya{constructor(t,e,i,n,s=0){L(this,"mesh");L(this,"ids",[]);L(this,"spots",[]);L(this,"room",0);L(this,"look");L(this,"cloth");this.geo=t,this.mat=e,this.group=i,this.shade=n,this.sheet=s,this.grow(n?4:8)}grow(t){const e=this.mesh,i=this.geo.clone();this.look=new oi(new Float32Array(t*4),4),i.setAttribute("aLook",this.look),this.cloth=new oi(new Float32Array(t*2),2),i.setAttribute("aCloth",this.cloth),this.mesh=new i0(i,this.mat,t),this.mesh.castShadow=!0,this.shade&&(this.mesh.customDepthMaterial=this.shade),this.mesh.frustumCulled=!1,this.mesh.count=0,this.room=t,this.group.add(this.mesh),e&&(this.group.remove(e),e.geometry.dispose(),e.dispose())}begin(t){this.ids=[],this.spots=[],t>this.room&&this.grow(t*2)}add(t,e,{tint:i,fade:n,cloth:s}){const r=this.ids.length;this.ids.push(t),this.spots.push(e.elements[12],e.elements[14]),this.mesh.setMatrixAt(r,e);const o=l=>((i>>l&255)/255)**2;this.look.setXYZW(r,o(16),o(8),o(0),n),this.cloth.setXY(r,s,this.sheet)}end(){this.mesh.count=this.ids.length,this.mesh.visible=this.ids.length>0,this.mesh.boundingSphere=null,this.mesh.instanceMatrix.needsUpdate=!0,this.look.needsUpdate=this.cloth.needsUpdate=!0}cull(t){let e=!1;for(let i=0;i<this.spots.length&&!e;i+=2)e=t(this.spots[i],this.spots[i+1]);this.mesh.visible=e}dispose(){this.group.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose()}}class P9{constructor(){L(this,"mesh");L(this,"n",0);this.mesh=new Se(new Cn,new qe({transparent:!0,depthWrite:!1,depthTest:!1,blending:ir,uniforms:{uNight:dt.night},vertexShader:"attribute vec4 aAt; varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*(viewMatrix*vec4(aAt.xyz,1.)+vec4(position.xy*aAt.w,0.,0.)); }",fragmentShader:"uniform float uNight; varying vec2 u; void main(){ float d=max(0.,1.-length(u)); gl_FragColor=vec4(1.,.52,.16,d*d*(.35+d)*.62*uNight); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.onBeforeRender=()=>{this.mesh.geometry.instanceCount=dt.night.value>.04?this.n:0}}show(t,e=0){const i=t.filter(o=>o.part>=1&&!A9.has(o.type)&&(o.type!=="landmark"||o.variant>=5)),n=new li(1,1),s=new Cn,r=new Float32Array(Math.max(1,i.length)*4);s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("uv",n.attributes.uv),i.forEach((o,l)=>{const h=o.size/2,c=o.turn*Qn,f=o.type==="lantern";e&&o.type==="landmark"?r.set([o.x+h,o.height+e,o.y+h,5.5],l*4):r.set([o.x+h+Math.sin(c)*h*(f?0:.6),o.height+(f?e?.9:.5:.42),o.y+h+Math.cos(c)*h*(f?0:.6),f?2.6:o.type==="market"?3.4:2],l*4)}),s.setAttribute("aAt",new oi(r,4)),this.n=s.instanceCount=i.length,this.mesh.geometry.dispose(),this.mesh.geometry=s}}class L9{constructor(t,e,i){L(this,"group",new ri);L(this,"ghost",new ri);L(this,"kinds",new Map);L(this,"own",new Map);L(this,"skins");L(this,"ownFace");L(this,"ownShade");L(this,"ownSheet",{map:null,w:zi,h:zi,frames:{}});L(this,"ownSmall");L(this,"shapes",new Map);L(this,"missing",new Set);L(this,"plain");L(this,"last",new Map);L(this,"small");L(this,"ghostSmall");L(this,"solidSheet");L(this,"paintings",new Map);L(this,"decor",new Map);L(this,"decorGeo",new Map);L(this,"scaffold");L(this,"stands",[]);L(this,"lamps",new P9);L(this,"hearths",[]);L(this,"posts",[]);L(this,"far",!1);L(this,"ghostKey","");L(this,"ghostPic","");L(this,"props",s7());L(this,"ports",[]);L(this,"frames",[]);this.theme=t,this.changed=e,this.renderer=i,this.ghost.visible=!1,this.group.add(this.lamps.mesh),this.plain=new M9(t,this.group),this.skins=new t7(i),this.ownFace=Ah(null,this.skins),this.ownShade=C9(this.skins),this.ownSmall=new _i(this.ownSheet,256,{skins:this.skins.map,shaded:!1}),this.group.add(this.ownSmall.mesh),this.ownSmall.begin().end()}ahead(t){}async load(t){const e=Yr[this.theme]??Yr.coast,i=this.theme==="coast",n=Eh.some(v=>!(`${this.theme}_${v}_l1`in si)),[,s,r,o,l]=await Promise.all([this.plain.load(),i?Hc(i7):new Te,i?qa(e7):null,n?qa(f4):null,qa(e.bin)]),h=$a(l);for(const[v,{v:g}]of Object.entries(e.info)){const m=h(Int16Array,g*3),y=h(Uint16Array,g*2);this.shapes.set(v,()=>Rh(m,y,4))}const c=Ah(s),f=Xn.kinds,u=r&&$a(r);if(u)for(const[v,{v:g}]of Object.entries(f)){const m=u(Int16Array,g*3),y=u(Uint16Array,g*2);this.kinds.set(v,new Ya(Rh(m,y,3),c,this.group))}this.solidSheet={map:s,w:Xn.w,h:Xn.h,frames:Xn.frames},this.small=new _i(this.solidSheet,256,{shaded:!1}),this.ghostSmall=new _i(this.solidSheet,16,{cast:!1}),this.group.add(this.small.mesh);const d=o&&$a(o);if(d)for(const[v,{v:g,i:m,box:y}]of Object.entries(u4)){const T=d(Int16Array,g*3),x=d(Uint16Array,m),M=d(Int8Array,g*3),S=d(Uint8Array,g*3),_=new ce;_.setAttribute("position",new Jt(Float32Array.from(T,w=>w/32767*y),3)),_.setAttribute("normal",new me(M,3,!0)),_.setAttribute("color",new me(S,3,!0)),_.setIndex(new me(x,1)),_.setAttribute("aLoc",new Jt(new Float32Array(g*3),3)),_.setAttribute("aTex",new Jt(new Float32Array(g),1)),this.decorGeo.set(v,_)}this.scaffold=this.crowd(Is.scaffold(),24),window.addEventListener("online",()=>{this.missing.size&&(this.missing.clear(),this.show(this.stands))});const p=new Set(t.map(([v,g])=>Ns(this.theme,v,g)).filter(v=>!!v&&v in si));await this.fetch([...p])}solid(t){const e=this.own.get(t);return e===void 0&&this.fetch([t]),e??null}async fetch(t){for(const n of t)this.own.set(n,null);const e=(await Promise.all(t.map(async n=>{try{const s=await Us(`${E9}${si[n].file}.webp`);return{name:n,img:s,bits:await Uc(s)}}catch{return this.own.delete(n),this.missing.add(n),null}}))).filter(n=>n!==null),i=this.skins.add(e);for(const n of e)n.bits.close();for(const n of i?[...e.map(s=>s.name),...[...this.own].filter(([,s])=>s).map(([s])=>s)]:e.map(s=>s.name)){const s=this.own.get(n);s&&(s.kind.dispose(),s.kind.geo.dispose());const r=si[n],o=this.skins.slot(n),l=this.shapes.get(n)(),h=l.attributes.uv,c=nn(r.w),f=nn(r.h),u=zi-o.y-f,d=new Float32Array(h.count*2);for(let p=0;p<h.count;p++)d[p*2]=(o.x+h.getX(p)*c)/zi,d[p*2+1]=(o.y+h.getY(p)*f)/zi;l.setAttribute("uv",new me(d,2)),r.small.forEach((p,v)=>{const g=p.slice(3);this.ownSheet.frames[`${n}${v}`]=[g[0]*Sn+o.x,g[1]*Sn+u,g[2]*Sn,g[3]*Sn,g[4],g[5],g[6]]}),this.own.set(n,{kind:new Ya(l,this.ownFace,this.group,this.ownShade,o.layer),info:r,sheet:o.layer})}this.show(this.stands),this.ghostKey="",this.changed()}look(t){const e=Ns(this.theme,t.type,t.variant);return e&&this.missing.has(e)?Ao(this.theme,t.type,t.variant):e}crowd(t,e){const i=new i0(t,this.props,e);return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,this.group.add(i),i}painting(t,e){const i=Vi[t],n=i.mask?`${t}:${e}`:t,s=this.paintings.get(n);return s!==void 0?s:(this.paintings.set(n,null),(async()=>{const[r,o]=await Promise.all([Us(Gc(t)),i.mask?Us(`${zc}${i.mask.file}.webp`):null]),l=document.createElement("canvas");l.width=i.w,l.height=i.h;const h=l.getContext("2d",{willReadFrequently:!0});if(h.drawImage(r,0,0),o&&i.mask){const T=document.createElement("canvas");T.width=i.mask.w,T.height=i.mask.h;const x=T.getContext("2d",{willReadFrequently:!0});x.drawImage(o,0,0),x.globalCompositeOperation="multiply",x.fillStyle=`#${e.toString(16).padStart(6,"0")}`,x.fillRect(0,0,T.width,T.height),x.globalCompositeOperation="destination-in",x.drawImage(o,0,0),h.drawImage(T,i.mask.x,i.mask.y)}const c=h.getImageData(0,0,i.w,i.h).data,f=i.w>>3,u=i.h>>3,d=new Uint8Array(f*u);for(let T=0;T<u;T++)for(let x=0;x<f;x++)d[T*f+x]=c[((T*8+4)*i.w+x*8+4)*4+3]>60?1:0;const p=new Rn(l);p.colorSpace=Le,p.anisotropy=8;const v=t.split("_")[1],g=v==="house"?2:Ee[v].w,m=[0,0,i.w,i.h,i.ax/i.w,(i.ay-g*64)/i.h,i.h/bh],y=new _i({map:p,w:i.w,h:i.h,frames:{it:m}},8);this.group.add(y.mesh),this.paintings.set(n,{cards:y,list:[],mask:d,mw:f,mh:u,frame:m}),this.show(this.stands),this.ghostKey="",this.changed()})().catch(()=>{this.paintings.delete(n)}),null)}tidy(t){if(this.stands.length){for(const[e,i]of this.own)!i||t.has(e)||e===this.ghostPic||(i.kind.dispose(),i.kind.geo.dispose(),this.skins.drop(e),this.own.delete(e));for(const[e,i]of this.paintings)!i||t.has(e)||e===this.ghostPic||(this.group.remove(i.cards.mesh),i.cards.dispose(),i.cards.mesh.material.map.dispose(),this.paintings.delete(e))}}havens(t){this.ports=t}show(t){this.stands=t,this.draw(t)}draw(t){const e=new Map,i=new Set,n=new Map,s=(l,h,c)=>{const f=l.get(h);f?f.push(c):l.set(h,[c])},r=(l,h)=>{const c=Vi[l].mask?`${l}:${h.cloth}`:l;i.add(c);const f=this.painting(l,h.cloth);f&&f.list.push(h)};for(const l of this.paintings.values())l&&(l.list=[]);this.plain.show([...t,...this.ports]);for(const l of t){if(r0(this.theme,l))continue;let h=this.look(l);if(h&&h in si&&!this.missing.has(h))if(i.add(h),this.solid(h))this.last.set(l.id,h);else{const f=this.last.get(l.id);h=f!=null&&f.startsWith(`${this.theme}_${l.type}_`)?f:null}else h&&this.last.set(l.id,h);const c=h&&$r[h];if(this.decorGeo.has(l.type)&&!this.far&&!(h&&h in si)){s(n,l.type,l);continue}h&&h in si&&!this.missing.has(h)?(i.add(h),this.solid(h)&&s(e,h,l)):c?s(e,c,l):h?r(h,l):l.type==="landmark"&&!this.look(l)&&s(n,"scaffold",l)}const o=Xn.kinds;this.small.begin();for(const[l,h]of this.kinds){const c=e.get(l)??[];h.begin(c.length);for(const f of c)h.add(f.id,this.matrix(f),f),f.part>=1&&this.smallThings(this.small,l,o[l].small,f);h.end()}this.small.end(),this.ownSmall.begin();for(const[l,h]of this.own)if(h){const c=e.get(l)??[];h.kind.begin(c.length);for(const f of c)h.kind.add(f.id,this.matrix(f),f),f.part>=1&&this.smallThings(this.ownSmall,l,h.info.small,f,h.sheet);h.kind.end()}this.ownSmall.end();for(const l of this.paintings.values())if(l){l.cards.begin();for(const h of l.list)l.cards.add("it",h.x+h.size/2,h.height+.02,h.y+h.size/2,{tint:h.tint,fade:h.fade,part:h.part});l.cards.end()}for(const l of Eh){const h=n.get(l)??[];let c=this.decor.get(l);if(h.length&&(!c||c.instanceMatrix.count<h.length)&&(c&&(this.group.remove(c),c.dispose()),c=this.crowd(this.decorGeo.get(l),h.length*2),this.decor.set(l,c)),!c)continue;const f=T9[l];h.forEach((u,d)=>{w0.makeRotationY(l==="garden"?u.id%4:u.turn*Qn).scale(new k(f,f*u.part,f)).setPosition(u.x+u.size/2,u.height+.004,u.y+u.size/2),c.setMatrixAt(d,w0)}),c.count=h.length,c.visible=!!h.length,c.instanceMatrix.needsUpdate=!0}this.sites(n.get("scaffold")??[]),this.lamps.show(t,{sail:2,sky:2.75,coast:0}[this.theme]),this.tidy(i)}scaffolds(t){this.frames=t,this.sites(this.stands.filter(e=>e.type==="landmark"&&!this.look(e)))}sites(t){const e=[...this.frames,...t];if(this.scaffold.instanceMatrix.count<e.length){const i=this.scaffold;this.group.remove(i),this.scaffold=this.crowd(i.geometry,e.length*2),i.dispose()}e.forEach((i,n)=>{const s=i.size/2;w0.makeRotationY(i.turn*Qn).scale(new k(s,i.type==="landmark"?.3+i.variant*.35:1,s)).setPosition(i.x+s,i.height,i.y+s),this.scaffold.setMatrixAt(n,w0)}),this.scaffold.count=e.length,this.scaffold.visible=!!e.length,this.scaffold.instanceMatrix.needsUpdate=!0}matrix(t){return w0.makeRotationY(t.turn*Qn).scale(new k(1,t.part,1)).setPosition(t.x+t.size/2,t.height+.015,t.y+t.size/2)}smallThings(t,e,i,n,s=0){const r=Math.cos(n.turn*Qn),o=Math.sin(n.turn*Qn);i.forEach((l,h)=>t.add(`${e}${h}`,n.x+n.size/2+l[0]*r+l[2]*o,n.height+.015+l[1],n.y+n.size/2-l[0]*o+l[2]*r,{tint:n.tint,fade:n.fade,cloth:n.cloth,sheet:s}))}cull(t,e=!0,i){for(const n of[...this.solids(),...this.plain.all()])n.cull((s,r)=>t(s,r,8))}distance(t){const e=this.far?t>Th-3:t>Th;e!==this.far&&(this.far=e,this.show(this.stands))}preview(t){var r,o;const e=t?[t.type,t.variant,t.x,t.y,t.height,t.turn,t.tint,t.joins].join():"";if(e===this.ghostKey)return;this.ghostKey=e;for(const l of[...this.ghost.children])this.ghost.remove(l),(o=(r=l.userData).done)==null||o.call(r);if(this.ghost.visible=!!t,!t)return;if(r0(this.theme,t)){this.ghostPic="",this.plain.ghost(t,this.ghost);return}const i=this.look(t),n=i&&$r[i],s=!!i&&i in si&&!this.missing.has(i);if(this.ghostPic=s?i:i&&!n?Vi[i].mask?`${i}:${t.cloth}`:i:"",n||s){const l=s?this.solid(i):null,h=(l==null?void 0:l.kind)??(n?this.kinds.get(n):void 0);if(!h){this.ghostKey="waiting";return}const c=new Ya(h.geo,h.mesh.material,this.ghost,void 0,l==null?void 0:l.sheet);c.begin(1),c.add(0,this.matrix(t),t),c.end(),c.mesh.castShadow=!1;const f=c.mesh;f.userData.done=()=>{f.geometry.dispose(),f.dispose()};const u=l?new _i(this.ownSheet,16,{cast:!1,skins:this.skins.map}):this.ghostSmall;u.begin(),this.smallThings(u,l?i:n,l?l.info.small:Xn.kinds[n].small,t,l==null?void 0:l.sheet),u.end(),l&&(u.mesh.userData.done=()=>u.dispose()),this.ghost.add(u.mesh)}else if(i){const l=this.painting(i,t.cloth);if(!l){this.ghostKey="waiting";return}const h=new _i({map:l.cards.mesh.material.map,w:l.frame[2],h:l.frame[3],frames:{it:l.frame}},1,{cast:!1});h.begin().add("it",t.x+t.size/2,t.height+.02,t.y+t.size/2,{tint:t.tint,fade:t.fade}),h.end(),h.mesh.userData.done=()=>h.dispose(),this.ghost.add(h.mesh)}}roof(t){const e=x9(this.theme,t);if(e!==null)return e+.05;const i=Ns(this.theme,t.type,t.variant);return i?i in si?si[i].high+.05:(Vi[i].ay-t.size*64)/bh/.88+.02:1.2}under(t,e,i){var n;return((n=this.nearest(t,e,i))==null?void 0:n.id)??null}nearest(t,e,i){const n=new qf;n.setFromCamera({x:t,y:e},i);let s=null,r=1/0;for(const h of[...this.solids(),...this.plain.all()])if(h.ids.length)for(const c of n.intersectObject(h.mesh,!1))c.distance<r&&(r=c.distance,s=h.ids[c.instanceId]);const o=new k,l=new k(t,e,.5).unproject(i).applyMatrix4(i.matrixWorldInverse);for(const h of this.paintings.values())if(h)for(const c of h.list){o.set(c.x+c.size/2,c.height+.02,c.y+c.size/2);const f=o.distanceTo(n.ray.origin);if(f>r)continue;o.applyMatrix4(i.matrixWorldInverse);const u=o.z/l.z,d=h.frame,p=d[6]*d[2]/d[3],v=(l.x*u-o.x)/p+d[4],g=d[5]-(l.y*u-o.y)/d[6];v<0||g<0||v>=1||g>=1||!h.mask[Math.floor(g*h.mh)*h.mw+Math.floor(v*h.mw)]||(r=f,s=c.id)}return s===null?null:{id:s,distance:r}}*solids(){yield*this.kinds.values();for(const t of this.own.values())t&&(yield t.kind)}report(){let t=0,e=0,i=0;for(const n of this.solids())t+=n.ids.length;for(const n of this.paintings.values())n&&(e+=n.list.length,i++);return{solid:t,painted:e,pictures:i,skins:this.own.size,sheets:this.skins.sheets}}}const Fi=12,Kr=3,jn=Fi*Kr,D9=-1.45,Ch=-5.5,We=a=>{const t=new Ot(a);return`vec3(${t.r.toFixed(4)},${t.g.toFixed(4)},${t.b.toFixed(4)})`},I9={fresh:"#7f983f",dry:"#a8a44e",deep:"#5f8237",rock:"#9c7257",ore:"#6d4a3d",beach:"#ead0a0",wet:"#b99a6c",yard:"#b3714a",field:"#8f5638",road:"#d9a06c",worn:"#ecc08d"},N9={coast:I9,sky:{fresh:"#74b48c",dry:"#a6bd83",deep:"#4c8f7d",rock:"#8a8799",ore:"#3f9c93",beach:"#ded8cf",wet:"#b7afae",yard:"#b9aea6",field:"#6d5868",road:"#b9bfca",worn:"#d8dce2"},sail:{fresh:"#7da544",dry:"#a3b153",deep:"#4f8238",rock:"#96918a",ore:"#6b5648",beach:"#ecdaae",wet:"#b8a57c",yard:"#bd9f6d",field:"#8a6440",road:"#c4b196",worn:"#dccdb0"}},U9=(()=>{const a=new Uint16Array(jn*jn*6),t=jn+1;let e=0;for(let i=0;i<jn;i++)for(let n=0;n<jn;n++){const s=i*t+n;a.set([s,s+t,s+1,s+1,s+t,s+t+1],e),e+=6}return new me(a,1)})();function Ka(a,t,e){const i=new na(a,t,e);return i.minFilter=i.magFilter=Ue,i.needsUpdate=!0,i.userData.whole=!0,i.onUpdate=()=>{i.userData.whole=!1},i}function Ph(a,t){const{width:e}=a.image;if(t.y1-t.y0>160)a.clearUpdateRanges(),a.userData.whole=!0;else if(!a.userData.whole)for(let i=t.y0;i<t.y1;i++)a.addUpdateRange((i*e+t.x0)*4,(t.x1-t.x0)*4);a.needsUpdate=!0}class F9{constructor(t,e,i){L(this,"group",new ri);L(this,"pieces",new Map);L(this,"sea");L(this,"clouds",null);L(this,"near");L(this,"nearPic");L(this,"depthPic");L(this,"tilePic");L(this,"material");L(this,"grid",{value:0});this.land=t,this.theme=i;const{w:n,h:s,W:r,H:o}=t;this.near=[new Wa(n,s),new Wa(n,s),new Wa(n,s)],this.nearPic=Ka(new Uint8Array(r*o*4).fill(255),r,o),this.depthPic=Ka(new Uint8Array(r*o*4),r,o),this.tilePic=Ka(new Uint8Array(n*s*4),n,s),dt.tiles.value=this.tilePic,dt.mapSize.value.set(n,s),dt.mist.value.set(e).convertLinearToSRGB(),this.material=this.landMaterial(),this.sea=this.floats?this.veil():this.water(),this.group.add(this.sea),this.floats&&this.group.add(this.clouds=this.cloudFloor())}get floats(){return this.theme==="sky"}tiles(t){const e=this.tilePic.image.data,{w:i,h:n,terrain:s}=t.s;for(let r=0;r<n;r++)for(let o=0;o<i;o++){const l=r*i+o,h=s[l],c=l*4;e[c]=t.isSeen(o,r)?255:0,e[c+1]=h==="forest"?255:0,e[c+2]=h==="rock"||h==="ore"?255:0,e[c+3]=h==="ore"?255:0}this.tilePic.needsUpdate=!0}lay(t){const{near:e,land:i}=this,{W:n,H:s}=i,r=this.nearPic.image.data,o=!this.pieces.size,l=[t.roads,t.plots,t.fields].map((p,v)=>e[v].mark(p));l.forEach((p,v)=>{if(!p)return;const g=e[v].d;for(let m=p.y0;m<p.y1;m++)for(let y=m*n+p.x0;y<m*n+p.x1;y++)r[y*4+v]=g[y]*127+128;Ph(this.nearPic,p)});const h=o?{x0:0,y0:0,x1:n,y1:s}:l[1];if(!h)return;i.lay(t.plots,h);const c=this.depthPic.image.data,f=i.table;for(let p=h.y0;p<h.y1;p++)for(let v=p*n+h.x0;v<p*n+h.x1;v++)c[v*4]=Math.max(0,Math.min(255,-f[v]/2.6*255)),c[v*4+1]=Math.max(0,Math.min(255,(.5-f[v]*1.2)*255));Ph(this.depthPic,h);const u=new Map,d=Math.ceil(i.w/Fi);for(const p of t.plots)for(let v=Math.floor((p.y-1.2)/Fi);v<=Math.floor((p.y+p.size+1.2)/Fi);v++)for(let g=Math.floor((p.x-1.2)/Fi);g<=Math.floor((p.x+p.size+1.2)/Fi);g++){const m=v*d+g;u.set(m,`${u.get(m)??""}${p.x},${p.y};`)}for(let p=0;p*Fi<i.h;p++)for(let v=0;v<d;v++){const g=p*d+v,m=this.pieces.get(g),y=u.get(g)??"";if((m==null?void 0:m.key)===y)continue;m!=null&&m.mesh&&(this.group.remove(m.mesh),m.mesh.geometry.dispose());const T=this.piece(v*Fi,p*Fi);T&&this.group.add(T),this.pieces.set(g,{mesh:T,key:y})}}piece(t,e){const{land:i}=this,n=jn+1,s=new Float32Array(n*n*3),r=new Float32Array(n*n*3);let o=-9;for(let f=0,u=0;f<n;f++)for(let d=0;d<n;d++,u+=3){const p=t+d/Kr,v=e+f/Kr,g=i.at(p,v);s[u]=p,s[u+1]=g,s[u+2]=v,g>o&&(o=g)}if(o<(this.floats?Xr+.05:D9))return null;const l=.17;for(let f=0;f<s.length;f+=3){const u=s[f],d=s[f+2],p=i.at(u-l,d)-i.at(u+l,d),v=i.at(u,d-l)-i.at(u,d+l),g=Math.hypot(p,2*l,v);r[f]=p/g,r[f+1]=2*l/g,r[f+2]=v/g}const h=new ce;h.setAttribute("position",new me(s,3)),h.setAttribute("normal",new me(r,3)),h.setIndex(U9);const c=new Se(h,this.material);return c.receiveShadow=!0,c}landMaterial(){const t=new an,e=N9[this.theme];return t.onBeforeCompile=i=>{Object.assign(i.uniforms,{uNoise:dt.noise,uNear:{value:this.nearPic},uTiles:dt.tiles,uSize:dt.mapSize,uMist:dt.mist,uGrid:this.grid}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying float vSlope;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = position; vSlope = sqrt(max(0.,1./(normal.y*normal.y)-1.));`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying float vSlope; uniform sampler2D uNear, uTiles; uniform vec2 uSize; uniform vec3 uMist; uniform float uGrid; ${wn}`).replace("#include <map_fragment>",`
vec2 uv = vWp.xz/uSize; vec4 tile = texture2D(uTiles, uv); if (tile.r < .03) discard;${this.floats?`
if (vWp.y < -.75 && vWp.y < -.8-1.7*(vn(vec3(vWp.xz*.62,8.))*.65+vn(vec3(vWp.xz*2.3,9.))*.35)) discard; // the ragged rock hanging under it`:""}
vec3 near = texture2D(uNear, uv).rgb*2.-1.; float y = vWp.y; vec2 p = vWp.xz;
float n = vn(vec3(p*.7,0.))*.6+vn(vec3(p*1.9,3.))*.4, n3 = vn(vec3(p*.45+40.,5.))*.65+vn(vec3(p*1.3,6.))*.35, f = vn(vec3(p*3.1,1.)), e = f-.5;
vec3 c = mix(mix(${We(e.fresh)},${We(e.dry)},smoothstep(.42,.68,n)),${We(e.deep)},max(smoothstep(.52,.7,n3),tile.g*.55));
float stony = max(smoothstep(.3,.75,tile.b+e*.5), step(.5,y)*smoothstep(.75,1.25,vSlope+e*.4));
c = mix(c,mix(${We(e.rock)},${We(e.ore)},smoothstep(.3,.7,tile.a+e*.7))*(.82+f*.36),stony);
if (y < .6) {
  float land = smoothstep(.1,.2,y); c = mix(c,${We(e.beach)},1.-smoothstep(.15,.25,y+e*.09));
  float road = near.r+(vn(vec3(p*2.3,2.))-.5)*.22, yard = near.g+e*.3, crop = near.b+e*.12;
  c = mix(c,${We(e.yard)},(1.-smoothstep(-.05,.42,yard))*land); c = mix(c,${We(e.field)},(1.-smoothstep(0.,.12,crop))*land);
  c *= 1.-.34*(1.-smoothstep(.02,.16,abs(road+.02))); c = mix(c,mix(${We(e.road)},${We(e.worn)},smoothstep(-.2,-.5,road)),1.-smoothstep(-.13,-.02,road)); // trodden pale in the middle, with a worn edge
  c *= 1.-.28*(1.-smoothstep(0.,.28,abs(yard+.1))); // things sit in a soft shade
  ${this.floats?`float cliff = 1.-smoothstep(.02,.2,y+e*.08), band = vn(vec3(p*1.3,y*4.5))*.6+vn(vec3(p*4.7,y*11.))*.4;
  c = mix(c, mix(${We("#77707f")},${We("#b9b0ab")},smoothstep(.3,.72,band))*(1.-.42*smoothstep(0.,2.2,-y))*(.86+.3*step(-.1,y)), cliff);`:`c = mix(c,${We(e.wet)},1.-smoothstep(.015,.075,y)); if (y < 0.) c = mix(c,${We("#8a9a78")},smoothstep(.1,.9,-y));`}
}
float gr = smoothstep(.0,.12,c.g-c.r*.82), fine = vn(vec3(p*26.,1.)), tuft = vn(vec3(p.x*60.,p.y*19.,2.)), hair = vn(vec3(p.x*150.,p.y*46.,4.));
c *= .9+fine*.2+gr*((tuft-.5)*.34+(hair-.5)*.34);
if (uGrid > .01) { vec2 g = abs(fract(p-.5)-.5)/fwidth(p); c *= 1.-.3*uGrid*(1.-min(min(g.x,g.y)/1.4,1.)); }
diffuseColor.rgb = c;`).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
gl_FragColor.rgb = mix(uMist,gl_FragColor.rgb,smoothstep(.05,.8,tile.r));`)},t}swell(t,e){return 0}distance(t){}water(){const{w:t,h:e}=this.land,i=new qe({transparent:!0,uniforms:{uNoise:dt.noise,uDepth:{value:this.depthPic},uTiles:dt.tiles,uSize:dt.mapSize,uMist:dt.mist,uTime:dt.time,uTop:dt.top,uHor:dt.horizon,uSun:dt.sun,uGlow:dt.glow,uNight:dt.night},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform sampler2D uDepth, uTiles; uniform vec2 uSize; uniform float uTime,uNight; uniform vec3 uTop,uHor,uSun,uGlow,uMist; ${wn}
void main(){ vec2 uv=w.xz/uSize; vec2 s=texture2D(uDepth,uv).rg; float dp=s.r, out1=max(max(-uv.x,uv.x-1.),max(-uv.y,uv.y-1.)); float seen=texture2D(uTiles,uv).r*step(out1,0.);
  float t=uTime*.35; vec2 a=w.xz; float e=.06, fade=1.-smoothstep(.006,.05,fwidth(w.x)+fwidth(w.z));
  #define WV(p) (vn(vec3((p)*1.7+vec2(t*.6,t*.4),t*.6))*.6+vn(vec3((p)*4.3-vec2(t,t*.3),t))*.3+vn(vec3((p)*10.,t*1.6))*.12)
  float h0=WV(a); vec3 n=normalize(vec3((h0-WV(a+vec2(e,0.)))*mix(1.,3.2,fade),.42,(h0-WV(a+vec2(0.,e)))*mix(1.,3.2,fade)));
  vec3 v=normalize(cameraPosition-w); float fr=.03+.75*pow(1.-max(dot(n,v),0.),4.2);
  vec3 lit=mix(vec3(1.),vec3(.12,.17,.3),uNight)*mix(vec3(1.),uGlow,.35);
  vec3 c=mix(vec3(.22,.62,.58),vec3(.035,.25,.36),smoothstep(.02,.62,dp)); c=mix(c,vec3(.018,.15,.26),smoothstep(.55,1.,dp)); c*=lit*(.82+h0*.36);
  c=mix(c,mix(uHor,uTop,.45),fr*.8);
  c+=uGlow*pow(max(dot(reflect(-v,n),uSun),0.),180.)*1.6*(1.-uNight*.7);
  // Foam creeping up the beach.
  float ed=(.5-s.g)/1.2; float wave=sin(uTime*.7+vn(vec3(a*.5,1.))*5.)*.018; float lace=vn(vec3(a*9.,uTime*.3))*.6+vn(vec3(a*23.,uTime*.5))*.4; float f=smoothstep(.034,.0,abs(ed+.03+wave))*smoothstep(.3,.62,lace)*.9; float f2=smoothstep(.022,.0,abs(ed+.15+wave*2.))*smoothstep(.46,.7,lace)*.55; float foam=clamp(f+f2,0.,1.);
  c=mix(c,vec3(.97,.98,.94)*lit,foam*.85); float al=mix(smoothstep(.0,.16,dp)*.55+.36,1.,smoothstep(.1,.5,dp)); al=max(al,foam*.9);
  gl_FragColor=vec4(c,al);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // Unexplored: mist, slowly turning over.
  float m=vn(vec3(a*.22+uTime*.02,uTime*.03))*.6+vn(vec3(a*.6-uTime*.03,2.))*.4; vec3 mist=mix(uMist,uMist*1.9+.03,m*.55);
  float k=smoothstep(.05,.8,seen); gl_FragColor=vec4(mix(mist,gl_FragColor.rgb,k),mix(1.,gl_FragColor.a,k));
}`}),n=160,s=new Se(new li(t+n*2,e+n*2).rotateX(-Math.PI/2).translate(t/2,0,e/2),i);return s.renderOrder=1,s}veil(){const{w:t,h:e}=this.land,i=new qe({transparent:!0,depthWrite:!1,uniforms:{uNoise:dt.noise,uTiles:dt.tiles,uSize:dt.mapSize,uMist:dt.mist,uTime:dt.time,uNight:dt.night},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform sampler2D uTiles; uniform vec2 uSize; uniform float uTime,uNight; uniform vec3 uMist; ${wn}
void main(){ vec2 uv=w.xz/uSize, a=w.xz; float out1=max(max(-uv.x,uv.x-1.),max(-uv.y,uv.y-1.)), k=smoothstep(.05,.8,texture2D(uTiles,uv).r*step(out1,0.));
  float wisp=vn(vec3(a*.16+vec2(uTime*.05,uTime*.02),uTime*.02))*.55+vn(vec3(a*vec2(.5,.36)+vec2(uTime*.09,0.),3.))*.3+vn(vec3(a*1.4+uTime*.05,5.))*.15; wisp=smoothstep(.56,.86,wisp)*.5;
  float m=vn(vec3(a*.22+uTime*.02,uTime*.03))*.6+vn(vec3(a*.6-uTime*.03,2.))*.4; vec3 mist=mix(uMist,uMist*1.9+.03,m*.55);
  gl_FragColor=vec4(mix(mist,mix(vec3(1.),vec3(.34,.42,.62),uNight),k),mix(1.,wisp,k));
}`}),n=160,s=new Se(new li(t+n*2,e+n*2).rotateX(-Math.PI/2).translate(t/2,0,e/2),i);return s.renderOrder=1,s}cloudFloor(){const{w:t,h:e}=this.land,i=new qe({uniforms:{uNoise:dt.noise,uDepth:{value:this.depthPic},uSize:dt.mapSize,uTime:dt.time,uTop:dt.top,uHor:dt.horizon,uSun:dt.sun,uGlow:dt.glow,uNight:dt.night},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform sampler2D uDepth; uniform vec2 uSize; uniform float uTime,uNight; uniform vec3 uTop,uHor,uSun,uGlow; ${wn}
float puff(vec2 p){ float t=uTime*.03; return vn(vec3(p*.13+t,t))*.5+vn(vec3(p*.37-t*.7,t*1.7+4.))*.28+vn(vec3(p*.95+t,t*2.+7.))*.15+vn(vec3(p*2.6,t*3.+2.))*.07; }
float roof(vec2 q){ return (1.-texture2D(uDepth,q).r)*step(max(abs(q.x-.5),abs(q.y-.5)),.5); } // land overhead
void main(){ vec2 a=w.xz; float n=puff(a), lift=n-puff(a+normalize(uSun.xz+vec2(.001))*.9);
  float thick=smoothstep(.4,.62,n); vec2 up=(a+uSun.xz/max(uSun.y,.35)*${(-Ch).toFixed(1)})/uSize; float shade=0.; for(int i=0;i<9;i++){ float q=float(i); shade+=roof(up+vec2(cos(q*2.4),sin(q*2.4))*sqrt(q)*.42/uSize); } shade=smoothstep(.1,.95,shade/9.);
  vec3 light=mix(vec3(1.),uGlow,.45), white=mix(vec3(1.5,1.5,1.52)*light,vec3(.15,.2,.36),uNight), low=mix(uTop,uHor,.22)*mix(1.,.8,uNight);
  vec3 c=mix(low,white*(.86+clamp(lift*4.6,-.3,.3)),thick*.94); c*=1.-.34*shade*(1.-.6*uNight);
  c=mix(c,uHor,smoothstep(160.,520.,distance(cameraPosition,w))*.6);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}),n=220;return new Se(new li(t+n*2,e+n*2).rotateX(-Math.PI/2).translate(t/2,Ch,e/2),i)}dispose(){var t,e;(t=this.clouds)==null||t.geometry.dispose(),(e=this.clouds)==null||e.material.dispose();for(const{mesh:i}of this.pieces.values())i==null||i.geometry.dispose();this.sea.traverse(i=>{var n,s;(n=i.geometry)==null||n.dispose(),(s=i.material)==null||s.dispose()}),this.material.dispose();for(const i of[this.nearPic,this.depthPic,this.tilePic])i.dispose()}}class Lh{constructor(t,e,i){L(this,"mesh");L(this,"pos",new Float32Array(3*6e3));L(this,"col",new Float32Array(4*6e3));L(this,"n",0);L(this,"colours",new Map);this.height=t,this.lift=e,this.mesh=new Se(new ce,new go({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!i,side:ze,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i?6:3,this.attach()}attach(){const t=this.mesh.geometry;t.dispose(),t.setAttribute("position",new me(this.pos,3).setUsage(sn)),t.setAttribute("color",new me(this.col,4).setUsage(sn))}begin(){return this.n=0,this}end(){const t=this.mesh.geometry;if(t.setDrawRange(0,this.n),this.mesh.visible=this.n>0,!!this.n)for(const[e,i]of[["position",3],["color",4]]){const n=t.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,this.n*i),n.needsUpdate=!0}}point(t,e,i,n,s){const r=this.n*3,o=this.n*4;this.n++,this.pos[r]=t,this.pos[r+1]=i,this.pos[r+2]=e,this.col[o]=n[0],this.col[o+1]=n[1],this.col[o+2]=n[2],this.col[o+3]=s}four(t,e,i,n,s,r){if((this.n+6)*3>this.pos.length){const u=new Float32Array(this.pos.length*2),d=new Float32Array(this.col.length*2);u.set(this.pos),d.set(this.col),this.pos=u,this.col=d;const p=this.mesh.geometry;this.mesh.geometry=new ce,p.dispose(),this.attach()}let o=this.colours.get(s);o||this.colours.set(s,o=[16,8,0].map(u=>((s>>u&255)/255)**2.2));const l=this.height(t[0],t[1])+this.lift,h=this.height(e[0],e[1])+this.lift,c=this.height(i[0],i[1])+this.lift,f=this.height(n[0],n[1])+this.lift;this.point(t[0],t[1],l,o,r),this.point(e[0],e[1],h,o,r),this.point(i[0],i[1],c,o,r),this.point(t[0],t[1],l,o,r),this.point(i[0],i[1],c,o,r),this.point(n[0],n[1],f,o,r)}square(t,e,i,n,s,r,o){for(let l=0;l<n;l++)for(let h=0;h<i;h++){const c=t+h+(h?0:s),f=t+h+1-(h===i-1?s:0),u=e+l+(l?0:s),d=e+l+1-(l===n-1?s:0);this.four([c,u],[f,u],[f,d],[c,d],r,o)}}frame(t,e,i,n,s,r,o,l){const h=t+s,c=t+i-s,f=e+s,u=e+n-s,d=r;for(let p=0;p<i;p++){const v=Math.max(h,t+p),g=Math.min(c,t+p+1);this.four([v,f],[g,f],[g,f+d],[v,f+d],o,l),this.four([v,u-d],[g,u-d],[g,u],[v,u],o,l)}for(let p=0;p<n;p++){const v=Math.max(f+d,e+p),g=Math.min(u-d,e+p+1);this.four([h,v],[h+d,v],[h+d,g],[h,g],o,l),this.four([c-d,v],[c,v],[c,g],[c-d,g],o,l)}}ring(t,e,i,n,s,r,o=72){for(let l=0;l<o;l++){const h=l/o*Math.PI*2,c=(l+1)/o*Math.PI*2,f=i-n/2,u=i+n/2;this.four([t+Math.cos(h)*f,e+Math.sin(h)*f],[t+Math.cos(c)*f,e+Math.sin(c)*f],[t+Math.cos(c)*u,e+Math.sin(c)*u],[t+Math.cos(h)*u,e+Math.sin(h)*u],s,r)}}disc(t,e,i,n,s){const r=Math.max(1,Math.min(9,Math.round(i))),o=48;for(let l=0;l<r;l++)this.ring(t,e,i*(l+.5)/r,i/r,n,s,o)}line(t,e,i,n,s,r,o){const l=Math.hypot(i-t,n-e)||1,h=-(n-e)/l*s/2,c=(i-t)/l*s/2;this.four([t+h,e+c],[i+h,n+c],[i-h,n-c],[t-h,e-c],r,o)}}const qn=16,O9=46,k9=["farm","fibreFarm","herbGarden","plantation1","plantation2","dyeFarm"];class B9{constructor(t,e,i){L(this,"group",new ri);L(this,"trees");L(this,"crops",new Map);L(this,"patches",new Map);L(this,"low",new ri);L(this,"geo",{grass:Is.grass(),bush:Is.bush()});L(this,"spot",new $e);L(this,"stumps",null);L(this,"world","");this.mat=e,this.land=i,this.trees=new _i(t,1200,{fade:dt.trees}),this.group.add(this.trees.mesh,this.low)}distance(t){this.low.visible=t<O9}sync(t){this.world=t.s.themeId;const{w:e,h:i,terrain:n}=t.s,s=this.land,r=[],o=new Uint8Array(e*i);for(const c of t.s.buildings){const f=Ee[c.type];for(let u=0;u<f.h;u++)for(let d=0;d<f.w;d++)o[(c.y+u)*e+c.x+d]=1}for(const c of k9){const f=[];for(const u of t.s.buildings)if(u.type===c&&u.owner===se)for(const d of t.fieldsOf(u.id))o[d]||(o[d]=2,f.push(d),r.push({x:d%e,y:Math.floor(d/e),size:1}));this.crop(c,f,e)}const l=this.trees.begin(),h=[];for(let c=0;c<n.length;c++){const f=n[c];if(f==="sea"||f==="grass"||o[c])continue;const u=c%e,d=Math.floor(c/e);if(!t.isSeen(u,d))continue;const p=Xt(u,d,1),v=Xt(u,d,2),g=Xt(u,d,3),m=u+.22+p*.56,y=d+.22+v*.56,T=Math.floor(Xt(u,d,4)*3),x=Math.round(224+Xt(u,d,5)*31)*65793;if(f==="forest"){const M=md(t,c),S=gd[M];if(M<4&&h.push([m,y,p*6]),!M)continue;const _=Qs(u*.3+7,d*.3+3)>.55;if(l.add(`tree${3+T}`,m,s.at(m,y)-.02,y,{scale:(.95+g*.42)*S,tint:_?14212303:x,flip:p>.5}),g>.68){const w=u+.2+v*.6,D=d+.2+p*.6;l.add(`tree${3+(T+1)%3}`,w,s.at(w,D)-.02,D,{scale:(.75+p*.3)*S,tint:x,flip:v>.5})}}else f==="coast"?g<.22&&s.at(m,y)>.12&&l.add(`tree${T}`,m,s.at(m,y)-.02,y,{scale:1+v*.35,tint:x,flip:p>.5}):g<(f==="ore"?.75:.36)&&l.add(`${f}${T}`,m,s.at(m,y)-.05,y,{scale:.5+v*.4,tint:x,flip:p>.5})}return l.end(),this.cut(h),this.undergrowth(t,o),r}cut(t){let e=this.stumps;!e&&!t.length||((!e||e.instanceMatrix.count<t.length)&&(e&&(this.group.remove(e),e.dispose()),e=this.stumps=new i0((e==null?void 0:e.geometry)??new sa(.05,.065,.07,9).translate(0,.035,0),(e==null?void 0:e.material)??[new an({color:8017974}),new an({color:14267004}),new an({color:8017974})],Math.max(32,t.length*2)),e.frustumCulled=!1,e.receiveShadow=!0,this.group.add(e)),t.forEach(([i,n,s],r)=>this.put(e,r,i,n,s,1)),e.count=t.length,e.visible=!!t.length,e.instanceMatrix.needsUpdate=!0)}crop(t,e,i){let n=this.crops.get(t);if(!(!n&&!e.length)){if(!n||n.instanceMatrix.count<e.length){const s=(n==null?void 0:n.geometry)??Is[t](this.world);n&&(this.group.remove(n),n.dispose()),n=new i0(s,this.mat,e.length*2),n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!0,this.crops.set(t,n),this.group.add(n)}e.forEach((s,r)=>{const o=s%i+.5,l=Math.floor(s/i)+.5;this.put(n,r,o,l,Math.floor(Xt(o,l,6)*4)*Math.PI/2,1)}),n.count=e.length,n.visible=!!e.length,n.instanceMatrix.needsUpdate=!0}}put(t,e,i,n,s,r){const o=this.spot;o.position.set(i,this.land.at(i,n)-.005,n),o.rotation.set(0,s,0),o.scale.setScalar(r),o.updateMatrix(),t.setMatrixAt(e,o.matrix)}undergrowth(t,e){const{w:i,h:n,terrain:s}=t.s;for(let r=0;r*qn<n;r++)for(let o=0;o*qn<i;o++){const l=r*100+o,h=[];let c=0;for(let g=r*qn;g<Math.min(n,(r+1)*qn);g++)for(let m=o*qn;m<Math.min(i,(o+1)*qn);m++){const y=g*i+m;(s[y]==="grass"||s[y]==="forest")&&!e[y]&&t.isSeen(m,g)&&(h.push(y),c=Math.imul(c,31)+y|0)}const f=`${h.length}:${c}`,u=this.patches.get(l);if((u==null?void 0:u.key)===f)continue;if(u)for(const g of u.meshes)this.low.remove(g),g.dispose();const d=[],p=[];for(const g of h){const m=g%i,y=Math.floor(g/i),T=Qs(m*.9,y*.9)>.42?4:1;for(let x=0;x<T;x++)d.push([m+Xt(m,y,10+x),y+Xt(m,y,20+x),Xt(m,y,30+x)*6,.7+Xt(m,y,40+x)*.8]);Xt(m,y,50)<.16&&p.push([m+.2+Xt(m,y,51)*.6,y+.2+Xt(m,y,52)*.6,Xt(m,y,53)*6,.5+Xt(m,y,54)*.5])}const v=[["grass",d],["bush",p]].filter(([,g])=>g.length).map(([g,m])=>{const y=new i0(this.geo[g],this.mat,m.length);return m.forEach(([T,x,M,S],_)=>this.put(y,_,T,x,M,S)),y.castShadow=g==="bush",y.receiveShadow=!0,y.computeBoundingSphere(),this.low.add(y),y});this.patches.set(l,{key:f,meshes:v})}}dispose(){if(this.trees.dispose(),this.stumps){this.stumps.geometry.dispose();for(const t of this.stumps.material)t.dispose();this.stumps.dispose()}for(const t of this.crops.values())t.geometry.dispose(),t.dispose();for(const t of this.patches.values())for(const e of t.meshes)e.dispose();this.geo.grass.dispose(),this.geo.bush.dispose()}}const $n=64,xn=76,b0=16,bi=1024,Ms=600;class z9{constructor(){L(this,"mesh");L(this,"canvas",document.createElement("canvas"));L(this,"ctx");L(this,"pic");L(this,"cells",new Map);L(this,"at",new Float32Array(Ms*4));L(this,"box",new Float32Array(Ms*4));L(this,"cell",new Float32Array(Ms*2));L(this,"screen",{value:new Rt(1,1)});L(this,"shown",[]);this.canvas.width=this.canvas.height=bi,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!0}),this.pic=new Rn(this.canvas),this.pic.colorSpace=ki,this.pic.premultiplyAlpha=!0;const t=new li(1,1),e=new Cn;e.index=t.index,e.setAttribute("position",t.attributes.position),e.setAttribute("uv",t.attributes.uv),e.setAttribute("aAt",new oi(this.at,4).setUsage(sn)),e.setAttribute("aBox",new oi(this.box,4).setUsage(sn)),e.setAttribute("aCell",new oi(this.cell,2).setUsage(sn)),e.instanceCount=0,this.mesh=new Se(e,new qe({transparent:!0,depthTest:!1,depthWrite:!1,blending:Qr,blendSrc:jr,blendDst:ea,uniforms:{map:{value:this.pic},uScreen:this.screen},vertexShader:`attribute vec4 aAt, aBox; attribute vec2 aCell; varying vec2 u; varying float al; uniform vec2 uScreen;
void main(){ u=vec2(aCell.x+uv.x*${($n/bi).toFixed(6)},1.-aCell.y-(1.-uv.y)*${(xn/bi).toFixed(6)}); al=aAt.w; vec4 p=projectionMatrix*viewMatrix*vec4(aAt.xyz,1.); p.xy+=(vec2(position.x*aBox.x,(position.y+.5)*aBox.y)+aBox.zw)*2./uScreen*p.w; gl_Position=p; }`,fragmentShader:"uniform sampler2D map; varying vec2 u; varying float al; void main(){ gl_FragColor=texture2D(map,u)*al; }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}cellOf(t){let e=this.cells.get(t.key);if(e!==void 0)return e;this.cells.size>=b0*Math.floor(bi/xn)&&(this.cells.clear(),this.ctx.clearRect(0,0,bi,bi)),e=this.cells.size,this.cells.set(t.key,e);const i=this.ctx;return i.save(),i.translate(e%b0*$n,Math.floor(e/b0)*xn),i.beginPath(),i.rect(0,0,$n,xn),i.clip(),t.paint(i),i.restore(),this.pic.needsUpdate=!0,e}repaint(){this.cells.clear(),this.ctx.clearRect(0,0,bi,bi)}show(t,e,i){this.shown=t.slice(0,Ms),this.screen.value.set(e,i),this.shown.forEach((s,r)=>{const o=this.cellOf(s);this.at.set([s.x,s.h,s.y,s.alpha],r*4),this.box.set([$n*s.size,xn*s.size,s.dx,s.dy],r*4),this.cell[r*2]=o%b0*$n/bi,this.cell[r*2+1]=Math.floor(o/b0)*xn/bi});const n=this.mesh.geometry;n.instanceCount=this.shown.length,this.mesh.visible=this.shown.length>0;for(const s of["aAt","aBox","aCell"])n.attributes[s].needsUpdate=!0}under(t,e,i){for(let n=this.shown.length-1;n>=0;n--){if(this.shown[n].id<0)continue;const s=this.shown[n],r=i(s.x,s.h,s.y),o=r.x+s.dx,l=r.y-s.dy;if(Math.abs(t-o)<$n*s.size/2&&e<l&&e>l-xn*s.size)return s.id}return null}}const De=32*Math.SQRT2,Dh=99,Ss=Array.from({length:15},(a,t)=>[Math.cos(t/14*Math.PI*2),Math.sin(t/14*Math.PI*2)]);class G9{constructor(t){L(this,"mesh");L(this,"yaw",Math.PI/4);L(this,"thick",9);L(this,"room",6e3);L(this,"at",new Float32Array(this.room*3));L(this,"off",new Float32Array(this.room*3));L(this,"col",new Float32Array(this.room*4));L(this,"n",0);L(this,"foot",null);L(this,"fill",[1,1,1,1]);L(this,"pen",[1,1,1,1]);L(this,"width",1);L(this,"iso",(t,e)=>{const i=Math.cos(this.yaw),n=Math.sin(this.yaw);return{x:(t*i-e*n)*De,y:(t*n+e*i)*De/2}});L(this,"tile",(t,e)=>{const i=Math.cos(this.yaw),n=Math.sin(this.yaw),s=t/De,r=e*2/De;return{x:s*i+r*n,y:-s*n+r*i}});this.height=t,this.mesh=new Se(new ce,new qe({transparent:!0,depthWrite:!1,side:ze,vertexShader:`attribute vec3 aOff; attribute vec4 aCol; varying vec4 c;
void main(){ c=aCol; vec4 foot=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*(foot+vec4(aOff.xy,0.,0.));
if (aOff.z>50.) gl_Position.z=-.98*gl_Position.w;
else { vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; vec4 d=projectionMatrix*vec4(foot.xy,foot.z+up.z*max(aOff.y,0.)/max(up.y,.25)+max(-aOff.y,0.)*up.y/max(up.z,.2)+.05+aOff.z,1.); gl_Position.z=d.z/d.w*gl_Position.w; } }`,fragmentShader:"varying vec4 c; void main(){ gl_FragColor=c; }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.attach()}attach(){const t=this.mesh.geometry;for(const[e,i,n]of[["position",this.at,3],["aOff",this.off,3],["aCol",this.col,4]])t.setAttribute(e,new me(i,n).setUsage(sn))}begin(){return this.n=0,this.foot=null,this}end(){const t=this.mesh.geometry;if(t.setDrawRange(0,this.n),this.mesh.visible=this.n>0,!!this.n)for(const[e,i]of[["position",3],["aOff",3],["aCol",4]]){const n=t.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,this.n*i),n.needsUpdate=!0}}upright(t,e,i,n={}){const s=this.tile(t,e),r=this.foot;this.foot={px:t,py:e,x:s.x,y:s.y,h:this.height(s.x,s.y),scale:n.scale??1,near:n.near==="over"?Dh:n.near??0},i(),this.foot=r}put(t,e,i){if(this.n>=this.room){this.room*=2;const o=(h,c)=>{const f=new Float32Array(this.room*c);return f.set(h),f};this.at=o(this.at,3),this.off=o(this.off,3),this.col=o(this.col,4);const l=this.mesh.geometry;this.mesh.geometry=new ce,l.dispose(),this.attach()}const n=this.n++*3,s=n/3*4,r=this.foot;if(r)this.at[n]=r.x,this.at[n+1]=r.h,this.at[n+2]=r.y,this.off[n]=(t-r.px)/De*r.scale,this.off[n+1]=(r.py-e)/De*r.scale,this.off[n+2]=r.near;else{const o=this.tile(t,e);this.at[n]=o.x,this.at[n+1]=0,this.at[n+2]=o.y,this.off[n]=this.off[n+1]=0,this.off[n+2]=Dh}this.col[s]=i[0],this.col[s+1]=i[1],this.col[s+2]=i[2],this.col[s+3]=i[3]}tri(t,e,i,n,s,r,o){o[3]<=.004||(this.put(t,e,o),this.put(i,n,o),this.put(s,r,o))}fillStyle(t,e=1){this.fill=[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255,e]}lineStyle(t,e,i=1){this.width=Math.min(t,this.thick),this.pen=[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255,i]}fillPoints(t){for(let e=2;e<t.length;e++)this.tri(t[0].x,t[0].y,t[e-1].x,t[e-1].y,t[e].x,t[e].y,this.fill)}fillRect(t,e,i,n){this.tri(t,e,t+i,e,t+i,e+n,this.fill),this.tri(t,e,t+i,e+n,t,e+n,this.fill)}fillEllipse(t,e,i,n){for(let s=0;s<14;s++){const r=Ss[s],o=Ss[s+1];this.tri(t,e,t+r[0]*i/2,e+r[1]*n/2,t+o[0]*i/2,e+o[1]*n/2,this.fill)}}strokeEllipse(t,e,i,n){for(let s=0;s<14;s++){const r=Ss[s],o=Ss[s+1];this.lineBetween(t+r[0]*i/2,e+r[1]*n/2,t+o[0]*i/2,e+o[1]*n/2)}}strokeCircle(t,e,i){this.strokeEllipse(t,e,i*2,i*2)}lineBetween(t,e,i,n){const s=Math.hypot(i-t,n-e)||1,r=-(n-e)/s*this.width/2,o=(i-t)/s*this.width/2;this.tri(t+r,e+o,i+r,n+o,i-r,n-o,this.pen),this.tri(t+r,e+o,i-r,n-o,t-r,e-o,this.pen)}}const H9={smoke:0,flame:1,glow:2},V9=`if (k.x>.5) { float t=uTime, a1=vn(vec3(u.x*1.9+k.y*9.,u.y*1.7-t*1.6,k.y*17.+t*.4)), a2=vn(vec3(u.x*5.2+k.y*5.,u.y*3.9-t*3.,k.y*3.+t*.5)), a3=vn(vec3(u.x*11.+k.y*7.,u.y*7.5-t*4.6,k.y*5.)), n=a1*.46+a2*.34+a3*.2;
 float w=u.x+(a1-.5)*1.5*u.y, heat=(1.-abs(w)*(1.15+u.y*2.1))*(1.-u.y*.8)+(n-.5)*1.7-u.y*.3; float a=smoothstep(.08,.6,heat)*smoothstep(0.,.14,u.y)*smoothstep(0.,.2,1.-abs(u.x))*smoothstep(1.,.75,u.y)*c.a;
 vec3 h=mix(vec3(.5,.07,.01),vec3(.98,.33,.04),smoothstep(.08,.5,heat)); h=mix(h,vec3(1.,.66,.2),smoothstep(.42,.85,heat)); h=mix(h,vec3(1.,.92,.68),smoothstep(.8,1.25,heat)); gl_FragColor=vec4(h*a,a*.5); return; }`;class W9{constructor(t=!1){L(this,"mesh");L(this,"room",256);L(this,"n",0);L(this,"at");L(this,"col");L(this,"more");this.mesh=new Se(new Cn,new qe({transparent:!0,depthWrite:!1,blending:Qr,blendSrc:jr,blendDst:ea,uniforms:{uTime:dt.time,uNoise:dt.noise},vertexShader:`attribute vec4 aAt, aCol, aMore; varying vec2 u; varying vec4 c; varying vec2 k; // aAt: spot and width. aMore: kind, seed, tiles towards the viewer, height
void main(){ u=vec2(uv.x*2.-1.,uv.y); c=aCol; k=aMore.xy; vec4 foot=viewMatrix*vec4(aAt.xyz,1.); float y=aMore.x>.5&&aMore.x<1.5 ? uv.y : uv.y-.5;
vec2 off=vec2(position.x*aAt.w,y*aMore.w); gl_Position=projectionMatrix*(foot+vec4(off,0.,0.));
vec4 d=projectionMatrix*vec4(foot.xy,foot.z+aMore.z,1.); gl_Position.z=d.z/d.w*gl_Position.w; }`,fragmentShader:`uniform float uTime; varying vec2 u; varying vec4 c; varying vec2 k; ${wn}
void main(){
if (k.x>1.5) { float d=max(0.,1.-length(vec2(u.x,u.y*2.-1.))); gl_FragColor=vec4(c.rgb*d*d*(.4+d)*c.a,0.); return; }
${t?V9:""}
if (k.x>.5) { float n=vn(vec3(u.x*2.6+k.y*9.,u.y*2.6-uTime*2.4,k.y*17.+uTime*.6))*.6+vn(vec3(u.x*6.+k.y*5.,u.y*6.-uTime*4.2,k.y*3.))*.4;
 float w=u.x+(n-.5)*.9*u.y; float v=(1.-w*w*(1.2+u.y*2.2))*.95-u.y*1.25+n*1.75-.78; v*=smoothstep(0.,.16,u.y+.05*n-abs(u.x)*.12)*smoothstep(0.,.22,1.-abs(u.x)); float a=smoothstep(0.02,.2,v)*c.a;
 vec3 h=mix(vec3(.82,.16,.03),vec3(1.,.47,.07),smoothstep(.1,.42,v)); h=mix(h,vec3(1.,.83,.32),smoothstep(.4,.8,v)); h=mix(h,vec3(1.,.97,.8),smoothstep(.85,1.3,v)); gl_FragColor=vec4(h*a,a*.8); return; }
vec2 p=vec2(u.x,u.y*2.-1.); float n=vn(vec3(p*1.7+k.y*11.,uTime*.22+k.y*7.))*.6+vn(vec3(p*4.3+k.y*5.,uTime*.35))*.4; float a=smoothstep(.12,.85,(1.-length(p))*1.15+(n-.5)*.75)*c.a;
gl_FragColor=vec4(c.rgb*(.8+.4*n+p.y*.12)*a,a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.attach()}attach(){const t=new li(1,1),e=new Cn,i=[this.at,this.col,this.more],n=this.mesh.geometry;e.index=t.index,e.setAttribute("position",t.attributes.position),e.setAttribute("uv",t.attributes.uv),[this.at,this.col,this.more]=["aAt","aCol","aMore"].map((s,r)=>{const o=new Float32Array(this.room*4);return i[r]&&o.set(i[r]),e.setAttribute(s,new oi(o,4).setUsage(sn)),o}),e.instanceCount=0,this.mesh.geometry=e,n==null||n.dispose()}begin(){return this.n=0,this}add(t,e,i,n,s,r,o,l,h=0,c=0){if(l<=.01)return;this.n>=this.room&&(this.room*=2,this.attach());const f=this.n++*4;this.at.set([e,i,n,s],f),this.col.set([(o>>16&255)/255,(o>>8&255)/255,(o&255)/255,l],f),this.more.set([H9[t],h,c,r],f)}end(){const t=this.mesh.geometry;if(t.instanceCount=this.n,this.mesh.visible=this.n>0,this.n)for(const e of["aAt","aCol","aMore"]){const i=t.attributes[e];i.clearUpdateRanges(),i.addUpdateRange(0,this.n*4),i.needsUpdate=!0}}}const Fs=.72,X9=["hoe","axe","pick","hammer","basket","can","rod","sack","tongs"],q9=["anvil","loom","planks"],$9=["ruins","hermit","crop","wreck","spring","hideout","dig"];class Y9{constructor(t,e,i=null){L(this,"group",new ri);L(this,"puffs");L(this,"air");L(this,"fights",new Yd);L(this,"props");L(this,"course",null);L(this,"warAt",0);this.theme=t,this.actors=i,this.air=new G9(e),this.puffs=new W9(!!i),this.props=new _i(K9(t),64),this.group.add(this.puffs.mesh,this.air.mesh,this.props.mesh)}clear(){var t,e;this.fights.clear(),(t=this.actors)==null||t.war.clear(),(e=this.actors)==null||e.rescue.clear(),this.course=null}tool(t,e,i,n,s,r,o,l,h){const c=s?-1:1,f=Fs/De;this.props.add(`tool:${t}`,e,i,n,{flip:s,scale:Fs,angle:r*c*Math.PI/180,dx:c*6*f,dy:(o+l)*f,near:h?-.03:.03})}begin(t,e){this.air.yaw=t,this.air.thick=2.8*e*De,this.air.begin(),this.puffs.begin(),this.props.begin()}end(){this.air.end(),this.puffs.end(),this.props.end()}draw(t,e,i,n){const{air:s}=this,{world:r}=t;if(!t.flat)for(const o of n.props(r))t.off(o.x,o.y)||(this.actors?o.kind==="planks"&&this.actors.prop(o.kind,o.x,t.height(o.x,o.y),o.y,.3):this.props.add(`door:${o.kind}`,o.x,t.height(o.x,o.y),o.y,{scale:.8}));if(this.actors?this.strokes(t,n):n.draw(s,t.t*1e3,this.theme,s.iso,(o,l,h)=>s.upright(o,l,h,{scale:Fs,near:.06}),o=>{const l=s.tile(o.x,o.y);return!t.off(l.x,l.y)}),this.actors){for(const o of i.people())if(o.still&&o.badge==="pestControl"&&!o.party&&!t.off(o.x,o.y))for(let l=0;l<5;l++){const h=(t.t*.22+l/5)%1,c=.07+h*.2;this.puffs.add("smoke",o.x+o.dx*.02+Math.sin(l*2.1+t.t)*.03,t.height(o.x,o.y)+.05+h*.4,o.y+h*.05,c,c,12172200,.4*Math.min(1,h*6)*(1-h),l*1.7+o.key,.05)}}else i.drawWork(s,r,t.t*1e3,s.iso,(o,l,h)=>{const c=s.tile(o,l);t.off(c.x,c.y)||s.upright(o,l,h,{near:1.6})});this.actors&&this.actors.war.draw({world:r,t:t.play,play:Math.max(0,Math.min(1,t.play-this.warAt)),height:t.height,off:t.off,owner:t.owner,gun:(...o)=>this.gun(...o)}),this.warAt=t.play,this.fights.draw({ashore:!!this.actors,small:this.actors?Math.max(.24,Math.min(1,t.dist/10)):1,g:s,world:r,t:t.play,iso:s.iso,stood:(o,l)=>({x:o,y:l,s:1}),upright:(o,l,h)=>s.upright(o,l,h,{near:"over"}),left:(o,l)=>tn(o,l,t.yaw).left,color:o=>t.owner(o),heading:o=>{const l=t.heading(o);return Math.atan2(l.y,l.x)},...this.actors?{shot:()=>{}}:{},figure:o=>{if(t.off(o.x,o.y)||this.actors)return;const l=.9*(o.size??1),h={flip:o.flip,scale:l,fade:o.alpha??1,angle:(o.angle??0)*Math.PI/180,dy:(o.lift??0)*l/De,near:o.deck?.7:0};for(const[c,f]of[[o.frame,void 0],[`${o.frame}_flag`,t.owner(o.owner)]])e.add(c,o.x,t.height(o.x,o.y),o.y,{...h,tint:f,near:h.near+(f===void 0?0:.2)})}})}strokes(t,e){for(const i of e.strokes()){if(i.job!=="fish"&&i.job!=="boat"||t.off(i.x,i.y))continue;const n=i.job==="boat"?Math.cos(i.ang):i.fx-i.x,s=i.job==="boat"?Math.sin(i.ang):i.fy-i.y,r=Math.hypot(n,s)||1,o=(t.t*.6+i.seed)%1,l=.86,h=this.air.iso(i.x+n/r*l,i.y+s/r*l);this.air.upright(h.x,h.y,()=>{this.air.lineStyle(.6,16777215,.4*(1-o)),this.air.strokeEllipse(h.x,h.y,1+o*6,.5+o*3)})}}gun(t,e,i,n,s,r,o,l=1.3){r<.09&&this.puffs.add("glow",t,e,i,o*1.1,o*1.1,16757575,1.1*(1-r/.09),0,.3);const h=r/l;if(h>1)return;const c=l>2;for(let f=0;f<(c?3:1);f++){const u=1-(1-h)**(c?3:1),d=(.1+u*(.5+f*.28))*o,p=o*(.3+(c?u*.75:h));this.puffs.add("smoke",t+n*d,e+h*h*.35*o+f*.02,i+s*d,p,p*.88,c?15987180:14276303,(c?.8:.62)*(1-h)**1.4,t*7+i*3+f*5,.15)}}bar(t,e,i,n,s,r,o=1){const l=this.air.iso(t,e);n*=o,this.air.upright(l.x,l.y,()=>{this.air.fillStyle(0,.5),this.air.fillRect(l.x-n/2-o,l.y-i-o,n+2*o,7*o),this.air.fillStyle(r,1),this.air.fillRect(l.x-n/2,l.y-i,n*Math.max(0,Math.min(1,s)),5*o)},{near:"over"})}flag(t,e,i){const{air:n}=this,s=n.iso(t,e);n.upright(s.x,s.y,()=>{n.lineStyle(3,5125166,1),n.lineBetween(s.x,s.y,s.x,s.y-40),n.fillStyle(i,1),n.fillPoints([{x:s.x,y:s.y-41},{x:s.x+24+Math.sin(dt.time.value*5)*1.5,y:s.y-33},{x:s.x,y:s.y-25}])},{near:"over"})}fire(t,e,i,n,s=1){const r=t.size,o=r/2,l=t.x+o,h=t.y+o,c=.8+.2*Math.sin(i*11+t.id)*Math.sin(i*7.3+t.id*2),f=Math.max(.35,e);if(this.actors){this.blaze(t,l,h,f,i,n,c,s);return}for(let d=0,p=3+r*2;d<p;d++){const v=Xt(t.x,t.y,d+40),g=Xt(t.x,t.y,d+60),m=.62+.45*Xt(t.x,t.y,d+80),y=l+(v-.5)*r*.72,T=h+(g-.5)*r*.72,x=d%3===0?.05:f*(.38+.32*Xt(t.x,t.y,d+20));this.puffs.add("flame",y,t.height+x,T,m*1.15,m*(1.15+.15*Math.sin(i*3+d)),16777215,1,v*5+d,o*1.5)}this.puffs.add("glow",l,t.height+f*.5,h,r*2.6,r*2.6,16742946,(.2+.4*dt.night.value)*c,0,o*1.6);const u=n?4:9;for(let d=0;d<u;d++){const p=(i*.2+d/u)%1,v=.45+p*(.8+r*.45);this.puffs.add("smoke",l+p*p*1.5+(Xt(d,t.x,5)-.5)*r*.4,t.height+f*.8+p*2.9,h-p*.5+(Xt(d,t.y,6)-.5)*r*.4,v,v,2827811,.8*Math.min(1,p*7)*(1-p),d*1.7+t.id,.4)}}blaze(t,e,i,n,s,r,o,l){const h=t.size,c=Math.round(h*(r?6:13)*(.35+.65*l)),f=.45+.55*l;for(let u=0;u<c;u++){const d=Xt(t.x+u,t.y,40),p=Xt(t.x,t.y+u,60),v=Xt(t.x+u,t.y+u,80),g=u%4===0?.06+v*.2:n*(.45+.42*v)*(1-.35*Math.abs(d-.5)),m=(.3+.4*Xt(u,t.x,90))*(.85+.15*Math.sin(s*5+u*2.1))*f;this.puffs.add("flame",e+(d-.5)*h*.56,t.height+g,i+(p-.5)*h*.56,m,m*(1.5+.7*v),16777215,.95,d*7+u*.7,h*.75)}this.puffs.add("glow",e,t.height+n*.5,i,h*2.9,h*2.9,16738842,(.16+.5*dt.night.value)*o*l,0,h*.8);for(let u=0,d=r?0:16;u<d;u++){const p=(s*(.35+.25*Xt(u,3,9))+Xt(u,t.x,7))%1,v=u*2.4;this.puffs.add("glow",e+Math.cos(v)*h*.3+p*p*1.1+Math.sin(s*2+u)*.08,t.height+n*.6+p*2.3,i+Math.sin(v)*h*.3-p*.3,.07,.07,16752704,2.2*(1-p),0,.6)}for(let u=0,d=r?6:15;u<d;u++){const p=(s*.13+u/d)%1,v=.5+p*(1.1+h*.6);this.puffs.add("smoke",e+p*p*2.4+(Xt(u,t.x,5)-.5)*h*.45,t.height+n*.85+p*4.2,i-p*.9+(Xt(u,t.y,6)-.5)*h*.45,v,v*1.05,p<.12?3811872:2038810,.72*Math.min(1,p*6)*(1-p)**.8,u*1.7+t.id,.35)}}steam(t,e,i,n){const s=t.size,r=Math.min(1,n)*Math.max(0,1-n/12);for(let o=0;o<7;o++){const l=(i*.16+o/7)%1,h=.3+l*.9;this.puffs.add("smoke",t.x+s/2+(Xt(o,t.x,5)-.5)*s*.6+l*l,t.height+e*.7+l*1.7,t.y+s/2+(Xt(o,t.y,6)-.5)*s*.6,h,h,o%2?14277078:9276038,.4*r*Math.min(1,l*6)*(1-l),o*1.7+t.id,.3)}}storm(t,e,i,n,s,r){i.disc(t.x,t.y,t.r,2503224,.34),i.ring(t.x,t.y,t.r,.09,15527921,.4,96);const{air:o,puffs:l}=this,h=(u,d)=>{const p=Xt(u,d,1)*Math.PI*2+e*.02,v=Math.sqrt(Xt(u,d,2))*t.r*.95;return{x:t.x+Math.cos(p)*v,y:t.y+Math.sin(p)*v}};for(let u=0,d=Math.round(t.r*(r?1.4:2.4));u<d;u++){const p=h(u,3),v=2.6+Xt(u,4,3)*2.4;n(p.x,p.y)||l.add("smoke",p.x,3.4+Xt(u,5,3),p.y,v*1.3,v*.75,u%3?4674140:6845565,.4*(1-.7*s),u,0)}o.lineStyle(1.1,14083826,.4*(1-.5*s));for(let u=0,d=r?90:200;u<d;u++){const p=e*2.4+Xt(u,7,3),v=h(u+400+Math.floor(p)*13,7),g=p%1;if(n(v.x,v.y))continue;const m=o.iso(v.x,v.y),y=(1-g)*120;o.upright(m.x,m.y,()=>{o.lineBetween(m.x+y*.22,m.y-y,m.x+y*.22+3,m.y-y-15),g>.9&&!r&&o.strokeEllipse(m.x,m.y,(g-.9)*70,(g-.9)*35)})}const c=Math.floor(e/7),f=e-c*7-1;if(f>0&&f<.45){const u=h(c,11),d=o.iso(u.x,u.y),p=1-f/.45;if(n(u.x,u.y))return;o.upright(d.x,d.y,()=>{let v=d.x+14;o.lineStyle(2.6,16054527,p);for(let g=0;g<7;g++){const m=d.x+(Xt(c,g,9)-.5)*30*(1-g/7);o.lineBetween(v,d.y-160+g*160/7,m,d.y-160+(g+1)*160/7),v=m}},{near:"over"}),l.add("glow",u.x,1.5,u.y,7,7,12375295,.4*p,0,3)}}sights(t,e,i){var v,g;const{world:n}=t,s=Zr(n),r=.5+.5*Math.sin(t.t/.35),o=dt.night.value,l=(m,y,T,x)=>i.ring(m,y,T*(1+.08*r),.06,x,.35+.5*r,40),h=(m,y,T,x=1)=>{this.actors?this.actors.sight(m,y,t.height(y,T),T,x):this.props.add(`sight:${m}`,y,t.height(y,T),T,{fade:x,near:.9})},c=(m,y,T)=>this.puffs.add("glow",m,t.height(m,y)+.4,y,2.4,2.4,16747050,T*o,0,1);for(const m of s.finds)!((v=n.s.islands[m.island])!=null&&v.found)||!n.isSeen(m.x,m.y)||n.buildingAt(m.x,m.y)&&m.done||t.off(m.x,m.y)||(m.done||l(m.x+.5,m.y+.5,.88,16769154),h(m.kind,m.x+.5,m.y+.5,m.done?.75:1),this.actors&&m.kind==="hermit"&&this.puffs.add("flame",m.x+.5+.075,t.height(m.x+.5,m.y+.5)+.03,m.y+.5+.46,.17,.24,16777215,1,3,.05),m.kind==="hermit"&&c(m.x+.6,m.y+.6,.45));const f=s.captain.hideout;if(f&&n.isSeen(f.x,f.y)&&(l(f.x+.5,f.y+.5,1.12,15684432),h("hideout",f.x+.5,f.y+.5),c(f.x+.6,f.y+.6,.7),this.actors&&this.puffs.add("flame",f.x+.5+.37,t.height(f.x+.5,f.y+.5)+.05,f.y+.5+.23,.26,.36,16777215,1,5,.05)),s.mystery){const{x:m,y}=s.mystery;l(m+.5,y+.5,.68,10483174),this.puffs.add("glow",m+.5,.08,y+.5,2+r,1.1+r*.5,8384736,.75+r*.6,0,.6)}const u=kh(n);if(u){const m=u.x+.5,y=u.y+.5;l(m,y,.8,12098815),u.kind==="sea"?this.puffs.add("glow",m,.08,y,2+r,1.1+r*.5,12098815,.75+r*.6,0,.6):h("dig",m,y)}if(s.treasure){const m=s.treasure;if(m.clue>=3)h("dig",m.x+.5,m.y+.5);else if(m.clue===2){const y=(m.x*13+m.y*7)%6,T=m.x+Math.cos(y)*4,x=m.y+Math.sin(y)*4;i.disc(T,x,7,16769154,.1),i.ring(T,x,7,.09,16769154,.5+.4*r,80)}}if(s.season.phase!=="on"||this.theme==="sail")return;const d=n.s.buildings.find(m=>m.type==="depot"&&m.owner===se&&n.islandOf(m)===n.s.home);if(!d)return;((g=this.course)==null?void 0:g.world)!==n&&(this.course={world:n,path:Kd(n,d.x,d.y)});const p=this.course.path;if(!(p.length<3)){if(this.theme==="sky"){const m=Zd(p,.85-.7*(s.season.until-n.s.tick)/(_d.season.days*Os));this.props.add("sight:isle",m.x,.6+Math.sin(t.t/.9)*.09,m.y,{scale:1.5});return}Jd(p,t.play).forEach((m,y)=>{const T=tn(Math.cos(m.ang),Math.sin(m.ang),t.yaw),x=`warship${T.back?1:0}`,M=`${x}_row${Math.floor(t.play*10+y*1.7)%6}`;t.off(m.x,m.y)||e.add(e.has(M)?M:x,m.x,.02+Math.sin(t.t/.26+y)*.012,m.y,{flip:T.left,scale:.6})})}}}function K9(a){const t=[...X9.map(f=>[`tool:${f}`,jd(f)]),...q9.map(f=>[`door:${f}`,tu(f,a)]),...$9.map(f=>[`sight:${f}`,Jo(f,a)])];a==="sky"&&t.push(["sight:isle",Jo("isle",a)]),t.sort((f,u)=>u[1].h-f[1].h);const e=document.createElement("canvas"),i=e.getContext("2d",{willReadFrequently:!0}),n={},s=Qd,r=4;let o=0,l=0,h=0;e.width=1024,e.height=1024;for(const[f,u]of t){const d=Math.ceil(u.w*s),p=Math.ceil(u.h*s);o+d>e.width&&(o=0,l+=h+r,h=0),i.save(),i.translate(o,l),i.beginPath(),i.rect(0,0,d,p),i.clip(),i.scale(s,s),u.paint(i),i.restore(),n[f]=[o,l,d,p,u.ox/u.w,u.oy/u.h,u.h/De],o+=d+r,h=Math.max(h,p)}const c=new Rn(e);return c.colorSpace=Le,{map:c,w:e.width,h:e.height,frames:n}}const Za=Math.PI/2,js=1e3;class Z9{constructor(t){L(this,"group",new ri);L(this,"labels",new Map);L(this,"world",null);L(this,"fog",-1);L(this,"yaw",0);this.name=t}clear(){for(const t of this.labels.values())this.drop(t);this.labels.clear()}drop(t){this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.map.dispose(),t.mesh.material.dispose()}update(t,e,i,n,s){var f;t!==this.world&&(this.clear(),this.world=t,this.fog=-1);const r=t.fogVersion!==this.fog,o=Math.round((s-Math.PI/4)/Za),l=(o%4+4)%4;this.fog=t.fogVersion,this.yaw=s;const h=ne(.5/n,.5,1.15);let c=!1;t.s.islands.forEach((u,d)=>{if(!u.found)return;const p=this.name(d);let v=this.labels.get(d);v&&v.name!==p&&(this.drop(v),v=void 0),v||(this.labels.set(d,v=Ih(p,t.s.themeId==="sky")),this.group.add(v.mesh)),r&&(v.places=v.places.map(g=>g!=null&&g.sure?g:void 0)),this.stand(v,l,d,e,i,h,s,t,()=>{if(v.places[l])return!0;if(c)return v.mesh.visible=!1,!1;c=!0;const g=Math.PI/4+l*Za,m=Math.cos(g),y=Math.sin(g),T=(S,_)=>({x:(S*m-_*y)*De,y:(S*y+_*m)*De/2}),x=(S,_)=>{const w=S/De,D=_*2/De;return{x:w*m+D*y,y:-w*y+D*m}},M=eu(t,d,v.w*De*.62,T,x,92);return v.places[l]={...x(M.x,M.y),sure:M.sure},!0})});for(const u of t.s.ports??[]){if(!t.isSeen(u.x,u.y))continue;const d=js+u.id,p=this.name(d);let v=this.labels.get(d);v||(this.labels.set(d,v=Ih(p,t.s.themeId==="sky")),this.group.add(v.mesh)),(f=v.places)[l]??(f[l]={...J9(t,u,Math.PI/4+l*Za,v.w*.4),sure:!0}),this.stand(v,l,d,e,i,h*.7,s,t,()=>!0)}}stand(t,e,i,n,s,r,o,l,h){if(!h())return;t.quarter!==e&&(t.shown-=s*4)<=0&&(t.quarter=e,t.shown=0),t.quarter===e&&(t.shown=Math.min(1,t.shown+s*2.5));const c=t.places[t.quarter];t.mesh.visible=!!c&&t.shown>0,c&&(t.mesh.position.set(c.x,.05,c.y),t.mesh.rotation.y=o,t.mesh.scale.set(t.w*r,1,t.h*r*2),t.mesh.material.opacity=t.shown*((l.s.themeId==="sky"?.8:.5)+.08*Math.sin(n/2.3+i)))}at(t){const e=Math.cos(this.yaw),i=Math.sin(this.yaw);for(const[n,s]of this.labels){if(n>=js)continue;const r=s.mesh,o=t.x-r.position.x,l=t.y-r.position.z;if(r.visible&&Math.abs(o*e-l*i)<r.scale.x/2&&Math.abs(o*i+l*e)<r.scale.z/2)return n}return-1}}function J9(a,t,e,i){let n=null,s=-1;const r=Math.cos(e),o=Math.sin(e);for(const[l,h]of[[0,3.3],[-2,3.3],[2,3.3],[-4,3.3],[4,3.3],[0,-4.4],[-3,-4.4],[3,-4.4]]){const c=t.x+.5+o*h+r*l,f=t.y+.5+r*h-o*l;let u=0;for(let d=-4;d<=4;d++)for(const p of[-.7,.7])a.isSea(Math.floor(c+r*d*i/4+o*p),Math.floor(f-o*d*i/4+r*p))&&u++;u>s&&(s=u,n={x:c,y:f})}return n}const Q9=new li(1,1).rotateX(-Math.PI/2);function Ih(a,t){const e=document.createElement("canvas"),i=e.getContext("2d"),n="italic 52px Georgia, 'Times New Roman', serif",s=1.5,r=7;i.font=n;const o=[...a].reduce((u,d)=>u+i.measureText(d).width+r,24),l=68;e.width=Math.ceil(o*s),e.height=l*s,i.scale(s,s),i.font=n,i.fillStyle="#fff",i.textBaseline="middle",t&&(i.shadowColor="#23406b",i.shadowBlur=9);let h=12;for(const u of a){for(let d=0;d<(t?3:1);d++)i.fillText(u,h,l/2);h+=i.measureText(u).width+r}const c=new Rn(e);c.anisotropy=4;const f=new Se(Q9.clone(),new go({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}));return f.renderOrder=2,f.visible=!1,{mesh:f,name:a,w:o/De,h:l/De,places:[],quarter:-1,shown:0}}const Ja=.95,Yn=2;class j9{constructor(t){L(this,"group",new ri);L(this,"birds");L(this,"fish");L(this,"flocks",[]);L(this,"schools",[]);L(this,"leaps",[]);L(this,"clock",0);L(this,"nextFlock",2);L(this,"nextLeap",3);const e=(i,n)=>{const s=document.createElement("canvas"),r={};s.width=n.w*n.frames*Yn,s.height=n.h*Yn,iu(s.getContext("2d",{willReadFrequently:!0}),i,t,Yn);for(let l=0;l<n.frames;l++)r[l]=[l*n.w*Yn,0,n.w*Yn,n.h*Yn,.5,.5,n.h/De];const o=new Rn(s);return o.colorSpace=Le,new _i({map:o,w:s.width,h:s.height,frames:r},64,{cast:i==="bird"})};this.birds=e("bird",Qo),this.fish=e("fish",ca),this.group.add(this.birds.mesh,this.fish.mesh)}clear(){this.flocks=[],this.schools=[],this.leaps=[]}update(t,e,i,n,s,r){this.clock+=e;const o=(d,p)=>t.isSea(Math.floor(d),Math.floor(p))&&t.isSeen(Math.floor(d),Math.floor(p)),l=Math.cos(s.yaw),h=Math.sin(s.yaw),c=d=>{const p=Math.cos(d),v=Math.sin(d),g=p*l-v*h,m=(p*h+v*l)/2;return{flip:g<0,tip:Math.atan2(m,Math.abs(g))*(g<0?-1:1)}},f=this.birds.begin();this.clock>this.nextFlock&&this.flocks.length<3&&!r&&(this.nextFlock=this.clock+5+Math.random()*9,this.flocks.push(t_(i,Math.min(n,26)))),this.flocks=this.flocks.filter(d=>d.age<6||Math.hypot(d.x-i.x,d.y-i.y)<Math.min(n,40)*1.3+6);for(const d of this.flocks){d.age+=e,d.ang+=Math.sin(d.age*.5)*.12*e;const p=Math.cos(d.ang),v=Math.sin(d.ang),g=c(d.ang);if(d.x+=p*d.speed*e,d.y+=v*d.speed*e,!r)for(const m of d.birds){m.beat+=e;const y=m.back+Math.sin(d.age*.9+m.side)*.08,T=m.side+Math.sin(d.age*1.3+m.back)*.07,x=m.beat%3.4;f.add(String(x<2?Math.floor(x*14)%Qo.frames:1),d.x-p*y-v*T,d.high+Math.sin(d.age*.8+m.side)*.08,d.y-v*y+p*T,{scale:m.size,flip:g.flip,angle:Math.max(-.35,Math.min(.35,g.tip*.6))})}}f.end();const u=this.fish.begin();if(this.schools.length<5&&!r){const d=Math.min(n,30)*.7,p=i.x+(Math.random()*2-1)*d,v=i.y+(Math.random()*2-1)*d;o(p,v)&&o(p+1,v)&&o(p-1,v)&&o(p,v+1)&&o(p,v-1)&&this.schools.push(e_(p,v))}this.schools=this.schools.filter(d=>d.age<d.life&&Math.hypot(d.x-i.x,d.y-i.y)<Math.min(n,40)+6);for(const d of this.schools){d.age+=e,d.ang+=(d.turn+Math.sin(d.age*.7)*.25)*e;const p=Math.cos(d.ang)*d.speed,v=Math.sin(d.ang)*d.speed;o(d.x+p*2.6,d.y+v*2.6)||(d.ang+=2.4*e*(d.turn<0?-1:1)),o(d.x+p*e,d.y+v*e)&&(d.x+=p*e,d.y+=v*e);const g=Math.max(0,Math.min(1,d.age/1.5,(d.life-d.age)/1.5)),m=c(d.ang);if(!r)for(const y of d.fish){const T=d.x+y.dx+Math.sin(d.age*.8+y.off)*.1,x=d.y+y.dy+Math.cos(d.age+y.off)*.1;o(T,x)&&u.add(String(Math.floor(d.age*9+y.off*3)%ca.frames),T,.01,x,{scale:y.size,flip:m.flip,angle:m.tip,tint:6263725,fade:.6*g})}}if(this.clock>this.nextLeap&&this.schools.length&&!r){this.nextLeap=this.clock+1.5+Math.random()*4;const d=this.schools[Math.floor(Math.random()*this.schools.length)],p=c(d.ang).flip?-1:1,v=.65+Math.random()*.35;o(d.x,d.y)&&o(d.x+l*p*v,d.y-h*p*v)&&this.leaps.push({x:d.x,y:d.y,dir:p,t:0,far:v})}for(const d of this.leaps){d.t+=e;const p=d.t/Ja,v=m=>({x:d.x+l*d.dir*m,y:d.y-h*d.dir*m}),g=v(d.far*p);p<1&&u.add(String(Math.floor(d.t*22)%ca.frames),g.x,.02+Math.sin(p*Math.PI)*.6,g.y,{scale:.36,flip:d.dir<0,angle:(p-.5)*1.9*d.dir});for(const[m,y]of[[0,0],[d.far,Ja]]){const T=(d.t-y)/.9;if(T<0||T>1)continue;const x=v(m),M=s.iso(x.x,x.y);s.upright(M.x,M.y,()=>{s.lineStyle(1.5,16777215,.7*(1-T)),s.strokeEllipse(M.x,M.y,5+T*25,(5+T*25)*.5),s.fillStyle(16777215,.9*(1-T));for(let S=0;S<6;S++){const _=-.4-S*.46;s.fillEllipse(M.x+Math.cos(_)*T*12,M.y+Math.sin(_)*15*Math.sin(Math.min(1,T*1.4)*Math.PI),2.6,2.6)}})}}this.leaps=this.leaps.filter(d=>d.t<Ja+.9),u.end()}}function t_(a,t){const e=Math.random()*Math.PI*2,i=[];for(let n=0,s=2+Math.floor(Math.random()*6);n<s;n++){const r=Math.ceil(n/2);i.push({back:r*.5+Math.random()*.2,side:(n%2?1:-1)*r*.5+(Math.random()-.5)*.2,beat:Math.random()*3,size:.42+Math.random()*.1})}return{x:a.x+Math.cos(e)*(t+3),y:a.y+Math.sin(e)*(t+3),ang:e+Math.PI+(Math.random()-.5)*.9,speed:1.1+Math.random()*.6,high:2.6+Math.random()*1.1,birds:i,age:0}}function e_(a,t){const e=[];for(let i=0,n=3+Math.floor(Math.random()*6);i<n;i++)e.push({dx:(Math.random()-.5)*1.1,dy:(Math.random()-.5)*1.1,off:Math.random()*7,size:.2+Math.random()*.12});return{x:a,y:t,ang:Math.random()*Math.PI*2,turn:(Math.random()<.5?-1:1)*(.05+Math.random()*.12),speed:.25+Math.random()*.2,life:22+Math.random()*25,age:0,fish:e}}const i_=8,Kn=Math.PI/6,yn=Math.tan(Math.PI/10),Qa=Math.tan(9*Math.PI/360),Mn=Math.PI/4,Zn=Math.PI/2,n_=192,s_=64*.17,a_=256/Math.SQRT2,r_=new Set(["depot","fishery","shipyard"]),Nh={timber:1,stone:2,metal:2,staple:3,protein:4,remedy:4,luxury1:3,luxury2:4,fibre:3,cloth:4,tools:4,dye:3,finery:4},o_={scout:"scout",trader:"trader",warship:"warship",cutter:"cutter",galleon:"galleon",manowar:"manowar",merchant:"trader",raider:"warship",rivalWarship:"warship",rivalTrader:"trader"},E0=8,Uh=2.6,l_=1.3,h_=.13,c_=Math.tan(Math.PI*.105),Fh=75,ja=1.75,Oh=9,d_=24,u_=1500,f_=31,p_=2e4,m_=500;class Vc extends Kp{constructor(e,i){const n=e;super();L(this,"renderer");L(this,"scene",new Sf);L(this,"camera",new gi(20,1,1,900));L(this,"canvas",document.createElement("canvas"));L(this,"sky");L(this,"land");L(this,"ground",null);L(this,"nature",null);L(this,"buildings");L(this,"movers");L(this,"actors");L(this,"rain");L(this,"photoRain",null);L(this,"goods");L(this,"goodsCanvas",document.createElement("canvas"));L(this,"under");L(this,"over");L(this,"signs",new z9);L(this,"show");L(this,"wild");L(this,"names");L(this,"play",0);L(this,"folk",new nu);L(this,"workers",new su);L(this,"sheet");L(this,"eye",{x:0,y:0,yaw:Mn,dist:30});L(this,"goal",{...this.eye});L(this,"spin",0);L(this,"street",0);L(this,"cone",{lens:Qa,far:100,x:0,y:0,h:0,pitch:Kn});L(this,"tip",0);L(this,"over_",0);L(this,"pulled",1);L(this,"watched",null);L(this,"card",document.createElement("div"));L(this,"hover",null);L(this,"hoverAt",null);L(this,"seenVersion",-1);L(this,"seenFog",-1);L(this,"stands",new Map);L(this,"standList",[]);L(this,"clear",0);L(this,"cover3",new Map);L(this,"signList",[]);L(this,"signsAt",0);L(this,"badges",[]);L(this,"slowAt",0);L(this,"scaffoldKey","");L(this,"was",new Map);L(this,"shipWas",new Map);L(this,"headings",new Map);L(this,"reach",null);L(this,"sharp",Math.min(2,window.devicePixelRatio||1));L(this,"frames",0);L(this,"framesFrom",0);L(this,"before",0);L(this,"shade",0);L(this,"drawn",0);L(this,"rate",0);L(this,"fixed",!1);L(this,"woods",0);L(this,"woodsAt",0);L(this,"party",null);L(this,"landed",!1);L(this,"hidden",0);L(this,"fingers",new Map);L(this,"down",null);L(this,"two",null);L(this,"right",null);L(this,"tools",new Set);L(this,"pace",1);L(this,"reel",null);L(this,"stirredAt",0);L(this,"viewWas","");L(this,"chosen",{street:!1,x:0,y:0,h:0,yaw:0,at:0});L(this,"pane",{wide:0,deep:0,c:1,s:0});L(this,"seems",(e,i)=>window.innerHeight/(2*yn*this.pxAt(e,i)));L(this,"shadeEvery");L(this,"slowFor",0);L(this,"tooSlow",0);this.opened=e,this.real=i,this.shadeEvery=i?3:2;const s=this.canvas.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"})??void 0;this.renderer=new $p({canvas:this.canvas,context:s,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.sharp),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=C0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.toneMapping=eo,this.sky=new((i==null?void 0:i.Sky)??r7)(this.scene,this.renderer),this.buildings=new((i==null?void 0:i.Buildings)??L9)(n,()=>{this.shade=0},this.renderer),this.under=new Lh((r,o)=>this.height(r,o),.03,!1),this.over=new Lh((r,o)=>this.height(r,o),.05,!0),this.actors=i?new i.Movers:null,this.rain=i?new i.Rain:null,this.rain&&this.scene.add(this.rain.mesh),this.actors&&(this.workers.lifelike=this.actors.lifelike,this.folk.lifelike=!0),this.show=new Y9(n,(r,o)=>this.height(r,o),this.actors),this.wild=new j9(n),this.names=new Z9(r=>{var o;return r>js?((o=this.theme.ports[r-js-1])==null?void 0:o.name)??"":this.hud.islandLabel(r)}),this.real&&(this.names.group.position.y=.24)}async open3d(){var l;const e=this.world.s.themeId,i=vd.worlds[e],n=this.world.s.buildings.filter(h=>this.world.isSeen(h.x,h.y)).map(h=>[h.type,V0(this.world,h)]);this.real&&(ph(0,.8),this.buildings.ahead(n),await this.real.load(this.sky)),ph(this.real?.8:0,1,new Set(n.map(String)).size);const[s]=await Promise.all([this.real?new Rn(document.createElement("canvas")):Hc(`./assets/extras/${i.file}`),this.buildings.load(n),this.loadGoods(e),(l=this.actors)==null?void 0:l.load(this.real.Movers.daily(this.world.s.ships.map(h=>h.type)))]);o4();const r={};if(this.actors)this.scene.add(this.actors.group);else for(const[h,c]of Object.entries(i.frames))r[h]=[c.x,c.y,c.w,c.h,c.ox,c.oy,c.h/a_];this.sheet={map:s,w:s.image.width,h:s.image.height,frames:r},this.movers=new _i(this.sheet,256),this.scene.add(this.buildings.group,this.buildings.ghost,this.movers.mesh,this.goods.mesh,this.under.mesh,this.over.mesh,this.signs.mesh,this.show.group,this.wild.group,this.names.group),document.getElementById("game").append(this.canvas),this.card.className="watching panel hidden",this.card.innerHTML='<div><b></b><small></small></div><button class="x" aria-label="Stop watching">✕</button>',this.card.querySelector("button").onclick=()=>this.leave(!0),this.hud=new au(document.getElementById("hud"),this),document.getElementById("hud").append(this.card),this.makeMap(),this.bind(),this.size(),this.fit(),this.applyTheme(),this.canvas.addEventListener("webglcontextrestored",()=>{var h;(h=this.real)==null||h.resend(),this.shade=0}),this.watchPage(()=>{this.shade=0,this.before=0}),window.addEventListener("resize",()=>this.size()),!xd()&&!tr(this.world)&&this.hud.openTitle();const o=yd();if(o&&this.hud.note(o),this.names.update(this.world,0,0,1,Mn),this.sky.set(21,0),this.renderer.compile(this.scene,this.camera),this.real){for(let c=0;c<this.world.s.islands.length;c++)this.names.update(this.world,0,.1,1,Mn);const h=this.eye.dist;for(const c of[110,14])this.eye.dist=this.goal.dist=c,this.before=0,this.frame(performance.now());this.eye.dist=this.goal.dist=h,this.before=0}this.renderer.setAnimationLoop(h=>this.beat(h))}async loadGoods(e){const n=this.goodsCanvas;n.width=384,n.height=96*Math.ceil(ha.length/4);const s=n.getContext("2d",{willReadFrequently:!0}),r={};await Promise.all(ha.map(async(l,h)=>{r[l]=[h%4*96,Math.floor(h/4)*96,96,96,.5,.9,.34];const c=nl(e,l);if(!c)return;const f=new Image;f.src=c;try{await f.decode()}catch{return}const u=Math.min(96/f.width,96/f.height)*.94;s.drawImage(f,r[l][0]+(96-f.width*u)/2,r[l][1]+(96-f.height*u)/2,f.width*u,f.height*u)}));const o=new Rn(n);o.colorSpace=Le,this.goods=new _i({map:o,w:n.width,h:n.height,frames:r},128,{cast:!1})}makeMap(){var s,r,o,l,h;this.ground&&(this.scene.remove(this.ground.group),this.ground.dispose()),this.nature&&(this.scene.remove(this.nature.group),this.nature.dispose());const{terrain:e,w:i,h:n}=this.world.s;this.land=new n7(e,i,n,this.world.s.themeId==="sky"),this.ground=new(((s=this.real)==null?void 0:s.Ground)??F9)(this.land,this.theme.colors.fog,this.world.s.themeId),this.nature=this.real?new this.real.Nature(this.land):new B9(this.sheet,this.buildings.props,this.land),this.scene.add(this.ground.group,this.nature.group),this.seenVersion=this.seenFog=-1,this.stands.clear(),this.viewWas="",this.was.clear(),this.shipWas.clear(),this.headings.clear(),this.folk.clear(),this.workers.clear(),(r=this.actors)==null||r.cast.clear(),(o=this.actors)==null||o.fauna.clear(),(l=this.actors)==null||l.navy.clear(),(h=this.actors)==null||h.days.clear(),this.leave(),this.show.clear(),this.wild.clear(),this.names.clear(),this.reach=null}changed(){this.makeMap(),this.applyTheme(),this.fit()}shows(e){return e===this.opened}reopen(){Md(this.world.s.themeId),Sd()}applyTheme(){this.scene.background=dt.mist.value.clone().convertSRGBToLinear(),document.body.style.background=this.theme.colors.background,document.title=`Island Colony: ${this.theme.name}`,this.audio.setTheme(this.world.s.themeId)}standOf(e){const i=Ee[e.type],n=this.stands.get(e.id),s={x:e.x,y:e.y,size:i.w};e.facing??(e.facing=this.facing(e.type,e.x,e.y));const r=n??{id:e.id,type:e.type,variant:0,...s,height:0,turn:e.facing,part:1,fade:1,tint:16777215,cloth:0};return r.x=e.x,r.y=e.y,r.variant=V0(this.world,e),r.joins=jo(this.world,e.type,e.x,e.y),r.height=this.land.level(s),r.cloth=this.ownerColor(e.owner),this.mood(r,e),r}soot(e){return e.fire>0?ne(.2+e.fire*1.6,0,1):e.burnt===void 0?0:ne(1-(this.world.s.tick-e.burnt)/(i_*Os),0,1)**.8}mood(e,i){var l;const n=((l=i.work)==null?void 0:l.kind)==="build"?Math.min(1,.22+(1-i.work.left/i.work.total)*.8):1,s=(this.modeV.kind==="move"&&this.modeV.id===i.id?.4:1)+(this.real?2*Math.round(8*this.soot(i)):0),r=i.fire>0&&!this.real?13081222:i.enabled?16777215:10132122,o=Math.abs(n-e.part)<.02&&s===e.fade&&r===e.tint;return o||(e.part=n,e.fade=s,e.tint=r),!o}sync(){const e=this.world,i=[],n=[],s=new Map;for(const o of e.s.buildings){if(!e.isSeen(o.x,o.y))continue;const l=Ee[o.type],h={x:o.x,y:o.y,size:l.w};if(o.type==="road"){i.push(h);continue}n.push(h),s.set(o.id,this.standOf(o))}this.stands=s,this.standList=[...s.values()],this.ground.tiles(e);const r=[];for(const o of e.s.buildings)if(o.owner===se&&Ee[o.type].crop&&!(this.real&&o.type==="fibreFarm"))for(const l of e.fieldsOf(o.id))r.push({x:l%e.s.w,y:Math.floor(l/e.s.w),size:1});this.ground.lay({roads:i,plots:n,fields:r}),this.nature.sync(e),this.woods=Xo(e),this.buildings.havens((e.s.ports??[]).filter(o=>e.isSeen(o.x,o.y)).map(o=>({id:-o.id,type:"harbour",variant:1,x:o.x-1.5,y:o.y-1.5,size:4,height:0,turn:o.id-1,part:1,fade:1,tint:16777215,cloth:16052710}))),this.buildings.show(this.standList),this.seenVersion=e.version,this.seenFog=e.fogVersion,this.signsAt=0,this.shade=0}slow(){let e=!1;const i=[];for(const s of this.standList){const r=this.world.building(s.id);r&&(this.mood(s,r)&&(e=!0),r.work&&i.push(s))}if(this.before-this.woodsAt>3e3){this.woodsAt=this.before;const s=Xo(this.world);s!==this.woods&&(this.woods=s,this.nature.sync(this.world),this.chosen.at=0)}e&&this.buildings.show(this.standList);const n=i.map(s=>s.id).join();n!==this.scaffoldKey&&(this.scaffoldKey=n,this.buildings.scaffolds(i))}turnAll(e){var n;let i=!1;for(const s of this.standList){const r=((n=this.world.building(s.id))==null?void 0:n.facing)??0;let o=((r-s.turn)%4+4)%4;if(o>2&&(o-=4),Math.abs(o)<.002){o?(s.turn=r,i=!0):s.turn!==r&&(s.turn=r);continue}s.turn+=o*(1-Math.exp(-e*8)),i=!0}i&&(this.buildings.show(this.standList),this.scaffoldKey&&(this.scaffoldKey="?"))}turnable(e,i){return R9(this.world.s.themeId,e,i?V0(this.world,i):e==="house"?0:e==="landmark"?5:1)}facing(e,i,n,s){const r=this.world,o=Ee[e].w,l=r_.has(e),h=[0,0,0,0];for(let f=0;f<o;f++)[[i+f,n+o],[i+o,n+f],[i+f,n-1],[i-1,n+f]].forEach(([u,d],p)=>{var v;(l?r.isSea(u,d):((v=r.buildingAt(u,d))==null?void 0:v.type)==="road"&&r.buildingAt(u,d)!==s)&&h[p]++});const c=Math.max(...h);return c?[0,1,3,2].find(f=>h[f]===c):0}height(e,i){return Math.max(0,this.land.at(e,i))}per(e=this.eye){return 2*yn*e.dist/window.innerHeight}zoom(e=this.eye){return Math.SQRT2/this.per(e)}distFor(e){const i=Math.SQRT2/ne(e,s_,this.real?1e9:n_)*window.innerHeight/(2*yn);return this.real?Math.max(l_,i):i}down_(e){return this.real?Pe(Math.log(E0/e),0,Math.log(E0/Uh)):0}stand(e,i=0){const n=this.down_(e.dist),s=Math.tan(Wt(Math.atan(Qa),Math.atan(c_),n)),r=ne(Wt(Kn,h_,n)+(this.tip+i)*n,.02,1.35),o=e.dist*yn/s,l=Wt(.3,this.height(e.x,e.y)+.2,n),h=Math.cos(r)*o;return{lens:s,pitch:r,far:o,y:l,x:e.x+Math.sin(e.yaw)*h,h:l+Math.sin(r)*o,z:e.y+Math.cos(e.yaw)*h}}flatAt(e,i,n){if(this.down_(n.dist)>.001){const c=this.stand(n,this.over_),f=(e/window.innerWidth*2-1)*c.lens*this.camera.aspect,u=(1-i/window.innerHeight*2)*c.lens,d=Math.sin(c.pitch),p=Math.cos(c.pitch),v=Math.max(.045,d-u*p),g=Math.min((c.h-c.y+.2*this.down_(n.dist))/v,c.far*4),m=(p+u*d)*g,y=Math.cos(n.yaw),T=Math.sin(n.yaw);return{x:c.x-T*m+y*f*g,y:c.z-y*m-T*f*g}}const s=this.per(n),r=(e-window.innerWidth/2)*s,o=(i-window.innerHeight/2)*s/Math.sin(Kn),l=Math.cos(n.yaw),h=Math.sin(n.yaw);return{x:n.x+r*l+o*h,y:n.y-r*h+o*l}}posAt(e,i){const n=new k(e/window.innerWidth*2-1,1-i/window.innerHeight*2,.5).unproject(this.camera),s=this.camera.position,r=n.sub(s).normalize();r.y>-.02&&(r.y=-.02);let o=.3,l=0,h=0;for(let c=0;c<6;c++){const f=(o-s.y)/r.y;l=s.x+r.x*f,h=s.z+r.z*f,o=Wt(o,this.height(l,h),.8)}return{x:l,y:h}}project(e,i,n){const s=new k(e,i,n).project(this.camera);return{x:(s.x+1)/2*window.innerWidth,y:(1-s.y)/2*window.innerHeight}}screenAt(e,i){return this.project(e,this.height(e,i),i)}view(){const e=window.innerWidth,i=window.innerHeight;return[[0,0],[e,0],[e,i],[0,i]].map(([n,s])=>this.flatAt(n,s,this.eye))}middle(){return{x:this.goal.x,y:this.goal.y}}visit(e,i){this.leave(),this.focus(e-1,i-1),this.goal.dist=Math.min(this.goal.dist,7.5)}happened(e){var s;const i=(s=this.actors)==null?void 0:s.days;if(!i)return;const n=this.world;if(e.kind==="shipBuilt"){const r=n.s.ships.filter(l=>l.owner===se&&l.type===e.ship).sort((l,h)=>h.id-l.id)[0],o=n.s.buildings.filter(l=>l.type==="shipyard"&&l.owner===se).sort((l,h)=>Math.hypot(l.x-e.x,l.y-e.y)-Math.hypot(h.x-e.x,h.y-e.y))[0];r&&o&&i.launch(r.id,o);return}(e.kind==="cityLevel"||e.kind==="chapterDone"||e.kind==="happening"&&e.what==="harvest"||e.kind==="life"&&(e.what==="landmarkDone"||e.what==="scenarioDone"))&&(this.party=e.kind==="cityLevel"?{x:e.x,y:e.y}:{})}focus(e,i){this.leave(),this.street>0&&(this.goal.dist=Math.max(this.goal.dist,E0*1.15)),this.goal.x=e+1,this.goal.y=i+1,this.keepOn(),Math.hypot(this.goal.x-this.eye.x,this.goal.y-this.eye.y)>this.eye.dist&&(this.eye.x=this.goal.x,this.eye.y=this.goal.y)}keepOn(){const{w:e,h:i}=this.world.s;this.goal.x=ne(this.goal.x,0,e),this.goal.y=ne(this.goal.y,0,i)}fit(){const e=this.world.s.buildings.find(i=>i.type==="depot"&&i.owner===se);this.goal.dist=this.distFor(ne(window.innerWidth/7,51,90)),this.goal.yaw=Mn,this.spin=0,this.focus(e?e.x:this.world.s.w/2,e?e.y:this.world.s.h/2),Object.assign(this.eye,this.goal)}turnMap(e){this.goal.yaw=Math.round((this.goal.yaw-Mn)/Zn)*Zn+Mn+e*Zn}zoomBy(e,i,n){const s=this.flatAt(i,n,this.goal);this.goal.dist=this.distFor(this.zoom(this.goal)*e);const r=this.flatAt(i,n,this.goal),o=this.watched?0:1-this.down_(this.goal.dist);this.goal.x+=(s.x-r.x)*o,this.goal.y+=(s.y-r.y)*o,this.keepOn(),this.reach&&(this.reach.set=-1)}followReach(){var d,p;const e=this.world,i=((d=this.sel)==null?void 0:d.kind)==="building"?e.building(this.sel.id):void 0,n=i&&i.owner===se?e.def(i).serviceRadius??e.def(i).radius:void 0,s=!i&&this.cover?e.playerBuildings(this.currentIsland()).filter(v=>v.type==="house"):[],r=i&&n?i.id:this.cover?-1:0;if((((p=this.reach)==null?void 0:p.id)??0)===r)return;const o=this.reach,l=o&&o.set===this.goal.dist?o.back:this.goal.dist;if(this.reach=null,!r){o&&o.set===this.goal.dist&&(this.goal.dist=o.back);return}let h,c;if(i&&n)h=e.centre(i),c=n*2;else{if(!s.length){this.reach={id:r,back:l,set:l};return}const v=s.map(m=>m.x+1),g=s.map(m=>m.y+1);h={x:(Math.min(...v)+Math.max(...v))/2,y:(Math.min(...g)+Math.max(...g))/2},c=Math.hypot(Math.max(...v)-Math.min(...v),Math.max(...g)-Math.min(...g))+3}const f=Math.max(c/(window.innerWidth-24),c*Math.sin(Kn)/Math.max(200,window.innerHeight-230)),u=Math.max(l,this.distFor(Math.SQRT2/f));(u>this.goal.dist+.01||Math.hypot(h.x-this.goal.x,h.y-this.goal.y)>this.per()*Math.min(window.innerWidth,window.innerHeight)*.35)&&(this.goal.x=h.x,this.goal.y=h.y),this.goal.dist=u,this.reach={id:r,back:l,set:u}}aim(e=0){const i=this.eye,n=this.camera,s=this.street=this.down_(i.dist);s?this.lookOver(e):(this.tip=this.over_=0,this.pulled=1);const r=this.stand(i,this.over_),o=Wt(1,this.pulled,Pe(s,.4,.85)),l=Wt(i.x,r.x,o),h=Wt(i.y,r.z,o),c=Math.max(Wt(r.y,r.h,o),s?this.height(ne(l,0,this.world.s.w),ne(h,0,this.world.s.h))+.12:0);n.position.set(l,c,h),this.cone={lens:r.lens,far:r.far*o,x:l,y:h,h:c,pitch:r.pitch},n.near=s?Math.max(.05,r.far*o*.12):Math.max(1,r.far-i.dist*1.4-12),n.far=s?r.far+320:r.far+i.dist*1.4+12,n.fov=Math.atan(r.lens)*360/Math.PI,n.lookAt(i.x,r.y,i.y),n.updateProjectionMatrix(),n.updateMatrixWorld();const f=yn*i.dist,u=Math.hypot(f*n.aspect,f/Math.sin(Kn)),d=4*s;this.sky.aim(i.x-Math.sin(i.yaw)*d,i.y-Math.cos(i.yaw)*d,Math.round(Wt(ne(Math.ceil(u*1.05+2),8,90),13,s)))}lookOver(e){const i=this.eye,n=this.sightTo(i);let s=0,r=-1;for(let l=0;l<.8;l+=.13){const h=n(l);if(h>r+.02&&(r=h,s=l),h===1)break}this.over_+=(s-this.over_)*(1-Math.exp(-e*3.2));const o=ne(n(this.over_),.22,1);this.pulled=o<this.pulled?o:this.pulled+(o-this.pulled)*(1-Math.exp(-e*2.5))}sightTo(e){const i=this.standList.filter(s=>Math.hypot(s.x+s.size/2-e.x,s.y+s.size/2-e.y)<7),n=(s,r)=>{const o=Math.floor(s),l=Math.floor(r),h=this.world.terrainAt(o,l);return this.world.buildingAt(o,l)?0:h==="rock"||h==="ore"?.42:h==="forest"?.9:0};return s=>{const r=this.stand(e,s);for(let o=.06;o<=1.001;o+=.05){const l=Wt(e.x,r.x,o),h=Wt(e.y,r.z,o),c=Wt(r.y,r.h,o);if(o>.25&&c<this.height(l,h)+n(l,h))return o-.08;for(const f of i)if(l>f.x+.03&&l<f.x+f.size-.03&&h>f.y+.03&&h<f.y+f.size-.03&&c<f.height+this.buildings.roof(f)*.92)return o-.08}return 1}}walled(e,i,n=.12){return this.standList.some(s=>e>s.x-n&&e<s.x+s.size+n&&i>s.y-n&&i<s.y+s.size+n)}land_(){if(this.street<.45){this.landed=!1;return}if(this.landed||this.fingers.size===1||this.watched)return;this.landed=!0;const e=this.goal,i=this.world,n=(c,f,u)=>{let d=0;const p=(v,g)=>["rock","ore"].includes(i.terrainAt(Math.floor(v),Math.floor(g))??"")&&!i.buildingAt(Math.floor(v),Math.floor(g));for(;d<9&&!this.walled(c-Math.sin(u)*d,f-Math.cos(u)*d,0)&&!p(c-Math.sin(u)*d,f-Math.cos(u)*d);)d+=.3;return d};if(!this.walled(e.x,e.y)&&n(e.x,e.y,e.yaw)>2.5&&this.sightTo(e)(0)===1)return;const s=this.walled(e.x,e.y)?[]:[{x:e.x,y:e.y,cost:0}];for(let c=-4;c<=4;c++)for(let f=-4;f<=4;f++){const u=Math.floor(e.x)+f+.5,d=Math.floor(e.y)+c+.5,p=Math.floor(u),v=Math.floor(d),g=i.buildingAt(p,v);g&&g.type!=="road"||i.islandAt(p,v)<0||["rock","ore","forest"].includes(g?"":i.terrainAt(p,v)??"")||s.push({x:u,y:d,cost:Math.hypot(u-e.x,d-e.y)+(g?0:1.5)})}if(!s.length)return;let r=-1e9,{x:o,y:l,yaw:h}=e;for(const c of s.sort((f,u)=>f.cost-u.cost).slice(0,8))for(let f=0;f<8;f++){const u=Mn+f*Math.PI/4,d=Math.abs(Math.atan2(Math.sin(u-e.yaw),Math.cos(u-e.yaw))),p=this.sightTo({x:c.x,y:c.y,yaw:u,dist:Math.min(e.dist,Uh)})(0),v=Math.min(n(c.x,c.y,u),6)+(p===1?9:p*4)-d*.8-c.cost*1.2;v>r&&(r=v,{x:o,y:l}=c,h=u)}e.x=o,e.y=l,this.face(h)}sideOf(e){var l;const i=/talk|bread|sawing/.test(e.doing)?1.35:.7;let n=this.goal.yaw,s=1e9;const r=(((l=this.nature)==null?void 0:l.leaves)??[]).filter(h=>Math.hypot(h.x-e.x,h.y-e.y)<2.5),o=h=>{let c=0;for(const f of r){const u=f.x-e.x,d=f.y-e.y,p=u*Math.sin(h)+d*Math.cos(h),v=Math.abs(u*Math.cos(h)-d*Math.sin(h));p>0&&v<f.r+.12&&(c+=1+(f.r-v))}return Math.min(3,c)};for(const h of[.7,-.7,.25,1.3,-1.3,1.9,-1.9,2.5,-2.5]){const c=e.r+h,f=this.sightTo({x:e.x,y:e.y,yaw:c,dist:Math.min(this.goal.dist,ja*1.2)})(0),u=(1-f)*6+o(c)*1.6+Math.abs(Math.abs(h)-i)*.5+(h<0?.02:0);u<s&&(s=u,n=c)}return n}face(e){const i=e-this.goal.yaw;this.goal.yaw+=Math.atan2(Math.sin(i),Math.cos(i))}someoneAt(e,i){var r;let n=null,s=1e9;for(const o of((r=this.actors)==null?void 0:r.cast.folk)??[]){const l=this.pxAt(o.x,o.y)*o.tall;if(l<21)continue;const h=this.project(o.x,o.h,o.y),c=this.project(o.x,o.h+o.tall,o.y),f=Math.hypot(e-(h.x+c.x)/2,i-ne(i,Math.min(h.y,c.y),Math.max(h.y,c.y)));f<Math.max(12,l*.24)&&f<s&&(s=f,n=o)}return n}watch(e){var i;this.sel&&this.select(null),this.watched={id:e.id,back:((i=this.watched)==null?void 0:i.back)??this.goal.dist,lost:0},this.reach=null,this.tip=/field|crop|beds|tree|rock/.test(e.doing)?.36:0,this.goal.x=e.x,this.goal.y=e.y,this.goal.dist=e.id[0]==="c"?ja*1.45:ja*(e.far??1),this.face(this.sideOf(e)),this.hidden=0,this.label(e.name,e.doing)}leave(e=!1){this.watched&&(e&&(this.goal.dist=Math.max(this.watched.back,E0*1.1)),this.watched=null,this.card.classList.add("hidden"))}label(e,i){const n=`${e}|${i}`;this.card.dataset.key===n&&!this.card.classList.contains("hidden")||(this.card.dataset.key=n,this.card.classList.remove("hidden"),this.card.querySelector("b").textContent=e,this.card.querySelector("small").textContent=i)}keepWatching(e){var s;const i=this.watched;if(!i)return;if(this.modeV.kind!=="select"||this.sel||this.goal.dist>E0*1.3){this.leave();return}const n=(s=this.actors)==null?void 0:s.cast.folk.find(r=>r.id===i.id);if(n){i.lost=0,this.goal.x=n.x,this.goal.y=n.y,this.label(n.name,n.doing),this.hidden=this.pulled<.93||this.over_>.2?this.hidden+e:0,this.hidden>.7&&!this.fingers.size&&(this.hidden=-1.5,this.face(this.sideOf(n)));return}i.lost+=e,i.lost>.6&&this.label(this.card.dataset.key.split("|")[0],"has gone inside"),i.lost>3.5&&this.leave()}size(){if(this.reel){this.reel.left>0?this.reel.stop():this.reel.drop();return}this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.canvas.style.width="100%",this.canvas.style.height="100%",this.camera.fov=Math.atan(Qa)*360/Math.PI,this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}bind(){const e=this.canvas,i=r=>({x:r.clientX,y:r.clientY}),n=()=>{const[r,o]=[...this.fingers.values()];return{d:Math.max(24,Math.hypot(r.x-o.x,r.y-o.y)),a:Math.atan2(o.y-r.y,o.x-r.x),x:(r.x+o.x)/2,y:(r.y+o.y)/2}};e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("pointerdown",r=>{var o,l;if(this.stirredAt=this.before,e.setPointerCapture(r.pointerId),this.touch=r.pointerType!=="mouse",r.button===2){this.right={x:r.clientX,moved:!1};return}this.fingers.set(r.pointerId,i(r)),this.fingers.size===1?this.down={at:i(r),dragging:!1,ghost:(((o=this.pend)==null?void 0:o.kind)==="building"||((l=this.pend)==null?void 0:l.kind)==="layout")&&this.insidePending(this.posAt(r.clientX,r.clientY))}:(this.down=null,this.roadDrag=null,this.fingers.size===2&&(this.two={...n(),turned:0}))}),e.addEventListener("pointermove",r=>{this.stirredAt=this.before;const o=i(r);if(this.hoverAt=o,this.hover=this.posAt(o.x,o.y),this.right){const c=o.x-this.right.x;(this.right.moved||Math.abs(c)>Oh)&&(this.right.moved=!0,this.right.x=o.x,this.goal.yaw-=c*.007);return}const l=this.fingers.get(r.pointerId);if(!l)return;if(this.fingers.set(r.pointerId,o),this.two&&this.fingers.size>=2){this.pinch(n());return}const h=this.down;if(h){if(!h.dragging&&Math.hypot(o.x-h.at.x,o.y-h.at.y)>Oh&&(h.dragging=!0,this.draws()&&!h.ghost)){this.pend=null;const c=this.posAt(h.at.x,h.at.y),f={x:Math.floor(c.x),y:Math.floor(c.y)};this.roadDrag={from:f,to:f}}h.dragging&&(h.ghost?this.slidePlan(this.hover):this.roadDrag?this.roadDrag.to={x:Math.floor(this.hover.x),y:Math.floor(this.hover.y)}:this.slide(l,o))}});const s=(r,o)=>{var h;if(this.right&&r.button===2){!this.right.moved&&!o&&this.cancelOrExit(),this.right=null;return}if(!this.fingers.delete(r.pointerId))return;if(this.two){this.two=null;const[c]=this.fingers.values();this.down=c&&this.fingers.size===1?{at:c,dragging:!0,ghost:!1}:null;return}const l=this.down;if(this.down=null,this.roadDrag){const{from:c,to:f}=this.roadDrag;if(this.roadDrag=null,o)return;this.endDrag(c,f)}else l&&!l.dragging&&!o&&this.modeV.kind==="select"&&!this.pend&&((h=this.sel)==null?void 0:h.kind)!=="ship"&&this.someoneAt(r.clientX,r.clientY)?this.watch(this.someoneAt(r.clientX,r.clientY)):l&&!l.dragging&&!o&&this.tap(this.posAt(r.clientX,r.clientY),this.buildingAt(r.clientX,r.clientY))};e.addEventListener("pointerup",r=>s(r,!1)),e.addEventListener("pointercancel",r=>s(r,!0)),e.addEventListener("pointerleave",()=>{this.hover=this.hoverAt=null}),e.addEventListener("wheel",r=>{r.preventDefault(),this.zoomBy(Math.exp(-r.deltaY*.0011),r.clientX,r.clientY)},{passive:!1}),window.addEventListener("keydown",r=>{if(!(r.target instanceof HTMLInputElement))switch(r.key){case" ":r.preventDefault(),this.setSpeed(this.speedV===0?1:0);break;case"Escape":this.watched?this.leave(!0):this.cancelOrExit();break;case"Enter":this.confirmPending();break;case"r":case"R":this.turn();break;case"q":case"Q":this.turnMap(-1);break;case"e":case"E":this.turnMap(1);break}})}slide(e,i){if(this.watched){this.goal.yaw-=(i.x-e.x)*.0065,this.tip=ne(this.tip+(i.y-e.y)*.004,-.12,.95);return}const n=this.flatAt(e.x,e.y,this.eye),s=this.flatAt(i.x,i.y,this.eye),r=this.per()*3.5*Math.hypot(i.x-e.x,i.y-e.y),o=Math.hypot(n.x-s.x,n.y-s.y)||1,l=this.street?Math.min(1,r/o):1,h=(n.x-s.x)*l,c=(n.y-s.y)*l,f=(d,p)=>this.street<.45||!this.walled(d,p,.05)||this.walled(this.eye.x,this.eye.y,.05),u=f(this.eye.x+h,this.eye.y+c);this.goal.x=this.eye.x+(u||f(this.eye.x+h,this.eye.y)?h:0),this.goal.y=this.eye.y+(u||!f(this.eye.x+h,this.eye.y)&&f(this.eye.x,this.eye.y+c)?c:0),this.keepOn(),this.eye.x=this.goal.x,this.eye.y=this.goal.y}pinch(e){const i=this.two,n=this.goal;let s=e.a-i.a;s>Math.PI&&(s-=Math.PI*2),s<-Math.PI&&(s+=Math.PI*2);const r=i.turned,o=f=>Math.sign(f)*Math.max(0,Math.abs(f)-.12);i.turned+=s;const l=this.flatAt(i.x,i.y,n);Math.abs(e.d/i.d-1)>.001&&this.reach&&(this.reach.set=-1),n.dist=this.distFor(this.zoom(n)*e.d/i.d),n.yaw+=o(i.turned)-o(r);const h=this.flatAt(e.x,e.y,n),c=this.watched?0:1-this.down_(n.dist);n.x+=(l.x-h.x)*c,n.y+=(l.y-h.y)*c,this.keepOn(),this.landed?this.eye.yaw+=o(i.turned)-o(r):(this.eye.x=n.x,this.eye.y=n.y,this.eye.yaw=n.yaw),this.eye.dist=n.dist,this.spin=0,Object.assign(i,e)}buildingAt(e,i){if(this.isRoadMode())return;const n=this.signs.under(e,i,(s,r,o)=>this.project(s,r,o))??this.buildings.under(e/window.innerWidth*2-1,1-i/window.innerHeight*2,this.camera);return n===null?void 0:this.world.building(n)}buildingPic(e){if(this.real)return this.real.pictureOf(e);const i=e==="road"?null:Ao(this.world.s.themeId,e,e==="house"?0:1);return i?Gc(i):null}turn(){var s;super.turn();const e=!this.pend&&((s=this.sel)==null?void 0:s.kind)==="building"?this.world.building(this.sel.id):void 0;if(!e||window.innerWidth>700)return;const i=this.world.centre(e),n=this.flatAt(window.innerWidth/2,window.innerHeight*.25,this.goal);this.goal.x+=i.x-n.x,this.goal.y+=i.y-n.y,this.keepOn()}can3d(){return!0}is3d(){return!0}isReal(){return!!this.real}set3d(e){this.save(),wd(e)}snap(e,i){const n=()=>(this.renderer.render(this.scene,this.camera),cu(this.canvas,e,i));try{return this.renderer.setPixelRatio(ne(2800/Math.max(window.innerWidth,window.innerHeight),this.sharp,4)),this.size(),this.aim(),Promise.resolve(n())}finally{this.renderer.setPixelRatio(this.sharp),this.size(),this.aim()}}studio(){var e;return{can:[...this.real?["rain"]:[],"still","turn",...i4(this.canvas)?["film"]:[]],on:[...this.tools],film:((e=this.reel)==null?void 0:e.left)??0}}setStudio(e,i){i?this.tools.add(e):this.tools.delete(e),e==="rain"&&(this.photoRain=i),e==="still"&&(i?(this.pace=this.speedV,this.speedV=0):this.speedV=this.pace)}setPhoto(e){var i;super.setPhoto(e),e||((i=this.reel)==null||i.drop(),this.tools.has("still")&&(this.speedV=this.pace)),this.tools.clear(),this.photoRain=e?dt.rain.value>.3:null,this.photoRain&&this.tools.add("rain")}film(e){if(this.reel){this.reel.stop();return}this.audio.unlock();const i=()=>{this.reel=null,this.renderer.setPixelRatio(this.sharp),this.size()};try{const n=window.innerWidth,s=window.innerHeight,r=Math.min(this.sharp,1920/Math.max(n,s),1088/Math.min(n,s)),o=h=>Math.round(h*r/2)*2;this.renderer.setPixelRatio(1),this.renderer.setSize(o(n),o(s),!1);const l=this.audio.listen();this.reel=new a4(this.canvas,l,h=>{i(),l==null||l.getTracks().forEach(c=>c.stop()),e(h)})}catch(n){console.warn(n),i(),e(null)}}beat(e){this.keepPace(e);const i=this.eye,n=this.goal;(this.fingers.size||this.right||Math.hypot(n.x-i.x,n.y-i.y)>this.per()*.5||Math.abs(n.dist/i.dist-1)>.002||Math.abs(n.yaw-i.yaw)>.002)&&(this.stirredAt=e);const s=this.fixed||this.reel||this.drawn<60?0:this.hud.titleOpen?m_:this.real&&e-this.stirredAt>p_?f_:e-this.stirredAt>u_?d_:0;this.before&&e-this.before<s||this.frame(e)}onScreen(e,i,n){if(this.street){const h=this.cone,c=this.pane,f=e-h.x,u=i-h.y,d=-(f*c.s+u*c.c),p=Math.abs(f*c.c-u*c.s);return d>-n-.6&&d<c.deep+n&&p<Math.max(0,d)*c.wide+n+.6}const s=this.pane,r=e-this.eye.x,o=i-this.eye.y,l=r*s.s+o*s.c;return Math.abs(r*s.c-o*s.s)<s.wide+n&&l>-s.deep-n&&l<s.deep+n+4}weather(){if(!this.real)return;const e=this.world,i=e.s.storm,n=this.eye,s=this.photoRain!==null?this.photoRain?Qp:Lc:{...jp((e.s.tick+this.acc/100)/Os,e.s.seed)};if(i&&this.photoRain===null){const h=1-Pe(Math.hypot(i.x-n.x,i.y-n.y),i.r,i.r+9);s.rain=Math.max(s.rain,h),s.cloud=Math.max(s.cloud,h),s.wet=Math.max(s.wet,h)}const r=[dt.rain,dt.cloud,dt.wet],o=[s.rain,s.cloud,s.wet],l=this.photoRain!==null||this.drawn<5?1:.06;r.forEach((h,c)=>{h.value+=(o[c]-h.value)*l,Math.abs(h.value-o[c])<.002&&(h.value=o[c])})}chimneys(){if(this.eye.dist>60||!this.buildings.group.visible)return;const e=this.hour()%24,i=dt.time.value,n=Math.max(Pe(e,5,6.3)*(1-Pe(e,8.5,10)),Pe(e,16.3,17.6)*(1-Pe(e,20.6,22.6))),s=dt.night.value,r=Math.round(Wt(196,62,s)),o=r<<16|r<<8|Math.min(255,r+8);let l=34;const h=this.eye.dist>14?5:9;for(const c of this.buildings.hearths){const f=ne((.3+n*.62-c.who)*5,0,1);if(!(f<=0||!this.onScreen(c.x,c.y,2))){if(!l--)break;for(let u=0;u<h;u++){const d=(i*.085+u/h+c.who)%1,p=(.13+d*.5)*(h<9?1.2:1);this.show.puffs.add("smoke",c.x+d*d*.75+Math.sin(i*.5+u*2+c.who*9)*.05*d,c.h+d*1.25,c.y-d*.22,p,p*1.05,o,.36*f*(1-d)**1.2*Math.min(1,d*9),u+c.who*9,.2)}}}}pxAt(e,i){if(!this.street)return 1/this.per();const n=this.cone,s=Math.hypot(e-n.x,i-n.y,n.h-.3);return window.innerHeight/(2*n.lens*Math.max(.2,s))}frame(e){var x,M,S,_;const i=this.before?Math.min(250,e-this.before):16,n=Math.min(.1,i/1e3);this.before=e,dt.time.value=(dt.time.value+n)%3600,this.acc+i*this.speedV>=100&&this.remember();const s=this.run(i),r=this.world;(r.version!==this.seenVersion||r.fogVersion!==this.seenFog)&&this.sync(),e-this.slowAt>200&&(this.slowAt=e,this.slow()),this.turnAll(n);const o=this.eye,l=this.goal,h=1-Math.exp(-n*9);this.followReach(),this.tools.has("turn")&&!this.fingers.size&&(l.yaw+=n*.09),o.x=Wt(o.x,l.x,h),o.y=Wt(o.y,l.y,h),o.dist=Math.exp(Wt(Math.log(o.dist),Math.log(l.dist),h));for(let w=4,D=n/w;w--;)this.spin+=((l.yaw-o.yaw)*64-16*this.spin)*D,o.yaw+=this.spin*D;if(this.land_(),this.aim(n),this.street){const w=this.cone,D=w.pitch-Math.atan(w.lens);this.pane={wide:w.lens*this.camera.aspect*1.08+.05,deep:Math.min(Fh,D>.02?(w.h+1)/Math.tan(D)+3:Fh),c:Math.cos(o.yaw),s:Math.sin(o.yaw)}}else this.pane={wide:yn*o.dist*this.camera.aspect,deep:yn*o.dist/Math.sin(Kn),c:Math.cos(o.yaw),s:Math.sin(o.yaw)};const c=this.modeV.kind!=="select"||!!this.pend&&this.pend.kind!=="settle"||!!this.cover,f=this.isRoadMode(),u=Math.min(1,n*5);this.clear+=((c?.75:this.reach?.35:0)-this.clear)*u,this.weather(),this.sky.set(this.hour(),this.clear),dt.trees.value+=((f?.3:c||this.reach?.45:1)-dt.trees.value)*u,this.ground.grid.value+=((this.modeV.kind==="build"||this.modeV.kind==="move"?1:0)-this.ground.grid.value)*u,this.buildings.group.visible=!f,this.buildings.distance(o.dist),this.nature.distance(o.dist),this.ground.distance(o.dist);const d=`${o.x.toFixed(2)} ${o.y.toFixed(2)} ${o.dist.toFixed(2)} ${o.yaw.toFixed(3)} ${this.camera.aspect} ${this.street?this.cone.h.toFixed(3)+this.pulled.toFixed(3):""}`,p=d!==this.viewWas,v=(w,D,P)=>this.onScreen(w,D,P);this.viewWas=d;const g=this.street>0?this.seems:void 0,m=this.cone,y=this.chosen,T=!g||!y.street||Math.hypot(m.x-y.x,m.y-y.y)>.12||Math.abs(m.h-y.h)>.08||Math.abs(o.yaw-y.yaw)>.035||p&&e-y.at>400;T&&Object.assign(y,{street:!!g,x:m.x,y:m.y,h:m.h,yaw:o.yaw,at:e}),this.buildings.cull(v,p&&T,g),(M=(x=this.nature).view)==null||M.call(x,o.dist,v,p&&T,g),(S=this.real)==null||S.street(this.sky,this.street,this.cone.far),this.play+=s,this.folk.hour=dt.hour.value,this.folk.rain=dt.rain.value,this.folk.update(r,s),this.workers.update(r,s),this.show.begin(o.yaw,this.per()),this.under.begin(),this.over.begin(),this.drawMovers(n,s,f),this.keepWatching(n),this.drawMarks(e),this.show.end(),this.names.update(r,e/1e3,n,this.zoom()/64,o.yaw),this.names.group.visible=this.street<.3,e-this.signsAt>500&&(this.signsAt=e,this.makeSigns()),this.showSignsNow(e,f),this.hud.pointHand(e),(_=this.rain)==null||_.update(this.street?this.cone.x:o.x,this.street?this.cone.y:o.y,o.dist,this.street,this.per()),this.shade++,this.renderer.shadowMap.needsUpdate=this.shade%this.shadeEvery===1,this.renderer.render(this.scene,this.camera),++this.drawn===3?bd():this.drawn===40&&Ed()}keepPace(e){if(this.frames++,e-this.framesFrom<1e3)return;this.rate=Math.round(this.frames*1e3/(e-this.framesFrom));const i=!!this.framesFrom&&this.rate<40&&this.rate>3&&this.drawn>240&&!this.fixed&&!this.reel&&e-this.framesFrom<1500;this.slowFor=i?this.slowFor+1:0,this.slowFor>=2&&(this.slowFor=0,this.sharp>1?(this.sharp=Math.max(1,this.sharp-.25),this.renderer.setPixelRatio(this.sharp),this.size()):this.shadeEvery<4?this.shadeEvery=4:this.rate<20&&++this.tooSlow===5&&this.hud.toast(this.real?"The realistic look runs slowly on this device. The usual 3D map is lighter: Menu › Settings › Realistic look.":"The 3D map runs slowly on this device. The painted map is lighter: Menu › Settings › 3D map.")),this.frames=0,this.framesFrom=e}remember(){for(const e of this.world.s.carts)this.was.set(e.id,[e.state,e.pos]);for(const e of this.world.s.ships)this.shipWas.set(e.id,{x:e.x,y:e.y})}ownerColor(e){var n;const i=this.theme.colors;return e===se?((n=Td[Zr(this.world).flag])==null?void 0:n.flag)||i.player:e===Ad?i.raider:e===qo?i.merchant:i.rivals[(e-1)%i.rivals.length]}drawMovers(e,i,n){var T;const s=this.movers.begin(),r=this.world,o=r.s.w,l=this.eye.yaw,h=ne(this.acc/100,0,1),c=this.eye.dist*1.1+4,f=(x,M)=>!this.onScreen(x,M,3),u=this.show,d=dt.time.value,p=this.actors;if(p==null||p.begin(this.eye.dist,d,e,{world:r,t:d,dt:e,play:i,off:f,height:(x,M)=>this.height(x,M),px:(x,M)=>this.pxAt(x,M),swell:(x,M)=>this.ground.swell(x,M),puffs:this.show.puffs,busy:this.workers.grounds(),sound:(x,M,S,_)=>{const w=_*ne(1.25-Math.hypot(M-this.eye.x,S-this.eye.y)/14-this.eye.dist/45,0,1);w>.03&&this.audio.sfx(x,w)}},x=>{const M=this.stands.get(x);return M?{x:M.x,y:M.y,size:M.size,h:M.height,tall:Math.max(.35,this.buildings.roof(M))}:null}),p){const x=p.days;if(x.posts=this.buildings.posts,x.eye=this.eye,x.quiet=this.photoHour!==null||this.hud.titleOpen||this.drawn<60,x.news=(M,S,_)=>{this.hud.titleOpen||this.photoHour!==null||this.hud.invite(M==="wedding"?"💒 A wedding! They are coming out of the church.":M==="festival"?"🎉 The town is celebrating.":"⚓ The new ship goes down the slip.",S,_)},this.party&&!x.quiet){const M=this.party;this.party=null,x.celebrate(M.x===void 0?void 0:{x:M.x,y:M.y})}}p&&(p.cast.flock=this.nature.flock??[],p.cast.leaves=this.nature.leaves??[],this.nature.falling&&p.fellers(this.nature.falling));const v=(x,M,S,_,w,D,P,F,R=0)=>{const C=tn(_,w,l);return s.add(`person${x}_${(C.back?2:0)+D}`,M,this.height(M,S)+P*.014,S,{flip:C.left,scale:Fs,fade:F,angle:R*Math.PI/180}),C};if(this.badges=[],this.eye.dist<90){for(const M of this.folk.people())if(p&&M.party&&p.rescue.party(M),!f(M.x,M.y)&&(p?M.party||p.walker(M):v(M.look,M.x,M.y,M.dx,M.dy,M.step,M.lift,M.alpha),M.badge&&this.photoHour===null)){const S=M.badge,_=tl(S),w="good"in _?this.theme.goods[_.good].icon:_.icon;this.badges.push({id:-1,key:`sign:${S}:1`,x:M.x,y:M.y,h:this.height(M.x,M.y)+.44,size:.2,dx:0,dy:0,alpha:M.alpha,paint:D=>el(D,S,w,"good"in _?this.goodArt(_.good):null)})}const x=p?1-Pe(dt.hour.value<12?dt.hour.value+24:dt.hour.value,20.5,22)*(1-Pe(dt.hour.value<12?dt.hour.value+24:dt.hour.value,28.8,30)):1;for(const M of this.workers.people()){if(p){if(f(M.x,M.y)||x<1&&M.id%4&&!M.soldier&&(M.alpha*=x,x<.05))continue;M.soldier?p.cast.drill(M,this.ownerColor(se)):p.worker(M,M.boat===void 0?0:this.ground.swell(M.x,M.y));continue}if(M.boat!==void 0){const _=tn(Math.cos(M.boat),Math.sin(M.boat),l);f(M.x,M.y)||s.add(`scout${_.back?1:0}`,M.x,.01+M.lift*.01,M.y,{flip:_.left,scale:.6});continue}if(M.soldier){const _=tn(M.dx,M.dy,l),w=this.height(M.x,M.y);if(!f(M.x,M.y))for(const D of[`soldier_${M.soldier}`,`soldier_${M.soldier}_flag`])s.add(D,M.x,w,M.y,{flip:_.left,scale:.72,near:D.endsWith("_flag")?.2:0,tint:D.endsWith("_flag")?this.ownerColor(se):void 0});continue}if(f(M.x,M.y))continue;const S=v(M.look,M.x,M.y,M.dx,M.dy,M.step,M.lift,M.alpha,M.lean*(M.left?-1:1)*(tn(M.dx,M.dy,l).left?-1:1));M.tool&&this.eye.dist<45&&u.tool(M.tool.kind,M.x,this.height(M.x,M.y),M.y,S.left,M.tool.angle,M.tool.held,M.lift,S.back)}}for(const x of r.s.carts){if(x.state==="idle"||!x.path.length)continue;const M=this.was.get(x.id),S=M&&M[0]===x.state&&Math.abs(M[1]-x.pos)<1.5?Wt(M[1],x.pos,h):x.pos,_=Math.min(x.path.length-1,Math.floor(S)),w=Math.min(x.path.length-1,_+1),D=w>_?_:Math.max(0,_-1),P=Y=>({x:Y%o+.5,y:Math.floor(Y/o)+.5}),F=P(x.path[_]),R=P(x.path[w]),C=P(x.path[D]),N=w+1<x.path.length?P(x.path[w+1]):null,B=(w>_?R.x-C.x:F.x-C.x)||0,X=(w>_?R.y-C.y:F.y-C.y)||(B?0:1),H=N?N.x-R.x:B,Q=N?N.y-R.y:X,W=S-_,Z=Pe(W,.5,1),nt=Wt(F.x,R.x,W)+Wt(-X,-Q,Z)*.18,mt=Wt(F.y,R.y,W)+Wt(B,H,Z)*.18;if(f(nt,mt))continue;if(p){p.cart(x.id,this.speedV>0&&!!M&&M[1]!==x.pos,nt,this.height(nt,mt),mt,Wt(B,H,Z),Wt(X,Q,Z),S,x.load>0&&x.good?Nh[x.good]:0);continue}const Ut=tn(Wt(B,H,Z),Wt(X,Q,Z),l);s.add(`cart${Ut.back?1:0}_${x.load>0&&x.good?Nh[x.good]:0}`,nt,this.height(nt,mt),mt,{flip:Ut.left,scale:.86})}for(const x of r.s.ships){if(x.owner!==se&&!r.isSeen(Math.round(x.x),Math.round(x.y)))continue;const M=this.shipAt(x,h);if(x.path.length){const C=x.path[0]%o-x.x,N=Math.floor(x.path[0]/o)-x.y;Math.hypot(C,N)>.05&&this.headings.set(x.id,{x:C,y:N})}if(f(M.x,M.y))continue;const S=this.headings.get(x.id)??{x:1,y:0},_=tn(S.x,S.y,l),w=`${o_[x.type]}${_.back?1:0}`,D=`${w}_row${Math.floor(dt.time.value*8+x.id*1.7)%6}`,P={flip:_.left,scale:.95+.08*((x.level??1)-1)},F=(this.world.s.themeId==="sky"?.22:.02)+Math.sin(dt.time.value*2+x.id)*(this.world.s.themeId==="sky"?.035:.012)+this.ground.swell(M.x,M.y);if(p){const C=p.days.slip(x.id,M);if(C){p.ship({type:x.type,id:x.id,x:C.x,h:C.h,y:C.y,dx:C.dx,dy:C.dy,under:!1,cloth:this.ownerColor(x.owner),size:P.scale*1.06,hull:1,soldiers:0,tip:C.rx,foe:null}),this.headings.set(x.id,{x:C.dx,y:C.dy});continue}const N=$o(r,x)??r.s.ships.find(W=>$o(r,W)===x),B=N&&this.shipAt(N,h),X=p.ship({type:x.type,id:x.id,x:M.x,h:F,y:M.y,dx:S.x,dy:S.y,under:x.path.length>0,cloth:this.ownerColor(x.owner),size:P.scale*1.06,hull:x.hp/Yo(x),soldiers:x.soldiers,foe:N&&B?{...B,type:N.type,id:N.id,size:1.06}:null}),H=Math.sin(X.r),Q=Math.cos(X.r);if(M.x=X.x,M.y=X.y,x.path.length&&this.speedV&&this.eye.dist<80)for(const W of[1,-1])for(let Z=0;Z<9;Z++){const nt=(Z+(d*1.6+(W>0?.5:0))%1)/9,mt=.72-nt*2.6,Ut=W*(.1+Math.min(nt*3,1)*.2+nt*.26),Y=.24+nt*.42;u.puffs.add("smoke",M.x+H*mt+Q*Ut,.015+Y*.2+this.ground.swell(M.x+H*mt+Q*Ut,M.y+Q*mt-H*Ut),M.y+Q*mt-H*Ut,Y,Y*.42,15923448,.62*Math.min(1,nt*8)*(1-nt)**1.3,Z*2.3+W+x.id,.02)}}else s.add(x.path.length&&s.has(D)?D:w,M.x,F,M.y,P);p||s.add(`${w}_flag`,M.x,F,M.y,{...P,near:.9,tint:this.ownerColor(x.owner)});const R=Yo(x);x.hp<R&&x.owner!==qo&&u.bar(M.x,M.y,62,28,x.hp/R,x.hp/R<.35?15684432:6732650,p?ne(this.eye.dist/14,.16,1):1)}const g=this.eye.dist<70,m={world:r,t:d,play:this.play,dt:e,yaw:l,off:f,flat:n,height:(x,M)=>this.height(x,M),owner:x=>this.ownerColor(x),heading:x=>this.headings.get(x)??{x:1,y:0},dist:this.eye.dist};if(u.draw(m,s,this.folk,this.workers),u.sights(m,s,this.under),!n)for(const x of this.standList){const M=(((T=r.building(x.id))==null?void 0:T.fire)??0)>0,S=p?p.rescue.flames(x.id,M):M?1:0;S>0&&this.onScreen(x.x,x.y,7)&&u.fire(x,this.buildings.roof(x),d,!g,S)}if(p&&this.chimneys(),!n&&p)for(const[x,M]of p.rescue.smoking()){const S=this.stands.get(x);S&&this.onScreen(S.x,S.y,7)&&u.steam(S,this.buildings.roof(S),d,M)}r.s.storm&&u.storm(r.s.storm,d,this.under,f,ne(this.clear+(this.photoHour===null?0:.3),0,1),!g),p?p.wild(this.eye,c):this.wild.update(r,e,this.eye,c,u.air,this.eye.dist>110),s.end();const y=this.goods.begin();if(this.eye.dist<60&&this.buildings.group.visible)for(const x of this.standList){const M=r.building(x.id),S=Ee[x.type].produces;if(!M||!S||M.buffer<1||M.owner!==se||f(x.x,x.y))continue;const _=x.size/2,w=Math.cos(x.turn*Zn),D=Math.sin(x.turn*Zn);for(let P=0;P<Math.min(6,Math.floor(M.buffer));P++){const F=(-.55+P*.22)*_,R=.95*_;p?p.good(S,x.x+_+F*w+R*D,x.height,x.y+_-F*D+R*w,x.turn*Zn+P*.3):y.add(S,x.x+_+F*w+R*D,x.height+.02,x.y+_-F*D+R*w,{scale:.85})}}y.end(),p==null||p.end()}shipAt(e,i){const n=this.shipWas.get(e.id);return n&&Math.hypot(n.x-e.x,n.y-e.y)<2?{x:Wt(n.x,e.x,i)+.5,y:Wt(n.y,e.y,i)+.5}:{x:e.x+.5,y:e.y+.5}}drawMarks(e){var S,_,w,D,P,F;const i=this.world,n=this.under,s=this.over,r=this.per(),o=Math.sin(e/180),l=i.s.w,h=(R,C,N,B,X,H)=>{n.disc(R,C,N,16777215,.15);for(const W of B)n.square(W%l,Math.floor(W/l),1,1,.08,13959002,.4);const Q=parseInt(da(X).slice(1),16);for(const[W,Z,nt]of[[7,0,.3],[4.5,16777215,1],[2,Q,1]])s.ring(R,C,N,W*r*1.3,Z,nt,96);for(const W of H)s.square(W.x,W.y,2,2,.04,6942842,.3),s.frame(W.x,W.y,2,2,.02,.06,6942842,1)};for(const R of this.standList){const C=i.building(R.id);C&&C.owner>se&&n.frame(R.x,R.y,R.size,R.size,.02,.07,this.ownerColor(C.owner),.9)}if(this.isRoadMode())for(const R of i.s.buildings)R.type==="road"&&i.isSeen(R.x,R.y)&&n.square(R.x,R.y,1,1,.04,16777215,.3);if(this.isRoadMode())for(const R of this.standList){const C=i.building(R.id);if(!C)continue;const N=C.owner===se?parseInt(da(R.type).slice(1),16):this.ownerColor(C.owner);n.square(R.x,R.y,R.size,R.size,.05,N,.35),n.frame(R.x,R.y,R.size,R.size,.05,.05,16777215,.95)}const c=((S=this.sel)==null?void 0:S.kind)==="building"?i.building(this.sel.id):void 0;if(c){const R=Ee[c.type],C=i.def(c).serviceRadius??i.def(c).radius;if(n.frame(c.x,c.y,R.w,R.h,-.06,.09,16777215,1),R.kind==="producer"&&c.owner===se&&!c.work){const N=c.buffer/(R.maxBuffer??6);this.show.bar(c.x+R.w/2,c.y+R.h/2,-R.w*16-4,32,N,N>=1?16740419:16777215)}if(C&&c.owner===se){const N=i.centre(c);h(N.x,N.y,C,i.fieldsOf(c.id),c.type,i.homesInReach(c.type,c.x,c.y,c.level))}}if(this.cover&&!c){const R=this.cover;if(R!=="all")for(const C of i.s.buildings){const N=i.def(C);if(C.owner!==se||!N.serviceRadius||!(R==="market"?N.kind==="storage":C.type===R))continue;const B=i.centre(C);n.disc(B.x,B.y,N.serviceRadius,16777215,.09),s.ring(B.x,B.y,N.serviceRadius,5*r,0,.3,96),s.ring(B.x,B.y,N.serviceRadius,2.5*r,16777215,.95,96)}for(const[C,N]of this.cover3){const B=i.building(C);B&&(s.square(B.x,B.y,2,2,.05,il[N],.42),s.frame(B.x,B.y,2,2,.02,.07,il[N],1))}}const f=((_=this.sel)==null?void 0:_.kind)==="ship"?i.ship(this.sel.id):void 0,u=ne(this.acc/100,0,1);for(const R of i.s.ships)if(R===f||R.owner!==se&&i.isSeen(Math.round(R.x),Math.round(R.y))){const C=this.shipAt(R,u);n.ring(C.x,C.y,.95,.07*ne(this.eye.dist/16,.2,1),R===f?16777215:this.ownerColor(R.owner),.9,40)}if(f!=null&&f.path.length){let R=this.shipAt(f,u);for(const C of f.path){const N={x:C%l+.5,y:Math.floor(C/l)+.5};n.line(R.x,R.y,N.x,N.y,.06,16777215,.6),R=N}n.ring(R.x,R.y,.4*(1+.15*o),.08,16777215,.95,32)}const d=(f==null?void 0:f.settle)??(((w=this.pend)==null?void 0:w.kind)==="settle"?{x:Math.floor(this.pend.x),y:Math.floor(this.pend.y)}:null);d&&(s.square(d.x,d.y,2,2,0,16766287,.35+.12*o),s.frame(d.x,d.y,2,2,0,.08,16777215,.95),this.show.flag(d.x+1,d.y+1,this.ownerColor(se)));const p=this.roadDrag&&bs(this.modeV,this.roadDrag.from,this.roadDrag.to),v=p??(er(this.pend)?this.pend:this.modeV.kind==="paste"&&this.hover&&!this.touch?ws(this.modeV.layout,this.hover):null);if(v)for(const R of ru(i,v)){const C=R.look==="bad"?15684432:R.look==="new"?R.type&&R.type!=="road"&&v.kind==="layout"?parseInt(da(R.type).slice(1),16):6732650:R.look==="mark"?16766287:16777215;s.square(R.x,R.y,R.w,R.h,R.look==="mark"?0:.06,C,R.look==="mark"?.2:R.look==="have"?.32:.62),R.look!=="have"&&s.frame(R.x,R.y,R.w,R.h,0,.05,R.look==="new"?10217376:16777215,.9)}const g=v?null:this.roadDrag??(((D=this.pend)==null?void 0:D.kind)==="road"?this.pend:null);if(g){const R=i.roadRoute(g.from,g.to);if(R)for(const C of R.tiles){const N=((P=i.buildingAt(C.x,C.y))==null?void 0:P.type)==="road";s.square(C.x,C.y,1,1,.1,N?16777215:6732650,N?.3:.75)}else s.square(g.to.x,g.to.y,1,1,0,15684432,.6);s.ring(g.from.x+.5,g.from.y+.5,.3,.07,16777215,.95,24)}const m=this.modeV,y=m.kind==="move"?i.building(m.id):void 0,T=((F=this.pend)==null?void 0:F.kind)==="building"?this.pend:null;m.kind==="move"&&!y&&this.setMode({kind:"select"});let x=null;const M=(R,C,N,B)=>{const X=y?i.def(y):Ee[R],H=(y?i.canMove(y.id,C,N):i.canPlace(R,C,N)).ok,Q=X.serviceRadius??X.radius;if(s.square(C,N,X.w,X.h,0,H?6732650:15684432,T?.34+.1*o:.36),s.frame(C,N,X.w,X.h,0,.06,16777215,.9),this.turnable(R,y)){const Z=(B%4+4)%4,nt=Z===0?[C,N+X.h,C+X.w,N+X.h]:Z===1?[C+X.w,N,C+X.w,N+X.h]:Z===2?[C,N,C+X.w,N]:[C,N,C,N+X.h];s.line(nt[0],nt[1],nt[2],nt[3],.16,16769658,1)}if(Q&&h(C+X.w/2,N+X.h/2,Q,i.freeResourceTiles(R,C,N,y),R,i.homesInReach(R,C,N,y==null?void 0:y.level)),R==="road")return;const W={x:C,y:N,size:X.w};x={id:0,type:R,variant:y?V0(i,y):du(i,R,C,N),joins:jo(i,R,C,N),...W,height:i.inBounds(C,N)?this.land.level(W):.3,turn:B,part:1,fade:.8,tint:H?16777215:16752020,cloth:this.ownerColor(se)}};if(y){const R=Ee[y.type];s.frame(y.x,y.y,R.w,R.h,0,.07,16777215,.9)}if(T)M(T.type,T.x,T.y,T.turn);else if(this.hover&&!this.touch&&!g&&!v&&(y||m.kind==="build")){const R=y?y.type:m.type,C=i.anchorFor(R,this.hover.x,this.hover.y);M(R,C.x,C.y,y?y.facing??0:R==="road"?0:this.turned??this.facing(R,C.x,C.y))}else if(m.kind==="demolish"&&this.hoverAt&&!this.touch){const R=this.buildingAt(this.hoverAt.x,this.hoverAt.y)??(this.hover?i.buildingAt(Math.floor(this.hover.x),Math.floor(this.hover.y)):void 0);if(R&&R.owner===se){const C=Ee[R.type];s.square(R.x,R.y,C.w,C.h,0,15684432,.5)}}this.buildings.preview(x),n.end(),s.end()}nameAt(e){return this.names.at(e)}stale(){this.signsAt=0}goodArt(e){if(!nl(this.world.s.themeId,e))return null;const i=ha.indexOf(e),n=document.createElement("canvas");return n.width=n.height=96,n.getContext("2d").drawImage(this.goodsCanvas,i%4*96,Math.floor(i/4)*96,96,96,0,0,96,96),n}makeSigns(){const e=this.world,i=this.theme,n=[];if(this.cover3.clear(),this.photoHour!==null){this.signList=[];return}if(this.cover)for(const o of e.playerBuildings())o.type==="house"&&this.cover3.set(o.id,ou(e,o,this.cover));for(const o of this.standList){const l=e.building(o.id);if(!l||l.owner!==se)continue;const h=Ee[l.type],c={id:l.id,x:o.x+o.size/2,y:o.y+o.size/2,h:o.height+this.buildings.roof(o),dx:0,dy:0,size:1,alpha:1},f=this.showSigns&&l.type!=="house"&&h.kind!=="decor"&&h.kind!=="wall";if(f){const p=tl(l.type),v="good"in p?i.goods[p.good].icon:p.icon,g=l.level;n.push({...c,key:`sign:${l.type}:${g}`,alpha:l.enabled?1:.6,paint:m=>{el(m,l.type,v,"good"in p?this.goodArt(p.good):null);for(let y=1;y<g;y++)m.fillStyle="#3a2a1c",m.beginPath(),m.arc(52-(y-1)*13,12,6.5,0,7),m.fill(),m.fillStyle="#ffd54f",m.beginPath(),m.arc(52-(y-1)*13,12,4.6,0,7),m.fill()}})}const u=l.fire>0?{icon:"🔥",urgent:!0}:lu(e,i,l,this.cover,this.cover3.get(l.id));if(u){const p="good"in u?u.good:void 0;n.push({...c,key:`icon:${p??u.icon}:${u.urgent}`,dx:f?1:0,dy:u.urgent?2:1,paint:v=>hu(v,u.icon,u.urgent,p?this.goodArt(p):null)})}const d=l.work?1-l.work.left/l.work.total:l.type==="shipyard"&&l.job?l.progress:null;if(d!==null){const p=Math.round(ne(d,0,1)*12);n.push({...c,h:o.height,key:`bar:${p}:${l.work?1:0}`,dy:0,paint:v=>{v.fillStyle="rgba(0,0,0,0.55)",v.fillRect(6,58,52,12),v.fillStyle=l.work?"#ffca28":"#80deea",v.fillRect(8,60,48*p/12,8)}})}}const s=Math.sin(this.eye.yaw),r=Math.cos(this.eye.yaw);this.signList=n.sort((o,l)=>o.x*s+o.y*r-(l.x*s+l.y*r))}showSignsNow(e,i){if(i||this.photoHour!==null||this.street>.2){this.signs.show([],1,1);return}const n=this.zoom()/64,s=ne(.42/n,.3,.8)*n,r=Math.max(.5*n,.42),o=this.eye.dist<45?this.badges.map(l=>({...l,size:l.size*n*1.1})):[];for(const l of this.signList){if(!this.onScreen(l.x,l.y,3))continue;const h=l.key[0];if(h==="s")o.push({...l,size:s});else if(h==="b")o.push({...l,size:Math.max(.5,Math.min(1,n)),dy:-14*n});else{const c=Math.sin(e/400+l.id)*2;o.push(l.dx?{...l,size:s*.8,dx:30*s,dy:34*s+c*.6}:{...l,size:r*(l.dy>1?1:.7),dy:c})}}this.signs.show(o,window.innerWidth,window.innerHeight)}}async function g_(a,t){await new Vc(a,t?(await Rd(async()=>{const{REALISTIC:e}=await import("./Realistic-RADyk1_P.js");return{REALISTIC:e}},__vite__mapDeps([0,1,2,3]),import.meta.url)).REALISTIC:void 0).open3d()}const w_=Object.freeze(Object.defineProperty({__proto__:null,Game3D:Vc,start:g_},Symbol.toStringTag,{value:"Module"}));export{M_ as $,ir as A,ce as B,Gi as C,po as D,Pi as E,Xe as F,fc as G,_h as H,i0 as I,xh as J,An as K,Tn as L,Zt as M,Ci as N,$e as O,li as P,Ln as Q,Ti as R,Le as S,Te as T,Je as U,k as V,ri as W,jt as X,Jt as Y,S_ as Z,F9 as _,me as a,wn as a0,Xt as a1,ea as a2,jr as a3,Qr as a4,y_ as a5,sa as a6,uc as a7,k9 as a8,Qs as a9,w_ as aa,ks as b,r4 as c,Ue as d,Nt as e,B0 as f,Se as g,go as h,oi as i,sn as j,ze as k,he as l,na as m,Ot as n,an as o,So as p,kc as q,Ht as r,dt as s,L9 as t,qr as u,qf as v,Cn as w,qe as x,r0 as y,r7 as z};
